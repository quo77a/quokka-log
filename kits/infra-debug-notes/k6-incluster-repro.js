import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    keepalive_race_check: {
      executor: 'ramping-arrival-rate',
      startRate: 100,
      timeUnit: '1s',
      preAllocatedVUs: 120,
      maxVUs: 400,
      stages: [
        { target: 800, duration: '30s' },
        { target: 1000, duration: '60s' },
        { target: 0, duration: '15s' },
      ],
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.001'],
  },
};

const TARGET_URL = __ENV.TARGET_URL || 'http://order-api.default.svc.cluster.local:8080/healthz';

export default function () {
  const res = http.get(TARGET_URL);
  check(res, {
    'status is 200 (no 503 UF/UC)': (r) => r.status === 200,
  });
  sleep(0.01);
}
