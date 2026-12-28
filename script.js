const student = {
  rollNo: "220104010042",
  enrollNo: "IFTMU/22/BTME/0042",
  certNo: "IFTM/CERT/2026/14928",
  degNo: "IFTM/DEG/2026/08419",
  name: "AVNISH KUMAR",
  father: "POORAN SINGH",
  mother: "SOMWATI",
  dob: "02/03/1998",
  course: "Bachelor of Technology (B.Tech.)",
  branch: "Mechanical Engineering",
  session: "2022-2026",
  examMonth: "June 2026",
  certIssue: "20 July 2026",
  degIssue: "14 November 2026",
  cgpa: "8.24",
  percent: "78.40%",
  division: "First Division with Distinction",
  photo: "student.jpg",
  sems: [
    { sem: "Semester I", exam: "Dec 2022", cr: 20, max: 1000, sec: 765, sgpa: "8.05" },
    { sem: "Semester II", exam: "Jun 2023", cr: 20, max: 1000, sec: 778, sgpa: "8.18" },
    { sem: "Semester III", exam: "Dec 2023", cr: 20, max: 1000, sec: 752, sgpa: "7.92" },
    { sem: "Semester IV", exam: "Jun 2024", cr: 20, max: 1000, sec: 784, sgpa: "8.24" },
    { sem: "Semester V", exam: "Dec 2024", cr: 20, max: 1000, sec: 790, sgpa: "8.30" },
    { sem: "Semester VI", exam: "Jun 2025", cr: 20, max: 1000, sec: 785, sgpa: "8.25" },
    { sem: "Semester VII", exam: "Dec 2025", cr: 20, max: 1000, sec: 804, sgpa: "8.44" },
    { sem: "Semester VIII", exam: "Jun 2026", cr: 20, max: 1000, sec: 814, sgpa: "8.54" }
  ]
};

const allViews = ["homeView", "resultSearchView", "resultHubView", "certView", "degreeView"];

function showView(id) {
  allViews.forEach((v) => document.getElementById(v).classList.toggle("hidden", v !== id));
  toggleMenu(false);
  window.scrollTo(0, 0);
}

function toggleMenu(open) {
  document.getElementById("sideDrawer").classList.toggle("hidden", !open);
  document.getElementById("drawerBackdrop").classList.toggle("hidden", !open);
}

function navTo(id) { showView(id); }

function openSearch() {
  document.getElementById("searchErr").textContent = "";
  showView("resultSearchView");
}

function searchResult() {
  const val = document.getElementById("rollInput").value.trim().toUpperCase();
  const err = document.getElementById("searchErr");
  if (!val) { err.textContent = "Please enter Roll Number."; return; }
  if (val !== student.rollNo && val !== student.enrollNo) {
    err.textContent = "Record not found. Please check Roll Number.";
    return;
  }
  err.textContent = "";
  document.getElementById("hName").textContent = student.name;
  document.getElementById("hRoll").textContent = student.rollNo;
  document.getElementById("hEnroll").textContent = student.enrollNo;
  document.getElementById("hCourse").textContent = student.course + " - " + student.branch;
  document.getElementById("hCgpa").textContent = student.cgpa + " (" + student.percent + ")";
  showView("resultHubView");
}

function drawBarcode(svgId, text) {
  const svg = document.getElementById(svgId);
  let x = 4, bars = "";
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    for (let b = 0; b < 6; b++) {
      const bit = (code >> b) & 1;
      const w = bit ? 2.6 : 1.3;
      if (b % 2 === 0) bars += `<rect x="${x}" y="2" width="${w}" height="42" fill="#111"/>`;
      x += w + 1.2;
    }
  }
  svg.setAttribute("viewBox", `0 0 ${Math.ceil(x + 4)} 46`);
  svg.innerHTML = bars;
}

function getQrUrl() {
  const verifyLink = window.location.origin + "/?view=result";
  return "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(verifyLink);
}

function openCertificate() {
  const map = {
    cNo: student.certNo, cRoll: student.rollNo, cEnroll: student.enrollNo,
    cName: student.name, cFather: student.father, cMother: student.mother,
    cDob: student.dob, cSession: student.session, cExam: student.examMonth,
    cCourse: student.course + " — " + student.branch, cIssue: student.certIssue,
    cPercent: student.percent, cCgpa: student.cgpa, cDiv: student.division
  };
  Object.keys(map).forEach((k) => (document.getElementById(k).textContent = map[k]));
  document.getElementById("cPhoto").src = student.photo;
  document.getElementById("cQr").src = getQrUrl();
  drawBarcode("cBarcode", student.certNo + "-" + student.rollNo);
  document.getElementById("cBcTxt").textContent = student.certNo + " | " + student.rollNo;

  let totCr = 0, totMax = 0, totSec = 0, rows = "";
  student.sems.forEach((s) => {
    totCr += s.cr; totMax += s.max; totSec += s.sec;
    rows += `<tr><td>${s.sem}</td><td>${s.exam}</td><td>${s.cr}</td><td>${s.max}</td><td>${s.sec}</td><td>${s.sgpa}</td><td>PASS</td></tr>`;
  });
  rows += `<tr class="tot-row"><td colspan="2">GRAND TOTAL</td><td>${totCr}</td><td>${totMax}</td><td>${totSec}</td><td>${student.cgpa}</td><td>PASS</td></tr>`;
  document.getElementById("cMarksBody").innerHTML = rows;
  showView("certView");
}

function openDegree() {
  const map = {
    dNo: student.degNo, dRoll: student.rollNo, dEnroll: student.enrollNo,
    dName: student.name, dFather: student.father, dMother: student.mother,
    dCourse: student.course, dBranch: student.branch, dSession: student.session,
    dExam: student.examMonth, dDiv: student.division, dCgpa: student.cgpa,
    dIssue: student.degIssue, dIssue2: student.degIssue
  };
  Object.keys(map).forEach((k) => (document.getElementById(k).textContent = map[k]));
  document.getElementById("dPhoto").src = student.photo;
  document.getElementById("dQr").src = getQrUrl();
  drawBarcode("dBarcode", student.degNo + "-" + student.rollNo);
  document.getElementById("dBcTxt").textContent = student.degNo + " | " + student.rollNo;
  showView("degreeView");
}

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get("view") === "result") openSearch();
});
toggleMenu = function (open) {
  document.getElementById("sideDrawer").classList.toggle("open", open);
  document.getElementById("drawerBackdrop").classList.toggle("hidden", !open);
};

window.addEventListener("DOMContentLoaded", () => {
  const drawer = document.getElementById("sideDrawer");
  if (drawer) drawer.classList.remove("hidden");

  // 1. Live Hero Slider
  const hero = document.querySelector(".hero");
  if (hero) {
    const slides = [
      { bg: "linear-gradient(135deg,#0d2152,#1a3d8f 55%,#0f2557)", h: "IFTM University, Moradabad", p: "Lodhipur Rajput, Delhi Road (NH-24), Moradabad (U.P.) — NAAC 'A' Grade Accredited Multidisciplinary University." },
      { bg: "linear-gradient(135deg,#1e3a8a,#b45309 65%,#0f172a)", h: "Admissions & Examinations 2026-27", p: "Engineering, Pharmacy, Management, Law & Sciences — 50+ Programmes across 10+ On-Campus Schools." },
      { bg: "linear-gradient(135deg,#0f2942,#15803d 65%,#0c1f4a)", h: "10,000+ Students & Top Global Placements", p: "Dedicated Training & Placement Cell partnered with Sun Pharma, Bosch, ICICI Bank, MG Motor & Tech Mahindra." }
    ];
    let idx = 0;
    const dots = document.createElement("div");
    dots.className = "hero-dots";
    slides.forEach((_, i) => {
      const d = document.createElement("span");
      d.className = "hero-dot" + (i === 0 ? " active" : "");
      d.onclick = () => setSlide(i);
      dots.appendChild(d);
    });
    hero.appendChild(dots);
    function setSlide(i) {
      idx = i;
      hero.style.background = slides[i].bg;
      hero.querySelector("h1").textContent = slides[i].h;
      hero.querySelector("p").textContent = slides[i].p;
      dots.querySelectorAll(".hero-dot").forEach((el, k) => el.classList.toggle("active", k === i));
    }
    setInterval(() => setSlide((idx + 1) % slides.length), 3500);
  }

  // 2. Live Vertical Auto-Scroll (News & Programs)
  document.querySelectorAll(".news-list, .prog-ul").forEach((ul) => {
    const box = document.createElement("div");
    box.className = "live-box";
    ul.parentNode.insertBefore(box, ul);
    box.appendChild(ul);
    ul.innerHTML += ul.innerHTML;
    ul.classList.add("live-track");
  });

  // 3. Live Horizontal Recruiters Slider
  const rec = document.querySelector(".rec-grid");
  if (rec) {
    const wrap = document.createElement("div");
    wrap.className = "rec-slider";
    rec.parentNode.insertBefore(wrap, rec);
    wrap.appendChild(rec);
    rec.innerHTML += rec.innerHTML;
    rec.classList.add("rec-track");
  }
});
