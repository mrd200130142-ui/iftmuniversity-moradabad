window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `#sideDrawer{background:linear-gradient(128deg,#16326e 0%,#16326e 56%,#0b1a40 56%,#0b1a40 100%)!important;padding:0!important;overflow-y:auto!important}
  .drawer-close{background:#0b1a40!important;border-bottom:1px solid rgba(255,255,255,.14)!important;position:sticky;top:0;z-index:5}
  .drawer-list{padding:6px 0 28px!important;margin:0!important;list-style:none!important}
  .drawer-list>li{border:none!important;padding:0!important;background:transparent!important}
  .m-item{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;color:#fff;font-size:15px;font-weight:500;letter-spacing:.3px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.06)}
  .m-item:active{background:rgba(255,255,255,.08)}
  .acc-box.open .m-item{background:linear-gradient(90deg,#1d4f8a,#3b8bb8);font-weight:600}
  .acc-arr{font-size:11px;transition:transform .2s;opacity:.85}.acc-box.open .acc-arr{transform:rotate(180deg)}
  .acc-panel{display:none;background:linear-gradient(180deg,#c4f7ff 0%,#e9fbff 52%,#ffe5ed 100%);padding:14px 16px 18px}
  .acc-box.open .acc-panel{display:block}
  .acc-pill{background:#2382e6;color:#fff;text-align:center;font-size:14.5px;font-weight:500;padding:8px 12px;border-radius:6px;margin:10px 0 10px}
  .acc-pill:first-child{margin-top:2px}
  .acc-link{display:block;color:#111;font-size:14px;padding:7px 4px;cursor:pointer;border-radius:4px}
  .acc-link:active{background:rgba(35,130,230,.14)}`;
  document.head.appendChild(st);

  const admGroups = [
    { h: "Programmes", items: ["Programmes @ Glance", "Diploma Programmes", "UG Programmes", "PG Programmes", "Doctoral Programme"] },
    { h: "Admissions", items: ["How to Apply", "Fee & Payment", "Loan Facility", "Registration Form", "Admission Form", "Admission Guidelines for Foreign Students"] },
    { h: "Scholarship", items: ["Scholarship Scheme", "Scholarship Form", "Documents Checklist", "University Scholarship Form"] }
  ];
  const examGroups = [
    { h: "Examinations", items: ["Examination System", "Examination Ordinance", "Rules and Regulations", "Result", "Examination Form", "Examination Schedule", "Scrutiny For 2025-26 Even Semester", "Special Carryover Exam Form", "Back Form", "EX Form", "PDC & Migration Format"] },
    { h: "Examination Calendar", items: ["Even Semester 2025-26", "Odd Semester 2025-26.", "Even Semester 2024-25.", "Odd Semester 2024-25", "Even Semester 2023-24", "Odd Semester 2023-24", "Even Semester 2022-23", "Odd Semester 2022-23", "Examination Calendar 2017-2022"] }
  ];

  const buildAcc = (id, title, groups) => `<li class="acc-box" id="${id}">
    <div class="m-item" data-acc="${id}"><span>${title}</span><span class="acc-arr">&#9662;</span></div>
    <div class="acc-panel">${groups.map((g) => `<div class="acc-pill">${g.h}</div>` + g.items.map((x) => `<div class="acc-link" data-key="${x.replace(/"/g, "&quot;")}">${x}</div>`).join("")).join("")}</div>
  </li>`;

  const ul = document.querySelector("#sideDrawer .drawer-list");
  if (!ul) return;
  const simple = (k) => `<li><div class="m-item" data-key="${k}">${k}</div></li>`;
  ul.innerHTML = [
    simple("ABOUT US"),
    simple("ACADEMICS"),
    buildAcc("accAdm", "ADMISSIONS", admGroups),
    buildAcc("accExam", "EXAMINATION", examGroups),
    simple("CAMPUS LIFE"),
    simple("RESEARCH"),
    simple("TRAINING & PLACEMENTS"),
    simple("GALLERY"),
    simple("ONLINE FEE"),
    simple("ERP LOGIN"),
    simple("LIBRARY"),
    simple("CAREER"),
    simple("ENQUIRE"),
    simple("IQAC"),
    simple("GRIEVANCE"),
    simple("FEEDBACK"),
    simple("PROFILE")
  ].join("");

  ul.addEventListener("click", (e) => {
    const accBtn = e.target.closest("[data-acc]");
    if (accBtn) {
      const id = accBtn.dataset.acc;
      ul.querySelectorAll(".acc-box").forEach((b) => b.classList.toggle("open", b.id === id ? !b.classList.contains("open") : false));
      return;
    }
    const item = e.target.closest("[data-key]");
    if (!item) return;
    const key = item.dataset.key;
    if (key === "Result") openSearch();
    else openInfoPage(key);
  });
});
