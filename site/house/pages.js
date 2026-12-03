/* Small behaviours of supporting static pages, loaded with defer after the page's own script.
   - Lab: a pick rises its journey in once (150 ms, none under reduced motion); on narrow screens focuses the heading.
   - Projects index: keeps "checked DD Mon YYYY" dates together so "2026" never orphans onto its own line.
   - Lazy <video loading="lazy"> IntersectionObserver fallback when HTMLMediaElement.prototype lacks 'loading'.
   - Non-lab static pages (/projects/*, /resume.html): native <dialog closedby="any"> Cmd+K / Ctrl+K Quick Jump palette
     with ArrowUp/ArrowDown/Enter/Escape navigation and Trusted-Types-clean DOM construction. */
(function () {
  var SVG_NS = "http://www.w3.org/2000/svg";
  var reduced = function () { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  var ws = document.getElementById("workflow");
  var isLab = Boolean(ws && document.getElementById("workflow-nav")) || /^\/lab(\/|$)/.test(location.pathname || "");

  if (ws && document.getElementById("workflow-nav")) {
    document.addEventListener("click", function (e) {
      var item = e.target.closest && e.target.closest(".nav-item");
      if (!item) return;
      if (!reduced()) { ws.classList.remove("is-swapped"); void ws.offsetWidth; ws.classList.add("is-swapped"); }
      if (!matchMedia("(max-width: 1023px)").matches) return;
      ws.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
      var h = document.getElementById("title");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".pp-card__meta > span:last-child"), function (s) {
    var t = s.firstChild;
    if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/(checked) (\d+) (\w+) (\d{4})\s*$/, "$1\u00a0$2\u00a0$3\u00a0$4");
  });

  if (!Object.hasOwn(HTMLMediaElement.prototype, "loading")) {
    var lazyVideos = document.querySelectorAll('video[loading="lazy"]');
    if (lazyVideos.length && "IntersectionObserver" in window) {
      var videoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var v = entry.target;
          v.preload = "metadata";
          videoObserver.unobserve(v);
        });
      }, { rootMargin: "200px" });
      Array.prototype.forEach.call(lazyVideos, function (v) { videoObserver.observe(v); });
    }
  }

  if (isLab) return;

  var inProjects = /\/projects\//.test(location.pathname || "");
  var rootPrefix = inProjects ? "../" : "./";
  var ITEMS = [
    { group: "Apps", title: "Open-Ro", meta: "/demos/open-ro/", href: rootPrefix + "demos/open-ro/" },
    { group: "Apps", title: "Fleet", meta: "/demos/fleet/", href: rootPrefix + "demos/fleet/" },
    { group: "Apps", title: "Ergon (typed preview in your browser)", meta: "/demos/ergon/", href: rootPrefix + "demos/ergon/" },
    { group: "Pages", title: "Home", meta: "/", href: rootPrefix + "index.html" },
    { group: "Pages", title: "All projects", meta: "/projects/", href: rootPrefix + "projects/" },
    { group: "Pages", title: "Open-Ro", meta: "project", href: rootPrefix + "projects/openro.html" },
    { group: "Pages", title: "OpenBell", meta: "project", href: rootPrefix + "projects/openbell.html" },
    { group: "Pages", title: "Fleet", meta: "project", href: rootPrefix + "projects/fleet.html" },
    { group: "Pages", title: "Ergon", meta: "project", href: rootPrefix + "projects/ergon.html" },
  ];

  var dialog = null, input = null, list = null, activeIdx = 0, filtered = ITEMS.slice(), prevFocus = null;

  function addOutsideDismissFallback(dlg) {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    var downOutside = false;
    dlg.addEventListener("pointerdown", function (e) {
      var r = dlg.getBoundingClientRect();
      downOutside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    });
    dlg.addEventListener("pointerup", function (e) {
      if (!downOutside) return;
      downOutside = false;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dlg.close();
      }
    });
  }

  function buildSearchSvg() {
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
    circle.setAttribute("cx", "11");
    circle.setAttribute("cy", "11");
    circle.setAttribute("r", "7");

    var line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", "21");
    line.setAttribute("y1", "21");
    line.setAttribute("x2", "16.65");
    line.setAttribute("y2", "16.65");

    svg.appendChild(circle);
    svg.appendChild(line);
    return svg;
  }

  function build() {
    if (dialog) return;
    dialog = document.createElement("dialog");
    dialog.className = "cmdk-dialog";
    dialog.setAttribute("closedby", "any");
    dialog.setAttribute("aria-label", "Quick jump");

    var head = document.createElement("div");
    head.className = "cmdk-head";

    input = document.createElement("input");
    input.className = "cmdk-input";
    input.type = "search";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = "Jump to a live app, product page, or résumé…";
    input.setAttribute("aria-label", "Filter pages");

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "cmdk-close";
    closeBtn.setAttribute("aria-label", "Close quick jump");
    closeBtn.textContent = "Esc";

    list = document.createElement("div");
    list.className = "cmdk-list";
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "Quick jump destinations");

    head.appendChild(input);
    head.appendChild(closeBtn);
    dialog.appendChild(head);
    dialog.appendChild(list);
    document.body.appendChild(dialog);

    addOutsideDismissFallback(dialog);
    closeBtn.addEventListener("click", close);
    dialog.addEventListener("close", function () {
      if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
      prevFocus = null;
    });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") {
        if (e.isComposing || e.keyCode === 229) return;
        e.preventDefault();
        go(activeIdx);
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
    render("");
  }

  function render(query) {
    var q = (query || "").trim().toLowerCase();
    filtered = ITEMS.filter(function (it) {
      return !q || (it.title + " " + it.meta + " " + it.group).toLowerCase().indexOf(q) !== -1;
    });
    activeIdx = 0;
    if (!filtered.length) {
      var empty = document.createElement("p");
      empty.className = "cmdk-empty";
      empty.textContent = "No matching page.";
      list.replaceChildren(empty);
      return;
    }
    var nodes = [];
    var lastGroup = "";
    filtered.forEach(function (it, idx) {
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        var g = document.createElement("p");
        g.className = "cmdk-group";
        g.textContent = it.group;
        nodes.push(g);
      }
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmdk-item";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === activeIdx));
      btn.dataset.idx = String(idx);

      var titleSpan = document.createElement("span");
      titleSpan.className = "cmdk-item__title";
      titleSpan.textContent = it.title;

      var metaSpan = document.createElement("span");
      metaSpan.className = "cmdk-item__meta";
      metaSpan.textContent = it.meta;

      btn.appendChild(titleSpan);
      btn.appendChild(metaSpan);
      btn.addEventListener("mouseenter", function () { setActive(idx); });
      btn.addEventListener("click", function () { go(idx); });
      nodes.push(btn);
    });
    list.replaceChildren.apply(list, nodes);
  }

  function setActive(idx) {
    activeIdx = idx;
    var btns = list.querySelectorAll(".cmdk-item");
    Array.prototype.forEach.call(btns, function (b, i) {
      b.setAttribute("aria-selected", String(i === activeIdx));
      if (i === activeIdx) b.scrollIntoView({ block: "nearest" });
    });
  }

  function move(delta) {
    if (!filtered.length) return;
    setActive((activeIdx + delta + filtered.length) % filtered.length);
  }

  function go(idx) {
    var item = filtered[idx];
    if (!item) return;
    close();
    location.assign(item.href);
  }

  function open() {
    build();
    if (dialog.open) return;
    prevFocus = document.activeElement;
    input.value = "";
    render("");
    dialog.showModal();
    input.focus();
  }

  function close() {
    if (!dialog || !dialog.open) return;
    dialog.close();
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog && dialog.open) close();
      else open();
    }
  });

  function mountTrigger() {
    var wrap = document.querySelector(".sub-masthead .settings-wrap");
    if (!wrap || wrap.querySelector(".quickjump-trigger")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "settings-trigger quickjump-trigger";
    btn.setAttribute("aria-label", "Quick jump (Ctrl+K)");
    btn.title = "Quick jump (Ctrl+K)";
    btn.appendChild(buildSearchSvg());
    btn.addEventListener("click", open);
    wrap.insertBefore(btn, wrap.firstChild);
  }

  function buildCopySvg(copied) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", copied ? "2" : "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (copied) {
      var check = document.createElementNS(SVG_NS, "path");
      check.setAttribute("d", "M5 12.5l4.5 4.5L19 7.5");
      svg.appendChild(check);
    } else {
      var rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", "9");
      rect.setAttribute("y", "9");
      rect.setAttribute("width", "12");
      rect.setAttribute("height", "12");
      rect.setAttribute("rx", "2.5");
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2");
      svg.appendChild(rect);
      svg.appendChild(path);
    }
    return svg;
  }

  function makeArcCopyChip(labelText, getValue) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "arc-copy-chip";
    btn.setAttribute("data-copy-state", "idle");
    btn.setAttribute("aria-label", labelText);

    var iconWrap = document.createElement("span");
    iconWrap.style.display = "inline-flex";
    iconWrap.appendChild(buildCopySvg(false));
    var textNode = document.createElement("span");
    textNode.textContent = labelText;
    btn.appendChild(iconWrap);
    btn.appendChild(textNode);

    var timer = 0;
    btn.addEventListener("click", function () {
      var val = String(getValue() || "");
      if (!val || !navigator.clipboard || !navigator.clipboard.writeText) return;
      navigator.clipboard.writeText(val).then(function () {
        if (timer) clearTimeout(timer);
        btn.setAttribute("data-copy-state", "copied");
        while (iconWrap.firstChild) iconWrap.removeChild(iconWrap.firstChild);
        iconWrap.appendChild(buildCopySvg(true));
        textNode.textContent = "Copied";
        timer = window.setTimeout(function () {
          btn.setAttribute("data-copy-state", "idle");
          while (iconWrap.firstChild) iconWrap.removeChild(iconWrap.firstChild);
          iconWrap.appendChild(buildCopySvg(false));
          textNode.textContent = labelText;
        }, 1600);
      }).catch(function () {});
    });
    return btn;
  }

  function enhanceProjectPages() {
    if (isLab) return;
    var indexNav = document.querySelector(".project-index");
    var hasProjectSurface = Boolean(indexNav || document.querySelector(".project-figures"));
    if (!hasProjectSurface) return;

    if (!reduced() && !document.querySelector(".reading-progress")) {
      var bar = document.createElement("div");
      bar.className = "reading-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
      var raf = 0;
      var syncBar = function () {
        raf = 0;
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var pct = Math.max(0, Math.min(1, window.scrollY / max));
        bar.style.setProperty("--progress", pct.toFixed(4));
      };
      syncBar();
      window.addEventListener("scroll", function () {
        if (!raf) raf = window.requestAnimationFrame(syncBar);
      }, { passive: true });
    }

    if (indexNav && "IntersectionObserver" in window) {
      var navLinks = Array.prototype.slice.call(indexNav.querySelectorAll('a[href^="#"]'));
      var byId = {};
      var targets = [];
      navLinks.forEach(function (a) {
        var id = (a.getAttribute("href") || "").slice(1);
        var sec = id ? document.getElementById(id) : null;
        if (sec) { byId[id] = a; targets.push(sec); }
      });
      if (targets.length) {
        var setCurrent = function (id) {
          navLinks.forEach(function (a) {
            if (a === byId[id]) a.setAttribute("aria-current", "location");
            else a.removeAttribute("aria-current");
          });
        };
        setCurrent(targets[0].id);
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setCurrent(entry.target.id);
          });
        }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
        targets.forEach(function (t) { io.observe(t); });
      }
      if (!indexNav.querySelector(".arc-copy-chip")) {
        indexNav.appendChild(makeArcCopyChip("Copy link", function () { return location.href; }));
      }
    }

    Array.prototype.forEach.call(document.querySelectorAll("main pre"), function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains("arc-pre-wrap")) return;
      var wrap = document.createElement("div");
      wrap.className = "arc-pre-wrap";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      wrap.appendChild(makeArcCopyChip("Copy", function () { return pre.textContent || ""; }));
    });
  }

  function onReady() {
    mountTrigger();
    enhanceProjectPages();
  }

  if (document.readyState === "loading" || (!document.querySelector(".sub-masthead .settings-wrap") && document.readyState !== "complete")) {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
