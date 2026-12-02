/* Asili Trails — colour theme switcher.
   Load in <head> (plain script, no defer) so the theme applies before paint.
   - Click a swatch, or press T to cycle themes (Shift+T goes back).
   - ?theme=<id> in the URL picks a theme (handy for sharing a link).
   - The choice is remembered across pages via localStorage.
   - Press H to hide/show the switcher. */
(function () {
  var THEMES = [
    { id: "savanna", name: "Savanna Gold", note: "Original: olive bush and amber", swatch: ["#36433A", "#C99A3F"] },
    { id: "brand", name: "Asili Amber", note: "One brand colour, all amber-gold", swatch: ["#4E340A", "#E0A526"] },
    { id: "dry", name: "Dry Season", note: "Red earth, straw gold, khaki", swatch: ["#4F2614", "#F0B429"] },
    { id: "green", name: "Green Season", note: "Lush green, sun yellow", swatch: ["#0A4A30", "#E9C433"] },
    { id: "garnet", name: "Garnet & Gold", note: "Bright garnet red, rich gold", swatch: ["#560B14", "#E3B048"] },
    { id: "oxblood", name: "Oxblood & Brass", note: "Lodge leather, antique brass", swatch: ["#3B1519", "#C0924A"] },
    { id: "merlot", name: "Merlot & Saffron", note: "Wine, glowing saffron", swatch: ["#3F1230", "#F08A24"] }
  ];
  var KEY = "asili-theme";
  var root = document.documentElement;

  function valid(id) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return true; return false; }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var fromUrl = new URLSearchParams(location.search).get("theme");
  var current = valid(fromUrl) ? fromUrl : (valid(load(KEY)) ? load(KEY) : "savanna");
  if (fromUrl && valid(fromUrl)) store(KEY, fromUrl);

  function apply(id, animate) {
    current = id;
    if (animate) {
      root.classList.add("at-theme-anim");
      clearTimeout(apply._t);
      apply._t = setTimeout(function () { root.classList.remove("at-theme-anim"); }, 500);
    }
    if (id === "savanna") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", id);
    store(KEY, id);
    render();
  }
  apply(current, false);

  var bar, label;
  function render() {
    if (!bar) return;
    var t = THEMES.filter(function (x) { return x.id === current; })[0];
    label.innerHTML = t.name + "<small>" + t.note + " · press T</small>";
    var btns = bar.querySelectorAll("button[data-id]");
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-id") === current ? "true" : "false");
  }

  function step(dir) {
    var i = 0;
    for (; i < THEMES.length; i++) if (THEMES[i].id === current) break;
    apply(THEMES[(i + dir + THEMES.length) % THEMES.length].id, true);
  }

  function build() {
    bar = document.createElement("div");
    bar.className = "at-theme-switcher";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Colour theme");
    label = document.createElement("span");
    label.className = "at-ts-label";
    bar.appendChild(label);
    THEMES.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-id", t.id);
      b.title = t.name;
      b.setAttribute("aria-label", t.name);
      b.style.background = "linear-gradient(135deg, " + t.swatch[0] + " 0 50%, " + t.swatch[1] + " 50% 100%)";
      b.onclick = function () { apply(t.id, true); };
      bar.appendChild(b);
    });
    var hide = document.createElement("button");
    hide.type = "button"; hide.className = "at-ts-hide"; hide.title = "Hide (press H to show again)"; hide.textContent = "×";
    hide.onclick = function () { bar.style.display = "none"; };
    bar.appendChild(hide);
    document.body.appendChild(bar);
    render();
  }

  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "t" || e.key === "T") step(e.shiftKey ? -1 : 1);
    if ((e.key === "h" || e.key === "H") && bar) bar.style.display = bar.style.display === "none" ? "" : "none";
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  window.AsiliTheme = { themes: THEMES, set: function (id) { if (valid(id)) apply(id, true); } };
})();
