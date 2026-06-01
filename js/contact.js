/* =======================================================================
   contact.js — Trang liên hệ: đổ danh sách xe vào select (prefill ?id=),
   validate form, hiển thị thông báo thành công (mô phỏng, không backend).
   ======================================================================= */
(function () {
  'use strict';
  var API = window.DataAPI;

  /* ---- Đổ danh sách xe vào select ---- */
  var sel = document.getElementById('fCar');
  var preId = new URLSearchParams(location.search).get('id');
  if (sel && API) {
    var opts = ['<option value="">— Chọn mẫu xe —</option>'];
    window.SHOWROOM.brands.forEach(function (b) {
      var cars = API.carsByBrand(b.id);
      opts.push('<optgroup label="' + b.name + '">');
      cars.forEach(function (c) {
        opts.push('<option value="' + c.id + '"' + (c.id === preId ? ' selected' : '') + '>' + b.name + ' ' + c.name + '</option>');
      });
      opts.push('</optgroup>');
    });
    sel.innerHTML = opts.join('');
  }

  /* ---- Prefill ô ghi chú khi đến từ nút "Lái thử" của trang chi tiết ---- */
  var msgEl = document.getElementById('fMsg');
  if (preId && API && msgEl) {
    var pcar = API.getCar(preId);
    if (pcar) {
      var pbr = API.getBrand(pcar.brand);
      msgEl.value = 'Tôi muốn đăng ký lái thử mẫu ' + (pbr ? pbr.name + ' ' : '') + pcar.name + '. Vui lòng liên hệ sắp xếp lịch.';
    }
  }

  /* ---- Ngày tối thiểu = hôm nay ---- */
  var dateEl = document.getElementById('fDate');
  if (dateEl) {
    var t = new Date();
    var iso = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    dateEl.min = iso;
  }

  /* ---- Validate ---- */
  var form = document.getElementById('testDriveForm');
  if (!form) return;

  function setErr(field, msg) {
    var f = field.closest('.field');
    var e = f.querySelector('.err');
    if (msg) { f.classList.add('invalid'); e.textContent = msg; }
    else { f.classList.remove('invalid'); e.textContent = ''; }
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validPhone(v) { return /^[0-9+\s().-]{8,15}$/.test(v); }

  var rules = {
    fName: function (v) { return v.trim().length >= 2 ? '' : 'Vui lòng nhập họ tên (tối thiểu 2 ký tự).'; },
    fPhone: function (v) { return validPhone(v.trim()) ? '' : 'Số điện thoại không hợp lệ.'; },
    fEmail: function (v) { return validEmail(v.trim()) ? '' : 'Email không hợp lệ.'; }
  };

  Object.keys(rules).forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('blur', function () { setErr(el, rules[id](el.value)); });
    el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) setErr(el, rules[id](el.value)); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    Object.keys(rules).forEach(function (id) {
      var el = document.getElementById(id);
      var msg = rules[id](el.value);
      setErr(el, msg);
      if (msg) ok = false;
    });
    if (!ok) {
      var firstInvalid = form.querySelector('.field.invalid input');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    // Mô phỏng gửi thành công
    var name = document.getElementById('fName').value.trim();
    var carId = document.getElementById('fCar').value;
    var carTxt = '';
    if (carId && API) { var c = API.getCar(carId); var b = API.getBrand(c.brand); carTxt = ' cho mẫu ' + b.name + ' ' + c.name; }
    document.getElementById('successMsg').textContent =
      'Cảm ơn ' + name + '! Đăng ký lái thử' + carTxt + ' đã được ghi nhận. Đội ngũ FLYCAR sẽ liên hệ trong vòng 24 giờ.';
    form.hidden = true;
    var s = document.getElementById('formSuccess');
    s.hidden = false;
    s.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
