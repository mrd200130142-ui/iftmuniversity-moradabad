const uniPages = {
  "ABOUT US": { t: "About IFTM University, Moradabad", b: `<p class="pg-p">IFTM University was granted University status by the Government of Uttar Pradesh vide <strong>UP Govt. Act No. 24 of 2010</strong>. Located on Lodhipur Rajput, Delhi Road (NH-24), Moradabad, the campus spans 69+ acres and is accredited with <strong>NAAC 'A' Grade</strong>.</p><div class="pg-grid"><div class="pg-card"><strong>Vision</strong><p>To emerge as a centre of excellence in technical, professional, and multidisciplinary education with global standards.</p></div><div class="pg-card"><strong>Approvals & Recognitions</strong><p>Recognised by UGC under Section 2(f), AICTE, PCI, BCI, NCTE, and member of AIU.</p></div></div>` },
  "ACADEMICS": { t: "Academics & On-Campus Schools", b: `<p class="pg-p">The University runs 50+ Diploma, UG, PG, and Doctoral programmes across 10+ specialized schools under Choice Based Credit System (CBCS) & NEP-2020:</p><ul class="pg-ul"><li>School of Engineering & Technology (ME, CSE, Civil, EE, ECE)</li><li>School of Pharmaceutical Sciences & School of Sciences</li><li>School of Business Management & Computer Applications</li><li>School of Law, Agricultural Sciences, Social Sciences & Education</li></ul><div class="pg-note"><strong>Academic Calendar 2026-27:</strong> Odd Sem Exams: Dec 2026 | Even Sem Classes Begin: Jan 2027 | Even Sem Exams: May-Jun 2027.</div>` },
  "ADMISSIONS": { t: "Admissions Open — Session 2026-27", b: `<p class="pg-p">Online applications are invited for Diploma, B.Tech, B.Pharm, BBA, BCA, MBA, M.Tech & Ph.D. programmes. Merit-based scholarships available up to 50% on tuition fee.</p><div class="pg-form"><input id="fName" class="inp-txt" placeholder="Applicant Full Name *"/><input id="fPhone" class="inp-txt" placeholder="Mobile Number (10 digits) *"/><select id="fProg" class="inp-txt"><option>B.Tech. (Mechanical Engineering)</option><option>B.Tech. (Computer Science & Engg.)</option><option>Diploma in Engineering</option><option>B.Pharm / MBA / MCA</option><option>Ph.D. Programme</option></select><button class="btn-navy" style="width:100%" onclick="submitUniForm('ADMISSION')">SUBMIT APPLICATION</button><div id="pgMsg"></div></div>` },
  "CAMPUS LIFE": { t: "Campus Life, Hostels, Sports & NCC", b: `<div class="pg-grid"><div class="pg-card"><strong>Hostel & Dining</strong><p>Separate Wi-Fi enabled Boys & Girls hostels with 24-hour power backup, RO water, and hygienic mess facility.</p></div><div class="pg-card"><strong>National Cadet Corps (NCC)</strong><p>Active Senior Division Army Wing unit conducting annual training camps, Republic Day parades & social drives.</p></div><div class="pg-card"><strong>Co-Curricular & Sports</strong><p>Cricket ground, basketball/volleyball courts, annual fest, robotics club, NSS & cultural societies.</p></div><div class="pg-card"><strong>University Transport</strong><p>Fleet of 40+ yellow university buses covering Moradabad, Rampur, Amroha, Chandausi & nearby routes.</p></div></div>` },
  "RESEARCH": { t: "Research, Innovation & Ph.D. Cell", b: `<p class="pg-p">IFTM University actively promotes interdisciplinary research through funded projects, patents, and Doctoral programmes across Engineering, Pharmacy, Sciences & Management.</p><ul class="pg-ul"><li>1,200+ Research Papers indexed in Scopus, Web of Science & UGC-CARE</li><li>45+ Published / Granted Patents & IFTM Business Incubation Foundation</li><li>Dedicated Central Instrumentation & Mechanical CAD/CNC Research Labs</li></ul>` },
  "TRAINING & PLACEMENTS": { t: "Training & Placement Cell", b: `<p class="pg-p">Dedicated T&P Cell bridges industry and academia through mock interviews, aptitude bootcamps, and on-campus recruitment drives.</p><div class="pg-grid"><div class="pg-card"><strong>Key Recruiters</strong><p>Sun Pharma, Bosch, MG Motor, ICICI Bank, Axis Bank, Tech Mahindra, Chetu, Yamaha, Jubilant, Airtel, Parle.</p></div><div class="pg-card"><strong>Placement Highlights</strong><p>Highest Package: ₹9.6 LPA | Average Package: ₹4.2 LPA | 85%+ eligible students placed in core & IT roles.</p></div></div>` },
  "GALLERY": { t: "University Campus Gallery", b: `<div class="pg-grid"><div class="pg-gal" style="background:linear-gradient(135deg,#132c66,#1d4ed8)"><span>01</span><strong>Main Administrative Gate</strong><small>NH-24, Lodhipur Rajput</small></div><div class="pg-gal" style="background:linear-gradient(135deg,#92400e,#d97706)"><span>02</span><strong>Mechanical & Robotics Lab</strong><small>CNC, CAD/CAM & Thermal Wing</small></div><div class="pg-gal" style="background:linear-gradient(135deg,#065f46,#10b981)"><span>03</span><strong>Central Library</strong><small>1,00,000+ Books & Digital Zone</small></div><div class="pg-gal" style="background:linear-gradient(135deg,#7f1d1d,#dc2626)"><span>04</span><strong>Convocation & Auditorium</strong><small>200+ Seating Capacity</small></div></div>` },
  "ONLINE FEE": { t: "Online Fee Payment & No-Dues Portal", b: `<p class="pg-p">Enter your University Roll Number or Enrollment Number to check pending semester fee demand or download No-Dues confirmation.</p><div class="pg-form"><input id="feeRoll" class="inp-txt" placeholder="Enter Roll No. (e.g. 220104010042)"/><button class="btn-navy" style="width:100%" onclick="checkFeeStatus()">CHECK FEE STATUS</button><div id="feeRes"></div></div>` },
  "ERP LOGIN": { t: "Student / Faculty ERP Portal Login", b: `<p class="pg-p">Sign in with University Roll Number and Date of Birth / Password to access Attendance, Fee Ledger & Examination Records.</p><div class="pg-form"><input id="erpUser" class="inp-txt" placeholder="Roll No. / Enrollment No."/><input id="erpPass" type="password" class="inp-txt" placeholder="Password or DOB (DD/MM/YYYY)"/><button class="btn-navy" style="width:100%" onclick="loginErp()">LOGIN TO ERP</button><div id="erpRes"></div></div>` },
  "LIBRARY": { t: "Central Library & E-Resources", b: `<p class="pg-p"><strong>Timings:</strong> 8:30 AM – 8:00 PM (Mon–Sat) | <strong>Collection:</strong> 1,00,000+ Volumes, DELNET, Swayam, NPTEL & Shodhganga access.</p><input class="inp-txt" placeholder="Search books by title or subject..." oninput="filterBooks(this.value)"/><ul id="bookList" class="pg-ul"></ul>` },
  "CAREER": { t: "Careers @ IFTM University", b: `<p class="pg-p">Applications are invited for Professor, Associate Professor, Assistant Professor (Mechanical, CSE, Pharmacy, Law, Management) and Lab Technicians.</p><div class="pg-form"><input id="fName" class="inp-txt" placeholder="Candidate Name *"/><input id="fPhone" class="inp-txt" placeholder="Email / Mobile *"/><input id="fProg" class="inp-txt" placeholder="Post Applied For (e.g. Asst. Professor ME)"/><button class="btn-navy" style="width:100%" onclick="submitUniForm('CAREER')">SUBMIT APPLICATION</button><div id="pgMsg"></div></div>` },
  "ENQUIRE": { t: "Admission & General Enquiry", b: `<div class="pg-form"><input id="fName" class="inp-txt" placeholder="Your Full Name *"/><input id="fPhone" class="inp-txt" placeholder="Mobile Number *"/><textarea id="fProg" class="inp-txt" rows="3" placeholder="Write your query (Admissions / Exams / Verification)..."></textarea><button class="btn-navy" style="width:100%" onclick="submitUniForm('ENQUIRY')">SEND ENQUIRY</button><div id="pgMsg"></div></div>` },
  "IQAC": { t: "Internal Quality Assurance Cell (IQAC)", b: `<p class="pg-p">IFTM University is accredited with <strong>'A' Grade by NAAC</strong>. IQAC monitors academic audits, AQAR submissions, Faculty Development Programmes (FDPs), and UGC Public Self Disclosure.</p><ul class="pg-ul"><li>NAAC Self Study Report (SSR) & Peer Team Accreditation — Verified</li><li>Annual Quality Assurance Reports (AQAR 2021-22 to 2025-26)</li><li>MOUs & Industry Collaboration Cell — 60+ Active Partners</li></ul>` },
  "GRIEVANCE": { t: "Online Grievance Redressal & Anti-Ragging", b: `<p class="pg-p">Zero-tolerance policy towards ragging (UGC e-Samadhan compliant). Helpline: <strong>+91-9639004077</strong>.</p><div class="pg-form"><input id="fName" class="inp-txt" placeholder="Student Name / Roll No. *"/><input id="fPhone" class="inp-txt" placeholder="Contact Number *"/><textarea id="fProg" class="inp-txt" rows="3" placeholder="Describe your grievance clearly..."></textarea><button class="btn-red" style="width:100%" onclick="submitUniForm('GRIEVANCE')">REGISTER GRIEVANCE</button><div id="pgMsg"></div></div>` },
  "FEEDBACK": { t: "Stakeholder Feedback Portal", b: `<div class="pg-form"><input id="fName" class="inp-txt" placeholder="Your Name *"/><select id="fPhone" class="inp-txt"><option>Student</option><option>Alumni</option><option>Faculty</option><option>Parent / Employer</option></select><textarea id="fProg" class="inp-txt" rows="3" placeholder="Share feedback on curriculum, labs or campus facilities..."></textarea><button class="btn-navy" style="width:100%" onclick="submitUniForm('FEEDBACK')">SUBMIT FEEDBACK</button><div id="pgMsg"></div></div>` },
  "PROFILE": { t: "University Profile & Official Facts", b: `<table class="cand-table"><tr><td class="lbl">University Name</td><td>IFTM University, Moradabad</td></tr><tr><td class="lbl">Establishment</td><td>UP Government Act No. 24 of 2010</td></tr><tr><td class="lbl">Accreditation</td><td>NAAC 'A' Grade | UGC 2(f) Approved</td></tr><tr><td class="lbl">Chancellor</td><td>Shri Rajiv Kothiwal</td></tr><tr><td class="lbl">Campus Area</td><td>69+ Acres, NH-24, Lodhipur Rajput, Moradabad (U.P.)</td></tr><tr><td class="lbl">Contact</td><td>+91-9639004077 | info@iftmuniversity.ac.in</td></tr></table>` }
};

const libBooks = ["Engineering Thermodynamics — P.K. Nag (Shelf M-104 | Available)","Strength of Materials — R.K. Bansal (Shelf M-112 | Available)","Theory of Machines — S.S. Rattan (Shelf M-205 | Available)","Design of Machine Elements — V.B. Bhandari (Shelf M-218 | Available)","Heat & Mass Transfer — J.P. Holman (Shelf M-301 | Available)","Manufacturing Technology — P.N. Rao (Shelf M-314 | Available)","Refrigeration & Air Conditioning — C.P. Arora (Shelf M-402 | Issued)","Higher Engineering Mathematics — B.S. Grewal (Shelf G-108 | Available)"];

function openInfoPage(key, customTitle, customBody) {
  const p = uniPages[key] || uniPages["ABOUT US"];
  document.getElementById("ipTitle").textContent = customTitle || p.t;
  document.getElementById("ipBody").innerHTML = customBody || p.b;
  if (key === "LIBRARY") filterBooks("");
  showView("infoPageView");
}

function openCoursePage(courseName) {
  const isDip = courseName.startsWith("Diploma"), isPg = courseName.startsWith("M");
  const dur = isDip ? "3 Years (6 Semesters)" : isPg ? "2 Years (4 Semesters)" : courseName.startsWith("B.Tech") ? "4 Years (8 Semesters)" : "3–4 Years";
  const elig = isDip ? "10th Pass with Maths & Science (Min 45%)" : isPg ? "Relevant Bachelor's Degree (Min 50%)" : "10+2 Pass in Relevant Stream (Min 45%)";
  openInfoPage("ADMISSIONS", courseName, `<div class="hub-info"><div><strong>Programme:</strong> ${courseName}</div><div><strong>Duration:</strong> ${dur}</div><div><strong>Eligibility:</strong> ${elig}</div><div><strong>Mode:</strong> Full-Time Regular (On-Campus, Moradabad)</div></div><button class="btn-gold" style="width:100%" onclick="openInfoPage('ADMISSIONS')">APPLY FOR THIS PROGRAMME &rarr;</button>`);
}

function filterBooks(q) {
  const ul = document.getElementById("bookList"); if (!ul) return;
  const res = libBooks.filter((b) => b.toLowerCase().includes((q || "").toLowerCase()));
  ul.innerHTML = res.length ? res.map((b) => `<li>${b}</li>`).join("") : "<li>No matching book found in catalogue.</li>";
}

function submitUniForm(tag) {
  const n = document.getElementById("fName")?.value.trim(), p = document.getElementById("fPhone")?.value.trim();
  const msg = document.getElementById("pgMsg");
  if (!n || !p) { msg.innerHTML = `<div class="err-txt">Please fill all required (*) fields.</div>`; return; }
  const ref = `IFTM-${tag.slice(0,3)}-${Math.floor(100000 + Math.random() * 900000)}`;
  msg.innerHTML = `<div class="pg-ok">Submitted successfully! Reference ID: <strong>${ref}</strong>. University office will contact you shortly.</div>`;
}

function checkFeeStatus() {
  const v = (document.getElementById("feeRoll")?.value || "").trim().toUpperCase(), box = document.getElementById("feeRes");
  if (v === student.rollNo || v === student.enrollNo) {
    box.innerHTML = `<div class="pg-ok"><strong>${student.name}</strong> (${student.rollNo})<br/>Programme: ${student.course} — ${student.branch}<br/>Status: <strong>ALL 8 SEMESTERS PAID</strong> | Pending Balance: <strong>₹0.00</strong><br/>No-Dues Certificate: <strong>CLEARED (July 2026)</strong></div>`;
  } else box.innerHTML = `<div class="err-txt">No fee demand record found for "${v || "empty"}". Check Roll Number.</div>`;
}

function loginErp() {
  const u = (document.getElementById("erpUser")?.value || "").trim().toUpperCase(), p = (document.getElementById("erpPass")?.value || "").trim(), box = document.getElementById("erpRes");
  if ((u === student.rollNo || u === student.enrollNo) && p) {
    box.innerHTML = `<div class="pg-ok"><strong>Welcome, ${student.name}</strong> (${student.enrollNo})<br/>Attendance: <strong>86.4%</strong> &nbsp;|&nbsp; Fee Dues: <strong>Nil</strong> &nbsp;|&nbsp; Library Dues: <strong>Nil</strong><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn-navy" onclick="openSemester(7)">Sem VIII Result</button><button class="btn-gold" onclick="openCertificate()">Marksheet</button><button class="btn-red" onclick="openDegree()">Degree</button></div></div>`;
  } else box.innerHTML = `<div class="err-txt">Invalid ERP Credentials. Enter valid Roll Number & DOB/Password.</div>`;
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.pg-p{font-size:13.5px;line-height:1.65;color:#334155;margin-bottom:14px}.pg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.pg-card{background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #f59e0b;border-radius:6px;padding:12px;font-size:12.5px;line-height:1.5}.pg-card strong{display:block;color:#132c66;margin-bottom:4px;font-size:13.5px}.pg-ul{padding-left:18px;font-size:13px;line-height:1.8;color:#334155;margin-bottom:12px}.pg-note{background:#eff6ff;border:1px solid #bfdbfe;padding:10px 12px;border-radius:6px;font-size:12.5px;color:#1e3a8a}.pg-ok{background:#ecfdf5;border:1px solid #6ee7b7;color:#065f46;padding:12px;border-radius:6px;margin-top:12px;font-size:13px;line-height:1.6}.pg-gal{color:#fff;padding:24px 14px;border-radius:8px;min-height:110px;display:flex;flex-direction:column;justify-content:flex-end}.pg-gal span{font-size:11px;opacity:0.7;font-weight:800}.feat-card,.prog-ul li,.rec-item,.stat-box,.ft-col li{cursor:pointer}@media(max-width:600px){.pg-grid{grid-template-columns:1fr}}`;
  document.head.appendChild(st);

  const sec = document.createElement("section");
  sec.id = "infoPageView"; sec.className = "hidden no-print"; sec.style.padding = "0 12px";
  sec.innerHTML = `<div class="box-card" style="max-width:780px"><div class="box-head"><h2 id="ipTitle"></h2><button class="btn-gold" style="padding:5px 12px;font-size:11px" onclick="showView('homeView')">&larr; HOME</button></div><div id="ipBody" class="box-body"></div></div>`;
  document.body.appendChild(sec);
  allViews.push("infoPageView");

  document.querySelectorAll(".drawer-list li").forEach((li) => {
    const label = li.textContent.trim();
    li.removeAttribute("onclick");
    li.onclick = () => (label.includes("RESULT") || label.includes("EXAMINATION")) ? openSearch() : openInfoPage(label);
  });

  document.body.addEventListener("click", (e) => {
    if (e.target.closest(".feat-act, .feat-ncc")) openInfoPage("CAMPUS LIFE");
    else if (e.target.closest(".rec-item")) openInfoPage("TRAINING & PLACEMENTS");
    else if (e.target.closest(".stat-box")) openInfoPage("PROFILE");
    else if (e.target.closest(".prog-ul li")) openCoursePage(e.target.closest("li").textContent.trim());
    else if (e.target.closest(".news-list li") && !e.target.closest("li").getAttribute("onclick")) openInfoPage("ADMISSIONS");
    else if (e.target.closest(".ft-col li")) {
      const t = e.target.closest("li").textContent;
      openInfoPage(t.includes("Ragging") || t.includes("Samadhan") ? "GRIEVANCE" : t.includes("Swayam") || t.includes("NPTEL") ? "LIBRARY" : t.includes("Alumni") || t.includes("Cadet") ? "CAMPUS LIFE" : "IQAC");
    }
  });
});
