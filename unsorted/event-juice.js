/* [mod] Event Juice: animaciones y sonidos para las tarjetas de eventos.
 *
 * No toca game.html: envuelve jCard (el popup de eventos/resultados) y le añade
 * entrada animada, sonido, brillo verde/rojo y un shake suave cuando el evento
 * es malo (lesión, multa, pérdida, etc.). Respeta "reduce motion" y el ajuste
 * de sonido del juego.
 */
(() => {
  "use strict";

  if (window.FL_EVENT_JUICE_LOADING) return;
  window.FL_EVENT_JUICE_LOADING = true;

  // Word-start boundaries so "gan" does not match "gang", "sign" does not match "design", "miss" not "mission".
  const GOOD =
    /\b(?:wins?|won|goals?|scor(?:e|ed|es|ing)|promot|signed|sold|champion|trophy|great|success|improv|unlocked|raise[ds]?|bonus|victoria|gan(?:ó|aste|amos|aron|as)\b|gol(?:es)?\b|campe|mejor|subid|bono|éxito|exito|premio)/i;
  const BAD =
    /\b(?:injur|suspend|banned|fined|fines|fired|lost|lose|fail|arrest|prison|damage|crash|missed|reject|broke\b|debt|hospital|death|killed|attack|robbed|scam|diagnos|penalt|lesion|lesión|suspens|multa|perd[ií]|cárcel|carcel|fracas|robo\b|estafa|enferm|muerte|muere|atac|accidente)/i;

  // Only RESULT cards get a tone. A card with buttons is a decision (nothing has happened yet), and some tags are
  // just information, so they stay silent.
  const SILENT_TAGS = /^(news|message)$/i;
  function toneOf(opts) {
    if (!opts) return "neutral";
    const rows = Array.isArray(opts.rows) ? opts.rows : [];
    const choices = Array.isArray(opts.choices) ? opts.choices : [];
    if (choices.length || opts.surprise) return "neutral";
    if (SILENT_TAGS.test(String(opts.tag || ""))) return "neutral";
    if (opts.green) return "good";
    const vals = rows.map((r) => String(r[1] ?? ""));
    if (vals.some((v) => /^[−-]\s*[$€£]?\d/.test(v))) return "bad";
    if (vals.some((v) => /^\+\s*[$€£]?\d/.test(v))) return "good";
    const text = [opts.title, opts.lead, ...rows.map((r) => `${r[0]} ${r[1]}`)].filter(Boolean).join(" ");
    if (BAD.test(text)) return "bad";
    if (GOOD.test(text)) return "good";
    return "neutral";
  }

  function sound(name) {
    try {
      if (typeof play === "function") play(name);
    } catch {}
  }

  function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch {}
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function animate(card, tone) {
    if (!card?.isConnected || card.hasAttribute("data-evl-story") || card.classList.contains("jcw-out")) return;
    if (tone !== "bad" && tone !== "good") return;
    const good = tone === "good";
    if (!reduce.matches) {
      // A single short accent leaves the card's entrance and artwork intact.
      card.animate([
        { outline: "2px solid " + (good ? "rgba(51,196,90,.7)" : "rgba(220,50,40,.7)"), outlineOffset: "1px" },
        { outline: "2px solid transparent", outlineOffset: "5px" }
      ], { duration: 430, delay: 100, easing: "ease-out" });
    }
    sound(good ? "coins" : "buzzer");
    vibrate(good ? [35, 35, 35] : [90, 50, 90]);
  }

  window.FL_EVENT_JUICE = {
    tone: toneOf,
    onCard: (card, opts) => { if (!opts?.lifeStory) animate(card, toneOf(opts)); },
    replay: tone => animate(document.querySelector("#ev .jcw"), tone || "neutral"),
  };
  window.FL_EVENT_JUICE_LOADING = false;
})();
