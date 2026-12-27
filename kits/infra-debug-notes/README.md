# infra-debug-notes

Kubernetes, Istio(Envoy), Linux TCP 소켓, 컨테이너 cgroup OOM, APM 분산 트레이싱 현장에서 반복되는 장애 패턴 5가지를 **증상 → 커널·프로토콜 원리 → 1분 진단 원라이너 → 재현 및 완화 설정** 순서로 정리한 실전 런북 키트입니다.

- 인터랙티브 웹 플레이북: https://quo77a.github.io/quokka-log/playbooks/infra-debug-notes.html
- 관련 아티클: https://quo77a.github.io/quokka-log/posts/istio-503-troubleshooting.html

## 구성 파일

- `triage.sh`: Linux 노드·컨테이너 환경에서 TCP 소켓 상태(`TIME_WAIT` 등), cgroup OOM 이벤트, 리스닝 포트를 읽기 전용으로 빠르게 요약하는 진단 스크립트
- `istio-idle-timeout-destinationrule.yaml`: 앱 서버 Keep-Alive 타임아웃보다 짧은 Envoy `idleTimeout`을 지정해 간헐적 `503 UC/UF` 레이스 컨디션을 방지하는 예시 매니페스트
- `k6-incluster-repro.js`: 인클러스터 고부하 Keep-Alive 재사용 조건에서 간헐적 `503` 발생 여부를 검증하는 `k6` 시나리오
- `CHECKLIST.md`: 대규모 트래픽·서비스 메시 운영 전 8개 필수 점검 체크리스트

## 빠른 실행

```bash
bash triage.sh
```
