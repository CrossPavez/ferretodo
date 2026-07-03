/* FerreTodo — catalog.js: filtros, orden, grilla y modal comparador (IIFE) */
(function () {
  "use strict";

  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[" + name + "]", e); }
  }

  var D = window.__FT__;
  if (!D) return;

  var V = "20260703"; // cache-buster de imágenes

  /* ---------- estado ---------- */
  var params = new URLSearchParams(location.search);
  var state = {
    q: (params.get("q") || "").trim(),
    cat: params.get("cat") || "",
    brands: {},
    stores: {},
    priceMax: 100000,
    sort: "relevancia"
  };

  var $grid, $count, $empty, $title, $chips, $modal, $modalBody;

  /* ---------- utilidades ---------- */
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function stars(r) {
    var full = Math.round(r);
    return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full);
  }
  function catName(id) {
    for (var i = 0; i < D.cats.length; i++) if (D.cats[i].id === id) return D.cats[i].name;
    return id;
  }
  function savingsPct(p) {
    var mn = D.minPrice(p).value, mx = D.maxPrice(p);
    if (!mn || !mx || mx <= mn) return 0;
    return Math.round((mx - mn) / mx * 100);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- filtrado + orden ---------- */
  function activeKeys(obj) {
    return Object.keys(obj).filter(function (k) { return obj[k]; });
  }
  function apply() {
    var q = norm(state.q);
    var brandsOn = activeKeys(state.brands);
    var storesOn = activeKeys(state.stores);

    var list = D.products.filter(function (p) {
      if (state.cat && p.cat !== state.cat) return false;
      if (brandsOn.length && brandsOn.indexOf(p.brand) === -1) return false;
      var mn = D.minPrice(p).value;
      if (mn == null || mn > state.priceMax) return false;
      if (storesOn.length) {
        var ok = storesOn.some(function (s) { return p.prices[s] != null; });
        if (!ok) return false;
      }
      if (q) {
        var hay = norm(p.name + " " + p.brand + " " + catName(p.cat));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var sorters = {
      "precio-asc":  function (a, b) { return D.minPrice(a).value - D.minPrice(b).value; },
      "precio-desc": function (a, b) { return D.minPrice(b).value - D.minPrice(a).value; },
      "ahorro":      function (a, b) { return savingsPct(b) - savingsPct(a); },
      "rating":      function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; },
      "relevancia":  function (a, b) {
        if (q) {
          var pa = norm(a.name).indexOf(q), pb = norm(b.name).indexOf(q);
          pa = pa === -1 ? 999 : pa; pb = pb === -1 ? 999 : pb;
          if (pa !== pb) return pa - pb;
        }
        return b.reviews - a.reviews;
      }
    };
    list.sort(sorters[state.sort] || sorters.relevancia);
    return list;
  }

  /* ---------- render de grilla ---------- */
  function cardHTML(p) {
    var mn = D.minPrice(p);
    var pct = savingsPct(p);
    var badge = pct >= 8 ? '<span class="badge-save">−' + pct + "%</span>" : "";
    return '' +
      '<button class="prod-card" data-open="' + p.id + '" aria-haspopup="dialog">' +
        '<div class="p-img"><img src="' + p.img + "?v=" + V + '" alt="" loading="lazy" />' + badge + "</div>" +
        '<div class="p-body">' +
          '<span class="p-brand">' + esc(p.brand) + "</span>" +
          '<h3 class="p-name">' + esc(p.name) + "</h3>" +
          '<div class="p-rating"><span class="stars">' + stars(p.rating) + "</span> " +
            p.rating.toLocaleString("es-CL") + " · " + p.reviews + " reseñas</div>" +
          '<div class="p-price"><span class="from">Desde</span><b>' + D.clp(mn.value) + "</b>" +
            '<span class="at">en <i>' + D.stores[mn.store].name + "</i></span>" +
            '<div class="p-stores">' + D.storeCount(p) + " tiendas comparadas</div>" +
          "</div>" +
        "</div>" +
      "</button>";
  }

  function render() {
    var list = apply();
    $grid.innerHTML = list.map(cardHTML).join("");
    $empty.hidden = list.length > 0;
    $count.innerHTML = "<b>" + list.length + "</b> de " + D.products.length + " productos";
    $title.textContent = state.cat ? catName(state.cat) : (state.q ? 'Resultados: "' + state.q + '"' : "Todos los productos");
    renderChips();
  }

  /* ---------- chips de filtros activos ---------- */
  function renderChips() {
    var chips = [];
    if (state.q) chips.push({ k: "q", label: '"' + state.q + '"' });
    if (state.cat) chips.push({ k: "cat", label: catName(state.cat) });
    activeKeys(state.brands).forEach(function (b) { chips.push({ k: "brand:" + b, label: b }); });
    activeKeys(state.stores).forEach(function (s) { chips.push({ k: "store:" + s, label: D.stores[s].name }); });
    if (state.priceMax < 100000) chips.push({ k: "price", label: "Hasta " + D.clp(state.priceMax) });
    $chips.innerHTML = chips.map(function (c) {
      return '<span class="a-chip">' + esc(c.label) + '<button data-chip="' + esc(c.k) + '" aria-label="Quitar filtro">✕</button></span>';
    }).join("");
  }

  function removeChip(key) {
    if (key === "q") { state.q = ""; var si = document.querySelector("[data-search]"); if (si) si.value = ""; }
    else if (key === "cat") { state.cat = ""; syncCatInputs(); }
    else if (key === "price") { state.priceMax = 100000; syncPrice(); }
    else if (key.indexOf("brand:") === 0) { state.brands[key.slice(6)] = false; syncChecks("[data-f-brands]", state.brands); }
    else if (key.indexOf("store:") === 0) { state.stores[key.slice(6)] = false; syncChecks("[data-f-stores]", state.stores); }
    render();
  }

  /* ---------- filtros: construcción ---------- */
  function buildFilters() {
    var catBox = document.querySelector("[data-f-cats]");
    var counts = {};
    D.products.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    var html = '<label class="f-item"><input type="radio" name="fcat" value="" ' + (state.cat ? "" : "checked") + " /> Todas" +
      '<span class="n">' + D.products.length + "</span></label>";
    D.cats.forEach(function (c) {
      html += '<label class="f-item"><input type="radio" name="fcat" value="' + c.id + '" ' +
        (state.cat === c.id ? "checked" : "") + " /> " + esc(c.name) +
        '<span class="n">' + (counts[c.id] || 0) + "</span></label>";
    });
    catBox.innerHTML = html;
    catBox.addEventListener("change", function (e) {
      if (e.target.name === "fcat") { state.cat = e.target.value; render(); }
    });

    var brandBox = document.querySelector("[data-f-brands]");
    var brands = {};
    D.products.forEach(function (p) { brands[p.brand] = (brands[p.brand] || 0) + 1; });
    brandBox.innerHTML = Object.keys(brands).sort().map(function (b) {
      return '<label class="f-item"><input type="checkbox" value="' + esc(b) + '" /> ' + esc(b) +
        '<span class="n">' + brands[b] + "</span></label>";
    }).join("");
    brandBox.addEventListener("change", function (e) {
      if (e.target.type === "checkbox") { state.brands[e.target.value] = e.target.checked; render(); }
    });

    var storeBox = document.querySelector("[data-f-stores]");
    storeBox.innerHTML = Object.keys(D.stores).map(function (s) {
      var n = D.products.filter(function (p) { return p.prices[s] != null; }).length;
      return '<label class="f-item"><input type="checkbox" value="' + s + '" /> ' + D.stores[s].name +
        '<span class="n">' + n + "</span></label>";
    }).join("");
    storeBox.addEventListener("change", function (e) {
      if (e.target.type === "checkbox") { state.stores[e.target.value] = e.target.checked; render(); }
    });

    var range = document.querySelector("[data-f-price]");
    range.addEventListener("input", function () {
      state.priceMax = parseInt(range.value, 10);
      syncPriceLabel();
      render();
    });
  }
  function syncPriceLabel() {
    var out = document.querySelector("[data-price-out]");
    if (out) out.textContent = state.priceMax >= 100000 ? "Sin límite" : D.clp(state.priceMax);
  }
  function syncPrice() {
    var range = document.querySelector("[data-f-price]");
    if (range) range.value = state.priceMax;
    syncPriceLabel();
  }
  function syncCatInputs() {
    document.querySelectorAll('[data-f-cats] input[name="fcat"]').forEach(function (i) {
      i.checked = i.value === state.cat;
    });
  }
  function syncChecks(sel, obj) {
    document.querySelectorAll(sel + " input[type=checkbox]").forEach(function (i) {
      i.checked = !!obj[i.value];
    });
  }

  /* ---------- modal comparador ---------- */
  function sparklineSVG(hist) {
    var w = 320, h = 64, pad = 4;
    var mn = Math.min.apply(null, hist), mx = Math.max.apply(null, hist);
    var span = mx - mn || 1;
    var pts = hist.map(function (v, i) {
      var x = pad + i * (w - pad * 2) / (hist.length - 1);
      var y = pad + (1 - (v - mn) / span) * (h - pad * 2);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    var last = pts[pts.length - 1].split(",");
    return '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#ff8a00" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + last[0] + '" cy="' + last[1] + '" r="4" fill="#ff8a00"/>' +
      "</svg>";
  }

  function openModal(id) {
    var p = null;
    for (var i = 0; i < D.products.length; i++) if (D.products[i].id === id) { p = D.products[i]; break; }
    if (!p) return;

    var rows = Object.keys(D.stores).map(function (s) {
      return { key: s, price: p.prices[s] };
    }).sort(function (a, b) {
      if (a.price == null) return 1;
      if (b.price == null) return -1;
      return a.price - b.price;
    });
    var best = rows[0];

    var tableHTML = rows.map(function (r) {
      var st = D.stores[r.key];
      if (r.price == null) {
        return '<div class="price-row is-out"><div class="store"><b>' + st.name + '</b><span class="stock">Sin stock informado</span></div>' +
          '<span class="val">—</span><span></span></div>';
      }
      var isBest = r === best;
      return '<div class="price-row' + (isBest ? " is-best" : "") + '">' +
        '<div class="store">' + (isBest ? '<span class="best-tag">Mejor precio</span>' : "") +
          "<b>" + st.name + '</b><span class="stock ok">Disponible</span></div>' +
        '<span class="val">' + D.clp(r.price) + "</span>" +
        '<a class="btn btn-ghost btn-sm go" href="' + st.url + '" target="_blank" rel="noopener nofollow">Ir a tienda ↗</a>' +
        "</div>";
    }).join("");

    var hist = D.history(p);
    var mn = Math.min.apply(null, hist);
    var pct = savingsPct(p);

    $modalBody.innerHTML =
      '<div class="modal-grid">' +
        '<div class="m-img"><img src="' + p.img + "?v=" + V + '" alt="Ilustración de ' + esc(p.name) + '" /></div>' +
        '<div class="m-info">' +
          '<span class="p-brand">' + esc(p.brand) + " · " + esc(catName(p.cat)) + "</span>" +
          "<h2>" + esc(p.name) + "</h2>" +
          '<div class="p-rating"><span class="stars">' + stars(p.rating) + "</span> " +
            p.rating.toLocaleString("es-CL") + " · " + p.reviews + " reseñas</div>" +
          '<ul class="m-specs">' + p.specs.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
          '<div class="price-block">' +
            "<h3>Precios por tienda" + (pct >= 8 ? ' · ahorra hasta <span style="color:#ff8a00">' + pct + "%</span>" : "") + "</h3>" +
            '<div class="price-table">' + tableHTML + "</div>" +
          "</div>" +
          '<div class="spark-wrap">' +
            "<h3>Historial de precio (8 meses, referencial)</h3>" +
            sparklineSVG(hist) +
            '<div class="spark-meta"><span>Mínimo histórico: <b>' + D.clp(mn) + "</b></span><span>hoy: " + D.clp(hist[hist.length - 1]) + "</span></div>" +
          "</div>" +
        "</div>" +
      "</div>";

    if (typeof $modal.showModal === "function") $modal.showModal();
    else $modal.setAttribute("open", "open");

    var url = new URL(location.href);
    url.searchParams.set("p", p.id);
    history.replaceState(null, "", url);
  }

  function closeModal() {
    if ($modal.open) $modal.close();
  }

  /* ---------- eventos ---------- */
  function bindEvents() {
    $grid.addEventListener("click", function (e) {
      var card = e.target.closest("[data-open]");
      if (card) openModal(card.getAttribute("data-open"));
    });
    $chips.addEventListener("click", function (e) {
      var b = e.target.closest("[data-chip]");
      if (b) removeChip(b.getAttribute("data-chip"));
    });
    document.querySelector("[data-modal-close]").addEventListener("click", closeModal);
    $modal.addEventListener("click", function (e) {
      if (e.target === $modal) closeModal(); // clic en backdrop
    });
    $modal.addEventListener("close", function () {
      var url = new URL(location.href);
      url.searchParams.delete("p");
      history.replaceState(null, "", url);
    });

    var form = document.querySelector("[data-search-form]");
    var input = document.querySelector("[data-search]");
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    var t = null;
    input.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () { state.q = input.value.trim(); render(); }, 160);
    });

    document.querySelector("[data-sort]").addEventListener("change", function (e) {
      state.sort = e.target.value; render();
    });

    document.querySelector("[data-clear]").addEventListener("click", function () {
      state.q = ""; state.cat = ""; state.brands = {}; state.stores = {}; state.priceMax = 100000;
      input.value = "";
      syncCatInputs(); syncChecks("[data-f-brands]", state.brands); syncChecks("[data-f-stores]", state.stores); syncPrice();
      render();
    });

    var toggle = document.querySelector("[data-filters-toggle]");
    var filters = document.querySelector("[data-filters]");
    toggle.addEventListener("click", function () {
      var open = filters.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    $grid = document.querySelector("[data-grid]");
    $count = document.querySelector("[data-count]");
    $empty = document.querySelector("[data-empty]");
    $title = document.querySelector("[data-title]");
    $chips = document.querySelector("[data-active-chips]");
    $modal = document.querySelector("[data-modal]");
    $modalBody = document.querySelector("[data-modal-body]");
    if (!$grid || !$modal) return;

    var input = document.querySelector("[data-search]");
    if (input && state.q) input.value = state.q;

    safe(buildFilters, "buildFilters");
    safe(bindEvents, "bindEvents");
    safe(render, "render");

    var openId = params.get("p");
    if (openId) safe(function () { openModal(openId); }, "openFromURL");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
