/* =======================================================================
   home.js — Logic trang chủ: render carousel hãng, xe tiêu biểu,
   nút điều hướng <>, đếm số liệu, spotlight 360, dự phòng video hero.
   ======================================================================= */
(function () {
  'use strict';
  var API = window.DataAPI;
  if (!API) return;

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- 1. CAROUSEL HÃNG ---------- */
  var track = document.getElementById('brandTrack');
  if (track) {
    track.innerHTML = API && window.SHOWROOM.brands.map(function (b) {
      var cars = API.carsByBrand(b.id);
      var bg = cars[0] ? cars[0].photoHero || cars[0].hero : '';
      return '<a class="brand-card" data-brand="' + b.id + '" href="xe.html?brand=' + b.id + '">' +
        '<div class="brand-card-bg" style="background-image:url(' + bg + ')"></div>' +
        '<div class="brand-card-top"><span class="pill"><span class="dot"></span>' + b.country + '</span>' +
          '<span class="brand-card-est">EST. ' + b.est + '</span></div>' +
        '<div class="brand-card-body">' +
          '<h3>' + b.name + '</h3>' +
          '<p>' + b.tagline + '</p>' +
          '<span class="brand-card-cta">' + cars.length + ' mẫu xe ' + ARROW + '</span>' +
        '</div></a>';
    }).join('');
  }

  // Nút < > và kéo ngang
  var prev = document.getElementById('brandPrev');
  var next = document.getElementById('brandNext');
  function scrollAmt() {
    var card = track && track.querySelector('.brand-card');
    return card ? card.getBoundingClientRect().width + 24 : 360;
  }
  if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -scrollAmt(), behavior: 'smooth' }); });
  if (next) next.addEventListener('click', function () { track.scrollBy({ left: scrollAmt(), behavior: 'smooth' }); });
  function syncBtns() {
    if (!track || !prev) return;
    var max = track.scrollWidth - track.clientWidth - 4;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= max;
  }
  if (track) { track.addEventListener('scroll', syncBtns, { passive: true }); setTimeout(syncBtns, 100); }

  // Kéo chuột để cuộn track (desktop)
  if (track) {
    var down = false, sx = 0, sl = 0, moved = false;
    track.addEventListener('mousedown', function (e) { down = true; moved = false; sx = e.pageX; sl = track.scrollLeft; track.classList.add('drag'); });
    window.addEventListener('mousemove', function (e) { if (!down) return; var d = e.pageX - sx; if (Math.abs(d) > 4) moved = true; track.scrollLeft = sl - d; });
    window.addEventListener('mouseup', function () { down = false; track.classList.remove('drag'); });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); } }, true);
  }

  /* ---------- 2. XE TIÊU BIỂU ---------- */
  var grid = document.getElementById('featuredGrid');
  if (grid) {
    var feat = API.featured();
    if (!feat.length) feat = API.allCars().slice(0, 3);
    grid.innerHTML = feat.map(function (c, i) {
      var b = API.getBrand(c.brand);
      // Mỗi thẻ xe nằm trong 1 cột Bootstrap: 1 cột (mobile) / 2 cột (col-sm) / 3 cột (col-lg)
      return '<div class="col-12 col-sm-6 col-lg-4">' +
        '<a class="car-card h-100" data-brand="' + c.brand + '" href="chi-tiet.html?id=' + c.id + '" data-reveal data-reveal-delay="' + (i + 1) + '">' +
        '<div class="car-card-media"><img src="' + (c.photoHero || c.hero) + '" alt="' + c.name + '" loading="lazy"></div>' +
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
    }).join('');
    if (window.APEX && window.APEX.initReveal) window.APEX.initReveal();
  }

  /* ---------- 3. ĐẾM SỐ LIỆU ---------- */
  // Hiệu ứng số chạy từ 0 đến giá trị đích (data-to) trong ~1.4 giây.
  function animateCount(el) {
    var to = parseFloat(el.getAttribute('data-to')) || 0; // số đích, vd 360
    var dur = 1400, start = null;                          // thời lượng (ms)
    function tick(t) {                                     // t: mốc thời gian rAF
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);             // tiến độ 0 → 1
      var eased = 1 - Math.pow(1 - p, 3);                 // ease-out: nhanh rồi chậm dần
      el.textContent = Math.round(to * eased).toLocaleString('vi-VN');
      if (p < 1) requestAnimationFrame(tick);             // chưa xong thì vẽ khung tiếp
    }
    requestAnimationFrame(tick);
  }
  var counts = document.querySelectorAll('.count');
  if ('IntersectionObserver' in window && counts.length) {
    var cio = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counts.forEach(function (c) { cio.observe(c); });
  } else counts.forEach(animateCount);

  /* ---------- 4. SPOTLIGHT 360 ---------- */
  var spot = document.getElementById('spotlightVisual');
  var spotImg = document.getElementById('spotlightCar');
  var heroCar = (API.featured()[0] || API.allCars()[0]);
  if (spotImg && heroCar) spotImg.src = heroCar.photoHero || heroCar.hero;
  // Khi đã có chuỗi frame 360, nâng cấp spotlight thành Spin360 sống động:
  if (spot && heroCar && window.Spin360) {
    var probe = new Image();
    probe.onload = function () {
      spotImg.style.display = 'none';
      var staticHint = spot.querySelector('.spin-hint');   // bỏ hint tĩnh để tránh trùng với hint của Spin360
      if (staticHint) staticHint.style.display = 'none';
      var holder = document.createElement('div');
      holder.className = 'spotlight-spin';
      spot.insertBefore(holder, spotImg);
      new window.Spin360(holder, { dir: heroCar.spin.dir, count: heroCar.spin.count, ext: heroCar.spin.ext, autoRotate: true, sensitivity: 6 });
    };
    probe.src = heroCar.spin.dir + '/01.' + heroCar.spin.ext;
  }

  /* ---------- 5. DỰ PHÒNG VIDEO HERO ---------- */
  var v = document.getElementById('heroVideo');
  if (v) {
    v.addEventListener('error', function () { v.parentElement.classList.add('no-video'); });
    var src = v.querySelector('source');
    if (src) { var t = new Image(); }
    // Nếu sau 2.5s video chưa phát được khung nào, thêm class để hiện poster gradient
    setTimeout(function () { if (v.readyState < 2) v.parentElement.classList.add('no-video'); }, 2500);
  }
})();
