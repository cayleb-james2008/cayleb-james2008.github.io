/* Theme bootstrap and Settings popover for static pages (matches app/src/sections/Masthead.tsx):
   System ("light dark") by default until the visitor picks Light or Dark inside Settings;
   syncs <meta name="color-scheme">, data-theme, localStorage ("theme"), prefers-color-scheme, and cross-tab storage. */
(function () {
  var root = document.documentElement;
  var SVG_NS = "http://www.w3.org/2000/svg";
  var mq = null;
  try { mq = matchMedia("(prefers-color-scheme: dark)"); } catch (e) {}

  var reduced = function () { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  var system = function () { return mq && mq.matches ? "dark" : "light"; };
  var stored = function () { try { var t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  var getMode = function () { return stored() || "system"; };
  var resolve = function (mode) { return mode === "system" ? system() : mode; };

  var sync = function (mode) {
    var resolved = resolve(mode);
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", mode === "system" ? "light dark" : mode);
    root.setAttribute("data-theme", resolved);
    return resolved;
  };

  sync(getMode());

  function buildGearIcon() {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "3");

    var path = document.createElementNS(SVG_NS, "path");
    path.setAttribute(
      "d",
      "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
    );

    svg.appendChild(circle);
    svg.appendChild(path);
    return svg;
  }

  var paintRef = null;

  function mount() {
    var bar = document.querySelector(".sub-masthead");
    if (!bar || bar.querySelector(".settings-wrap")) return;

    var wrap = document.createElement("div");
    wrap.className = "settings-wrap";

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "settings-trigger";
    trigger.setAttribute("aria-label", "Settings");
    trigger.setAttribute("popovertarget", "settings-popover");
    trigger.appendChild(buildGearIcon());

    var pop = document.createElement("div");
    pop.id = "settings-popover";
    pop.setAttribute("popover", "auto");
    pop.className = "settings-popover";
    pop.setAttribute("aria-label", "Settings");

    var head = document.createElement("p");
    head.className = "settings-popover__head";
    head.textContent = "Settings";

    var row = document.createElement("div");
    row.className = "settings-popover__row";

    var label = document.createElement("span");
    label.className = "settings-popover__label";
    label.textContent = "Appearance";

    var seg = document.createElement("div");
    seg.className = "settings-seg";
    seg.id = "themeBtn";
    seg.setAttribute("role", "group");
    seg.setAttribute("aria-label", "Appearance");

    var btns = {};
    var paint = function () {
      var cur = getMode();
      Object.keys(btns).forEach(function (k) {
        btns[k].setAttribute("aria-pressed", String(cur === k));
      });
    };
    paintRef = paint;

    var mkBtn = function (mode, text) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "settings-seg__btn";
      b.dataset.mode = mode;
      b.textContent = text;
      b.addEventListener("click", function () {
        if (getMode() === mode) return;
        var swap = function () {
          try {
            if (mode === "system") localStorage.removeItem("theme");
            else localStorage.setItem("theme", mode);
          } catch (e) {}
          sync(mode);
          paint();
        };
        if (document.startViewTransition && !reduced()) document.startViewTransition(swap);
        else swap();
      });
      btns[mode] = b;
      return b;
    };

    seg.appendChild(mkBtn("system", "System"));
    seg.appendChild(mkBtn("light", "Light"));
    seg.appendChild(mkBtn("dark", "Dark"));
    row.appendChild(label);
    row.appendChild(seg);
    pop.appendChild(head);
    pop.appendChild(row);
    wrap.appendChild(trigger);
    wrap.appendChild(pop);

    pop.addEventListener("toggle", function (e) {
      if (e.newState === "open") {
        paint();
        var active = btns[getMode()] || btns.system;
        if (active) active.focus();
      }
    });

    var resume = bar.querySelector(".sub-resume");
    if (resume) bar.insertBefore(wrap, resume);
    else bar.appendChild(wrap);
    paint();
  }

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", function () {
      if (getMode() === "system") {
        sync("system");
        if (paintRef) paintRef();
      }
    });
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "theme" || e.key === null) {
      sync(getMode());
      if (paintRef) paintRef();
    }
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
