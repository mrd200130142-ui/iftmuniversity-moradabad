const iftmSessions = [
  "2022-23 Odd Sem", "2022-23 EX Odd Sem Result", "2022-23 Odd Sem (Carry Over)",
  "2022-23 Even Sem", "Ph.D. Course Work", "2022-23 EX Even Sem Result",
  "2022-23 Even Sem (Carry Over)", "2022-23 Even Sem (Special Carry Over)",
  "2023-24 Odd Sem", "2023-24 Odd Sem (Carry Over)", "2023-24 EX Odd Sem Result",
  "2023-24 Even Sem", "2023-24 EX Even Sem Result", "2023-24 Even Sem (Carry Over)",
  "2023-24 Even Sem (Special Carry Over)", "2024-25 Odd Sem", "2024-25 EX Odd Sem Result",
  "2024-25 Odd Sem (Carry Over)", "2024-25 Even Sem", "2024-25 EX Even Sem Result",
  "2024-25 Even Sem (Carry Over)", "2024-25 Even Sem (Special Carry Over)",
  "Ph.D. Course Work", "2025-26 Odd Sem", "2025-26 EX Odd Sem Result",
  "2025-26 Odd Sem (Carry Over)", "2025-26 Even Sem", "2025-26 Even Sem (Carry Over)",
  "2025-26 EX Even Sem Result", "Ph.D. Course Work",
  "2025-26 Even Sem (Special Carry Over)", "2025-26 Even Sem (Special Drive)"
];

const sessionMap = {
  "2022-23 Odd Sem": 0, "2022-23 Even Sem": 1, "2023-24 Odd Sem": 2, "2023-24 Even Sem": 3,
  "2024-25 Odd Sem": 4, "2024-25 Even Sem": 5, "2025-26 Odd Sem": 6, "2025-26 Even Sem": 7
};

const _origShowView = showView;
showView = function (id) {
  _origShowView(id);
  document.body.classList.toggle("res-mode", id === "resultSearchView");
};

getQrUrl = function () {
  return "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(window.location.origin + "/?view=result");
};

openSearch = function () {
  const err = document.getElementById("searchErr");
  if (err) err.textContent = "";
  showView("resultSearchView");
};

function fillHubSilently() {
  const s = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  s("hName", student.name); s("hRoll", student.rollNo); s("hEnroll", student.enrollNo);
  s("hCourse", student.course + " - " + student.branch);
  s("hCgpa", student.cgpa + " (" + student.percent + ")");
  document.getElementById("qrVBadge")?.classList.add("hidden");
}

searchResult = function () {
  const roll = (document.getElementById("rollInput")?.value || "").trim().toUpperCase();
  const reg = (document.getElementById("regInput")?.value || "").trim().toUpperCase();
  const dob = document.getElementById("dobInput")?.value || "";
  const sess = document.getElementById("sessInput")?.value || "";
  const err = document.getElementById("searchErr");
  const expDob = student.dob.split("/").reverse().join("-");
  if (!roll || !reg || !dob) { err.textContent = "Please fill all required (*) fields."; return; }
  if (roll !== student.rollNo || reg !== student.enrollNo || dob !== expDob) {
    err.textContent = "Record not found. Check Roll No, Registration No and Date of Birth."; return;
  }
  if (!Object.prototype.hasOwnProperty.call(sessionMap, sess)) {
    err.textContent = "No result found for selected Session."; return;
  }
  err.textContent = "";
  fillHubSilently();
  if (typeof openSemester === "function") openSemester(sessionMap[sess]);
  else showView("resultHubView");
};

window.addEventListener("DOMContentLoaded", () => {
  if (typeof openSemester === "function") {
    const _oldSem = openSemester;
    openSemester = function (idx) {
      _oldSem(idx);
      const yr = (typeof semDates !== "undefined" && semDates[idx]) ? semDates[idx].slice(-4) : "2026";
      const el = document.getElementById("sNo");
      if (el) el.textContent = `IFTM/SEM0${idx + 1}/${yr}/${student.rollNo.slice(-4)}`;
    };
  }
  const st = document.createElement("style");
  st.textContent = `body.res-mode{background:#fff!important}body.res-mode .top-bar,body.res-mode footer,body.res-mode .site-footer{display:none!important}
  #resultSearchView{margin:0!important;padding:0!important;max-width:100%!important;min-height:calc(100vh - 66px);background:#fff;display:flex;flex-direction:column;justify-content:space-between}
  #resultSearchView.hidden{display:none!important}.rf-wrap{width:100%;max-width:620px;margin:46px auto 40px;padding:0 18px}
  .rf-grid{display:grid;grid-template-columns:165px 1fr;gap:16px 14px;align-items:center}
  .rf-lbl{font-size:15px;font-weight:700;color:#111;font-family:Arial,sans-serif}.rf-lbl span{color:#dc2626}
  .rf-inp{width:100%;height:34px;padding:4px 8px;border:1px solid #767676;border-radius:3px;font-size:14px;color:#111;background:#fff;box-sizing:border-box}
  .rf-act{grid-column:2;text-align:right;margin-top:2px}.rf-btn{background:#efefef;color:#111;border:1px solid #767676;border-radius:3px;padding:5px 14px;font-size:14px;cursor:pointer}
  .rf-err{grid-column:1/-1;color:#dc2626;font-size:13px;font-weight:600;text-align:center;min-height:18px}
  .rf-foot{background:#222;color:#e5e7eb;text-align:center;padding:15px 12px;font-size:14px}.rf-foot span{color:#f59e0b}
  .rf-up{position:fixed;right:14px;bottom:14px;width:40px;height:40px;border-radius:6px;background:#f59e0b;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:40}
  @media(max-width:520px){.rf-wrap{margin:28px auto}.rf-grid{grid-template-columns:130px 1fr;gap:14px 8px}.rf-lbl{font-size:13.5px}}`;
  document.head.appendChild(st);

  const rv = document.getElementById("resultSearchView");
  if (rv) {
    const today = new Date().toISOString().slice(0, 10);
    const opts = iftmSessions.map((s) => `<option value="${s}"${s === "2025-26 Even Sem" ? " selected" : ""}>${s}</option>`).join("");
    rv.innerHTML = `<div class="rf-wrap"><div class="rf-grid">
      <label class="rf-lbl" for="rollInput">Roll No:<span>*</span></label><input type="text" id="rollInput" class="rf-inp" autocomplete="off" onkeydown="if(event.key==='Enter')searchResult()"/>
      <label class="rf-lbl" for="regInput">Registration No:<span>*</span></label><input type="text" id="regInput" class="rf-inp" autocomplete="off" onkeydown="if(event.key==='Enter')searchResult()"/>
      <label class="rf-lbl" for="dobInput">Date of Birth:<span>*</span></label><input type="date" id="dobInput" class="rf-inp" value="${today}"/>
      <label class="rf-lbl" for="sessInput">Session:</label><select id="sessInput" class="rf-inp">${opts}</select>
      <div class="rf-act"><button type="button" class="rf-btn" onclick="searchResult()">Submit</button></div>
      <div id="searchErr" class="rf-err"></div></div></div>
      <div class="rf-foot">&copy; All rights reserved 2021-22 <span>IFTM University</span></div>
      <button type="button" class="rf-up no-print" onclick="window.scrollTo({top:0,behavior:'smooth'})">&#9650;</button>`;
  }
  const p = new URLSearchParams(window.location.search);
  if (p.get("view") === "result" || p.get("verify")) openSearch();
});
