# Infra & Kubernetes Pre-Incident Checklist (8 Items)

- [ ] 서비스 메시(Envoy)·인그레스 프록시의 `idleTimeout`이 업스트림 애플리케이션 `keepAliveTimeout`보다 짧게 설정되어 있다.
- [ ] 외부·내부 고빈도 HTTP 클라이언트에 매 요청 신규 소켓 생성 대신 Connection Pool(Keep-Alive)이 활성화되어 있다.
- [ ] 컨테이너 메모리 Limit 산정 시 평균 RSS가 아니라 피크 `container_memory_working_set_bytes` 기준으로 여유 버퍼를 두었다.
- [ ] JVM(`MaxRAMPercentage`) 또는 런타임 힙 한도가 컨테이너 cgroup 메모리 Limit의 70~80% 이내로 제한되어 있다.
- [ ] 최소 이미지(Distroless) 운영 환경에서 긴급 패킷·소켓 확인을 위한 `kubectl debug` 프로파일 권한 및 절차가 검증되어 있다.
- [ ] Envoy 사이드카 Access Log에 `%RESPONSE_FLAGS%`(`UF`, `UC`, `UO`, `NR`) 필드가 포함되어 있다.
- [ ] 비동기 큐·스레드 풀 경계에서 W3C `traceparent` 컨텍스트가 유실 없이 하위 워커로 전파된다.
- [ ] 노드 로컬 포트 범위(`ip_local_port_range`) 및 `TIME_WAIT` 소켓 급증 알람 임계치가 모니터링되고 있다.
