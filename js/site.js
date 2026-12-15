/* 공통 헤더·푸터·하단 바를 모든 페이지에 넣습니다. data.js 다음에 불러오세요. */
(function () {
  const C = window.CIAO;
  const page = location.pathname.split("/").pop() || "index.html";

  const menu = [
    { label: "홈", href: "index.html" },
    { label: "개통방법", children: [
      { label: "셀프개통", href: "selfopen.html" },
      { label: "네이버 인증서 개통", href: "selfopen.html#naver" },
      { label: "eSIM 개통", href: "esim.html" },
      { label: "외국인·방문개통", href: "selfopen.html#visit" },
      { label: "번호이동 ARS 번호", href: "ars.html" },
      { label: "개통이 안 될 때", href: "trouble.html" }
    ]},
    { label: "유심·요금제", children: [
      { label: "전체 요금제", href: "plans.html" },
      { label: "요금제 찾기", href: "index.html#finder" },
      { label: "첫 달 비용 계산", href: "index.html#calc" },
      { label: "유심 구매처", href: "usim.html" }
    ]},
    { label: "고객지원", children: [
      { label: "자주 묻는 질문", href: "faq.html" },
      { label: "카톡 상담", href: C.kakao, ext: true },
      { label: "전화 상담 " + C.phone, href: "tel:" + C.phone }
    ]},
    { label: "블로그", href: "blog.html" }
  ];

  const link = (m) => `<a href="${m.href}"${m.ext ? ' target="_blank" rel="noopener"' : ""}>${m.label}</a>`;
  const isActive = (m) => (m.href && m.href.split("#")[0] === page) ||
    (m.children || []).some((c) => c.href.split("#")[0] === page && page !== "index.html");

  const nav = menu.map((m) => m.children
    ? `<div class="nav-item${isActive(m) ? " active" : ""}"><button type="button">${m.label} ▾</button>
         <div class="dropdown">${m.children.map(link).join("")}</div></div>`
    : `<div class="nav-item${isActive(m) ? " active" : ""}">${link(m)}</div>`).join("");

  const header = `
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="index.html"><img src="img/logo-icon-128.png" alt="" width="40" height="40"><em>차오<span>모바일</span></em></a>
      <button class="menu-toggle" aria-label="메뉴 열기" aria-expanded="false">☰</button>
      <nav class="nav" id="nav">${nav}
        <a class="btn btn-kakao btn-sm" href="${C.kakao}" target="_blank" rel="noopener">카톡 상담</a>
      </nav>
    </div>
  </header>`;

  const b = C.biz;
  const footer = `
  <footer class="site-footer">
    <div class="container">
      <a class="logo" href="index.html"><img src="img/logo-icon-128.png" alt="" width="40" height="40"><em>차오모바일</em></a>
      <div class="footer-info">
        ${[["상호", b.name], ["대표", b.ceo], ["사업자등록번호", b.regNo], ["주소", b.address],
           ["상담", C.phone], ["이메일", b.email], ["운영시간", C.hours]]
          .filter(([, v]) => v).map(([k, v]) => `<span>${k} ${v}</span>`).join("")}
      </div>
      <div class="footer-links">
        <a href="${C.officialInfo}" target="_blank" rel="noopener">이용약관·개인정보처리방침(앤텔레콤)</a>
        <a href="${C.msafer}" target="_blank" rel="noopener">명의도용방지서비스</a>
        <a href="faq.html">자주 묻는 질문</a>
      </div>
      <div>앤텔레콤 선불 개통 대리점 · © ${new Date().getFullYear()} 차오모바일. All rights reserved.</div>
    </div>
  </footer>
  <div class="bottom-bar">
    <a href="${C.openUrl}" target="_blank" rel="noopener">즉시개통<small>셀프 개통하기</small></a>
    <a href="${C.kakao}" target="_blank" rel="noopener">카톡 상담<small>바로 답변</small></a>
    <a href="plans.html">요금제<small>전체 보기</small></a>
  </div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  const toggle = document.querySelector(".menu-toggle");
  const navEl = document.getElementById("nav");
  toggle.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
  });
  navEl.addEventListener("click", (e) => { if (e.target.tagName === "A") navEl.classList.remove("open"); });

  // data-ciao="phone|tabletNo|..." 요소에 값 채우기, data-href="kakao|openUrl|tel"
  document.querySelectorAll("[data-ciao]").forEach((el) => { el.textContent = C[el.dataset.ciao]; });
  document.querySelectorAll("[data-href]").forEach((el) => {
    const k = el.dataset.href;
    el.href = k === "tel" ? "tel:" + C.phone : C[k];
    if (k !== "tel") { el.target = "_blank"; el.rel = "noopener"; }
  });

  window.won = (n) => n.toLocaleString("ko-KR") + "원";
  window.postCard = (p) => `
    <a class="card post-card" href="blog-post.html?id=${p.id}">
      <div class="post-thumb">${p.thumb ? `<img src="${p.thumb}" alt="${p.title}" loading="lazy">` : p.category}</div>
      <div class="post-body">
        <div class="post-meta"><span class="tag">${p.category}</span><span>${p.date.replace(/-/g, ".")}</span></div>
        <h3>${p.title}</h3><p>${p.summary}</p><span class="more">자세히 보기 →</span>
      </div>
    </a>`;
})();
