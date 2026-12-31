const galPhotos = [
  { f: "campus.jpg", c: "campus", t: "Main Administrative & Academic Block", s: "69+ Acre Green Campus, NH-24 Moradabad" },
  { f: "buses.jpg", c: "campus", t: "University Transport Fleet", s: "40+ GPS-Enabled Buses across Moradabad & Nearby Cities" },
  { f: "activities.jpg", c: "events", t: "Annual Cultural & Co-Curricular Fest", s: "Inter-School Competitions & Student Stage Events" },
  { f: "ncc.jpg", c: "events", t: "National Cadet Corps (NCC) Parade", s: "Senior Division Army Wing Annual Training Camp" },
  { f: "award1.jpg", c: "awards", t: "NAAC 'A' Grade & Excellence Recognition", s: "Academic Quality & Institutional Leadership Award" },
  { f: "award2.jpg", c: "awards", t: "Convocation Gold Medal Ceremony", s: "Meritorious Graduates Honoured by Chancellor" },
  { f: "award3.jpg", c: "awards", t: "Research & Innovation Felicitations", s: "Patents & Scopus Publications Honours" },
  { f: "award4.jpg", c: "awards", t: "Industry-Academia Partnership Summit", s: "Top Corporate Recruiters Conclave" },
  { f: "award5.jpg", c: "awards", t: "National Education Leadership Award", s: "Recognised for Engineering & Pharmacy Education" },
  { f: "stu1.jpg", c: "students", t: "Engineering & Innovation Workshop", s: "School of Engineering & Technology" },
  { f: "stu2.jpg", c: "students", t: "Campus Placement Achievers", s: "Selected in Core Mechanical & IT Drives" },
  { f: "stu3.jpg", c: "students", t: "Laboratory & Practical Session", s: "Hands-on Training in Modern University Labs" },
  { f: "stu4.jpg", c: "students", t: "Student Technical Seminar", s: "Paper Presentation & Project Exhibition" },
  { f: "stu5.jpg", c: "students", t: "Graduation Batch Celebrations", s: "IFTM University Student Community" }
];

function renderGal(cat, btn) {
  const g = document.getElementById("galGrid"); if (!g) return;
  if (btn) document.querySelectorAll(".g-tab").forEach((b) => b.classList.toggle("active", b === btn));
  const list = cat === "all" ? galPhotos : galPhotos.filter((p) => p.c === cat);
  g.innerHTML = list.map((p) => `<div class="g-card" onclick="openLb('${p.f}','${p.t.replace(/'/g, "")} — ${p.s.replace(/'/g, "")}')"><img src="${p.f}" loading="lazy" alt="${p.t}"/><div class="g-cap"><strong>${p.t}</strong><span>${p.s}</span></div></div>`).join("");
}

function openLb(src, cap) {
  const lb = document.getElementById("galLb"); if (!lb) return;
  document.getElementById("lbImg").src = src;
  document.getElementById("lbCap").textContent = cap;
  lb.classList.remove("hidden");
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.g-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.g-tab{background:#f1f5f9;color:#132c66;border:1px solid #cbd5e1;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:700;cursor:pointer}.g-tab.active{background:#132c66;color:#fff;border-color:#132c66}
  .g-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.g-card{border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;background:#fff;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.06)}.g-card img{width:100%;height:155px;object-fit:cover;display:block}.g-cap{padding:8px 10px}.g-cap strong{display:block;font-size:12.5px;color:#132c66}.g-cap span{font-size:11px;color:#64748b}
  .gal-lb{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}.gal-lb.hidden{display:none}.gal-lb img{max-width:94%;max-height:76vh;border-radius:6px;border:2px solid #fff}.gal-lb p{color:#fff;font-size:13px;margin-top:10px;text-align:center}.gal-lb button{position:absolute;top:16px;right:18px;background:#f59e0b;color:#fff;border:none;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer}
  @media(max-width:520px){.g-grid{grid-template-columns:1fr}}`;
  document.head.appendChild(st);

  document.body.insertAdjacentHTML("beforeend", `<div id="galLb" class="gal-lb hidden" onclick="if(event.target===this)this.classList.add('hidden')"><button onclick="document.getElementById('galLb').classList.add('hidden')">&times;</button><img id="lbImg" src="" alt=""/><p id="lbCap"></p></div>`);

  Object.assign(uniPages, {
    "GALLERY": { t: "University Photo Gallery (Campus, Events & Awards)", b: `<p class="pg-p">Explore campus infrastructure, laboratories, NCC parades, convocation ceremonies, and student achievements. Tap any photo to view full size.</p><div class="g-tabs"><button class="g-tab active" onclick="renderGal('all',this)">All (14)</button><button class="g-tab" onclick="renderGal('campus',this)">Campus &amp; Buses</button><button class="g-tab" onclick="renderGal('events',this)">Events &amp; NCC</button><button class="g-tab" onclick="renderGal('awards',this)">Awards</button><button class="g-tab" onclick="renderGal('students',this)">Students</button></div><div id="galGrid" class="g-grid"></div>` },
    "ABOUT US": { t: "About IFTM University, Moradabad", b: `<img src="campus.jpg" style="width:100%;height:190px;object-fit:cover;border-radius:8px;margin-bottom:12px" alt="IFTM Campus"/><p class="pg-p">Established in 1996 as an institute and elevated to a State Private University by <strong>UP Government Act No. 24 of 2010</strong>, IFTM University is spread across <strong>69+ lush green acres</strong> on Delhi Road (NH-24), Lodhipur Rajput, Moradabad. Accredited with <strong>NAAC 'A' Grade</strong>, the university serves 10,000+ students with 500+ experienced faculty members.</p><div class="pg-grid"><div class="pg-card"><strong>Statutory Approvals</strong><p>UGC Section 2(f), AICTE, PCI, BCI, NCTE, UPBTE &amp; Member of Association of Indian Universities (AIU).</p></div><div class="pg-card"><strong>Leadership &amp; Governance</strong><p>Founder: (Late) Shri Onkar Saran Kothiwal | Chancellor: Shri Rajiv Kothiwal | Trust-Based Academic Governance.</p></div></div><h4 class="pg-sec">Core Milestones</h4><ul class="pg-ul"><li>25+ years of academic legacy in Western Uttar Pradesh with 30,000+ global alumni.</li><li>10+ Specialized Schools offering Diploma, UG, PG &amp; Doctoral degrees under NEP-2020.</li><li>24x7 Power Backup, High-Speed Wi-Fi Campus, Central Library (1,00,000+ books) &amp; Innovation Cell.</li></ul>` },
    "ACADEMICS": { t: "Academics, Schools & Curriculum Framework", b: `<p class="pg-p">Academic programmes follow the <strong>NEP-2020 &amp; Choice Based Credit System (CBCS)</strong> combining classroom rigour, lab practicums, minor/open electives, and industrial training.</p>` + mkTbl(["On-Campus School", "Key Departments & Programmes"], [["School of Engineering & Technology", "Mechanical, CSE, Civil, Electrical, ECE (Diploma, B.Tech, M.Tech)"], ["School of Pharmaceutical Sciences", "D.Pharm, B.Pharm, M.Pharm (Pharmaceutics, Pharmacology)"], ["School of Business Management", "BBA, MBA (Finance, HR, Marketing, IB), B.Com, M.Com"], ["School of Computer Science & Applications", "BCA, MCA, B.Sc (CS), AI & Data Science Electives"], ["School of Law, Sciences & Education", "BA LL.B, LL.B, LL.M, B.Sc, M.Sc, B.Ed, M.Ed, Agriculture"]]) + `<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn-navy" onclick="openInfoPage('Programmes @ Glance')">Programmes @ Glance</button><button class="btn-gold" onclick="openInfoPage('Even Semester 2025-26')">Academic Calendar</button></div>` },
    "CAMPUS LIFE": { t: "Campus Life, Hostels, NCC, Sports & Transport", b: `<div class="pg-grid"><div class="pg-card"><img src="activities.jpg" style="width:100%;height:110px;object-fit:cover;border-radius:4px;margin-bottom:6px"/><strong>Clubs, Cultural Fest &amp; Sports</strong><p>Annual Techno-Cultural Fest, Cricket &amp; Football grounds, Basketball/Badminton courts, Robotics &amp; Literary Clubs.</p></div><div class="pg-card"><img src="ncc.jpg" style="width:100%;height:110px;object-fit:cover;border-radius:4px;margin-bottom:6px"/><strong>NCC &amp; NSS Units</strong><p>Active Army Wing NCC Battalion &amp; NSS volunteers participating in Republic Day camps, blood donation &amp; social drives.</p></div><div class="pg-card"><img src="buses.jpg" style="width:100%;height:110px;object-fit:cover;border-radius:4px;margin-bottom:6px"/><strong>Transport Fleet (40+ Buses)</strong><p>Daily bus routes covering Moradabad city, Rampur, Amroha, Gajraula, Chandausi, Sambhal &amp; Kashipur.</p></div><div class="pg-card"><strong>Hostels, Medical &amp; Cafeteria</strong><p>Separate Wi-Fi enabled Boys &amp; Girls Hostels (2,500+ capacity), 24x7 medical room, ATM, gymnasium &amp; hygienic mess.</p></div></div>` },
    "RESEARCH": { t: "Research, Innovation, Patents & Incubation", b: `<p class="pg-p">The Directorate of Research &amp; Development drives high-impact academic publications, sponsored government grants, and startup incubation.</p>` + mkTbl(["Research Indicator", "Achievement"], [["Indexed Publications", "1,250+ Papers in Scopus, SCI, Web of Science & UGC-CARE"], ["Patents & IPR", "48+ Published / Granted Patents across Engineering & Pharma"], ["Doctoral Scholars", "350+ Enrolled & Awarded Ph.D. Scholars"], ["Incubation Centre", "IFTM Business Incubation Foundation (MSME & StartInUP Supported)"]]) + `<button class="btn-navy" onclick="openInfoPage('Doctoral Programme')">PH.D. ADMISSION DETAILS &rarr;</button>` },
    "TRAINING & PLACEMENTS": { t: "Training & Placement Cell — Corporate Relations", b: `<p class="pg-p">The Corporate Resource Centre conducts semester-long aptitude, coding, CAD/CNC technical prep, GD/PI bootcamps, and mega placement drives.</p>` + mkTbl(["Placement Metric (2025-26)", "Highlights"], [["Highest Package Offered", "₹9.60 LPA (Tech & Core Roles)"], ["Average Package", "₹4.25 LPA across B.Tech, MBA & B.Pharm"], ["Placement Rate", "86% Eligible Registered Students Placed"], ["Top Hiring Partners", "Sun Pharma, Bosch, MG Motor, Tech Mahindra, ICICI, Axis Bank, Chetu, Yamaha, Jubilant, Airtel, Parle"]]) + `<div class="pg-note"><strong>Corporate Connect:</strong> placement@iftmuniversity.ac.in | +91-9639004077</div>` }
  });

  const _oldOpenInfo = openInfoPage;
  openInfoPage = function (key, customTitle, customBody) {
    _oldOpenInfo(key, customTitle, customBody);
    if (key === "GALLERY" && !customBody) renderGal("all");
  };
});
