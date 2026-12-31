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
  st.textContent = `body.res-mode{background:#fff!important}body.res-mode .top-bar,body.res-mode .up-btn{display:none!important}
  body.res-mode .navbar{background:#122d69!important;justify-content:flex-start!important;gap:18px;padding:10px 18px!important;height:auto!important;min-height:74px}
  body.res-mode .nav-logo{height:58px!important;max-width:74%!important;width:auto!important}
  body.res-mode .burger-btn{font-size:28px!important;color:#fff!important;background:transparent!important;border:none!important;padding:4px 8px!important}
  #resultSearchView{margin:0!important;padding:0!important;max-width:100%!important;background:#fff;display:block}
  #resultSearchView.hidden{display:none!important}
  .rf-ban{width:100%;height:300px;overflow:hidden;background:#1e293b}.rf-ban img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
  .rf-box{max-width:960px;margin:24px auto 40px;padding:24px 20px 70px;background:#fff;border:1px solid #f1f5f9;box-shadow:0 1px 4px rgba(0,0,0,.04)}
  .rf-title{text-align:center;color:#1b5299;font-size:25px;font-weight:700;margin:0 0 28px;font-family:Arial,sans-serif}
  .rf-grid{max-width:560px;margin:0 auto;display:grid;grid-template-columns:190px 1fr;gap:14px 16px;align-items:center}
  .rf-lbl{font-size:13.5px;font-weight:700;color:#111;font-family:Arial,sans-serif}.rf-lbl span{color:#dc2626}
  .rf-inp{width:100%;height:32px;padding:4px 8px;border:1px solid #767676;border-radius:2px;font-size:13.5px;color:#111;background:#fff;box-sizing:border-box}
  .rf-act{grid-column:2;text-align:right;margin-top:2px}.rf-btn{background:#efefef;color:#111;border:1px solid #767676;border-radius:3px;padding:4px 12px;font-size:13px;cursor:pointer}
  .rf-err{grid-column:1/-1;color:#dc2626;font-size:13px;font-weight:600;text-align:center;min-height:18px}
  .rf-hr{max-width:960px;margin:0 auto 24px;border:none;border-top:2px solid #cbd5e1}
  .rf-foot-wrap{background:#2a2a2a;color:#cbd5e1;padding:34px 20px 18px;font-family:Arial,sans-serif}
  .rf-fgrid{max-width:960px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
  .rf-foot-wrap h4{color:#777;font-size:16px;font-weight:500;margin:0 0 12px}
  .rf-foot-wrap ul{list-style:none;padding:0;margin:0}.rf-foot-wrap li{font-size:12px;color:#d1d5db;line-height:2.1;cursor:pointer}
  .rf-foot-wrap li:hover{color:#f59e0b}
  .rf-fbot{max-width:960px;margin:28px auto 0;display:grid;grid-template-columns:1fr 2fr;gap:24px;align-items:start}
  .rf-map{width:100%;max-width:340px;height:155px;border:none;border-radius:3px;display:block}
  .rf-copy{background:#222;color:#d1d5db;text-align:center;padding:12px;font-size:12.5px;border-top:1px solid #3a3a3a}
  .rf-copy span{color:#f59e0b}
  .rf-up{position:fixed;right:14px;bottom:14px;width:38px;height:38px;border-radius:5px;background:#f59e0b;color:#fff;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:40}
  @media(max-width:640px){.rf-ban{height:190px}.rf-grid{grid-template-columns:125px 1fr;gap:12px 8px}.rf-fgrid,.rf-fbot{grid-template-columns:1fr}}`;
  document.head.appendChild(st);

  const rv = document.getElementById("resultSearchView");
  if (rv) {
    const opts = iftmSessions.map((s) => `<option value="${s}"${s === "2025-26 Even Sem" ? " selected" : ""}>${s}</option>`).join("");
    rv.innerHTML = `<div class="rf-ban"><img src="campus.jpg" alt="IFTM University Campus"/></div>
      <div class="rf-box"><h2 class="rf-title">Result</h2><div class="rf-grid">
        <label class="rf-lbl" for="rollInput">Roll No:<span>*</span></label><input type="text" id="rollInput" class="rf-inp" autocomplete="off" onkeydown="if(event.key==='Enter')searchResult()"/>
        <label class="rf-lbl" for="regInput">Registration No:<span>*</span></label><input type="text" id="regInput" class="rf-inp" autocomplete="off" onkeydown="if(event.key==='Enter')searchResult()"/>
        <label class="rf-lbl" for="dobInput">Date of Birth:<span>*</span></label><input type="date" id="dobInput" class="rf-inp" value=""/>
        <label class="rf-lbl" for="sessInput">Session:</label><select id="sessInput" class="rf-inp">${opts}</select>
        <div class="rf-act"><button type="button" class="rf-btn" onclick="searchResult()">Submit</button></div>
        <div id="searchErr" class="rf-err"></div></div></div>
      <hr class="rf-hr"/>
      <div class="rf-foot-wrap"><div class="rf-fgrid">
        <div class="ft-col"><h4>Quick Links</h4><ul><li>Swayam Portal</li><li>Swayam FAQ</li><li>Swayam Prabha</li><li>NPTEL</li><li>NEPTEL FAQ</li><li>E-Pathshala</li><li>NAD</li><li>NAI Depository</li><li>NIRF</li><li>NCTE</li><li>UGC e-Samadhan Portal</li><li>Sitemap</li></ul></div>
        <div class="ft-col"><h4>More Links</h4><ul><li>MOUs &amp; Collaboration</li><li>Newsletter</li><li>Print Media</li><li>Policies &amp; SOPs</li><li>UGC Proforma</li><li>Public Self Disclosure</li><li>Conferences/ Seminars/ FDP/ Symposia/ Webinars</li><li>Co-Curricular Activities</li><li>Extra Curricular Activities</li><li>Anti-Ragging Committee &amp; Squad</li></ul></div>
        <div class="ft-col"><h4>Microsites</h4><ul><li>IFTM University Alumni Association</li><li>National Cadet Corps</li><li>National Service Scheme</li><li>Unnat Bharat Abhiyan</li><li>IFTM Business Incubation Foundation</li><li>Admission Guidelines for Foreign Students</li></ul></div>
      </div><div class="rf-fbot">
        <div><h4>Visitor Count</h4><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">001446181</div><div style="font-size:12px;color:#e5e7eb">Website Updated on: 01-10-2026 @ 4:00 PM</div></div>
        <div><h4>Google Map Location</h4><iframe class="rf-map" loading="lazy" src="https://maps.google.com/maps?q=IFTM+University+Moradabad&t=&z=14&ie=UTF8&iwloc=&output=embed"></iframe></div>
      </div></div>
      <div class="rf-copy">&copy; All rights reserved 2021-22 <span>IFTM University</span></div>
      <button type="button" class="rf-up no-print" onclick="window.scrollTo({top:0,behavior:'smooth'})">&#9650;</button>`;
  }
  const p = new URLSearchParams(window.location.search);
  if (p.get("view") === "result" || p.get("verify")) openSearch();
});
