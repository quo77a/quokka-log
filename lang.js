const I18N = {
  ko: {
    "nav.articles": "전체 아티클",
    "nav.playbooks": "플레이북",
    "feed.heading": "전체 아티클",
    "feed.sub": "무심코 지나쳤던 기술적 원리와 문제를 정의하고 파고든 기록을 만나보세요",
    "sidebar.categories": "주제 카테고리",
    "sidebar.reset": "초기화",
    "sidebar.popular": "인기 있는 글",
    "intro.title": "Curious Quokka",
    "intro.desc": "Datadog에서 Sales Engineer로 고객의 기술 도입을 돕고 있습니다. 무심코 지나쳤던 기술적 원리와 개념을 깊이 공부해 기록합니다.",
    "social.linkedin": "LinkedIn 소통하기",
    "sec.title": "소프트웨어 보안은 어떻게 시작하면 좋을까요?",
    "sec.hook": "OWASP Top 10과 CVE 같은 위협 분류부터 Log·Event·Trace·Kernel Event 데이터, 그리고 Signal·Triage·Investigate 대응 흐름까지 보안을 처음 시작하는 팀을 위한 기본 지도.",
    "post1.title": "AI의 추론이란 무엇일까요?",
    "post1.hook": "Gemini Neon과 Helium, 그리고 Thinking과 Fast 모드는 어디서 차이가 날까요? 통계적 추측부터 자체 모델 서빙 시 추적해야 할 KV Cache·GPU HBM·RAM까지 정리했습니다.",
    "post2.title": "AI Agent의 운영 관리는 일반 애플리케이션과 어떻게 다를까??",
    "post2.hook": "HTTP 200 OK. 에러 로그는 0건. 그런데 고객에게는 완전히 틀린 답이 나갔습니다. 비결정적 AI 에이전트의 Silent Failure를 추적하는 방법.",
    "post3.title": "Application Instrumentation 이란??",
    "post3.hook": "애플리케이션 코드를 일일이 고치지 않아도 OpenTelemetry와 APM이 런타임에서 트레이스와 메트릭을 계측하는 원리를 살펴봅니다.",
    "post4.title": "Software 개발에서 꼭 알아야하는 인프라 메트릭",
    "post4.hook": "CPU 100%와 OOM 킬러. 우리가 대시보드에서 무심코 넘겨보는 숫자 아래에는 수십억 개의 트랜지스터가 뛰고 있습니다.",
    "post5.title": "Istio 도입 후 503 connection refused 에러 트러블슈팅",
    "post5.hook": "서비스 메시 적용 직후 간헐적으로 터진 503 에러. Envoy 사이드카 프록시와 애플리케이션 소켓 바인딩에서 찾은 근본 원인과 해결기.",
    "post6.title": "Pod와 Container의 차이",
    "post6.hook": "쿠버네티스는 왜 컨테이너를 직접 다루지 않고 Pod라는 추상화 단위로 감싸서 네트워크와 볼륨을 공유하게 만들었을까요?",
    "post7.title": "Container의 격리된 환경의 의미",
    "post7.hook": "컨테이너는 가상머신이 아닙니다. Linux Namespace와 cgroups로 프로세스의 시야와 자원을 격리하는 커널 메커니즘을 정리합니다.",
    "post8.title": "Time_WAIT Socket 이란 ?",
    "post8.hook": "TCP 4-Way Handshake 종료 뒤에도 소켓이 바로 사라지지 않고 TIME_WAIT 상태로 대기하는 이유와 커널 파라미터 튜닝 포인트를 짚어봅니다.",
    "playbooks.label": "Playbooks & Kits (Upcoming)",
    "pb1.desc": "AI Agent의 Silent Failure를 검증하기 위한 OpenTelemetry GenAI 트레이싱 및 Evaluation 체크리스트 모음.",
    "pb2.desc": "Kubernetes, Istio, TCP 소켓, APM 현장에서 자주 만나는 장애 패턴을 재현과 함께 정리한 실전 노트.",
    "article.back": "← 전체 아티클로",
    "article.title": "AI의 추론이란 무엇일까요?"
  },
  en: {
    "nav.articles": "Articles",
    "nav.playbooks": "Playbooks",
    "feed.heading": "All Articles",
    "feed.sub": "Deep dives into technical principles, architecture, and real-world engineering problems",
    "sidebar.categories": "Categories",
    "sidebar.reset": "Reset",
    "sidebar.popular": "Popular Reads",
    "intro.title": "Curious Quokka",
    "intro.desc": "Sales Engineer at Datadog—digging into under-the-hood technical principles and sharing practical notes.",
    "social.linkedin": "Connect on LinkedIn",
    "sec.title": "How Should You Get Started with Software Security?",
    "sec.hook": "A practical starter map for teams new to security: OWASP Top 10 & CVE threats, Log·Event·Trace·Kernel telemetry, and the Signal → Triage → Investigate response loop.",
    "post1.title": "What Is AI Inference?",
    "post1.hook": "Where do the differences between Gemini Neon, Helium, and Thinking vs. Fast modes come from? From statistical guessing to tracking KV Cache, GPU HBM, and RAM in production.",
    "post2.title": "How is AI Agent Operations Different from Traditional Apps??",
    "post2.hook": "HTTP 200 OK. Zero error logs. Yet the user got a completely wrong answer. How to detect silent failures in non-deterministic AI agents.",
    "post3.title": "What is Application Instrumentation??",
    "post3.hook": "How OpenTelemetry and APM agents capture runtime traces and metrics without manually rewriting application business logic.",
    "post4.title": "Essential Infrastructure Metrics Every Software Engineer Should Know",
    "post4.hook": "CPU at 100% and the OOM killer. Beneath the dashboard numbers we glance past, billions of transistors are racing.",
    "post5.title": "Troubleshooting 503 Connection Refused Errors After Adopting Istio",
    "post5.hook": "Root-causing intermittent 503 errors right after rolling out Istio service mesh: Envoy sidecar routing and socket binding pitfalls.",
    "post6.title": "Difference Between a Pod and a Container",
    "post6.hook": "Why Kubernetes schedules Pods rather than raw containers, and how network and storage namespaces are shared inside a Pod.",
    "post7.title": "What Does Container Isolation Really Mean?",
    "post7.hook": "Containers aren't lightweight VMs. A look under the hood at Linux Namespaces and cgroups process isolation.",
    "post8.title": "What is a TIME_WAIT Socket?",
    "post8.hook": "Why TCP sockets linger in TIME_WAIT after a 4-way handshake closes, and what it means under high connection churn.",
    "playbooks.label": "Playbooks & Kits (Upcoming)",
    "pb1.desc": "OpenTelemetry GenAI tracing and Evaluation checklists designed to catch silent failures in production AI agents.",
    "pb2.desc": "Field notes covering recurring Kubernetes, Istio, TCP socket, and APM incident patterns with reproducible steps.",
    "article.back": "← All Articles",
    "article.title": "What Is AI Inference?"
  },
  zh: {
    "nav.articles": "全部文章",
    "nav.playbooks": "实战手册",
    "feed.heading": "全部文章",
    "feed.sub": "深入拆解平时容易被忽略的技术底层原理与工程实践记录",
    "sidebar.categories": "主题分类",
    "sidebar.reset": "重置",
    "sidebar.popular": "热门文章",
    "intro.title": "Curious Quokka",
    "intro.desc": "目前在 Datadog 担任 Sales Engineer，深入研究底层技术原理并整理分享。",
    "social.linkedin": "LinkedIn 交流",
    "sec.title": "软件安全应该从哪里开始入手？",
    "sec.hook": "面向初次建立安全体系的团队：从 OWASP Top 10 与 CVE 威胁分类，到 Log·Event·Trace·Kernel 遥测数据，再到 Signal → Triage → Investigate 响应闭环。",
    "post1.title": "什么是 AI 的推理？",
    "post1.hook": "Gemini Neon 与 Helium，以及 Thinking 与 Fast 模式的差异究竟从何而来？从统计猜测讲到私有化部署必须追踪的 KV Cache、GPU HBM 与 RAM。",
    "post2.title": "AI Agent 的运维管理与传统应用有何不同??",
    "post2.hook": "HTTP 200 OK，零错误日志，但用户拿到的却是一个完全错误的答案。如何追踪非确定性 AI Agent 的静默失败。",
    "post3.title": "什么是 Application Instrumentation（应用埋点/插桩）??",
    "post3.hook": "无需逐行修改业务代码，深入解析 OpenTelemetry 与 APM 如何在运行时自动采集链路与指标。",
    "post4.title": "软件工程师必须掌握的基础设施指标",
    "post4.hook": "CPU 100% 与 OOM Killer。在我们随手扫过的监控数字之下，数十亿颗晶体管正在高速运转。",
    "post5.title": "引入 Istio 后 503 connection refused 故障排查实录",
    "post5.hook": "上线服务网格后偶发 503 报错：从 Envoy Sidecar 转发机制与套接字绑定定位根本原因。",
    "post6.title": "Pod 与 Container 的区别",
    "post6.hook": "为什么 Kubernetes 不直接调度容器，而是用 Pod 这一抽象层来共享网络与存储命名空间？",
    "post7.title": "容器隔离环境的真正含义",
    "post7.hook": "容器并不是轻量级虚拟机。从内核视角拆解 Linux Namespace 与 cgroups 的进程隔离原理。",
    "post8.title": "什么是 TIME_WAIT Socket？",
    "post8.hook": "解析 TCP 四次挥手后套接字保持 TIME_WAIT 状态的原因，以及高并发场景下的内核调优要点。",
    "playbooks.label": "Playbooks & Kits（筹备中）",
    "pb1.desc": "用于检测生产环境 AI Agent 静默失败的 OpenTelemetry GenAI 链路追踪与 Evaluation 检查清单。",
    "pb2.desc": "汇总 Kubernetes、Istio、TCP Socket 与 APM 现场高频故障模式及复现步骤的实战笔记。",
    "article.back": "← 返回全部文章",
    "article.title": "什么是 AI 的推理？"
  }
};

const HERO_SLIDES = [
  {
    category: "Security",
    readMin: "6 min read",
    titleKey: "sec.title",
    descKey: "sec.hook",
    url: "./posts/software-security-basics.html",
    image: "./images/thumbs/thumb-security.svg?v=20261227k"
  },
  {
    category: "AI / ML",
    readMin: "7 min read",
    titleKey: "post1.title",
    descKey: "post1.hook",
    url: "./posts/ai-inference.html",
    image: "./images/thumbs/thumb-ai-inference.svg?v=20261227k"
  },
  {
    category: "Observability",
    readMin: "7 min read",
    titleKey: "post2.title",
    descKey: "post2.hook",
    url: "./posts/ai-agent-monitoring.html",
    image: "./images/thumbs/thumb-ai-agent.svg?v=20261227k"
  },
  {
    category: "Infra Engineering",
    readMin: "8 min read",
    titleKey: "post4.title",
    descKey: "post4.hook",
    url: "./posts/infra-metrics.html",
    image: "./images/thumbs/thumb-infra-metrics.svg?v=20261227k"
  }
];

let currentLang = "ko";
let currentSlide = 0;

function renderHeroSlide(index) {
  const heroTitle = document.getElementById("hero-title");
  if (!heroTitle) return;

  currentSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const slide = HERO_SLIDES[currentSlide];
  const dict = I18N[currentLang] || I18N.ko;

  document.getElementById("hero-category").textContent = slide.category;
  document.getElementById("hero-meta").textContent = slide.readMin;
  heroTitle.setAttribute("data-i18n", slide.titleKey);
  heroTitle.textContent = dict[slide.titleKey];

  const heroDesc = document.getElementById("hero-desc");
  heroDesc.setAttribute("data-i18n", slide.descKey);
  heroDesc.textContent = dict[slide.descKey];

  document.getElementById("hero-link").setAttribute("href", slide.url);
  document.getElementById("hero-visual-link").setAttribute("href", slide.url);
  document.getElementById("hero-image").setAttribute("src", slide.image);

  document.querySelectorAll(".hero-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function applyLang(lang) {
  const safeLang = I18N[lang] ? lang : "ko";
  currentLang = safeLang;
  localStorage.setItem("jisu_lang", safeLang);
  document.documentElement.lang = safeLang === "zh" ? "zh-CN" : safeLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[safeLang][key]) {
      el.textContent = I18N[safeLang][key];
    }
  });

  document.querySelectorAll(".lang-content").forEach((block) => {
    block.classList.toggle("active", block.getAttribute("data-lang") === safeLang);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-set-lang") === safeLang);
  });

  renderHeroSlide(currentSlide);
}

function updateCheckboxFilters() {
  const checked = Array.from(document.querySelectorAll(".filter-checkbox:checked")).map(
    (cb) => cb.value
  );
  const feedItems = document.querySelectorAll(".feed-item");
  feedItems.forEach((item) => {
    if (checked.length === 0) {
      item.classList.remove("hidden");
      return;
    }
    const cats = (item.getAttribute("data-category") || "").split(/\s+/);
    const match = checked.some((val) => cats.includes(val));
    item.classList.toggle("hidden", !match);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("jisu_lang") || "ko";
  applyLang(saved);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  // Hero Carousel Controls
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => renderHeroSlide(currentSlide - 1));
    nextBtn.addEventListener("click", () => renderHeroSlide(currentSlide + 1));
    document.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        renderHeroSlide(Number(dot.getAttribute("data-slide") || 0));
      });
    });
  }

  // Toss Tech Checkbox Category Filter + Reset
  const checkboxes = document.querySelectorAll(".filter-checkbox");
  checkboxes.forEach((cb) => {
    cb.addEventListener("change", updateCheckboxFilters);
  });

  const resetBtn = document.getElementById("filter-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      updateCheckboxFilters();
    });
  }
});
