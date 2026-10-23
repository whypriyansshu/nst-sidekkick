(() => {
  const C = window.SIDEKICK_CONFIG, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* Download destination: one resolution, applied to every [data-download] link. */
  const store = C.download.store.url, useStore = C.download.mode === "store" && /^https:\/\/chromewebstore\.google\.com\//.test(store);
  document.documentElement.dataset.mode = useStore ? "store" : "zip";
  $$("[data-download]").forEach(a => {
    if (useStore) { a.href = store; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("download"); }
    else { a.href = C.download.zip.url; a.setAttribute("download", C.download.zip.filename); }
    const l = $(".label", a); if (l && a.dataset.download === "primary") l.textContent = useStore ? "Add to Chrome" : "Download NST Sidekick";
  });
  /* Mobile nav */
  const nav = $("#nav"), tg = $("#navToggle");
  tg.addEventListener("click", () => { const o = nav.classList.toggle("open"); tg.setAttribute("aria-expanded", o); });
  $$("a", nav).forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); tg.setAttribute("aria-expanded", false); }));
  /* Auto-hide header: slides away on scroll down, returns on scroll up and at the top */
  const hdr = $(".top"), THRESHOLD = 8; let lastY = window.scrollY, ticking = false;
  const setHidden = h => hdr.classList.toggle("is-hidden", h);
  function onScroll() {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    if (y <= 10 || nav.classList.contains("open") || hdr.matches(":focus-within")) { setHidden(false); lastY = y; return; }
    if (Math.abs(y - lastY) < THRESHOLD) return;           /* ignore tiny trackpad movements */
    setHidden(y > lastY && y > hdr.offsetHeight);           /* hide only once past the header */
    lastY = y;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  hdr.addEventListener("focusin", () => setHidden(false));  /* keyboard users always reach the header */
  onScroll();
  /* Demo: recreation of the popup + floating toolbar (limits taken from the extension source) */
  const MIN = 12, MAX = 36, DEF = 14; let size = DEF;
  const code = $("#code"), bar = $("#bar"), stage = $("#stage"), tgl = $("#pToggle"), note = $("#pNote");
  const ids = ["minus", "plus", "reset", "size", "pMinus", "pPlus", "pReset", "pSize"], E = Object.fromEntries(ids.map(i => [i, $("#" + i)]));
  function render() {
    code.style.fontSize = size + "px"; code.style.lineHeight = Math.round(size * 1.5) + "px";
    E.size.textContent = E.pSize.textContent = size + " px";
    E.minus.disabled = E.pMinus.disabled = size <= MIN; E.plus.disabled = E.pPlus.disabled = size >= MAX;
  }
  const set = n => { size = n; render(); note.hidden = true; };
  [["minus", "pMinus"], ["plus", "pPlus"]].forEach(([a, b], i) => [a, b].forEach(k => E[k].onclick = () => set(Math.max(MIN, Math.min(MAX, size + (i ? 1 : -1))))));
  E.reset.onclick = E.pReset.onclick = () => set(DEF);
  tgl.addEventListener("click", () => {
    const on = tgl.getAttribute("aria-pressed") !== "true"; tgl.setAttribute("aria-pressed", on); bar.hidden = !on;
    note.textContent = on ? "Floating editor controls are on. Drag the toolbar to move it." : "Floating editor controls are off."; note.hidden = false;
  });
  let drag = null;
  bar.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; const r = bar.getBoundingClientRect(); drag = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top }; bar.setPointerCapture(e.pointerId); e.preventDefault(); });
  bar.addEventListener("pointermove", e => { if (!drag || e.pointerId !== drag.id) return; const s = stage.getBoundingClientRect();
    bar.style.left = Math.max(0, Math.min(s.width - bar.offsetWidth, e.clientX - s.left - drag.dx)) + "px";
    bar.style.top = Math.max(0, Math.min(s.height - bar.offsetHeight, e.clientY - s.top - drag.dy)) + "px"; bar.style.right = bar.style.bottom = "auto"; });
  ["pointerup", "pointercancel"].forEach(t => bar.addEventListener(t, () => { drag = null; }));
  render();
  /* Feedback form */
  const form = $("#feedback"), st = $("#fbStatus");
  if (!C.support.feedbackEndpoint) form.hidden = true;
  form.addEventListener("submit", async e => {
    e.preventDefault(); const b = $("button", form), msg = form.message.value.trim();
    const say = (t, k = "") => { st.textContent = t; st.className = "status " + k; st.hidden = !t; };
    if (msg.length < 3) return say("Add a little more detail so we can act on it.", "err");
    b.disabled = true; say("Sending…");
    try {
      const r = await fetch(C.support.feedbackEndpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow",
        body: JSON.stringify({ type: "submit-feedback", category: form.category.value, message: msg, email: form.email.value.trim(), website: form.website.value }) });
      const j = await r.json().catch(() => null); if (!r.ok || !j || !j.ok) throw 0;
      form.reset(); say("Thanks, your feedback was sent.", "ok");
    } catch { say("We couldn't confirm delivery. Check your connection, or send it from the extension's Feedback & Support button instead.", "err"); }
    finally { b.disabled = false; }
  });
  $$("[data-creator]").forEach(a => { a.href = C.support.creator.url; a.textContent = C.support.creator.name; });
  $("#year").textContent = new Date().getFullYear();
})();
