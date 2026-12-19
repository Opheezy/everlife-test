// Labels are existing UI strings. Mark the adjacent track for optional individual stat skins.
window.EverlifeIdentifyStatBars = panel => {
  for (const label of panel.querySelectorAll(".stat-l")) {
    const bar = label.nextElementSibling;
    if (!bar?.classList.contains("bar")) continue;
    let caption = label.querySelector(":scope > .evl-stat-caption");
    if (!caption) {
      const textNodes = [...label.childNodes].filter(node => node.nodeType === 3);
      if (!textNodes.some(node => node.textContent.trim())) continue;
      caption = document.createElement("span");
      caption.className = "evl-stat-caption";
      textNodes[0].before(caption);
      caption.append(...textNodes);
    }
    const name = caption.textContent.trim();
    if (name) bar.dataset.statSurface = name.toLowerCase().replace(/\s+/g,"-");
  }
};
// Shared presentation for live game values and the isolated Studio sample.
window.EverlifeStatBar = (e, t) =>
`<div class="bar"><div class="bi"><div class="fill ${t}" style="width:${e}%"><span class="fin${e >= 75 ? " hi" : ""}">${e}%</span></div></div><span class="pct${e >= 75 ? " in" : ""}">${e}%</span></div>`;
