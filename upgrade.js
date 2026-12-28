let activeCap = "";
function tryExt(el, base, hideSel) {
  const ex = [".png", ".jpeg", ".webp"], i = +(el.dataset.i || 0);
  if (i < ex.length) { el.dataset.i = i + 1; el.src = base + ex[i]; }
  else { const t = hideSel ? el.closest(hideSel) : el; if (t) t.style.display = "none"; }
}
function genCap() {
  const ch = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  activeCap = Array.from({ length: 5 }, () => ch[Math.floor(Math.random() * ch.length)]).join("");
  const el = document.getElementById("capDisp"), inp = document.getElementById("capInput");
  if (el) el.textContent = activeCap;
  if (inp) inp.value = "";
}
function stepHero(dir) {
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  if (!dots.length) return;
  const cur = dots.findIndex((d) => d.classList.contains("active"));
  dots[(cur + dir + dots.length) % dots.length].click();
}
function loadHub(fromQr) {
  document.getElementById("hName").textContent = student.name;
  document.getElementById("hRoll").textContent = student.rollNo;
  document.getElementById("hEnroll").textContent = student.enrollNo;
  document.getElementById("hCourse").textContent = student.course + " - " + student.branch;
  document.getElementById("hCgpa").textContent = student.cgpa + " (" + student.percent + ")";
  document.getElementById("qrVBadge")?.classList.toggle("hidden", !fromQr);
  showView("resultHubView");
}
getQrUrl = function () {
  const link = window.location.origin + "/?verify=" + encodeURIComponent(student.rollNo);
  return "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(link);
};
openSearch = function () { document.getElementById("searchErr").textContent = ""; genCap(); showView("resultSearchView"); };
searchResult = function () {
  const val = document.getElementById("rollInput").value.trim().toUpperCase();
  const cap = (document.getElementById("capInput")?.value || "").trim().toUpperCase();
  const err = document.getElementById("searchErr");
  if (!val) { err.textContent = "Please enter Roll Number."; return; }
  if (cap !== activeCap) { err.textContent = "Invalid Security Captcha. Please try again."; genCap(); return; }
  if (val !== student.rollNo && val !== student.enrollNo) { err.textContent = "Record not found. Please check Roll Number."; return; }
  err.textContent = "";
  loadHub(false);
};

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.nav-res-btn,.hero-btns{display:none!important}.nav-logo{max-width:82%!important;height:44px!important}.top-bar{justify-content:space-between;padding:7px 14px;font-size:12px}.tb-ic{display:flex;gap:14px;align-items:center}.tb-ic span{cursor:pointer;font-weight:700;color:#e2e8f0}.live-mq{background:#091738;color:#fde68a;font-size:11.5px;padding:6px 0;overflow:hidden;white-space:nowrap;border-bottom:2px solid #f59e0b;cursor:pointer}.live-mq span{display:inline-block;padding-left:100%;animation:mqRun 22s linear infinite;font-weight:600}@keyframes mqRun{0%{transform:translateX(0)}100%{transform:translateX(-100%)}}.hero{position:relative;padding:0!important;min-height:245px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;overflow:hidden;background:#0d2152!important}.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:0}.hero-sh{position:absolute;inset:0;background:linear-gradient(to top,rgba(10,24,58,.92) 8%,rgba(10,24,58,.30) 55%,rgba(10,24,58,.12) 100%);z-index:1;pointer-events:none}.hero>*:not(.hero-bg):not(.hero-sh):not(.s-arr){position:relative;z-index:2}.hero-tag{font-size:9.5px!important;padding:3px 10px!important;margin:14px 8px 6px!important;white-space:nowrap}.hero h1{font-size:19px!important;padding:0 36px;margin-bottom:4px!important;text-shadow:0 2px 6px rgba(0,0,0,.7)}.hero p{font-size:11.5px!important;padding:0 34px;margin-bottom:8px!important;text-shadow:0 1px 4px rgba(0,0,0,.75)}.hero-dots{margin:0 0 12px!important}.s-arr{position:absolute;top:50%;transform:translateY(-50%);z-index:3;background:rgba(0,0,0,.42);color:#fff;border:none;width:28px;height:28px;border-radius:50%;font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}.s-arr.prev{left:8px}.s-arr.next{right:8px}.feat-card{min-height:185px!important;padding:0!important}.feat-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}.feat-ncc .feat-img{object-position:top center}.feat-act .feat-img{object-position:bottom center}.feat-badge{z-index:2}.feat-card h3{position:relative;z-index:2;width:100%;border-radius:0!important;padding:10px 14px!important;background:rgba(15,23,42,.75)!important;margin:0!important}.bus-ban{margin-bottom:22px;border-radius:8px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.14);position:relative;cursor:pointer}.bus-ban img{width:100%;height:190px;object-fit:cover;display:block}.bus-cap{position:absolute;bottom:0;left:0;right:0;background:rgba(19,44,102,.84);color:#fff;padding:8px 14px;font-size:12.5px;font-weight:700}.up-btn{position:fixed;right:14px;bottom:18px;width:40px;height:40px;border-radius:6px;background:#f59e0b;color:#fff;border:none;font-size:18px;font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.32);cursor:pointer;z-index:35;display:none}.cap-row{display:flex;gap:8px;align-items:center;margin-bottom:10px}.cap-code{background:repeating-linear-gradient(45deg,#e2e8f0,#e2e8f0 6px,#cbd5e1 6px,#cbd5e1 12px);color:#132c66;font-family:monospace;font-size:20px;font-weight:900;letter-spacing:4px;padding:8px 16px;border-radius:6px;border:1.5px solid #94a3b8;user-select:none;font-style:italic}.cap-ref{background:#f1f5f9;border:1px solid #cbd5e1;color:#132c66;padding:9px 12px;border-radius:6px;font-size:16px;font-weight:800;cursor:pointer}.qr-vb{background:#ecfdf5;border:1.5px solid #10b981;color:#065f46;padding:9px 12px;border-radius:6px;font-size:12px;font-weight:800;margin-bottom:12px;text-align:center}`;
  document.head.appendChild(st);

  const tb = document.querySelector(".top-bar");
  if (tb) tb.innerHTML = `<div class="tb-ic"><span onclick="openInfoPage('PROFILE')">&#9742;</span><span onclick="openInfoPage('ENQUIRE')">&#9993;</span><span onclick="openSearch()">&#128269;</span></div><div class="tb-ic"><span onclick="openInfoPage('ABOUT US')">f</span><span onclick="openInfoPage('ABOUT US')">&#120143;</span><span onclick="openInfoPage('CAMPUS LIFE')">in</span><span onclick="openInfoPage('GALLERY')">&#9654;</span></div>`;

  const hv = document.getElementById("homeView");
  if (hv) {
    const mq = document.createElement("div");
    mq.className = "live-mq";
    mq.onclick = () => openSearch();
    mq.innerHTML = `<span>&#9733; Even Semester &amp; B.Tech Final Examination Results 2025-26 Declared — Click here to Verify via Roll Number &nbsp;&nbsp;|&nbsp;&nbsp; &#9733; NAAC 'A' Grade Accredited University — Admissions Open 2026-27 &nbsp;&nbsp;|&nbsp;&nbsp; &#9733; Ph.D. Result 2026-27 Live Now</span>`;
    hv.insertBefore(mq, hv.firstChild);
  }

  const hero = document.querySelector(".hero");
  if (hero) {
    const tag = hero.querySelector(".hero-tag");
    if (tag) tag.textContent = "UP GOVT. ACT NO. 24 OF 2010 · NAAC 'A' GRADE";
    hero.insertAdjacentHTML("afterbegin", `<img src="campus.jpg" class="hero-bg" alt="IFTM Campus" onerror="tryExt(this,'campus')"/><div class="hero-sh"></div>`);
    hero.insertAdjacentHTML("beforeend", `<button class="s-arr prev" onclick="stepHero(-1)">&#8249;</button><button class="s-arr next" onclick="stepHero(1)">&#8250;</button>`);
  }

  const addCardImg = (sel, base) => {
    const c = document.querySelector(sel);
    if (!c) return;
    c.insertAdjacentHTML("afterbegin", `<img src="${base}.jpg" class="feat-img" alt="" onerror="tryExt(this,'${base}')"/>`);
    c.insertAdjacentHTML("beforeend", `<button class="s-arr prev" type="button">&#8249;</button><button class="s-arr next" type="button">&#8250;</button>`);
  };
  addCardImg(".feat-act", "activities");
  addCardImg(".feat-ncc", "ncc");

  const lg = document.querySelector(".leader-grid");
  if (lg) {
    const bus = document.createElement("div");
    bus.className = "bus-ban";
    bus.onclick = () => openInfoPage("CAMPUS LIFE");
    bus.innerHTML = `<img src="buses.jpg" alt="IFTM University Buses" onerror="tryExt(this,'buses','.bus-ban')"/><div class="bus-cap">IFTM University Transport — Fleet of 40+ Buses</div>`;
    lg.parentNode.insertBefore(bus, lg.nextSibling);
  }

  const up = document.createElement("button");
  up.className = "up-btn no-print"; up.innerHTML = "&#9650;";
  up.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(up);
  window.addEventListener("scroll", () => { up.style.display = window.scrollY > 240 ? "block" : "none"; });

  const sb = document.querySelector("#resultSearchView .box-body"), sBtn = sb?.querySelector(".btn-navy");
  if (sb && sBtn) {
    const cw = document.createElement("div");
    cw.innerHTML = `<label class="inp-lbl">Security Verification Code *</label><div class="cap-row"><div id="capDisp" class="cap-code"></div><button type="button" class="cap-ref" onclick="genCap()">&#8635;</button></div><input type="text" id="capInput" class="inp-txt" placeholder="Enter code shown above" onkeydown="if(event.key==='Enter') searchResult()"/>`;
    sb.insertBefore(cw, sBtn);
    genCap();
  }
  const hb = document.querySelector("#resultHubView .box-body");
  if (hb) hb.insertAdjacentHTML("afterbegin", `<div id="qrVBadge" class="qr-vb hidden">&#10004; QR CODE VERIFIED — OFFICIAL IFTM UNIVERSITY RECORD</div>`);

  const vp = new URLSearchParams(window.location.search).get("verify");
  if (vp && (vp.toUpperCase() === student.rollNo || vp.toUpperCase() === student.enrollNo)) loadHub(true);
});const _oldBc = drawBarcode;
drawBarcode = function (svgId, text) {
  _oldBc(svgId, text);
  const s = document.getElementById(svgId);
  if (s) s.setAttribute("preserveAspectRatio", "none");
};

window.addEventListener("DOMContentLoaded", () => {
  const fix = document.createElement("style");
  fix.textContent = `*{ -webkit-print-color-adjust:exact!important; print-color-adjust:exact!important; }
  .doc-banner{ position:relative!important; overflow:hidden!important; }
  .ban-bg{ position:absolute; inset:0; width:100%; height:100%; z-index:0; }
  .doc-banner>*:not(.ban-bg){ position:relative; z-index:1; }
  .bc-wrap svg{ width:235px!important; height:42px!important; }
  .deg-body{ font-size:14.5px!important; line-height:1.82!important; margin:12px 18px 16px!important; }
  .sign-svg{ width:145px!important; height:42px!important; }`;
  document.head.appendChild(fix);

  document.querySelectorAll(".doc-banner").forEach((b) => {
    b.insertAdjacentHTML("afterbegin", `<svg class="ban-bg" viewBox="0 0 800 100" preserveAspectRatio="none"><rect width="800" height="100" fill="#132c66"/></svg>`);
  });

  const sigs = [
    "M18 35 C22 10,34 8,28 32 C25 40,38 22,44 28 C48 32,54 18,60 28 C64 34,70 22,76 28 C82 32,92 12,88 30 C86 38,102 22,114 26 C126 30,142 22,158 24 M30 42 Q85 37 146 40",
    "M22 36 L30 12 C38 10,44 18,32 24 L42 34 C48 24,56 22,60 30 C64 34,72 20,78 28 C84 34,96 16,102 28 C108 32,122 24,148 26 M26 42 Q80 38 136 40",
    "M16 18 C22 38,28 38,36 14 C34 28,44 34,52 24 C58 18,62 32,70 26 C78 20,86 10,82 32 C80 38,96 22,106 28 C118 32,134 22,156 25 M24 41 C65 37,110 38,152 36"
  ];
  document.querySelectorAll(".sign-svg").forEach((el, i) => {
    el.setAttribute("viewBox", "0 0 180 48");
    el.innerHTML = `<path d="${sigs[i % 3]}" stroke="#132c66" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
});

