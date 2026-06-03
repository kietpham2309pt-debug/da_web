/* =======================================================================
   list.js — Trang danh sách: render bộ lọc (hãng/kiểu dáng), tìm kiếm,
   sắp xếp, render lưới xe. Đọc ?brand= và ?q= từ URL.
   ======================================================================= */
(function () {
  'use strict';
  var API = window.DataAPI;
  if (!API) return;
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var params = new URLSearchParams(location.search);
  var state = {
    brand: params.get('brand') || 'all',
    body: 'all',
    q: (params.get('q') || '').trim(),
    sort: 'featured'
  };

  /* ---- Dựng danh sách giá trị lọc động ---- */
  var allCars = API.allCars();
  var brands = [{ id: 'all', name: 'Tất cả' }].concat(window.SHOWROOM.brands.map(function (b) { return { id: b.id, name: b.name }; }));
  var bodies = ['all'].concat(allCars.map(function (c) { return c.body; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));

  function renderChips(container, items, key, labelFn) {
    container.innerHTML = items.map(function (it) {
      var id = typeof it === 'string' ? it : it.id;
      var label = typeof it === 'string' ? (it === 'all' ? 'Tất cả' : it) : it.name;
      return '<button class="chip' + (state[key] === id ? ' active' : '') + '" data-val="' + id + '">' + label + '</button>';
    }).join('');
    container.querySelectorAll('.chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state[key] = btn.getAttribute('data-val');
        container.querySelectorAll('.chip').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        update();
      });
    });
  }

  renderChips(document.querySelector('#brandFilter .chips'), brands, 'brand');
  renderChips(document.querySelector('#bodyFilter .chips'), bodies, 'body');

  var searchInput = document.getElementById('listSearch');
  if (state.q) searchInput.value = state.q;
  searchInput.addEventListener('input', function () { state.q = this.value.trim(); update(); });

  document.getElementById('sortSelect').addEventListener('change', function () { state.sort = this.value; update(); });

  document.getElementById('clearFilters').addEventListener('click', function () {
    state.brand = 'all'; state.body = 'all'; state.q = ''; state.sort = 'featured';
    searchInput.value = '';
    renderChips(document.querySelector('#brandFilter .chips'), brands, 'brand');
    renderChips(document.querySelector('#bodyFilter .chips'), bodies, 'body');
    document.getElementById('sortSelect').value = 'featured';
    update();
  });

  /* ---- Lọc + sắp xếp + render ---- */
  function powerNum(c) { return parseFloat(String(c.specs.power).replace(/[^0-9]/g, '')) || 0; }

  function filtered() {
    var q = state.q.toLowerCase();
    var list = allCars.filter(function (c) {
      if (state.brand !== 'all' && c.brand !== state.brand) return false;
      if (state.body !== 'all' && c.body !== state.body) return false;
      if (q) {
        var b = API.getBrand(c.brand);
        var hay = (c.name + ' ' + (b ? b.name : '') + ' ' + c.group + ' ' + c.body + ' ' + c.tagline).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    list.sort(function (a, z) {
      switch (state.sort) {
        case 'price-asc': return (a.price || 0) - (z.price || 0);
        case 'price-desc': return (z.price || 0) - (a.price || 0);
        case 'power': return powerNum(z) - powerNum(a);
        default: return (z.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });
    return list;
  }

  function cardHTML(c, i) {
    var b = API.getBrand(c.brand);
    // Mỗi thẻ xe nằm trong 1 cột Bootstrap: 1 cột (mobile) / 2 cột (col-sm) / 3 cột (col-lg)
    return '<div class="col-12 col-sm-6 col-lg-4">' +
      '<a class="car-card h-100" data-brand="' + c.brand + '" href="chi-tiet.html?id=' + c.id + '" data-reveal data-reveal-delay="' + ((i % 3) + 1) + '">' +
      '<div class="car-card-media"><span class="car-card-badge">' + c.body + '</span>' +
        '<img src="' + (c.photoHero || c.hero) + '" alt="' + c.name + '" loading="lazy"></div>' +
      '<div class="car-card-info">' +
        '<span class="car-card-brand">' + (b ? b.name : '') + '</span>' +
        '<h3>' + c.name + '</h3>' +
        '<div class="car-card-specs">' +
          '<span><b>' + c.specs.power + '</b>Công suất</span>' +
          '<span><b>' + c.specs.accel + '</b>0–100 km/h</span>' +
          '<span><b>' + c.specs.topSpeed + '</b>Tốc độ tối đa</span>' +
        '</div>' +
        '<div class="car-card-foot"><span class="car-card-price">' + window.fmtVnd(c.price) + '</span>' +
          '<span class="car-card-go">' + ARROW + '</span></div>' +
      '</div></a></div>';
  }

  var grid = document.getElementById('carGrid');
  var noResult = document.getElementById('noResult');
  var resultCount = document.getElementById('resultCount');

  function update() {
    var list = filtered();
    resultCount.textContent = list.length + ' xe' + (state.brand !== 'all' ? ' · ' + (API.getBrand(state.brand) || {}).name : '');
    if (!list.length) {
      grid.innerHTML = ''; noResult.hidden = false; return;
    }
    noResult.hidden = true;
    grid.innerHTML = list.map(cardHTML).join('');
    if (window.APEX && window.APEX.initReveal) window.APEX.initReveal();
    // cập nhật URL (không reload)
    var qs = [];
    if (state.brand !== 'all') qs.push('brand=' + state.brand);
    if (state.q) qs.push('q=' + encodeURIComponent(state.q));
    history.replaceState(null, '', 'xe.html' + (qs.length ? '?' + qs.join('&') : ''));
  }

  update();
})();
