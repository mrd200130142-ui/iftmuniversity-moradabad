if (typeof student !== "undefined") student.certIssue = "14 August 2026";

function makeInkSeal(idx, isDeg) {
  const pid = "sealRing" + idx;
  const sub1 = isDeg ? "OFFICIAL SEAL" : "OFFICE OF THE";
  const sub2 = isDeg ? "IFTM UNIVERSITY" : "CONTROLLER OF";
  const sub3 = isDeg ? "MORADABAD" : "EXAMINATIONS";
  return `<svg class="ink-seal" viewBox="0 0 130 130" aria-label="Seal">
    <defs><path id="${pid}" d="M65,65 m-45.5,0 a45.5,45.5 0 1,1 91,0 a45.5,45.5 0 1,1 -91,0"/></defs>
    <circle cx="65" cy="65" r="59" fill="none" stroke="#1d3b8b" stroke-width="2.2"/>
    <circle cx="65" cy="65" r="55" fill="none" stroke="#1d3b8b" stroke-width="0.9"/>
    <circle cx="65" cy="65" r="35" fill="none" stroke="#1d3b8b" stroke-width="1.1"/>
    <text font-size="8.4" font-weight="700" fill="#1d3b8b" letter-spacing="1.45" font-family="Georgia,serif">
      <textPath href="#${pid}" startOffset="2%">&#9733; IFTM UNIVERSITY &bull; MORADABAD (U.P.) &bull;</textPath>
    </text>
    <text x="65" y="55" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">${sub1}</text>
    <text x="65" y="65" text-anchor="middle" font-size="7.3" font-weight="800" fill="#1d3b8b" font-family="Arial,sans-serif">${sub2}</text>
    <text x="65" y="75" text-anchor="middle" font-size="6.8" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">${sub3}</text>
    <text x="65" y="86" text-anchor="middle" font-size="6.2" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">ESTD. 2010</text>
  </svg>`;
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.doc-sheet{background:#fffdf8!important;border:3px double #132c66!important;outline:1px solid #b48a2c;outline-offset:-8px;position:relative;overflow:hidden}
  .doc-wm{position:absolute!important;top:53%!important;left:50%!important;transform:translate(-50%,-50%)!important;width:300px!important;height:auto!important;opacity:.055!important;pointer-events:none!important;z-index:0!important}
  .doc-inner{position:relative;z-index:2}
  .doc-banner{padding:10px 14px!important;margin-bottom:8px!important;overflow:hidden!important}
  .doc-banner img{max-height:56px!important;width:auto!important;object-fit:contain!important;display:block;margin:0 auto 3px!important}
  .qr-wrap span{display:none!important}
  .qr-wrap img{padding:3px;background:#fff;border:1px solid #cbd5e1;display:block}
  .seal-circle{border:none!important;background:transparent!important;width:104px!important;height:104px!important;padding:0!important;display:flex!important;align-items:center;justify-content:center}
  .ink-seal{width:102px;height:102px;opacity:.78;transform:rotate(-7deg);filter:contrast(1.08)}
  .agg-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#f8fafc;border:1px solid #cbd5e1;padding:6px 10px;font-size:11.8px!important;line-height:1.35!important;margin:6px 0 10px!important;white-space:nowrap}
  .sign-footer{align-items:flex-end!important;gap:10px!important}
  .staff-sig{text-align:center;min-width:105px}
  .staff-sig svg{width:78px;height:26px;display:block;margin:0 auto 2px}
  .staff-sig .sign-line{font-size:10.5px!important;padding-top:2px!important}
  .doc-notes{margin-top:10px;padding-top:6px;border-top:1px solid #cbd5e1;font-size:9.5px;line-height:1.45;color:#334155}
  @media print{.doc-sheet{background:#fff!important}}`;
  document.head.appendChild(st);

  const cTitle = document.querySelector("#certView .doc-title");
  if (cTitle) cTitle.textContent = "CONSOLIDATED STATEMENT OF MARKS";

  const agg = document.getElementById("cDiv")?.parentElement;
  if (agg) {
    agg.className = "agg-bar";
    agg.innerHTML = `<span><strong>Aggregate:</strong> <span id="cPercent"></span></span><span><strong>CGPA:</strong> <span id="cCgpa"></span></span><span><strong>Division:</strong> <span id="cDiv"></span></span>`;
  }

  document.querySelectorAll(".seal-circle").forEach((el, i) => {
    el.innerHTML = makeInkSeal(i, !!el.closest("#degreeView"));
  });

  const s1 = `<svg viewBox="0 0 100 32" fill="none"><path d="M12 24 C20 6,30 8,26 22 C32 14,44 12,50 20 C58 14,72 16,86 15" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const s2 = `<svg viewBox="0 0 100 32" fill="none"><path d="M14 20 C24 8,32 26,42 14 C50 8,58 22,68 16 C76 12,82 18,90 15" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/></svg>`;

  ["#certView", "#semView"].forEach((sel) => {
    const ft = document.querySelector(sel + " .sign-footer");
    const coe = ft?.querySelector(".sign-col");
    if (ft && coe) {
      coe.insertAdjacentHTML("beforebegin", `<div class="staff-sig">${s1}<div class="sign-line">Prepared by</div></div><div class="staff-sig">${s2}<div class="sign-line">Checked by</div></div>`);
    }
    const inner = document.querySelector(sel + " .doc-inner");
    if (inner) {
      inner.insertAdjacentHTML("beforeend", `<div class="doc-notes"><strong>Notes:</strong> 1. Medium of Instruction: English. &nbsp;2. Conversion Formula: Percentage = (CGPA &minus; 0.40) &times; 10. &nbsp;3. Minimum Pass Marks: 40% aggregate in Theory &amp; 50% in Practical/Project. &nbsp;4. Errors and omissions excepted; authenticity verifiable electronically via QR code.</div>`);
    }
  });
});
