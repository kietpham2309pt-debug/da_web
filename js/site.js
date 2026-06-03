/* =======================================================================
   site.js — Chrome dùng chung mọi trang: header (trong suốt→đặc khi cuộn),
   mega-menu "Xe" sinh từ dữ liệu, footer, search, reveal scroll, menu mobile,
   page transition. Phụ thuộc js/data.js (window.SHOWROOM + window.DataAPI).
   Nhúng theo thứ tự:  <script src="js/data.js"></script>
                       <script src="js/site.js"></script>
   ======================================================================= */
(function () {
  'use strict';
  var S = window.SHOWROOM || { brands: [], cars: [] };
  var API = window.DataAPI;

  /* ---------- SVG icons (inline) ---------- */
  var IC = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
    chev:   '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>',
    arrow:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    mark:   '<svg class="mark" viewBox="0 0 40 40" fill="none"><path d="M20 3 4 34h9.2L20 19.5 26.8 34H36L20 3z" fill="var(--accent)"/><path d="M20 3 4 34h9.2L20 19.5 20 3z" fill="#fff" opacity=".82"/></svg>'
  };
  var BRAND_NAME = 'FLY<b>CAR</b>';

  /* ---------- helpers ---------- */
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function curPage() { var p = location.pathname.split('/').pop(); return p || 'index.html'; }
  function fmtVnd(v) {
    if (v == null) return 'Liên hệ';
    if (v >= 1e9) return (v / 1e9).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tỷ ₫';
    return v.toLocaleString('vi-VN') + ' ₫';
  }
  window.fmtVnd = fmtVnd;

  /* =====================================================================
     1. PAGE TRANSITION
     ===================================================================== */
  var trans = el('<div class="page-trans"><div style="text-align:center"><div class="pt-logo">FLYCAR</div><div class="pt-bar"><i></i></div></div></div>');
  document.body.appendChild(trans);
  var hideTrans = function () { trans.classList.add('hide'); };
  window.addEventListener('load', function () { setTimeout(hideTrans, 180); });
  setTimeout(hideTrans, 2200); // an toàn: không để overlay nán lại nếu ảnh/video tải chậm
  // Chuyển trang mượt: khi bấm 1 link nội bộ, hiện lại overlay (fade) rồi mới
  // đổi trang, tạo cảm giác chuyển cảnh thay vì "nháy trắng" mặc định.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    // Bỏ qua: link mở tab mới, neo #, link ngoài (http), email, điện thoại
    if (!href || a.target === '_blank' || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
    e.preventDefault();
    trans.classList.remove('hide');
    setTimeout(function () { location.href = href; }, 480);
  });

  /* =====================================================================
     2. HEADER + NAV + MEGA-MENU
     ===================================================================== */
  var brandsHtml = (S.brands || []).map(function (b) {
    var cars = API ? API.carsByBrand(b.id) : (S.cars || []).filter(function (c) { return c.brand === b.id; });
    var links = cars.map(function (c) {
      return '<a href="chi-tiet.html?id=' + c.id + '"><b>' + c.name + '</b></a>';
    }).join('');
    return '<div class="mega-col">' +
      '<h4>' + (b.logo ? '<img src="' + b.logo + '" alt="' + b.name + '">' : '') + b.name + '</h4>' +
      links +
      '<a href="xe.html?brand=' + b.id + '" style="color:var(--accent-2);border:0;margin-top:6px;font-weight:600">Xem tất cả ' + b.name + ' →</a>' +
      '</div>';
  }).join('');

  var featCar = API ? (API.featured()[0] || (S.cars || [])[0]) : (S.cars || [])[0];
  var featHtml = featCar ? (
    '<a class="mega-feature" href="chi-tiet.html?id=' + featCar.id + '" data-brand="' + featCar.brand + '">' +
      '<span class="overline">Nổi bật</span>' +
      '<h3>' + featCar.name + '</h3>' +
      '<span class="link-arrow">Khám phá ' + IC.arrow + '</span>' +
      '<img class="car" src="assets/cars/' + featCar.id + '/colors/0.webp" alt="' + featCar.name + '" ' +
        'onerror="this.onerror=null;this.src=\'' + (featCar.hero || '') + '\'">' +
    '</a>') : '';

  var header = el(
    '<header class="site-header" id="siteHeader">' +
      '<div class="container">' +
        '<a class="brand-logo" href="index.html">' + IC.mark + '<span>' + BRAND_NAME + '</span></a>' +
        '<nav class="nav-main" id="navMain">' +
          '<div class="nav-item"><a class="nav-link" href="index.html">Trang chủ</a></div>' +
          '<div class="nav-item nav-item--mega" id="navXe"><a class="nav-link" href="xe.html">Xe ' + IC.chev + '</a></div>' +
          '<div class="nav-item"><a class="nav-link" href="lien-he.html">Liên hệ</a></div>' +
        '</nav>' +
        '<div class="nav-right">' +
          '<form class="nav-search" id="navSearch" role="search"><span>' + IC.search + '</span>' +
            '<input type="search" name="q" placeholder="Tìm xe, hãng..." aria-label="Tìm kiếm" autocomplete="off"></form>' +
          '<a class="btn btn--sm btn--solid" href="lien-he.html">Lái thử ' + IC.arrow.replace('<svg', '<svg class="ic"') + '</a>' +
          '<button class="nav-toggle" id="navToggle" aria-label="Mở menu"><span></span></button>' +
        '</div>' +
      '</div>' +
    '</header>'
  );
  var mega = el('<div class="mega" id="megaXe"><div class="mega-inner">' + brandsHtml + featHtml + '</div></div>');
  var scrim = el('<div class="scrim" id="scrim"></div>');
  document.body.insertBefore(header, document.body.firstChild);
  document.body.insertBefore(mega, header.nextSibling);
  document.body.appendChild(scrim);

  /* Active link */
  var page = curPage();
  header.querySelectorAll('.nav-link').forEach(function (l) {
    var href = l.getAttribute('href');
    if (href === page || (page === 'chi-tiet.html' && href === 'xe.html')) l.classList.add('active');
  });

  /* Trong suốt trên hero → đặc khi cuộn. Trang không có hero thì đặc luôn. */
  var hasHero = document.body.classList.contains('page-hero');
  function onScroll() {
    var solid = !hasHero || window.scrollY > (window.innerHeight * 0.72);
    header.classList.toggle('scrolled', solid);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mega-menu: mega là sibling của header nên KHÔNG dùng CSS :hover descendant được.
     Điều khiển bằng JS qua class .mega.open (desktop hover có delay; mobile click). */
  var navXe = header.querySelector('#navXe');
  var megaTimer;
  function megaOpen() {
    if (window.innerWidth <= 900) return;
    clearTimeout(megaTimer);
    mega.classList.add('open'); scrim.classList.add('show');
  }
  function megaClose() {
    clearTimeout(megaTimer);
    megaTimer = setTimeout(function () { mega.classList.remove('open'); scrim.classList.remove('show'); }, 160);
  }
  navXe.addEventListener('mouseenter', megaOpen);
  navXe.addEventListener('mouseleave', megaClose);
  mega.addEventListener('mouseenter', megaOpen);
  mega.addEventListener('mouseleave', megaClose);
  // mobile: bấm "Xe" để xổ/đóng mega
  navXe.querySelector('.nav-link').addEventListener('click', function (e) {
    if (window.innerWidth <= 900) { e.preventDefault(); mega.classList.toggle('open'); }
  });
  // đóng mega khi bấm 1 mục trong mega
  mega.addEventListener('click', function (e) {
    if (e.target.closest('a')) { mega.classList.remove('open'); scrim.classList.remove('show'); }
  });

  /* Menu mobile */
  var toggle = header.querySelector('#navToggle');
  toggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    scrim.classList.toggle('show', open);
  });
  scrim.addEventListener('click', function () {
    document.body.classList.remove('nav-open'); scrim.classList.remove('show'); navXe.classList.remove('open');
  });

  /* Search → tới trang danh sách kèm query */
  header.querySelector('#navSearch').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = this.q.value.trim();
    trans.classList.remove('hide');
    setTimeout(function () { location.href = 'xe.html' + (q ? '?q=' + encodeURIComponent(q) : ''); }, 420);
  });

  /* =====================================================================
     3. FOOTER
     ===================================================================== */
  var brandLinks = (S.brands || []).map(function (b) { return '<a href="xe.html?brand=' + b.id + '">' + b.name + '</a>'; }).join('');
  var SOC = [
    { l: 'Facebook', h: 'http://facebook.com/DhCongThuongHCM', i: '<path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.75-1.6 1.5v1.8H16l-.4 2.9h-2.3v7A10 10 0 0022 12z"/>' },
    { l: 'TikTok', h: 'https://www.tiktok.com/@huit_media', i: '<path d="M16.5 3c.35 2.1 1.55 3.6 3.5 4v2.6c-1.3 0-2.55-.42-3.6-1.15v6.25a5.85 5.85 0 11-5.85-5.85c.32 0 .63.03.94.08v2.7a3.15 3.15 0 102.21 3.01V3h2.8z"/>' },
    { l: 'YouTube', h: 'https://www.youtube.com/@DHCongthuong', i: '<path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 00-1.7-1.7C19.4 5.2 12 5.2 12 5.2s-7.4 0-8.9.4A2.5 2.5 0 001.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 001.7 1.7c1.5.4 8.9.4 8.9.4s7.4 0 8.9-.4a2.5 2.5 0 001.7-1.7c.4-1.5.4-4.7.4-4.7zM9.8 15.3V8.7l6.2 3.3-6.2 3.3z"/>' }
  ];
  var social = SOC.map(function (s) {
    return '<a href="' + s.h + '" target="_blank" rel="noopener" aria-label="' + s.l + '"><svg viewBox="0 0 24 24" fill="currentColor">' + s.i + '</svg></a>';
  }).join('');
  var footer = el(
    '<footer class="site-footer"><div class="container">' +
      // Lưới Bootstrap cho footer: mobile co lại 1-2 cột, từ lg trải đều thành hàng ngang
      '<div class="row g-4 pb-5">' +
        '<div class="col-12 col-lg-5 footer-brand">' +
          '<a class="brand-logo" href="index.html">' + IC.mark + '<span>' + BRAND_NAME + '</span></a>' +
          '<p>Không gian trưng bày siêu xe kỹ thuật số — nơi quy tụ những biểu tượng tốc độ của Ferrari, Lamborghini và Porsche. Khám phá từng đường nét qua công nghệ xem 360°.</p>' +
          '<div class="socials">' + social + '</div>' +
        '</div>' +
        '<div class="col-6 col-lg footer-col"><h5>Thương hiệu</h5>' + brandLinks + '</div>' +
        '<div class="col-6 col-lg footer-col"><h5>Khám phá</h5><a href="index.html">Trang chủ</a><a href="xe.html">Tất cả xe</a><a href="lien-he.html">Đăng ký lái thử</a></div>' +
        '<div class="col-12 col-lg footer-col"><h5>Liên hệ</h5><a href="tel:0338274244">0338 274 244</a><a href="mailto:kietne@mail.com">kietne@mail.com</a><a href="https://maps.app.goo.gl/" target="_blank" rel="noopener">140 Lê Trọng Tấn, Tây Thạnh, Tân Phú, TP.HCM</a></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<span>© 2026 FLYCAR — Đồ án Thiết kế Web.</span>' +
        '<span class="disclaimer">Đồ án học tập phi thương mại. Tên hãng, logo và hình ảnh thuộc về các chủ sở hữu tương ứng; mô hình 3D dùng để minh hoạ.</span>' +
      '</div>' +
    '</div></footer>'
  );
  document.body.appendChild(footer);

  /* =====================================================================
     3b. NÚT LIÊN HỆ NỔI (FAB): Zalo (QR) + điện thoại
     ===================================================================== */
  var fab = el(
    '<div class="fab" id="contactFab">' +
      '<div class="fab-menu">' +
        '<a class="fab-item fab-phone" href="tel:0338274244"><span class="fab-label">0338 274 244</span>' +
          '<span class="fab-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.7 2z"/></svg></span></a>' +
        '<button class="fab-item fab-zalo" id="fabZalo" type="button"><span class="fab-label">Zalo</span>' +
          '<span class="fab-ic fab-ic-zalo">Zalo</span></button>' +
      '</div>' +
      '<button class="fab-main" id="fabToggle" type="button" aria-label="Liên hệ nhanh">' +
        '<svg class="fab-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 01-9 8.4 9 9 0 01-3.9-.9L3 20l1.3-3.9A8.4 8.4 0 1121 11.5z"/></svg>' +
        '<svg class="fab-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
      '</button>' +
    '</div>'
  );
  var qrModal = el(
    '<div class="qr-modal" id="qrModal">' +
      '<div class="qr-box">' +
        '<button class="qr-close" id="qrClose" aria-label="Đóng">&times;</button>' +
        '<span class="overline">Kết nối Zalo</span>' +
        '<img src="assets/img/zalo-qr.png" alt="Mã QR Zalo FLYCAR">' +
        '<p>Quét mã để chat Zalo với FLYCAR<br><b>0338 274 244</b></p>' +
        '<a class="btn btn--sm btn--solid" href="https://zalo.me/0338274244" target="_blank" rel="noopener">Mở Zalo</a>' +
      '</div>' +
    '</div>'
  );
  document.body.appendChild(fab);
  document.body.appendChild(qrModal);
  fab.querySelector('#fabToggle').addEventListener('click', function () { fab.classList.toggle('open'); });
  fab.querySelector('#fabZalo').addEventListener('click', function () { qrModal.classList.add('show'); fab.classList.remove('open'); });
  function closeQr() { qrModal.classList.remove('show'); }
  qrModal.querySelector('#qrClose').addEventListener('click', closeQr);
  qrModal.addEventListener('click', function (e) { if (e.target === qrModal) closeQr(); });

  /* =====================================================================
     4. REVEAL ON SCROLL
     ===================================================================== */
  function initReveal() {
    // Hiệu ứng "hiện dần khi cuộn tới": phần tử có thuộc tính data-reveal ban đầu
    // bị ẩn/đẩy lệch (xem CSS [data-reveal]); khi cuộn tới sẽ thêm class .in để hiện.
    var els = document.querySelectorAll('[data-reveal]');
    // Trình duyệt cũ không hỗ trợ IntersectionObserver → hiện hết luôn (dự phòng).
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    // IntersectionObserver: theo dõi phần tử nào lọt vào màn hình mà không cần
    // tự tính toạ độ khi cuộn (nhẹ và mượt hơn lắng nghe sự kiện scroll).
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {            // phần tử đã vào vùng nhìn thấy
          en.target.classList.add('in');    // thêm class để chạy hiệu ứng hiện
          io.unobserve(en.target);          // hiện 1 lần rồi thôi theo dõi (tối ưu)
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }); // hiện khi thấy ~12% phần tử
    els.forEach(function (e) { io.observe(e); });
  }
  // Cho phép trang động gọi lại sau khi render
  window.APEX = window.APEX || {};
  window.APEX.initReveal = initReveal;
  if (document.readyState !== 'loading') initReveal();
  else document.addEventListener('DOMContentLoaded', initReveal);
})();
