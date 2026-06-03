/* =======================================================================
   spin360.js — Trình xem 360° kéo-để-xoay từ chuỗi ảnh PNG trong suốt.
   Tâm điểm của web. Dùng chung cho spotlight (trang chủ) & trang chi tiết.

   Cách dùng:
     var s = new Spin360(element, {
       dir: 'assets/cars/ferrari-sf90/360',  // thư mục frame
       count: 36,            // số frame
       ext: 'webp',          // đuôi file (01.webp ... 36.webp)
       autoRotate: true,     // tự xoay đến khi người dùng tương tác
       sensitivity: 8,       // px kéo cho mỗi frame
       loop: true
     });
   Frame đặt tên 2 chữ số: 01, 02, ... (count).
   ======================================================================= */
(function () {
  'use strict';

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function Spin360(root, opts) {
    if (!root) return;
    this.root = root;
    this.dir = opts.dir;
    this.count = opts.count || 36;
    this.ext = opts.ext || 'webp';
    this.sensitivity = opts.sensitivity || 8;
    this.autoRotate = opts.autoRotate !== false;
    this.loop = opts.loop !== false;
    this.frames = [];
    this.loaded = 0;
    this.index = 0;
    this.dragging = false;
    this.lastX = 0;
    this.acc = 0;
    this.interacted = false;
    this.velocity = 0;
    this.rafId = null;
    this._build();
    this._preload();
  }

  Spin360.prototype._build = function () {
    this.root.classList.add('spin360');
    this.root.innerHTML =
      '<div class="spin360-stage">' +
        '<img class="spin360-img" alt="Xem 360 độ" draggable="false">' +
        '<div class="spin360-loader"><div class="s3-ring"></div><span class="s3-pct">0%</span></div>' +
        '<div class="spin360-hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v4h4"/></svg><span>Kéo để xoay</span></div>' +
      '</div>';
    this.img = this.root.querySelector('.spin360-img');
    this.loaderEl = this.root.querySelector('.spin360-loader');
    this.pctEl = this.root.querySelector('.s3-pct');
    this.hintEl = this.root.querySelector('.spin360-hint');
    this._bind();
  };

  Spin360.prototype._preload = function () {
    var self = this;
    for (var i = 0; i < this.count; i++) {
      (function (i) {
        var im = new Image();
        im.onload = im.onerror = function () {
          self.loaded++;
          var pct = Math.round(self.loaded / self.count * 100);
          if (self.pctEl) self.pctEl.textContent = pct + '%';
          if (self.loaded >= self.count) self._ready();
        };
        im.src = self.dir + '/' + pad(i + 1) + '.' + self.ext;
        self.frames[i] = im;
      })(i);
    }
  };

  Spin360.prototype._ready = function () {
    if (this.loaderEl) this.loaderEl.classList.add('done');
    this._show(0);
    if (this.autoRotate) this._auto();
  };

  Spin360.prototype._show = function (i) {
    this.index = ((i % this.count) + this.count) % this.count;
    var f = this.frames[this.index];
    if (f && f.src) this.img.src = f.src;
  };

  Spin360.prototype._auto = function () {
    var self = this, last = null;
    function step(t) {
      if (self.interacted) return;
      if (last == null) last = t;
      if (t - last > 90) { self._show(self.index + 1); last = t; }
      self.rafId = requestAnimationFrame(step);
    }
    this.rafId = requestAnimationFrame(step);
  };

  Spin360.prototype._stopAuto = function () {
    this.interacted = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.hintEl) this.hintEl.classList.add('fade');
  };

  Spin360.prototype._bind = function () {
    var self = this;
    function getX(e) { return e.touches ? e.touches[0].clientX : e.clientX; }

    function down(e) {
      self._stopAuto();
      self.dragging = true;
      self.lastX = getX(e);
      self.acc = 0;
      self.velocity = 0;
      self.root.classList.add('grabbing');
      if (self._inertia) cancelAnimationFrame(self._inertia);
    }
    // Ý tưởng xoay 360: gom quãng kéo chuột (acc). Cứ mỗi 'sensitivity' px thì
    // nhảy sang 1 khung ảnh kế tiếp → lướt qua 36 ảnh tạo cảm giác xe xoay tròn.
    function move(e) {
      if (!self.dragging) return;
      var x = getX(e);
      var dx = x - self.lastX;        // quãng vừa kéo so với lần trước
      self.lastX = x;
      self.acc += dx;                 // cộng dồn quãng kéo
      self.velocity = dx;             // lưu vận tốc để "trượt quán tính" khi thả
      var steps = Math.trunc(self.acc / self.sensitivity); // đủ px thì sang mấy khung
      if (steps !== 0) {
        self._show(self.index - steps); // kéo phải → quay theo chiều thuận
        self.acc -= steps * self.sensitivity; // trừ phần đã dùng, giữ phần dư
      }
      if (e.cancelable) e.preventDefault();
    }
    function up() {
      if (!self.dragging) return;
      self.dragging = false;
      self.root.classList.remove('grabbing');
      self._applyInertia();
    }

    this.root.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    this.root.addEventListener('touchstart', down, { passive: true });
    this.root.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', up);
  };

  Spin360.prototype._applyInertia = function () {
    var self = this;
    var v = self.velocity;
    if (Math.abs(v) < 2) return;
    function glide() {
      v *= 0.93;
      self.acc += v;
      var steps = Math.trunc(self.acc / self.sensitivity);
      if (steps !== 0) { self._show(self.index - steps); self.acc -= steps * self.sensitivity; }
      if (Math.abs(v) > 0.5) self._inertia = requestAnimationFrame(glide);
    }
    self._inertia = requestAnimationFrame(glide);
  };

  // API công khai
  Spin360.prototype.destroy = function () {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this._inertia) cancelAnimationFrame(this._inertia);
  };

  window.Spin360 = Spin360;
})();
