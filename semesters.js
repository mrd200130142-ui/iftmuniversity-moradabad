const semDates = ["18 Feb 2023","24 Jul 2023","16 Feb 2024","22 Jul 2024","19 Feb 2025","25 Jul 2025","17 Feb 2026","20 Jul 2026"];
const semSubjects = [
  [["BMA101","Engineering Mathematics-I",3,24,52],["BPH101","Engineering Physics",3,23,51],["BME101","Fundamentals of Mechanical Engg.",3,25,54],["BEE101","Basic Electrical Engineering",3,22,49],["BCS101","Programming for Problem Solving",2,23,50],["BHU101","Technical Communication",2,24,51],["BPH151","Engineering Physics Lab",1,40,39],["BME151","Engineering Graphics & CAD Lab",1,41,40],["BWS151","Workshop Practice",1,40,38],["BGP101","General Proficiency-I",1,79,0]],
  [["BMA201","Engineering Mathematics-II",3,24,53],["BCH201","Engineering Chemistry",3,23,52],["BME201","Engineering Mechanics",3,26,55],["BEC201","Basic Electronics Engineering",3,23,50],["BHU201","Environment & Ecology",2,24,53],["BME202","Material Science & Metallurgy",2,25,52],["BCH251","Engineering Chemistry Lab",1,40,39],["BME251","Engineering Mechanics Lab",1,41,40],["BCS251","Computer Programming Lab",1,40,38],["BGP201","General Proficiency-II",1,80,0]],
  [["BMA301","Engineering Mathematics-III",3,22,49],["BME301","Engineering Thermodynamics",3,24,51],["BME302","Fluid Mechanics & Fluid Machines",3,23,50],["BME303","Strength of Materials",3,24,52],["BME304","Manufacturing Processes-I",2,23,51],["BHU301","Universal Human Values",2,24,50],["BME351","Fluid Mechanics Lab",1,39,38],["BME352","Strength of Materials Lab",1,40,38],["BME353","Machine Drawing Lab",1,39,38],["BGP301","General Proficiency-III",1,77,0]],
  [["BME401","Applied Thermodynamics",3,25,54],["BME402","Kinematics of Machines",3,24,53],["BME403","Manufacturing Processes-II",3,25,52],["BME404","Engineering Metrology & Inst.",3,24,52],["BME405","Industrial Engineering",2,25,53],["BHU401","Technical Ethics & Constitution",2,24,51],["BME451","Applied Thermodynamics Lab",1,41,40],["BME452","Metrology & Measurement Lab",1,40,40],["BME453","Manufacturing Technology Lab",1,41,39],["BGP401","General Proficiency-IV",1,81,0]],
  [["BME501","Heat & Mass Transfer",3,25,54],["BME502","Dynamics of Machines",3,24,53],["BME503","Machine Design-I",3,25,55],["BME504","Internal Combustion Engines",3,25,53],["BME505","Operations Research",2,24,52],["BME506","Mechatronics Systems",2,25,53],["BME551","Heat & Mass Transfer Lab",1,41,40],["BME552","Dynamics of Machines Lab",1,40,40],["BME553","IC Engine & Automobile Lab",1,41,39],["BGP501","Industrial Seminar-I",1,81,0]],
  [["BME601","Machine Design-II",3,25,53],["BME602","Refrigeration & Air Conditioning",3,25,54],["BME603","CAD / CAM Systems",3,24,54],["BME604","Automobile Engineering",3,24,52],["BME605","Finite Element Methods",2,24,51],["BME606","Production Planning & Control",2,25,52],["BME651","Refrigeration & AC Lab",1,41,40],["BME652","CAD / CAM Lab",1,41,40],["BME653","Mini Project & Viva",1,40,40],["BGP601","Industrial Training Assessment",1,80,0]],
  [["BME701","Power Plant Engineering",3,26,54],["BME702","Robotics & Industrial Automation",3,25,54],["BME703","Computer Integrated Mfg.",3,26,53],["BME704","Renewable Energy Resources",3,25,55],["BME705","Total Quality Management",2,25,53],["BME706","Maintenance & Reliability Engg.",2,26,53],["BME751","CNC & Automation Lab",1,42,41],["BME752","Major Project Phase-I",1,42,41],["BME753","Summer Internship Evaluation",1,41,40],["BGP701","General Proficiency-VII",1,82,0]],
  [["BME801","Additive Manufacturing & 3D Print.",3,26,55],["BME802","Supply Chain & Logistics Mgmt.",3,26,54],["BME803","Non-Conventional Machining",3,25,54],["BME804","Mechanical Vibrations & Acoustics",3,26,53],["BME805","Project Mgmt. & Entrepreneurship",2,26,54],["BME806","Industrial Safety & Ergonomics",2,26,54],["BME851","Major Project Phase-II",1,43,43],["BME852","Project Viva-Voce",1,42,42],["BME853","Comprehensive Technical Seminar",1,42,40],["BGP801","General Proficiency-VIII",1,83,0]]
];

function getGrade(m) { return m >= 85 ? "A+" : m >= 75 ? "A" : m >= 65 ? "B+" : m >= 55 ? "B" : "C"; }

function openSemester(idx) {
  const s = student.sems[idx], subs = semSubjects[idx];
  const map = {
    sNo: `IFTM/SEM0${idx + 1}/2026/${student.rollNo.slice(-4)}`,
    sEnroll: student.enrollNo, sName: student.name, sRoll: student.rollNo,
    sFather: student.father, sMother: student.mother, sDob: student.dob,
    sSemTitle: s.sem.toUpperCase(), sExam: s.exam, sSession: student.session,
    sCourse: student.course + " — " + student.branch, sIssue: semDates[idx],
    sSgpa: s.sgpa, sPercent: ((s.sec / s.max) * 100).toFixed(2) + "%"
  };
  Object.keys(map).forEach((k) => (document.getElementById(k).textContent = map[k]));
  document.getElementById("sPhoto").src = student.photo;
  document.getElementById("sQr").src = getQrUrl();
  const code = `IFTM-S${idx + 1}-${student.rollNo}`;
  drawBarcode("sBarcode", code);
  document.getElementById("sBcTxt").textContent = code;
  let totCr = 0, totSec = 0, html = "";
  subs.forEach(([c, n, cr, iM, eM]) => {
    const t = iM + eM; totCr += cr; totSec += t;
    html += `<tr><td>${c}</td><td style="text-align:left;padding-left:6px">${n}</td><td>${cr}</td><td>${iM}</td><td>${eM ? eM : "-"}</td><td><strong>${t}</strong></td><td>100</td><td>${getGrade(t)}</td><td>PASS</td></tr>`;
  });
  html += `<tr class="tot-row"><td colspan="2">SEMESTER TOTAL</td><td>${totCr}</td><td colspan="2">MAX: 1000</td><td>${totSec}</td><td>1000</td><td>SGPA: ${s.sgpa}</td><td>PASS</td></tr>`;
  document.getElementById("sMarksBody").innerHTML = html;
  document.querySelectorAll(".sem-tab").forEach((b, k) => b.classList.toggle("active", k === idx));
  showView("semView");
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.sem-box{margin-top:16px;padding-top:14px;border-top:1px dashed #cbd5e1}.sem-box h4{font-size:13px;color:#132c66;margin-bottom:9px}.sem-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.sem-btn,.sem-tab{background:#f1f5f9;color:#132c66;border:1px solid #cbd5e1;padding:8px 6px;border-radius:5px;font-size:12px;font-weight:700;cursor:pointer}.sem-btn:hover,.sem-tab.active{background:#132c66;color:#fff;border-color:#132c66}.sem-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}#cMarksBody tr:not(.tot-row){cursor:pointer}#cMarksBody tr:not(.tot-row):hover td{background:#fef3c7}@media(max-width:480px){.sem-grid{grid-template-columns:repeat(2,1fr)}}`;
  document.head.appendChild(st);

  const hubBody = document.querySelector("#resultHubView .box-body");
  if (hubBody) {
    const d = document.createElement("div");
    d.className = "sem-box";
    d.innerHTML = `<h4>Semester-Wise Statement of Marks (Click to Open)</h4><div class="sem-grid">${student.sems.map((s, i) => `<button class="sem-btn" onclick="openSemester(${i})">${s.sem}<br/><span style="font-size:10px;font-weight:500">${s.exam}</span></button>`).join("")}</div>`;
    hubBody.appendChild(d);
  }

  const sec = document.createElement("section");
  sec.id = "semView"; sec.className = "doc-wrap hidden";
  sec.innerHTML = `<div class="doc-bar no-print"><button class="btn-navy" onclick="showView('resultHubView')">&larr; Back</button><button class="btn-gold" onclick="openCertificate()">Consolidated Marksheet</button><button class="btn-red" onclick="window.print()">Print / Save PDF</button></div>
  <div class="sem-tabs no-print">${student.sems.map((s, i) => `<button class="sem-tab" onclick="openSemester(${i})">Sem ${i + 1}</button>`).join("")}</div>
  <div class="doc-scroll"><div class="doc-sheet"><img src="logo.png" class="doc-wm" alt=""/><div class="doc-inner">
  <div class="doc-top-meta"><span>Marksheet No.: <span id="sNo"></span></span><span>Enrollment No.: <span id="sEnroll"></span></span></div>
  <div class="doc-banner"><img src="logo.png" alt="IFTM University"/><div class="doc-banner-sub">ESTABLISHED BY U.P. GOVT. ACT NO. 24 OF 2010 &middot; MORADABAD (U.P.)</div></div>
  <div class="doc-title">Statement of Marks — <span id="sSemTitle"></span></div>
  <div class="cand-grid"><table class="cand-table">
  <tr><td class="lbl">Student Name</td><td id="sName"></td><td class="lbl">Roll Number</td><td id="sRoll"></td></tr>
  <tr><td class="lbl">Father's Name</td><td id="sFather"></td><td class="lbl">Mother's Name</td><td id="sMother"></td></tr>
  <tr><td class="lbl">Date of Birth</td><td id="sDob"></td><td class="lbl">Exam Month</td><td id="sExam"></td></tr>
  <tr><td class="lbl">Programme</td><td colspan="3" id="sCourse"></td></tr>
  <tr><td class="lbl">Session</td><td id="sSession"></td><td class="lbl">Result Status</td><td><strong>PASS</strong></td></tr>
  </table><div class="cand-photo"><img id="sPhoto" src="" alt="Candidate"/></div></div>
  <table class="sem-table"><thead><tr><th>Code</th><th>Subject Name</th><th>Cr</th><th>Int</th><th>Ext</th><th>Total</th><th>Max</th><th>Grade</th><th>Status</th></tr></thead><tbody id="sMarksBody"></tbody></table>
  <div style="font-size:13px;margin-bottom:8px"><strong>Semester Percentage:</strong> <span id="sPercent"></span> &nbsp;|&nbsp; <strong>SGPA:</strong> <span id="sSgpa"></span> &nbsp;|&nbsp; <strong>Status:</strong> PASS</div>
  <div class="sec-codes"><div class="bc-wrap"><svg id="sBarcode"></svg><div class="bc-txt" id="sBcTxt"></div></div><div class="seal-circle">IFTM UNIVERSITY<br/>MORADABAD<br/>OFFICE OF COE</div><div class="qr-wrap"><img id="sQr" src="" alt="QR"/><span>Scan to Verify</span></div></div>
  <div class="sign-footer"><div><strong>Result Declared:</strong> <span id="sIssue"></span><br/><span>Place: Moradabad (U.P.)</span></div><div class="sign-col"><svg class="sign-svg" viewBox="0 0 160 45" fill="none"><path d="M12 34 C24 8, 42 12, 36 26 C32 36, 48 16, 66 24 C82 32, 98 12, 118 24 C130 30, 142 18, 150 22" stroke="#132c66" stroke-width="2" stroke-linecap="round"/></svg><div class="sign-line">Controller of Examinations</div></div></div>
  </div></div></div>`;
  document.body.appendChild(sec);
  allViews.push("semView");

  const cBody = document.getElementById("cMarksBody");
  if (cBody) cBody.addEventListener("click", (e) => {
    const tr = e.target.closest("tr");
    if (!tr || tr.classList.contains("tot-row")) return;
    const idx = Array.from(cBody.children).indexOf(tr);
    if (idx >= 0 && idx < 8) openSemester(idx);
  });
});
