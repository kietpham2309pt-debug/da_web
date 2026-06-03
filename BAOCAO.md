# BÁO CÁO KỸ THUẬT — WEBSITE SHOWROOM SIÊU XE "FLYCAR"

> Đồ án môn **Thiết kế Web** · Công nghệ: **HTML5 + CSS3 + JavaScript** + **Bootstrap 5** (hệ thống lưới & thành phần giao diện, responsive đa thiết bị)
> Tài liệu này giải thích **cách xây dựng các hiệu ứng** quan trọng để phục vụ báo cáo & thuyết trình.

---

## MỤC LỤC

1. [Tổng quan kiến trúc](#1-tổng-quan-kiến-trúc)
2. [Nền tảng dùng chung (cơ chế lõi)](#2-nền-tảng-dùng-chung-cơ-chế-lõi)
   - 2.1. Hiệu ứng "hiện dần khi cuộn" (Reveal-on-scroll)
   - 2.2. Hiệu ứng chuyển trang (Page transition)
3. [TRANG CHỦ](#3-trang-chủ)
   - 3.1. Hero video nền
   - 3.2. ⭐ Thanh menu từ NHẠT → ĐẬM khi cuộn
   - 3.3. ⭐ Hiệu ứng "nhảy số" (Count-up)
   - 3.4. Carousel hãng xe (nút `< >` + kéo)
4. [TRANG CHI TIẾT XE](#4-trang-chi-tiết-xe)
   - 4.1. Thanh tiến trình cuộn + Hero phóng to
   - 4.2. Khối nội dung xen kẽ trái–phải
   - 4.3. ⭐⭐ PHẦN 3D / XEM 360° (quan trọng nhất)
   - 4.4. Bảng màu có ảnh xe theo từng màu
5. [TRANG LIÊN HỆ](#5-trang-liên-hệ)
   - 5.1. Kiểm tra biểu mẫu (validate) thời gian thực
   - 5.2. Tự điền xe muốn lái thử
   - 5.3. Nút liên hệ nổi + mã QR Zalo
6. [Mega-menu (menu xổ khi hover "Xe")](#6-mega-menu)
7. [Tổng kết công nghệ](#7-tổng-kết-công-nghệ)
8. [Bootstrap — Hệ thống lưới & thành phần (Responsive)](#8-bootstrap--hệ-thống-lưới--thành-phần-responsive)
9. [Phân công nhóm](#9-phân-công-nhóm)

---

## 1. TỔNG QUAN KIẾN TRÚC

### Cây thư mục

```
da_web/
├── index.html          # Trang chủ
├── xe.html             # Danh sách xe + bộ lọc
├── chi-tiet.html       # Chi tiết 1 xe (đọc ?id=)
├── lien-he.html        # Liên hệ + đăng ký lái thử
├── css/
│   ├── style.css       # Hệ thống chung: biến màu, nav, footer, nút, animation
│   ├── home.css        # Riêng trang chủ
│   ├── list.css        # Riêng trang danh sách
│   ├── detail.css      # Riêng trang chi tiết
│   └── contact.css     # Riêng trang liên hệ
├── js/
│   ├── data.js         # Dữ liệu 9 xe (thông số, giá, màu, ảnh)
│   ├── site.js         # "Khung" dùng chung: header, mega-menu, footer, nút nổi…
│   ├── spin360.js      # Bộ xem 360° kéo-xoay
│   ├── home.js / list.js / detail.js / contact.js   # Logic từng trang
└── assets/
    ├── video/hero.mp4
    ├── img/ (poster, mã QR)
    └── cars/<mã-xe>/360/01..36.webp   # 36 ảnh xoay 360° (nền trong suốt)
                      /colors/0..3.webp # ảnh xem trước theo màu
```

### Ý tưởng quan trọng: "Khung dùng chung bằng JavaScript"

Vì không dùng framework, để **không lặp lại** header/footer ở 4 trang, em viết file `site.js` **tự chèn** header, mega-menu, footer, nút liên hệ nổi vào mọi trang. Mỗi trang HTML chỉ cần:

```html
<script src="js/data.js"></script>
<script src="js/site.js"></script>   <!-- tự dựng header + footer + ... -->
```

Trong `site.js` dùng một hàm trợ giúp tạo phần tử từ chuỗi HTML rồi chèn vào trang:

```js
function el(html){                       // biến chuỗi HTML -> phần tử DOM
  var t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstChild;
}
// Dựng header rồi chèn lên đầu <body>
document.body.insertBefore(header, document.body.firstChild);
document.body.appendChild(footer);       // chèn footer xuống cuối
```

> **Lợi ích:** sửa menu/footer 1 chỗ → cả website cập nhật theo. Đây là cách "component hoá" thủ công khi không có React/Vue.

---

## 2. NỀN TẢNG DÙNG CHUNG (CƠ CHẾ LÕI)

### 2.1. Hiệu ứng "hiện dần khi cuộn" (Reveal-on-scroll)

Hầu hết hiệu ứng "nội dung từ từ hiện ra khi lướt" đều dựa trên **một** cơ chế: gắn thuộc tính `data-reveal` vào phần tử, dùng **IntersectionObserver** để biết khi nào nó lọt vào màn hình rồi thêm class `.in`.

**CSS** — trạng thái ẩn (mờ + dịch xuống) → khi có `.in` thì về vị trí thật:

```css
[data-reveal]{
  opacity: 0;
  transform: translateY(38px);
  transition: opacity .9s cubic-bezier(.16,1,.3,1),
              transform .9s cubic-bezier(.16,1,.3,1);
}
[data-reveal].in{ opacity: 1; transform: none; }   /* hiện ra mượt */

[data-reveal="left"]  { transform: translateX(-48px); }  /* trượt từ trái */
[data-reveal="right"] { transform: translateX(48px);  }  /* trượt từ phải */
[data-reveal="scale"] { transform: scale(.92); }         /* phóng to nhẹ */

/* Hiện lần lượt: phần tử sau trễ hơn phần tử trước */
[data-reveal-delay="1"]{ transition-delay:.08s; }
[data-reveal-delay="2"]{ transition-delay:.16s; }
```

**JavaScript** — "người quan sát" tự thêm `.in` khi phần tử xuất hiện:

```js
function initReveal(){
  var els = document.querySelectorAll('[data-reveal]');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add('in');   // → kích hoạt transition trong CSS
        io.unobserve(en.target);         // chạy 1 lần rồi thôi
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function(e){ io.observe(e); });
}
```

> **Tại sao dùng IntersectionObserver thay vì sự kiện `scroll`?** Vì nó do trình duyệt tối ưu sẵn, **không** phải tính toán liên tục mỗi lần cuộn → mượt và tiết kiệm hiệu năng hơn nhiều.

Cách dùng trong HTML (chỉ cần thêm thuộc tính):

```html
<h1 data-reveal>Tiêu đề hiện từ dưới lên</h1>
<p  data-reveal data-reveal-delay="2">Đoạn này hiện sau một chút</p>
<img data-reveal="left">    <!-- ảnh trượt từ trái sang -->
```

### 2.2. Hiệu ứng chuyển trang (Page transition)

Khi bấm sang trang khác, một lớp phủ tối hiện lên rồi mở ra như tấm màn → tránh cảm giác "giật trắng".

```js
// Khi tải xong trang: ẩn lớp phủ
window.addEventListener('load', function(){ trans.classList.add('hide'); });
setTimeout(function(){ trans.classList.add('hide'); }, 2200); // an toàn nếu ảnh tải chậm

// Khi bấm link nội bộ: hiện phủ lại RỒI mới chuyển trang
document.addEventListener('click', function(e){
  var a = e.target.closest('a[href]');
  if(!a) return;
  var href = a.getAttribute('href');
  if(href.startsWith('#') || href.startsWith('http') || a.target === '_blank') return;
  e.preventDefault();
  trans.classList.remove('hide');               // hiện màn
  setTimeout(function(){ location.href = href; }, 480);  // đợi animation rồi mới đi
});
```

```css
.page-trans{ position:fixed; inset:0; background:var(--bg); z-index:5000;
  clip-path: inset(0 0 0 0);
  transition: opacity .6s, clip-path .7s cubic-bezier(.16,1,.3,1); }
.page-trans.hide{ opacity:0; clip-path: inset(0 0 100% 0); }  /* mở từ dưới lên */
```

---

## 3. TRANG CHỦ

### 3.1. Hero video nền

Dùng thẻ `<video>` chạy nền + lớp phủ gradient để chữ luôn đọc rõ.

```html
<section class="hero">
  <div class="hero-media">
    <video autoplay muted loop playsinline poster="assets/img/hero-poster.jpg">
      <source src="assets/video/hero.mp4" type="video/mp4">
    </video>
    <div class="hero-scrim"></div>   <!-- lớp tối phủ lên video -->
  </div>
  <div class="hero-inner">…chữ + nút…</div>
</section>
```

```css
.hero-media video{ width:100%; height:100%; object-fit:cover; opacity:.55; }
.hero-scrim{ position:absolute; inset:0;
  background: linear-gradient(90deg, rgba(8,9,12,.92), transparent 100%),  /* tối bên trái */
              linear-gradient(0deg, var(--bg) 2%, transparent 32%);        /* tối dưới đáy */
}
```

- `autoplay muted loop playsinline`: tự chạy, **tắt tiếng** (bắt buộc để trình duyệt cho tự phát), lặp vô hạn, không bật full màn trên điện thoại.
- `poster`: ảnh hiện tạm khi video chưa tải.
- `object-fit: cover`: video luôn lấp đầy khung, không méo.

### 3.2. ⭐ Thanh menu từ NHẠT → ĐẬM khi cuộn

**Yêu cầu:** trên hero menu **trong suốt** (chỉ thấy chữ), khi cuộn xuống khỏi hero thì **từ từ chuyển sang nền đậm**.

**Nguyên lý:** mặc định header trong suốt. Khi cuộn quá ~72% chiều cao màn hình thì thêm class `.scrolled`. Toàn bộ sự "mượt mà" do **`transition`** trong CSS đảm nhận.

**JavaScript** (`site.js`) — phát hiện vị trí cuộn:

```js
var hasHero = document.body.classList.contains('page-hero'); // trang có hero không?
function onScroll(){
  // Trang có hero: chỉ "đậm" khi đã cuộn qua hero.
  // Trang không hero (vd: danh sách): đậm ngay từ đầu.
  var solid = !hasHero || window.scrollY > window.innerHeight * 0.72;
  header.classList.toggle('scrolled', solid);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
```

**CSS** — `transition` tạo hiệu ứng "từ từ lên màu":

```css
.site-header{
  background: transparent;
  border-bottom: 1px solid transparent;
  /* CHÌA KHOÁ: mọi thay đổi diễn ra trong 0.5s mượt mà */
  transition: background .5s, backdrop-filter .5s, border-color .5s, height .4s;
}
.site-header.scrolled{
  background: rgba(8,9,12,.82);              /* nền đậm bán trong suốt */
  backdrop-filter: blur(16px) saturate(140%); /* làm mờ nội dung phía sau (kính mờ) */
  border-bottom-color: var(--line);
  height: 64px;                              /* thu gọn lại một chút */
}
```

> **Điểm hay để nói trong báo cáo:** JavaScript **chỉ** làm 1 việc là bật/tắt class. Toàn bộ hoạt ảnh "nhạt → đậm" là do thuộc tính **`transition`** của CSS lo. Cách tách bạch này (JS đổi trạng thái – CSS lo hình ảnh) là nguyên tắc thiết kế web hiện đại. `backdrop-filter: blur()` tạo hiệu ứng **kính mờ** sang trọng.

### 3.3. ⭐ Hiệu ứng "nhảy số" (Count-up)

**Yêu cầu:** các con số (3 thương hiệu, 9 mẫu xe, 360°, 1.015 mã lực) **đếm tăng dần** từ 0 khi cuộn tới.

HTML — lưu đích đến ở `data-to`:

```html
<b class="count" data-to="360">0</b>
<span>Góc nhìn xoay trọn</span>
```

JavaScript (`home.js`) — đếm bằng `requestAnimationFrame` + hàm làm mượt (easing):

```js
function animateCount(el){
  var to = parseFloat(el.getAttribute('data-to')) || 0; // số đích
  var dur = 1400, start = null;                          // chạy trong 1.4 giây
  function tick(t){
    if(!start) start = t;
    var p = Math.min((t - start) / dur, 1);   // tiến độ 0 → 1
    var eased = 1 - Math.pow(1 - p, 3);        // ease-out cubic: nhanh đầu, chậm cuối
    el.textContent = Math.round(to * eased).toLocaleString('vi-VN'); // 1015 → "1.015"
    if(p < 1) requestAnimationFrame(tick);     // chưa xong thì vẽ khung tiếp
  }
  requestAnimationFrame(tick);
}

// Chỉ đếm KHI con số cuộn tới (không đếm lúc trang vừa tải, người dùng chưa thấy)
var cio = new IntersectionObserver(function(ents){
  ents.forEach(function(e){
    if(e.isIntersecting){ animateCount(e.target); cio.unobserve(e.target); }
  });
}, { threshold: 0.6 });
document.querySelectorAll('.count').forEach(function(c){ cio.observe(c); });
```

**Giải thích từng ý:**
- `requestAnimationFrame(tick)`: trình duyệt gọi lại `tick` ~60 lần/giây → animation mượt, đồng bộ với màn hình.
- `p` là tiến độ thời gian (0 → 1). `eased = 1 - (1-p)³` là **đường cong ease-out**: số tăng nhanh lúc đầu rồi **chậm dần** về cuối → cảm giác tự nhiên (không đều đều như máy).
- `.toLocaleString('vi-VN')`: định dạng kiểu Việt Nam, `1015` → `1.015`.
- Bọc trong `IntersectionObserver` để **chỉ chạy khi người dùng nhìn thấy** con số.

> 💡 Số "1.015" (mã lực) chính là `data-to="1015"` được định dạng dấu chấm phân cách hàng nghìn.

### 3.4. Carousel hãng xe (nút `< >` + kéo)

Dùng `overflow-x: auto` + `scroll-snap` của CSS (không cần thư viện), nút bấm gọi `scrollBy`:

```css
.brand-track{ display:flex; gap:24px; overflow-x:auto; scroll-snap-type:x mandatory; }
.brand-card { flex:0 0 clamp(300px,38vw,460px); scroll-snap-align:start; }
```

```js
function scrollAmt(){ return track.querySelector('.brand-card').offsetWidth + 24; }
next.addEventListener('click', function(){
  track.scrollBy({ left: scrollAmt(), behavior: 'smooth' });  // cuộn mượt 1 thẻ
});
// Nút mờ đi khi đã ở đầu/cuối danh sách
function syncBtns(){
  prev.disabled = track.scrollLeft <= 4;
  next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
}
```

---

## 4. TRANG CHI TIẾT XE

> Trang này lấy cảm hứng bố cục editorial từ **ferrari.com**: hero toàn màn hình → các khối nội dung lớn hiện dần khi cuộn → thông số → **xem 360°** → bảng màu → thư viện ảnh → đăng ký lái thử.
> Trang đọc tham số `?id=ferrari-sf90` trên URL để biết hiển thị xe nào (dữ liệu lấy từ `data.js`).

### 4.1. Thanh tiến trình cuộn + Hero phóng to

**Thanh tiến trình** (gạch màu chạy ngang trên đỉnh theo % đã cuộn):

```js
function prog(){
  var h = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / h * 100) + '%';
}
window.addEventListener('scroll', prog, { passive:true });
```

**Hero phóng to** khi vừa vào trang — chỉ bằng CSS animation:

```css
.d-hero-bg{ transform: scale(1.08); animation: heroZoom 14s ease-out forwards; }
@keyframes heroZoom{ to{ transform: scale(1); } }   /* ảnh nền thu nhỏ chậm → sống động */
```

### 4.2. Khối nội dung xen kẽ trái–phải

Mỗi đoạn giới thiệu (Thiết kế / Hiệu suất / Nội thất) là 2 cột: ảnh và chữ, **đảo bên** xen kẽ, dùng lại hiệu ứng reveal trái/phải ở mục 2.1:

```js
// Sinh HTML từng khối, đảo bên theo chỉ số chẵn/lẻ
var side = (i % 2 === 0) ? 'media-right' : 'media-left';
'<div class="d-block-media" data-reveal="' + (i%2===0 ? 'right':'left') + '">…ảnh…</div>' +
'<div class="d-block-text"  data-reveal="' + (i%2===0 ? 'left':'right') + '">…chữ…</div>'
```

```css
.d-block-inner{ display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; }
.d-block.media-left  .d-block-media{ order:0; }
.d-block.media-right .d-block-media{ order:1; }  /* đẩy ảnh sang phải */
```

### 4.3. ⭐⭐ PHẦN 3D / XEM 360° (QUAN TRỌNG NHẤT)

#### a) Ý tưởng & lý do chọn cách làm

Có 2 cách cho "xem xe 360°":

| Cách | Ưu | Nhược |
|---|---|---|
| Nhúng mô hình 3D chạy trực tiếp trên web (WebGL/Three.js realtime) | xoay tự do | **nặng**, máy yếu giật, tải lâu, khó đồng đều |
| **Render sẵn 36 ảnh quanh xe → web chỉ "lật ảnh" theo chuột** ✅ | **rất nhẹ & mượt**, chạy mọi máy, nền trong suốt đẹp | tốn công chuẩn bị ảnh 1 lần |

→ Em chọn **cách 2**: dùng phần mềm tự dựng để **render trước** 36 tấm ảnh xe (mỗi tấm cách nhau 10°), nền trong suốt. Trên web chỉ cần **đổi qua lại 36 tấm ảnh** theo thao tác kéo chuột → cho cảm giác xe xoay 360° mượt mà mà **không** cần card đồ hoạ mạnh.

> Đây chính là kỹ thuật mà các trang bán xe/điện thoại chuyên nghiệp dùng (chuỗi ảnh "spin"), thay vì stream 3D thật.

**Quy trình gồm 3 bước:**

```
[Bước 1] render.html  → dựng cảnh 3D + xoay xe   (Three.js)
[Bước 2] grab.py      → tự động chụp 36 ảnh nền trong suốt (Playwright)
[Bước 3] spin360.js   → bộ xem kéo-để-xoay trên web (JS thuần)
```

#### b) BƯỚC 1 — Dựng cảnh 3D và xoay xe (`tools/render/render.html`)

Dùng thư viện **Three.js** (tải qua CDN) để tải mô hình xe `.glb`, đặt ánh sáng, môi trường phản chiếu, rồi cho phép xoay xe bằng hàm `setAngle()`.

```html
<!-- Khai báo thư viện Three.js qua importmap -->
<script type="importmap">
{ "imports": {
  "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
  "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
}}
</script>
```

```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// 1) Bộ vẽ có NỀN TRONG SUỐT (alpha:true) + cho phép chụp ảnh (preserveDrawingBuffer)
const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, preserveDrawingBuffer:true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;     // màu điện ảnh, chống cháy sáng

// 2) Môi trường phản chiếu giả lập studio → sơn xe bóng đẹp (không cần file ảnh HDR)
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

// 3) Đèn: đèn chính + đèn phụ xanh + đèn viền → tạo khối cho thân xe
scene.add(new THREE.DirectionalLight(0xffffff, 2.4));   // (đã đặt vị trí trong code)

// 4) Tải xe rồi CĂN GIỮA + ĐẶT SÁT SÀN + tự tính khoảng cách camera cho vừa khung
const pivot = new THREE.Group(); scene.add(pivot);      // "bàn xoay" chứa xe
loader.load(MODEL, function(gltf){
  const car = gltf.scene;
  // …căn giữa theo hộp bao (BoundingBox), đặt đáy xe ở y=0…
  pivot.add(car);
  window.RENDER_READY = true;     // báo cho Playwright biết "đã sẵn sàng chụp"
});

// 5) HÀM XOAY: quay "bàn xoay" quanh trục đứng rồi vẽ lại
window.setAngle = function(deg){
  pivot.rotation.y = THREE.MathUtils.degToRad(deg);
  renderer.render(scene, camera);
};
```

**Mẹo "đổi màu xe" (dùng cho bảng màu ở mục 4.4):** tìm đúng *vật liệu thân xe* rồi đổi màu. Em chọn vật liệu có **tổng diện tích bề mặt lớn nhất** (thân xe luôn nhiều bề mặt nhất) hoặc theo tên ("Paint", "Body"):

```js
window.setPaint = function(hex){
  bodyMaterials.forEach(function(m){
    m.color = new THREE.Color('#' + hex);
    m.metalness = 0.85; m.roughness = 0.4;   // sơn kim loại bóng
  });
  renderer.render(scene, camera);
};
```

#### c) BƯỚC 2 — Tự động chụp 36 ảnh nền trong suốt (`tools/render/grab.py`)

Dùng **Playwright** (điều khiển trình duyệt tự động bằng Python) mở `render.html`, chờ tải xong, rồi lặp 36 lần: xoay 1 góc → chụp màn hình **bỏ nền** (transparent).

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-angle=swiftshader"])  # bật WebGL không cần GPU
    page = browser.new_page(viewport={"width":1000, "height":680})
    page.goto(render_url)                                  # mở render.html
    page.wait_for_function("window.RENDER_READY === true") # chờ xe tải xong

    step = 360 / 36                                        # mỗi ảnh cách nhau 10°
    for i in range(36):
        page.evaluate(f"window.setAngle({i * step})")      # gọi hàm xoay bên JS
        page.locator("canvas").screenshot(
            path=f"{out}/{i+1:02d}.png",
            omit_background=True                           # ← CHÌA KHOÁ: chụp NỀN TRONG SUỐT
        )
```

Sau đó chuyển PNG → **WebP** cho nhẹ (mỗi xe 36 ảnh chỉ ~600KB) bằng `ffmpeg`:

```bash
ffmpeg -i 01.png -c:v libwebp -q:v 82 01.webp
```

> Kết quả: thư mục `assets/cars/ferrari-sf90/360/01.webp … 36.webp` — 36 ảnh xe xoay đều, **nền trong suốt** nên đặt lên nền tối của web rất ăn nhập.

#### d) BƯỚC 3 — Bộ xem "kéo để xoay" trên web (`spin360.js`)

Đây là phần chạy thật trên trình duyệt người dùng. Nó **tải trước** 36 ảnh, rồi khi kéo chuột thì **đổi sang ảnh kế tiếp** → mắt thấy như xe đang xoay.

```js
function Spin360(root, opts){
  this.frames = [];                 // mảng 36 ảnh
  this.index  = 0;                  // đang hiển thị ảnh số mấy
  this._preload();                  // tải trước 36 ảnh + hiện vòng quay %
  this._bind();                     // gắn sự kiện kéo chuột/chạm
}

// Khi KÉO: tính số ảnh cần nhảy theo quãng đường kéo
Spin360.prototype._onMove = function(x){
  var dx = x - this.lastX;              // kéo được bao nhiêu pixel
  this.acc += dx;
  var steps = Math.trunc(this.acc / this.sensitivity); // ví dụ cứ 7px = 1 ảnh
  if(steps !== 0){
    this._show(this.index - steps);    // đổi sang ảnh tương ứng
    this.acc -= steps * this.sensitivity;
  }
};

// Hiển thị 1 ảnh (quay vòng: ảnh 36 → ảnh 1)
Spin360.prototype._show = function(i){
  this.index = ((i % 36) + 36) % 36;   // luôn nằm trong 0..35 (xoay vòng tròn)
  this.img.src = this.frames[this.index].src;
};
```

Các tính năng "xịn" thêm:
- **Tải trước + thanh %:** đợi đủ 36 ảnh mới cho xoay, hiện vòng quay `0% → 100%`.
- **Tự xoay (autorotate):** khi chưa ai chạm vào thì xe tự quay nhẹ để mời gọi; chạm vào là dừng.
- **Quán tính (inertia):** thả tay xong xe còn xoay trượt thêm rồi chậm dần (nhân vận tốc với 0.93 mỗi khung) → cảm giác thật.

Gắn vào trang chi tiết (`detail.js`):

```js
new Spin360(document.getElementById('d360'), {
  dir: 'assets/cars/' + car.id + '/360',  // thư mục 36 ảnh
  count: 36, ext: 'webp', autoRotate: true
});
```

> **Tóm tắt để thuyết trình:** "Em không nhúng 3D chạy thẳng trên web (nặng) mà **dựng cảnh 3D bằng Three.js**, **tự động chụp 36 ảnh quanh xe với nền trong suốt** bằng Playwright, rồi viết một **bộ xem kéo-để-xoay bằng JavaScript** chỉ lật qua 36 ảnh đó. Nhờ vậy 360° **mượt, nhẹ, chạy mọi máy** và hợp tông nền tối."

### 4.4. Bảng màu có ảnh xe theo từng màu

Tận dụng hàm `setPaint()` ở Bước 1, em render thêm **1 ảnh 3/4 cho mỗi màu** của mỗi xe (`assets/cars/<id>/colors/0..3.webp`). Trên web, bấm ô màu nào thì đổi ảnh xem trước tương ứng:

```js
swatch.addEventListener('click', function(){
  colorImg.src = 'assets/cars/' + car.id + '/colors/' + index + '.webp';
  colorName.textContent = tenMau;     // ví dụ "Rosso Corsa"
});
```

---

## 5. TRANG LIÊN HỆ

### 5.1. Kiểm tra biểu mẫu (validate) thời gian thực

Mỗi ô có một "luật" kiểm tra. Báo lỗi ngay khi rời ô (`blur`) và chặn gửi nếu sai.

```js
function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

var rules = {
  fName:  function(v){ return v.trim().length >= 2 ? '' : 'Vui lòng nhập họ tên.'; },
  fPhone: function(v){ return /^[0-9+\s().-]{8,15}$/.test(v.trim()) ? '' : 'SĐT không hợp lệ.'; },
  fEmail: function(v){ return validEmail(v.trim()) ? '' : 'Email không hợp lệ.'; }
};

form.addEventListener('submit', function(e){
  e.preventDefault();                 // chặn gửi mặc định
  var ok = true;
  Object.keys(rules).forEach(function(id){
    var el = document.getElementById(id);
    var msg = rules[id](el.value);    // chạy luật
    setErr(el, msg);                  // hiện/ẩn dòng lỗi đỏ
    if(msg) ok = false;
  });
  if(ok){ /* hiện thông báo "Đã gửi đăng ký!" */ }
});
```

> `e.preventDefault()` ngăn trình duyệt tải lại trang; vì là đồ án nên dữ liệu chỉ hiển thị thông báo thành công, không gửi về máy chủ.

### 5.2. Tự điền xe muốn lái thử

Khi ở trang chi tiết bấm **"Đăng ký lái thử"**, link kèm theo `?id=` của xe:

```js
// detail.js: nút lái thử
ctaBtn.href = 'lien-he.html?id=' + car.id;
```

Sang trang liên hệ, đọc `?id=` rồi **tự điền sẵn** ô ghi chú + chọn đúng xe trong danh sách:

```js
var preId = new URLSearchParams(location.search).get('id');   // lấy id từ URL
var car = DataAPI.getCar(preId);
msgEl.value = 'Tôi muốn đăng ký lái thử mẫu ' + brand.name + ' ' + car.name + '.';
```

### 5.3. Nút liên hệ nổi + mã QR Zalo

Một nút tròn cố định góc phải-dưới (xuất hiện ở **mọi trang** vì nằm trong `site.js`). Bấm vào xổ ra: **gọi điện 0338 274 244** và **Zalo** (mở khung quét mã QR).

```js
fabToggle.addEventListener('click', function(){ fab.classList.toggle('open'); });  // xổ menu
fabZalo  .addEventListener('click', function(){ qrModal.classList.add('show'); });  // mở QR
```

Mã QR được tạo sẵn bằng thư viện Python `qrcode` trỏ tới `https://zalo.me/0338274244`, lưu thành ảnh `assets/img/zalo-qr.png`. Hiệu ứng "đập" thu hút bằng CSS:

```css
.fab-main::after{ content:""; position:absolute; inset:0; border-radius:50%;
  background: var(--accent); animation: fabpulse 2.4s ease-out infinite; z-index:-1; }
@keyframes fabpulse{ 0%{ transform:scale(1); opacity:.5; }
                     70%,100%{ transform:scale(1.7); opacity:0; } }  /* sóng lan toả */
```

---

## 6. MEGA-MENU

Khi rê chuột vào **"Xe"**, một bảng lớn xổ xuống hiển thị các nhóm xe theo hãng + nút "Xem tất cả".

**Vấn đề gặp phải (và cách sửa — nên ghi vào báo cáo phần "khó khăn"):**
Bảng mega được chèn **ngang hàng** với header (để trải rộng toàn màn hình), **không nằm trong** thẻ "Xe". Vì vậy quy tắc CSS kiểu `.muc-xe:hover .mega` **không hoạt động** (vì `.mega` không phải con của `.muc-xe`). → Giải pháp: điều khiển bằng **JavaScript**, thêm/bớt class `.open`, có **độ trễ nhỏ** để khi chuột di chuyển từ "Xe" xuống bảng menu thì menu không bị đóng đột ngột.

```js
var timer;
function megaOpen(){ clearTimeout(timer); mega.classList.add('open'); }
function megaClose(){ timer = setTimeout(function(){ mega.classList.remove('open'); }, 160); } // trễ 0.16s

navXe.addEventListener('mouseenter', megaOpen);
navXe.addEventListener('mouseleave', megaClose);
mega .addEventListener('mouseenter', megaOpen);   // rê vào chính bảng cũng giữ mở
mega .addEventListener('mouseleave', megaClose);
```

Nội dung 3 cột hãng được **sinh tự động** từ dữ liệu `data.js` (không gõ tay), nên thêm xe mới là menu tự cập nhật.

---

## 7. TỔNG KẾT CÔNG NGHỆ

| Kỹ thuật | Dùng cho | Công nghệ |
|---|---|---|
| IntersectionObserver | Hiện dần khi cuộn, kích hoạt nhảy số | JS Web API |
| `transition` + đổi class | Menu nhạt→đậm, nút, thẻ hover | CSS3 + JS |
| `requestAnimationFrame` + easing | Nhảy số, quán tính xoay 360° | JS |
| `scroll-snap` + `scrollBy` | Carousel hãng, thư viện ảnh | CSS3 + JS |
| Three.js + Playwright | Render 36 ảnh 360° nền trong suốt | Three.js, Python |
| Chuỗi ảnh + kéo chuột | Bộ xem 360° (`spin360.js`) | JS thuần |
| `backdrop-filter: blur` | Kính mờ ở menu, modal | CSS3 |
| Biến CSS (`--accent`…) | Đổi tông màu theo hãng | CSS Custom Properties |
| `URLSearchParams` | Truyền `?id=` giữa các trang | JS Web API |
| Bootstrap Grid (`row`/`col`) | Bố cục responsive đa thiết bị | Bootstrap 5 |
| Bootstrap Components | Form (`form-control`, `form-select`), `alert` | Bootstrap 5 |

**Điểm nhấn kỹ thuật của đồ án:**
1. **Tự "component hoá"** header/footer bằng JS khi không dùng framework.
2. **Tách bạch JS – CSS:** JS chỉ đổi *trạng thái* (class), CSS lo *hình ảnh* (transition) → code sạch, mượt.
3. **Sáng tạo phần 360°:** quy trình "render 3D → chụp chuỗi ảnh trong suốt → lật ảnh theo chuột" cho trải nghiệm 3D mà vẫn **nhẹ và mượt** trên mọi máy.

---

## 8. BOOTSTRAP — HỆ THỐNG LƯỚI & THÀNH PHẦN (RESPONSIVE)

Đồ án sử dụng **Bootstrap 5** (nạp qua CDN) cho **bố cục lưới** và **một số thành phần giao diện**, kết hợp với CSS riêng để giữ phong cách thiết kế. Đây là phần đáp ứng tiêu chí *"Responsive bằng Bootstrap"*.

### 8.1. Cách nạp Bootstrap

Trong `<head>` của cả 4 trang, nạp Bootstrap **TRƯỚC** CSS riêng để CSS của mình luôn ghi đè khi trùng class; thêm `data-bs-theme="dark"` để các thành phần Bootstrap hiển thị tông tối hợp với web:

```html
<html lang="vi" data-bs-theme="dark">
  ...
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="css/style.css">   <!-- CSS riêng nạp sau → thắng khi trùng -->
  ...
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

> **Khó khăn & cách xử lý (nên ghi vào phần "khó khăn"):** phần *Reboot* của Bootstrap tự thêm `margin-bottom` cho `h1..h6`, `p`, `ul`… bằng selector cấp thẻ (mạnh hơn reset `*{margin:0}`), làm xô lệch khoảng cách. → Khắc phục bằng cách khai báo lại trong `style.css`:
> ```css
> h1,h2,h3,h4,h5,h6,p,figure,blockquote,dl,dd { margin: 0; }
> ul,ol { margin: 0; padding: 0; list-style: none; }
> ```

### 8.2. Hệ thống lưới (Grid `container > row > col`)

Dùng lưới 12 cột của Bootstrap với các **breakpoint** để giao diện tự co theo màn hình:

| Khu vực | Lớp Bootstrap | Desktop | Tablet | Mobile |
|---|---|---|---|---|
| Dải thống kê (trang chủ) | `col-6 col-md-3` | 4 cột | 4 cột | 2 cột |
| Lưới xe (chủ/danh sách/liên quan) | `col-12 col-sm-6 col-lg-4` | 3 cột | 2 cột | 1 cột |
| Spotlight 360 | `col-lg-6` | 2 cột | 1 cột | 1 cột |
| Form ↔ Thông tin (liên hệ) | `col-lg-7` / `col-lg-5` | 2 cột | 1 cột | 1 cột |
| Footer | `col-lg-5` + `col-6 col-lg` | hàng ngang | co lại | 1–2 cột |

Ví dụ lưới xe (mỗi thẻ xe nằm trong 1 cột, do JS sinh ra):

```html
<div class="row g-4" id="carGrid">
  <div class="col-12 col-sm-6 col-lg-4"><a class="car-card h-100"> … </a></div>
  …
</div>
```

`g-4` tạo khoảng cách (gutter) giữa các cột; `h-100` giúp các thẻ trong cùng hàng **cao bằng nhau**.

### 8.3. Thành phần (Components) Bootstrap

- **Form**: `form-label`, `form-control`, `form-select` ở trang liên hệ (giữ thêm validate bằng JS thời gian thực — xem mục 5.1).
- **Alert**: `alert alert-secondary` cho ghi chú dưới nút "Gửi đăng ký".
- **Tiện ích (utilities)**: `text-center`, `align-items-center`, `g-4`, `pb-5`, `h-100`…

---

## 9. PHÂN CÔNG NHÓM

> *(Bảng mẫu — nhóm điền lại tên và % đóng góp cho đúng thực tế trước khi nộp/thuyết trình.)*

| Thành viên | MSSV | Công việc phụ trách | Đóng góp |
|---|---|---|---|
| (Trưởng nhóm) | | Kiến trúc chung, `site.js`, header/mega-menu/footer, tích hợp Bootstrap | % |
| | | Trang chủ (`home.js`) + trang danh sách/bộ lọc (`list.js`) | % |
| | | Trang chi tiết (`detail.js`) + bộ xem 360° (`spin360.js`) | % |
| | | Trang liên hệ (`contact.js`), validate form, nội dung & báo cáo | % |

**Quy trình làm việc nhóm:** thống nhất giao diện → chia trang theo thành viên → dùng Git để gộp code → cùng kiểm thử responsive trên điện thoại/máy tính trước khi nộp.

---

> *Đồ án học tập phi thương mại. Tên hãng, logo, hình ảnh thuộc về chủ sở hữu tương ứng; mô hình 3D chỉ mang tính minh hoạ.*
