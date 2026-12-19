// Shared motion for the live journal, native menu renderer and rebuilt HUD bars.
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ease = "cubic-bezier(.2,.75,.22,1)";
  const journal = document.getElementById("log");
  const screen = document.getElementById("screen");
  const list = document.getElementById("sList");
  const title = document.getElementById("sTitle");
  const back = document.getElementById("sBack");
  let journalFrame = 0;
  let instantScroll = false;
  let scrollTarget = -1;
  let newLines = [];
  let menuFrame = 0;
  let menuTitle = "";
  let menuWasOpen = false;
  let menuDirection = 1;
  let menuMotion;
  let titleMotion;

  function followJournal(instant = false) {
    if (!journal) return;
    instantScroll ||= instant;
    if (journalFrame) return;
    journalFrame = requestAnimationFrame(() => {
      journalFrame = 0;
      const target = Math.max(0, journal.scrollHeight - journal.clientHeight);
      const immediate = instantScroll || reducedMotion.matches || document.hidden;
      instantScroll = false;
      if (immediate || target !== scrollTarget) {
        journal.scrollTo({ top: target, behavior: immediate ? "instant" : "smooth" });
        scrollTarget = target;
      }
      if (!immediate && !screen.classList.contains("open")) {
        for (const line of newLines.slice(-5)) {
          if (line.isConnected) line.animate([
            { opacity: .6 },
            { opacity: 1 }
          ], { duration: 320, easing: ease });
        }
      }
      newLines = [];
    });
  }

  if (journal) {
    new MutationObserver(records => {
      // A new life or restored save replaces the journal. Jump directly to the
      // current year, and animate only newly appended entries during play.
      const replaced = records.some(record => record.target === journal && record.removedNodes.length);
      if (replaced) {
        newLines = [];
        followJournal(true);
        return;
      }
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches(".year")) {
            newLines.push(...node.querySelectorAll(":scope > h3, :scope > p"));
          } else if (node.matches("p, h3") && node.parentElement?.matches(".year")) {
            newLines.push(node);
          }
        }
      }
      if (newLines.length) followJournal();
    }).observe(journal, { childList: true, subtree: true });

    const stopFollowing = () => {
      if (journalFrame) cancelAnimationFrame(journalFrame);
      journalFrame = 0;
      instantScroll = false;
      newLines = [];
      // Cancel an in-flight native glide so browsing old years responds immediately.
      if (scrollTarget >= 0 && Math.abs(journal.scrollTop - scrollTarget) > 1) {
        journal.scrollTo({ top: journal.scrollTop, behavior: "instant" });
      }
      scrollTarget = -1;
    };
    journal.addEventListener("wheel", stopFollowing, { passive: true });
    journal.addEventListener("pointerdown", stopFollowing, { passive: true });
    journal.addEventListener("touchstart", stopFollowing, { passive: true });
    journal.addEventListener("keydown", event => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) stopFollowing();
    });
  }

  function noteDirection(direction) {
    menuDirection = direction < 0 ? -1 : 1;
  }

  function refreshMenu() {
    menuFrame = 0;
    const open = screen.classList.contains("open");
    const current = title.textContent.trim();
    if (!open || current !== menuTitle) {
      menuMotion?.cancel();
      titleMotion?.cancel();
    }
    // A live grid is never cloned or reparented. This keeps scrolling, focus,
    // handlers, specialized views and dashboard layout inside the actual panel.
    if (open && menuWasOpen && current !== menuTitle && !reducedMotion.matches &&
        !screen.classList.contains("snap")) {
      const offset = 12 * menuDirection;
      menuMotion = list.animate([
        { opacity: .64, translate: offset + "px 0" },
        { opacity: 1, translate: "0 0" }
      ], { duration: 300, easing: ease });
      titleMotion = title.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 200, easing: ease });
    }
    menuTitle = current;
    menuWasOpen = open;
    menuDirection = 1;
  }

  if (screen && list && title && back) {
    const schedule = () => {
      if (!menuFrame) menuFrame = requestAnimationFrame(refreshMenu);
    };
    screen.addEventListener("click", event => noteDirection(back.contains(event.target) ? -1 : 1), true);
    const observer = new MutationObserver(schedule);
    observer.observe(screen, { attributes: true, attributeFilter: ["class"] });
    observer.observe(title, { childList: true, subtree: true, characterData: true });
    schedule();
  }

  function captureStats(panel) {
    const values = new Map();
    if (reducedMotion.matches || document.hidden) return values;
    for (const bar of panel.querySelectorAll("[data-stat-surface]")) {
      const fill = bar.querySelector(".fill");
      if (!fill) continue;
      let value = parseFloat(fill.style.width);
      const running = fill.getAnimations().some(animation => animation.id === "evl-stat-motion");
      const track = fill.parentElement;
      if (running && track.clientWidth > 0) value = parseFloat(getComputedStyle(fill).width) / track.clientWidth * 100;
      if (Number.isFinite(value)) values.set(bar.dataset.statSurface, value);
    }
    return values;
  }

  function animateStats(panel, previous) {
    for (const bar of panel.querySelectorAll("[data-stat-surface]")) {
      const fill = bar.querySelector(".fill");
      const from = previous.get(bar.dataset.statSurface);
      const to = parseFloat(fill?.style.width);
      if (!Number.isFinite(from) || !Number.isFinite(to) || Math.abs(from - to) < .5) continue;
      const animation = fill.animate([
        { width: from + "%" },
        { width: to + "%" }
      ], { duration: 460, easing: ease });
      animation.id = "evl-stat-motion";
    }
  }

  window.EverlifeMotion = { followJournal, noteDirection, captureStats, animateStats, popupExitMs: 210 };
})();