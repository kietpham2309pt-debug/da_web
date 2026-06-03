/* =======================================================================
   detail.js — Trang chi tiết xe (kiểu editorial Ferrari, scroll-reveal).
   Đọc ?id=, đổ dữ liệu, khởi tạo viewer 360 (có fallback), bảng màu,
   gallery, xe liên quan, thanh tiến trình cuộn.
   ======================================================================= */
(function () {
  'use strict';
  var API = window.DataAPI;
  if (!API) return;
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var id = new URLSearchParams(location.search).get('id');
  var car = API.getCarOrDefault(id);
  var brand = API.getBrand(car.brand) || { name: '' };
  document.body.setAttribute('data-brand', car.brand);
  document.title = car.name + ' — ' + brand.name + ' | FLYCAR';

  /* ---------- HERO ---------- */
  document.getElementById('dHeroBg').style.backgroundImage = 'url(' + (car.photoHero || car.hero) + ')';
  document.getElementById('dBrand').textContent = brand.name + ' · ' + car.group;
  document.getElementById('dName').textContent = car.name;
  document.getElementById('dTagline').textContent = car.tagline;
  var heroStats = [
    { v: car.specs.power, l: 'Công suất' },
    { v: car.specs.accel, l: '0–100 km/h' },
    { v: car.specs.topSpeed, l: 'Tốc độ tối đa' }
  ];
  document.getElementById('dHeroStats').innerHTML = heroStats.map(function (s) {
    return '<div class="d-stat"><b>' + (s.v || '—') + '</b><span>' + s.l + '</span></div>';
  }).join('');

  /* ---------- INTRO ---------- */
  document.getElementById('dIntro').textContent = car.intro || car.tagline;

  /* ---------- CÁC KHỐI EDITORIAL ---------- */
  var imgs = (car.gallery && car.gallery.length) ? car.gallery : [car.photoHero];
  var secHtml = (car.sections || []).map(function (s, i) {
    var img = imgs[(i + 1) % imgs.length] || imgs[0];
    var side = i % 2 === 0 ? 'media-right' : 'media-left';
    return '<section class="d-block ' + side + '">' +
      '<div class="container d-block-inner">' +
        '<div class="d-block-media" data-reveal="' + (i % 2 === 0 ? 'right' : 'left') + '">' +
          '<img src="' + img + '" alt="' + car.name + ' — ' + s.title + '" loading="lazy"></div>' +
        '<div class="d-block-text" data-reveal="' + (i % 2 === 0 ? 'left' : 'right') + '">' +
          '<span class="overline">' + s.tag + '</span>' +
          '<h2>' + s.title + '</h2>' +
          '<p>' + s.text + '</p>' +
        '</div>' +
      '</div></section>';
  }).join('');
  document.getElementById('dSections').innerHTML = secHtml;

  /* ---------- THÔNG SỐ ---------- */
  var sp = car.specs;
  var specItems = [
    { k: 'Động cơ', v: sp.engine },
    { k: 'Công suất tối đa', v: sp.power },
    { k: 'Mô-men xoắn', v: sp.torque },
    { k: 'Tăng tốc 0–100 km/h', v: sp.accel },
    { k: 'Tốc độ tối đa', v: sp.topSpeed },
    { k: 'Hộp số', v: sp.transmission },
    { k: 'Dẫn động', v: sp.drivetrain },
    { k: 'Số chỗ', v: sp.seats }
  ].filter(function (it) { return it.v; });
  document.getElementById('dSpecGrid').innerHTML = specItems.map(function (it, i) {
    return '<div class="spec-item" data-reveal data-reveal-delay="' + ((i % 4) + 1) + '">' +
      '<span class="spec-k">' + it.k + '</span><span class="spec-v">' + it.v + '</span></div>';
  }).join('');

  /* ---------- VIEWER 360° (tâm điểm) — fallback nếu thiếu frame ---------- */
  var mount = document.getElementById('d360');
  var probe = new Image();
  probe.onload = function () {
    new window.Spin360(mount, { dir: car.spin.dir, count: car.spin.count, ext: car.spin.ext, autoRotate: true, sensitivity: 7 });
  };
  probe.onerror = function () {
    mount.classList.add('d-360-fallback');
    mount.innerHTML = '<img src="' + (car.photoHero || car.hero) + '" alt="' + car.name + '">' +
      '<div class="d-360-note">Trải nghiệm xoay 360° đang được hoàn thiện cho mẫu xe này.</div>';
  };
  probe.src = car.spin.dir + '/01.' + car.spin.ext;

  /* ---------- BẢNG MÀU ---------- */
  var nameEl = document.getElementById('dColorName');
  var sw = document.getElementById('dSwatches');
  var colorImg = document.getElementById('dColorImg');
  var colorStage = document.getElementById('dColorStage');
  if (car.colors && car.colors.length) {
    sw.innerHTML = car.colors.map(function (c, i) {
      return '<button class="swatch' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '" data-name="' + c.name + '" title="' + c.name + '" style="--sw:' + c.hex + '"></button>';
    }).join('');
    nameEl.textContent = car.colors[0].name;
    var showColor = function (i) { if (colorImg) colorImg.src = 'assets/cars/' + car.id + '/colors/' + i + '.webp'; };
    // chỉ hiện khung preview nếu có ảnh màu render sẵn
    var pc = new Image();
    pc.onload = function () { showColor(0); };
    pc.onerror = function () { if (colorStage) colorStage.style.display = 'none'; };
    pc.src = 'assets/cars/' + car.id + '/colors/0.webp';
    sw.querySelectorAll('.swatch').forEach(function (b) {
      b.addEventListener('click', function () {
        sw.querySelectorAll('.swatch').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        nameEl.textContent = b.getAttribute('data-name');
        showColor(parseInt(b.getAttribute('data-idx'), 10));
      });
    });
  } else {
    document.getElementById('dColorsSection').style.display = 'none';
  }

  /* ---------- GALLERY ---------- */
  var gal = document.getElementById('dGallery');
  gal.innerHTML = imgs.map(function (src) {
    return '<div class="d-gal-item"><img src="' + src + '" alt="' + car.name + '" loading="lazy" draggable="false"></div>';
  }).join('');
  // điều hướng bằng nút < > (bỏ kéo chuột gây nhảy ảnh)
  function galScroll(dir) {
    var item = gal.querySelector('.d-gal-item');
    var amt = item ? item.getBoundingClientRect().width + 20 : 400;
    gal.scrollBy({ left: dir * amt, behavior: 'smooth' });
  }
  var gp = document.getElementById('dGalPrev'), gn = document.getElementById('dGalNext');
  if (gp) gp.addEventListener('click', function () { galScroll(-1); });
  if (gn) gn.addEventListener('click', function () { galScroll(1); });

  /* ---------- CTA ---------- */
  document.getElementById('dCtaBtn').href = 'lien-he.html?id=' + car.id;

  /* ---------- XE LIÊN QUAN ---------- */
  var related = API.allCars().filter(function (c) { return c.id !== car.id; });
  related.sort(function (a, z) { return (a.brand === car.brand ? -1 : 0) - (z.brand === car.brand ? -1 : 0); });
  related = related.slice(0, 3);
  document.getElementById('dRelated').innerHTML = related.map(function (c, i) {
    var b = API.getBrand(c.brand);
    // Mỗi thẻ xe nằm trong 1 cột Bootstrap: 1 cột (mobile) / 2 cột (col-sm) / 3 cột (col-lg)
    return '<div class="col-12 col-sm-6 col-lg-4">' +
      '<a class="car-card h-100" data-brand="' + c.brand + '" href="chi-tiet.html?id=' + c.id + '" data-reveal data-reveal-delay="' + (i + 1) + '">' +
      '<div class="car-card-media"><img src="' + (c.photoHero || c.hero) + '" alt="' + c.name + '" loading="lazy"></div>' +
      '<div class="car-card-info"><span class="car-card-brand">' + (b ? b.name : '') + '</span><h3>' + c.name + '</h3>' +
        '<div class="car-card-foot"><span class="car-card-price">' + window.fmtVnd(c.price) + '</span>' +
        '<span class="car-card-go">' + ARROW + '</span></div></div></a></div>';
  }).join('');

  /* ---------- THANH TIẾN TRÌNH CUỘN ---------- */
  var bar = document.getElementById('scrollProgress');
  function prog() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h * 100) : 0) + '%';
  }
  window.addEventListener('scroll', prog, { passive: true });
  prog();

  /* khởi động reveal cho nội dung vừa render */
  if (window.APEX && window.APEX.initReveal) window.APEX.initReveal();
})();
