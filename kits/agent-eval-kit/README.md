# agent-eval-kit

AI Agent의 **Silent Failure(HTTP 200 이면의 조용한 실패)**를 포착하기 위한 OpenTelemetry GenAI 계측 래퍼, 결정론적 + LLM Judge 하이브리드 평가 러너, 운영 배포 전 체크리스트 모음입니다.

- 인터랙티브 웹 플레이북: https://quo77a.github.io/quokka-log/playbooks/agent-eval-kit.html
- 관련 아티클: https://quo77a.github.io/quokka-log/posts/ai-agent-monitoring.html

## 구성 파일

- `otel_genai_tracer.py`: OpenTelemetry `gen_ai.*` Semantic Conventions(`invoke_agent`, `chat`, `execute_tool`) 기반 경량 계측 헬퍼 및 로컬 실행 데모
- `silent_failure_eval.py`: 에이전트 실행 트레이스(`golden_cases.jsonl`)에서 무한 Tool 루프, 빈 검색 결과 기반 환각, 목표 이탈을 자동 검출하는 평가 스크립트
- `golden_cases.jsonl`: 정상 응답과 대표적인 Silent Failure 케이스 샘플 데이터셋
- `CHECKLIST.md`: 프로덕션 배포 전 12개 필수 점검 체크리스트

## 빠른 실행

외부 패키지 설치 없이 표준 Python 3 환경에서 바로 데모와 평가기를 실행해 볼 수 있습니다.

```bash
python3 otel_genai_tracer.py
python3 silent_failure_eval.py golden_cases.jsonl
```
