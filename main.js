// Box turn: scroll progress through the stage rotates the box from front to back.
(() => {
  const box = document.getElementById("box");
  const pin = document.querySelector(".stage-pin");
  const stage = document.querySelector(".stage");
  const hint = document.querySelector(".pitch-hint");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ticking = false;

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function update() {
    ticking = false;
    if (!box || !pin || !stage || reduce.matches) return;
    const r = stage.getBoundingClientRect();
    const travel = r.height - window.innerHeight;
    const raw = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
    // Hold the cover for the first 10% of travel, then turn.
    const p = ease(Math.min(1, Math.max(0, (raw - 0.1) / 0.66)));
    pin.style.setProperty("--p", p.toFixed(4));
    // Last stretch: the back face comes up toward the reader before the panel takes over.
    const q = ease(Math.min(1, Math.max(0, (raw - 0.78) / 0.14)));
    pin.style.setProperty("--q", q.toFixed(4));
    if (hint) hint.style.opacity = raw > 0.04 ? "0" : "";
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  reduce.addEventListener?.("change", () => { pin?.style.removeProperty("--p"); pin?.style.removeProperty("--q"); update(); });
  update();
})();

// Screenshot viewer.
(() => {
  const dlg = document.getElementById("viewer");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const img = document.createElement("img");
  dlg.append(img);
  document.querySelectorAll(".frame[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.querySelector("img");
      img.src = btn.dataset.full;
      img.alt = src ? src.alt : "";
      dlg.showModal();
    });
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { img.removeAttribute("src"); });
})();
