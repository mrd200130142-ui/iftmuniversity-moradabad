const stuData = [
  { img: "stu1", clr: "#e81e8c", name: "Priya Sharma", course: "B.Pharm 2020-2024", msg: "IFTM University is a place where we find mingling of learning, fun, culture, sports and personality brightening activities. I thank my Pharmacy department and faculty members for constant guidance." },
  { img: "stu2", clr: "#00b894", name: "Vishakha Rastogi", course: "BBA 2021-2024", msg: "Excellent campus infrastructure, modern classrooms, and supportive faculty helped me build strong communication skills and clear campus placement interviews with confidence." },
  { img: "stu3", clr: "#6366f1", name: "Sakshi Saxena", course: "B.Sc. 2021-2024", msg: "From central library resources to co-curricular events and seminars, IFTM University provides a disciplined and motivating environment for every student to grow." },
  { img: "stu4", clr: "#2196f3", name: "Ankit Goel", course: "B.Tech. 2020-2024", msg: "The university has always believed in overall development of students. Regular lab sessions, aptitude classes, and dedicated teachers guide us at each step towards strong industry placements." },
  { img: "stu5", clr: "#f59e0b", name: "Surya Pratap Singh", course: "B.Ed. 2022-2024", msg: "IFTM University provides an opportunity to transform the mindset of its students by inculcating virtues and leadership qualities so that they become responsible professionals of tomorrow." }
];

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.sec-row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:18px 0 12px}.sec-row .sec-h{margin:0!important}.v-btn{background:#1d7ce2;color:#fff;border:2px solid #0f172a;padding:6px 14px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}.h-scroll{display:flex;gap:14px;overflow-x:auto;padding-bottom:10px;margin-bottom:22px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}.aw-card{min-width:240px;max-width:240px;background:#fff;border:12px solid #595959;padding:8px;flex-shrink:0;scroll-snap-align:start;box-shadow:0 3px 10px rgba(0,0,0,.15)}.aw-card img{width:100%;height:220px;object-fit:contain;display:block;background:#fff}.st-card{min-width:245px;max-width:245px;background:#fff;border:1px solid #d1d5db;border-bottom:4px solid #cbd5e1;border-radius:6px;overflow:hidden;flex-shrink:0;scroll-snap-align:start;text-align:center}.st-arc{height:76px;border-radius:0 0 50% 50%;width:120%;margin-left:-10%}.st-pic{width:96px;height:96px;border-radius:50%;border:4px solid #fff;object-fit:cover;object-position:top center;margin:-48px auto 10px;display:block;box-shadow:0 2px 8px rgba(0,0,0,.22);background:#f1f5f9}.st-name{font-size:15px;font-weight:700;color:#374151;padding:0 12px}.st-crs{font-size:12.5px;color:#6b7280;margin:3px 0 12px}.st-msg{font-size:12.5px;line-height:1.6;color:#4b5563;text-align:left;padding:0 14px 16px;max-height:125px;overflow-y:auto}`;
  document.head.appendChild(st);

  const sg = document.querySelector(".stats-grid");
  if (!sg) return;

  const awHtml = [1, 2, 3, 4, 5].map((n) => `<div class="aw-card"><img src="award${n}.jpg" alt="Award ${n}" onerror="tryExt(this,'award${n}','.aw-card')"/></div>`).join("");
  const stHtml = stuData.map((s) => `<div class="st-card"><div class="st-arc" style="background:${s.clr}"></div><img class="st-pic" src="${s.img}.jpg" alt="${s.name}" onerror="tryExt(this,'${s.img}','.st-card')"/><div class="st-name">${s.name}</div><div class="st-crs">${s.course}</div><div class="st-msg">${s.msg}</div></div>`).join("");

  sg.insertAdjacentHTML("afterend", `
    <div class="sec-row"><h2 class="sec-h">Awards &amp; Achievements</h2><button class="v-btn" onclick="openInfoPage('IQAC')">VIEW ALL</button></div>
    <div class="h-scroll">${awHtml}</div>
    <div class="sec-row"><h2 class="sec-h">Student Says</h2><button class="v-btn" onclick="openInfoPage('CAMPUS LIFE')">VIEW ALL</button></div>
    <div class="h-scroll">${stHtml}</div>
  `);
});
