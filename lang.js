const I18N = {
  ko: {
    "bench.title": "새 모델이 나올 때마다, 쓰던 모델을 바꿔야 할까?",
    "bench.hook": "Neon 대신 Opus나 Astra를 쓰면 덜 고쳐도 될까? 한국어 답변 2,340개를 비교하다가, 900자 제한을 넘긴 답변을 다시 채점해 봤다.",
    "nav.articles": "전체 아티클",
    "nav.playbooks": "플레이북",
    "ui.featured": "최신 대표 글",
    "feed.heading": "전체 아티클",
    "cat.all": "전체",
    "intro.title": "Curious Quokka",
    "intro.desc": "평소 무심코 지나쳤던 인프라·AI·보안의 기술적 원리를 정의하고 깊이 파고들어 기록합니다.",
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
    "playbooks.label": "Playbooks & Kits",
    "pb.open": "키트 열기 ›",
    "pb1.desc": "AI Agent의 Silent Failure를 검증하기 위한 OpenTelemetry GenAI 트레이싱 및 Evaluation 체크리스트 모음.",
    "pb2.desc": "Kubernetes, Istio, TCP 소켓, APM 현장에서 자주 만나는 장애 패턴을 재현과 함께 정리한 실전 노트.",
    "article.back": "← 전체 아티클로",
    "article.title": "AI의 추론이란 무엇일까요?"
  },
  en: {
    "bench.title": "Is a new model worth switching to?",
    "bench.hook": "Would switching from Neon to Opus or Astra save editing time? I compared 2,340 Korean answers and rescored those that ran long.",
    "nav.articles": "Articles",
    "nav.playbooks": "Playbooks",
    "ui.featured": "Featured",
    "feed.heading": "All Articles",
    "cat.all": "All",
    "intro.title": "Curious Quokka",
    "intro.desc": "Digging into under-the-hood principles across infrastructure, AI, and security—and sharing clear engineering notes.",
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
    "playbooks.label": "Playbooks & Kits",
    "pb.open": "Open Kit ›",
    "pb1.desc": "OpenTelemetry GenAI tracing and Evaluation checklists designed to catch silent failures in production AI agents.",
    "pb2.desc": "Field notes covering recurring Kubernetes, Istio, TCP socket, and APM incident patterns with reproducible steps.",
    "article.back": "← All Articles",
    "article.title": "What Is AI Inference?"
  },
  zh: {
    "bench.title": "新模型发布后，值得换掉常用模型吗？",
    "bench.hook": "把 Neon 换成 Opus 或 Astra，能少改几处吗？我比较了 2,340 条韩语回答，又把超长回答截断后重新评分。",
    "nav.articles": "全部文章",
    "nav.playbooks": "实战手册",
    "ui.featured": "精选推荐",
    "feed.heading": "全部文章",
    "cat.all": "全部",
    "intro.title": "Curious Quokka",
    "intro.desc": "深入拆解平时容易忽略的基础设施、AI 与安全底层技术原理并记录分享。",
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
    "playbooks.label": "Playbooks & Kits",
    "pb.open": "打开工具包 ›",
    "pb1.desc": "用于检测生产环境 AI Agent 静默失败的 OpenTelemetry GenAI 链路追踪与 Evaluation 检查清单。",
    "pb2.desc": "汇总 Kubernetes、Istio、TCP Socket 与 APM 现场高频故障模式及复现步骤的实战笔记。",
    "article.back": "← 返回全部文章",
    "article.title": "什么是 AI 的推理？"
  }
};

function applyLang(lang) {
  const safeLang = I18N[lang] ? lang : "ko";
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

  syncGiscusLang(safeLang);
}

function setCategoryFilter(filter) {
  const pills = document.querySelectorAll(".cat-pill");
  const items = document.querySelectorAll(".feed-item");
  let visibleCount = 0;

  pills.forEach((pill) => {
    pill.classList.toggle("active", pill.getAttribute("data-filter") === filter);
  });

  items.forEach((item) => {
    const cats = (item.getAttribute("data-category") || "").split(/\s+/);
    const show = filter === "all" || cats.includes(filter);
    item.classList.toggle("hidden", !show);
    if (show) visibleCount += 1;
  });

  const countEl = document.getElementById("post-count");
  if (countEl) {
    countEl.textContent = String(visibleCount);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("jisu_lang") || "ko";
  applyLang(saved);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  document.querySelectorAll(".cat-pill[data-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      setCategoryFilter(pill.getAttribute("data-filter") || "all");
    });
  });

  initGitHubEditSystem();
  initGiscusComments();
});

/* =========================================================
   GitHub-Authenticated Edit System (All Pages)
   ========================================================= */
function initGitHubEditSystem() {
  const OWNER = "quo77a";
  const REPO = "quokka-log";
  const BRANCH = "main";
  const TOKEN_KEY = "quokka_gh_pat";

  function resolveRepoPath() {
    let p = window.location.pathname || "";
    const idx = p.indexOf("/quokka-log/");
    if (idx !== -1) {
      p = p.slice(idx + "/quokka-log/".length);
    } else {
      const m = p.match(/(posts\/[^/]+\.html|playbooks\/[^/]+\.html|about\.html|index\.html)$/);
      p = m ? m[1] : "index.html";
    }
    if (!p || p.endsWith("/")) p = "index.html";
    return p;
  }

  const repoPath = resolveRepoPath();
  const githubEditUrl = "https://github.com/" + OWNER + "/" + REPO + "/edit/" + BRANCH + "/" + repoPath;

  function showToast(msg, ms) {
    const existing = document.querySelector(".quokka-toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = "quokka-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), ms || 3200);
  }

  function findEditableTargets() {
    const targets = [];
    if (repoPath.startsWith("posts/")) {
      const h1 = document.querySelector(".article-header h1");
      const body = document.querySelector(".article-body.lang-content.active") || document.querySelector(".article-body");
      if (h1) targets.push({ selector: ".article-header h1", el: h1 });
      if (body) {
        const activeLang = body.getAttribute("data-lang");
        const sel = activeLang ? '.article-body.lang-content[data-lang="' + activeLang + '"]' : ".article-body";
        targets.push({ selector: sel, el: body });
      }
    } else if (repoPath === "about.html") {
      const active = document.querySelector(".about-wrap .lang-content.active");
      if (active) {
        const lang = active.getAttribute("data-lang") || "ko";
        targets.push({ selector: '.about-wrap .lang-content[data-lang="' + lang + '"]', el: active });
      }
    } else if (repoPath.startsWith("playbooks/")) {
      const hero = document.querySelector(".kit-hero");
      if (hero) targets.push({ selector: ".kit-hero", el: hero });
    }
    return targets;
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary);
  }

  function base64ToUtf8(b64) {
    const binary = atob(b64.replace(/\n/g, ""));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder("utf-8").decode(bytes);
  }

  function promptTokenModal(onSubmit) {
    const backdrop = document.createElement("div");
    backdrop.className = "quokka-token-modal-backdrop";
    backdrop.innerHTML =
      '<div class="quokka-token-modal" role="dialog" aria-modal="true">' +
      "<h3>GitHub 인증 토큰 입력</h3>" +
      "<p>브라우저에서 바로 커밋하려면 <code>quo77a/quokka-log</code>의 <strong>Contents (Read &amp; write)</strong> 권한만 부여한 Fine-Grained PAT를 1회 입력해 주세요. 토큰은 현재 브라우저에만 저장됩니다. " +
      '<a class="squiggly" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">토큰 발급 열기 ↗</a></p>' +
      '<input type="password" id="quokka-pat-input" placeholder="github_pat_..." autocomplete="off" />' +
      '<div class="quokka-token-actions">' +
      '<button type="button" class="btn-secondary" id="quokka-pat-cancel">취소</button>' +
      '<button type="button" class="btn-primary" id="quokka-pat-save">저장하고 커밋</button>' +
      "</div></div>";
    document.body.appendChild(backdrop);

    const input = backdrop.querySelector("#quokka-pat-input");
    input.focus();
    backdrop.querySelector("#quokka-pat-cancel").addEventListener("click", () => backdrop.remove());
    backdrop.querySelector("#quokka-pat-save").addEventListener("click", () => {
      const token = input.value.trim();
      if (!token) return;
      localStorage.setItem(TOKEN_KEY, token);
      backdrop.remove();
      onSubmit(token);
    });
  }

  async function commitInlineChanges(targets, token) {
    const apiUrl = "https://api.github.com/repos/" + OWNER + "/" + REPO + "/contents/" + repoPath;
    showToast("GitHub에 변경사항을 저장하는 중...", 8000);

    const getRes = await fetch(apiUrl + "?ref=" + BRANCH, {
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json"
      }
    });

    if (getRes.status === 401 || getRes.status === 403) {
      localStorage.removeItem(TOKEN_KEY);
      showToast("GitHub 인증이 만료되었거나 권한이 부족합니다. 토큰을 다시 입력해 주세요.");
      return false;
    }
    if (!getRes.ok) {
      showToast("파일을 불러오지 못했습니다 (HTTP " + getRes.status + ").");
      return false;
    }

    const fileData = await getRes.json();
    const originalHtml = base64ToUtf8(fileData.content);
    const parser = new DOMParser();
    const doc = parser.parseFromString(originalHtml, "text/html");

    targets.forEach((t) => {
      const remoteNode = doc.querySelector(t.selector);
      if (remoteNode) {
        remoteNode.innerHTML = t.el.innerHTML;
      }
    });

    const updatedHtml = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: "콘텐츠 수정: " + repoPath + " (웹 인라인 편집)",
        content: utf8ToBase64(updatedHtml),
        sha: fileData.sha,
        branch: BRANCH
      })
    });

    if (!putRes.ok) {
      showToast("커밋에 실패했습니다 (HTTP " + putRes.status + ").");
      return false;
    }

    showToast("GitHub 커밋 완료! 약 30초 후 사이트에 반영됩니다.", 4500);
    return true;
  }

  function startInlineEditMode() {
    const targets = findEditableTargets();
    if (!targets.length) {
      window.open(githubEditUrl, "_blank", "noopener");
      return;
    }

    const originals = targets.map((t) => t.el.innerHTML);
    targets.forEach((t) => {
      t.el.setAttribute("contenteditable", "true");
      t.el.classList.add("quokka-editable-active");
    });

    const bar = document.createElement("div");
    bar.className = "quokka-edit-bar";
    bar.innerHTML =
      '<span class="quokka-edit-bar-label">✎ 편집 모드 (' + repoPath + ")</span>" +
      '<button type="button" class="quokka-bar-save">GitHub에 저장 &amp; 배포</button>' +
      '<button type="button" class="quokka-bar-cancel">취소</button>';
    document.body.appendChild(bar);

    function exitMode(restore) {
      targets.forEach((t, idx) => {
        t.el.removeAttribute("contenteditable");
        t.el.classList.remove("quokka-editable-active");
        if (restore) t.el.innerHTML = originals[idx];
      });
      bar.remove();
    }

    bar.querySelector(".quokka-bar-cancel").addEventListener("click", () => exitMode(true));
    bar.querySelector(".quokka-bar-save").addEventListener("click", async () => {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const runSave = async (tok) => {
        const ok = await commitInlineChanges(targets, tok);
        if (ok) exitMode(false);
      };
      if (savedToken) {
        await runSave(savedToken);
      } else {
        promptTokenModal(runSave);
      }
    });

    showToast("본문을 클릭해 바로 수정할 수 있습니다.");
  }

  // Mount Edit UI on detail pages (next to back-link) or index footer
  const backLink = document.querySelector(".back-link");
  if (backLink) {
    const row = document.createElement("div");
    row.className = "page-top-actions";
    backLink.parentNode.insertBefore(row, backLink);
    row.appendChild(backLink);

    const wrap = document.createElement("div");
    wrap.className = "quokka-edit-wrap";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quokka-edit-btn";
    btn.innerHTML = '<span aria-hidden="true">✎</span><span>Edit</span>';

    const popover = document.createElement("div");
    popover.className = "quokka-edit-popover";

    const ghLink = document.createElement("a");
    ghLink.className = "quokka-edit-option";
    ghLink.href = githubEditUrl;
    ghLink.target = "_blank";
    ghLink.rel = "noopener";
    ghLink.innerHTML = "<strong>GitHub 웹에서 수정 ↗</strong><span>기존 GitHub 로그인으로 소스 수정 후 즉시 커밋</span>";

    const inlineBtn = document.createElement("button");
    inlineBtn.type = "button";
    inlineBtn.className = "quokka-edit-option";
    inlineBtn.innerHTML = "<strong>페이지에서 바로 편집</strong><span>화면을 직접 고친 뒤 GitHub 토큰으로 자동 커밋</span>";
    inlineBtn.addEventListener("click", () => {
      popover.classList.remove("open");
      btn.classList.remove("open");
      startInlineEditMode();
    });

    popover.appendChild(ghLink);
    popover.appendChild(inlineBtn);

    if (localStorage.getItem(TOKEN_KEY)) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "quokka-edit-option";
      clearBtn.innerHTML = "<strong>저장된 GitHub 토큰 삭제</strong><span>현재 브라우저의 PAT 인증 해제</span>";
      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(TOKEN_KEY);
        popover.classList.remove("open");
        btn.classList.remove("open");
        clearBtn.remove();
        showToast("저장된 GitHub 토큰을 삭제했습니다.");
      });
      popover.appendChild(clearBtn);
    }

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !popover.classList.contains("open");
      popover.classList.toggle("open", willOpen);
      btn.classList.toggle("open", willOpen);
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        popover.classList.remove("open");
        btn.classList.remove("open");
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(popover);
    row.appendChild(wrap);
  } else {
    const footerLeft = document.querySelector(".footer-left");
    if (footerLeft) {
      const sep = document.createElement("span");
      sep.textContent = "·";
      const editLink = document.createElement("a");
      editLink.href = githubEditUrl;
      editLink.target = "_blank";
      editLink.rel = "noopener";
      editLink.textContent = "Edit on GitHub";
      footerLeft.appendChild(sep);
      footerLeft.appendChild(editLink);
    }
  }
}

/* =========================================================
   Giscus Comments (GitHub Discussions) — Posts & Playbooks
   ========================================================= */
const GISCUS_HEADINGS = {
  ko: "댓글 · 궁금한 점이나 의견을 남겨주세요",
  en: "Comments · Leave a question or thought",
  zh: "评论 · 欢迎留言交流"
};

function toGiscusLang(lang) {
  return lang === "zh" ? "zh-CN" : (lang === "en" ? "en" : "ko");
}

function syncGiscusLang(lang) {
  const safeLang = GISCUS_HEADINGS[lang] ? lang : "ko";
  const heading = document.querySelector(".giscus-heading");
  if (heading) {
    heading.textContent = GISCUS_HEADINGS[safeLang];
  }
  const iframe = document.querySelector("iframe.giscus-frame");
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { lang: toGiscusLang(safeLang) } } },
      "https://giscus.app"
    );
  }
}

function initGiscusComments() {
  const path = window.location.pathname || "";
  const isCommentable = /\/(posts|playbooks)\/[^/]+\.html$/i.test(path);
  if (!isCommentable) return;
  if (document.querySelector(".giscus-section")) return;

  const container = document.querySelector("article") || document.querySelector(".article-wrap");
  if (!container) return;

  const currentLang = localStorage.getItem("jisu_lang") || "ko";

  const section = document.createElement("section");
  section.className = "giscus-section";
  section.setAttribute("aria-label", "Comments");

  const heading = document.createElement("h2");
  heading.className = "giscus-heading";
  heading.textContent = GISCUS_HEADINGS[currentLang] || GISCUS_HEADINGS.ko;
  section.appendChild(heading);

  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.setAttribute("data-repo", "quo77a/quokka-log");
  script.setAttribute("data-repo-id", "R_kgDOWJoYNQ");
  script.setAttribute("data-category", "General");
  script.setAttribute("data-category-id", "DIC_kwDOWJoYNc4DOz56");
  script.setAttribute("data-mapping", "pathname");
  script.setAttribute("data-strict", "0");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "top");
  script.setAttribute("data-theme", "light");
  script.setAttribute("data-lang", toGiscusLang(currentLang));
  script.setAttribute("data-loading", "lazy");
  script.crossOrigin = "anonymous";
  script.async = true;

  section.appendChild(script);
  container.appendChild(section);
}
