if (typeof student !== "undefined") student.certIssue = "14 August 2026";

function makeInkSeal(idx, isDeg) {
  const tId = "stTop" + idx, bId = "stBot" + idx;
  const l1 = isDeg ? "OFFICIAL SEAL" : "OFFICE OF THE";
  const l2 = isDeg ? "IFTM UNIVERSITY" : "CONTROLLER OF";
  const l3 = isDeg ? "MORADABAD" : "EXAMINATIONS";
  return `<svg class="ink-seal" viewBox="0 0 130 130" aria-label="Seal">
    <defs>
      <path id="${tId}" d="M 22,65 A 43,43 0 1,1 108,65"/>
      <path id="${bId}" d="M 18,65 A 47,47 0 0,0 112,65"/>
    </defs>
    <circle cx="65" cy="65" r="59" fill="none" stroke="#1d3b8b" stroke-width="2.1"/>
    <circle cx="65" cy="65" r="55" fill="none" stroke="#1d3b8b" stroke-width="0.9"/>
    <circle cx="65" cy="65" r="34" fill="none" stroke="#1d3b8b" stroke-width="1"/>
    <text font-size="8.6" font-weight="700" fill="#1d3b8b" letter-spacing="1.2" font-family="Georgia,serif">
      <textPath href="#${tId}" startOffset="50%" text-anchor="middle">IFTM UNIVERSITY</textPath>
    </text>
    <text font-size="7.8" font-weight="700" fill="#1d3b8b" letter-spacing="1" font-family="Georgia,serif">
      <textPath href="#${bId}" startOffset="50%" text-anchor="middle">MORADABAD (U.P.)</textPath>
    </text>
    <text x="65" y="54" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">${l1}</text>
    <text x="65" y="64" text-anchor="middle" font-size="7" font-weight="800" fill="#1d3b8b" font-family="Arial,sans-serif">${l2}</text>
    <text x="65" y="74" text-anchor="middle" font-size="6.4" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">${l3}</text>
    <text x="65" y="83" text-anchor="middle" font-size="5.8" font-weight="700" fill="#1d3b8b" font-family="Arial,sans-serif">ESTD. 2010</text>
  </svg>`;
}

window.addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = `.doc-sheet{background:#fffdf8!important;border:3px double #132c66!important;outline:1px solid #b48a2c;outline-offset:-8px;position:relative;overflow:hidden}
  .doc-wm{position:absolute!important;top:54%!important;left:50%!important;transform:translate(-50%,-50%)!important;width:270px!important;height:auto!important;opacity:.045!important;pointer-events:none!important;z-index:0!important}
  .doc-inner{position:relative;z-index:2}
  .doc-top-meta{position:relative;z-index:3;background:#fffdf8;padding-bottom:4px;margin-bottom:4px!important}
  .doc-banner{padding:10px 14px!important;margin-bottom:8px!important;overflow:hidden!important}
  .doc-banner img{max-height:54px!important;width:auto!important;object-fit:contain!important;display:block;margin:0 auto 3px!important}
  .qr-wrap span{display:none!important}
  .qr-wrap img{padding:3px;background:#fff;border:1px solid #cbd5e1;display:block}
  .sec-codes{margin:8px 0 12px!important;align-items:center!important}
  .seal-circle{border:none!important;background:transparent!important;width:88px!important;height:88px!important;padding:0!important;display:flex!important;align-items:center;justify-content:center}
  .ink-seal{width:86px;height:86px;opacity:.76;transform:rotate(-6deg)}
  .agg-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#f8fafc;border:1px solid #cbd5e1;padding:6px 10px;font-size:11.8px!important;line-height:1.35!important;margin:6px 0 10px!important;white-space:nowrap}
  .sign-footer{align-items:flex-end!important;gap:10px!important;margin-top:8px!important}
  .staff-sig{text-align:center;min-width:100px}
  .staff-sig svg{width:76px;height:24px;display:block;margin:0 auto 2px}
  .staff-sig .sign-line{font-size:10.5px!important;padding-top:2px!important}
  .doc-notes{margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1;font-size:9.3px;line-height:1.42;color:#334155}
  @media print{.doc-sheet,.doc-top-meta{background:#fff!important}}`;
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
      inner.insertAdjacentHTML("beforeend", `<div class="doc-notes"><strong>Notes:</strong> 1. Medium of Instruction: English. &nbsp;2. Conversion Formula: Percentage = (CGPA &minus; 0.40) &times; 10. &nbsp;3. Minimum Pass Marks: 40% aggregate in Theory &amp; 50% in Practical/Project. &nbsp;4. Errors and omissions excepted; any discrepancy must be reported to the Office of COE within 15 days of issue.</div>`);
    }
  });
});
