# AI Agent Production Readiness Checklist (12 Items)

## 1. OpenTelemetry GenAI 계측 (`gen_ai.*`)
- [ ] `invoke_agent`, `chat`, `execute_tool` 스팬을 분리해 단일 요청 내 추론 루프를 트리 구조로 기록한다.
- [ ] 모델명(`gen_ai.request.model`)과 입출력 토큰(`input_tokens`, `output_tokens`), 캐시 히트 토큰을 수집한다.
- [ ] Tool 호출 인자(`tool.arguments`)와 결과 건수·요약 상태를 스팬 속성에 남긴다.
- [ ] 프롬프트·도구 입출력의 개인정보 및 인증 토큰을 Redaction 처리한 뒤 수집기로 전송한다.

## 2. Silent Failure (HTTP 200 실패) 탐지 신호
- [ ] 동일 Tool·동일 인자 연속 재호출 또는 `max_steps` 임계치 도달 루프를 감지한다.
- [ ] 검색·조회 Tool 결과가 0건(`result_count == 0`)인데 단정적 답변을 반환하는 환각 패턴을 플래깅한다.
- [ ] 사용자 부정 피드백·즉시 재질문·세션 이탈 이벤트를 해당 `trace_id`와 연결한다.
- [ ] 시스템 프롬프트 및 라우팅 규칙 버전(`gen_ai.prompt.version`)을 태깅해 배포 전후 품질 회귀를 비교한다.

## 3. Online / Offline Evaluation 게이트
- [ ] 실제 운영 중 발견된 실패 트레이스를 익명화해 Golden Dataset(30건 이상)으로 축적한다.
- [ ] 배포 파이프라인(CI)에서 Tool 선택 정확도와 출력 스키마 준수율을 자동 검증한다.
- [ ] 운영 트래픽 일부를 비동기 샘플링해 Faithfulness·Goal Completion을 평가한다.
- [ ] 간접 프롬프트 인젝션 및 비인가 Tool 호출 시도를 차단하는 카나리 픽스처를 점검한다.
