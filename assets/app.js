// Karte und Stufenliste: ein Klick auf ein Bundesland öffnet die passende Stufe.
const root = document.documentElement;
root.classList.add("js");
const map = document.querySelector(".map");
if (map) {
  const levels = [...document.querySelectorAll(".level")];
  const sel = document.getElementById("sel");
  const show = (id, state) => {
    levels.forEach(l => {
      const on = l.dataset.level === id;
      l.classList.toggle("is-open", on);
      l.querySelector("button").setAttribute("aria-expanded", String(on));
      l.querySelectorAll("li").forEach(li => li.classList.toggle("is-on", li.textContent === state));
    });
    map.dataset.active = id;
    const p = state && map.querySelector(`path[data-state="${state}"]`);
    sel.setAttribute("d", p ? p.getAttribute("d") : "");
  };
  levels.forEach(l => l.querySelector("button").addEventListener("click", () => show(l.dataset.level)));
  map.addEventListener("click", e => {
    const s = e.target.dataset.state;
    if (!s) return;
    const p = map.querySelector(`path[data-state="${s}"]`);
    show([...p.classList].find(c => c.startsWith("lvl-")).slice(4), s);
  });
  show("kern");
}

// Einstieg: Fenster gehen nacheinander an, sobald das Bild geladen und die Seite zu sehen ist.
const lit = document.querySelector(".lit");
if (lit && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const full = lit.closest("picture");
  ["w1", "w2"].forEach(w => {
    const copy = full.cloneNode(true);
    const img = copy.querySelector("img");
    img.classList.add(w);
    img.alt = "";
    full.before(copy);
  });
  let seen = false;
  const wake = () => {
    if (seen && !document.hidden) root.classList.add("awake");
  };
  document.addEventListener("visibilitychange", wake);
  const watch = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen = true;
    watch.disconnect();
    wake();
  }, { threshold: 0.3 });
  lit.decode().catch(() => {}).then(() => watch.observe(document.querySelector(".hero")));
}
