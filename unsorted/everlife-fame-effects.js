(() => {
  const phone = document.querySelector(".phone");
  const overlay = document.querySelector("body > .evl-fame-effects");
  const sweep = overlay?.querySelector(".evl-fame-sweep");
  if (!phone || !sweep) return;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let wasFamous = phone.classList.contains("famous");
  let spotlight;

  function sync() {
    const famous = phone.classList.contains("famous");
    const justBecameFamous = famous && !wasFamous;
    wasFamous = famous;

    overlay.hidden = !famous || phone.matches(".set-nofamefx, .died, .picking, .bl-locked");
    if (overlay.hidden) {
      spotlight?.cancel();
      return;
    }
    if (!justBecameFamous || motion.matches) return;

    spotlight?.cancel();
    spotlight = sweep.animate([
      { opacity: 0, transform: "translateY(-90%)" },
      { opacity: 0.82, offset: 0.30 },
      { opacity: 0.68, offset: 0.65 },
      { opacity: 0, transform: "translateY(90%)" }
    ], { duration: 2400, easing: "ease-in-out" });
  }
  new MutationObserver(sync).observe(phone, { attributes: true, attributeFilter: ["class"] });
  sync();
})();
