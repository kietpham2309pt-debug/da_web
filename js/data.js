/* =======================================================================
   data.js — Dữ liệu showroom (3 hãng siêu xe × 3 mẫu).
   Thông số kỹ thuật: số liệu thật của từng mẫu (nguồn hãng/báo chí).
   Giá: tham khảo thị trường VN (biến động theo cấu hình/thuế).
   Ảnh gallery + bảng màu: dữ liệu thật bổ sung từ tools/cardekho_data.json.
   360°: chuỗi ảnh PNG trong suốt render từ model 3D (assets/cars/<id>/360/).
   ======================================================================= */
(function () {
  'use strict';

  var BRANDS = [
    { id: 'ferrari',     name: 'Ferrari',     logo: '',     country: 'Maranello, Ý',      est: 1947,
      tagline: 'Tinh thần đua xe thuần khiết từ Maranello.',
      blurb: 'Biểu tượng của đam mê tốc độ và nghệ thuật cơ khí Ý — mỗi chiếc Ferrari là một tuyên ngôn của hiệu suất và cảm xúc.' },
    { id: 'lamborghini', name: 'Lamborghini', logo: '', country: "Sant'Agata, Ý",     est: 1963,
      tagline: 'Phá vỡ mọi quy tắc với thiết kế góc cạnh táo bạo.',
      blurb: 'Những chú bò tót cơ khí với tạo hình tương lai, động cơ gầm thét và cá tính không khoan nhượng.' },
    { id: 'porsche',     name: 'Porsche',     logo: '',     country: 'Stuttgart, Đức',    est: 1931,
      tagline: 'Kỹ thuật Đức chính xác, di sản thể thao trường tồn.',
      blurb: 'Sự cân bằng hoàn hảo giữa khả năng vận hành đỉnh cao và tính khả dụng hằng ngày — định nghĩa của xe thể thao.' }
  ];

  // Helper tạo object xe gọn gàng
  function car(o) {
    o.spin = o.spin || { count: 36, ext: 'webp' };
    o.spin.dir = 'assets/cars/' + o.id + '/360';
    o.hero = o.hero || (o.spin.dir + '/05.' + o.spin.ext);   // 1 góc đẹp từ spin (ghi đè bằng ảnh thật nếu có)
    o.thumb = o.thumb || o.hero;
    o.gallery = o.gallery || [];
    o.colors = o.colors || [];
    return o;
  }

  var CARS = [
    /* ---------------- FERRARI ---------------- */
    car({
      id: 'ferrari-sf90', brand: 'ferrari', name: 'SF90 Stradale', group: 'Hybrid', body: 'Coupé', year: 2024,
      featured: true,
      tagline: 'Siêu phẩm hybrid 1.000 mã lực — đỉnh cao công nghệ Ferrari.',
      price: 35000000000,
      specs: {
        engine: 'V8 4.0L tăng áp kép + 3 mô-tơ điện',
        power: '1.000 cv', torque: '800 Nm', accel: '2,5 s', topSpeed: '340 km/h',
        transmission: 'Ly hợp kép 8 cấp', drivetrain: 'Dẫn động 4 bánh (Hybrid)', seats: '2 chỗ'
      },
      colors: [
        { name: 'Rosso Corsa', hex: '#d40000' }, { name: 'Giallo Modena', hex: '#f4c000' },
        { name: 'Nero Daytona', hex: '#1a1a1a' }, { name: 'Bianco Avus', hex: '#eef0f2' }
      ],
      intro: 'SF90 Stradale là chiếc Ferrari đường phố đầu tiên sở hữu hệ truyền động hybrid sạc điện, kết hợp khối V8 mạnh mẽ với ba mô-tơ điện để tạo ra 1.000 mã lực — con số chưa từng có trên một mẫu Ferrari sản xuất.',
      sections: [
        { tag: 'Thiết kế', title: 'Khí động học tạo nên hình hài', text: 'Mỗi đường nét của SF90 Stradale đều phục vụ tốc độ. Bộ khuếch tán sau, cánh gió chủ động "shut-off Gurney" và thân xe được điêu khắc trong hầm gió để tối ưu lực ép xuống mặt đường.' },
        { tag: 'Hiệu suất', title: 'Bốn nguồn lực, một khối thống nhất', text: 'Khối V8 780 cv kết hợp ba mô-tơ điện, mang lại khả năng tăng tốc 0–100 km/h chỉ trong 2,5 giây và dẫn động bốn bánh điện tử eSSC kiểm soát từng phần nghìn giây.' },
        { tag: 'Nội thất', title: 'Buồng lái lấy người lái làm trung tâm', text: 'Màn hình HUD cong 16 inch, vô-lăng tích hợp toàn bộ điều khiển theo triết lý "hands on the wheel, eyes on the road" — cabin số hoá hoàn toàn đầu tiên của Ferrari.' }
      ]
    }),
    car({
      id: 'ferrari-296', brand: 'ferrari', name: '296 GTB', group: 'Hybrid', body: 'Coupé', year: 2024,
      tagline: 'V6 hybrid khơi lại niềm vui lái thuần tuý.',
      price: 22000000000,
      specs: {
        engine: 'V6 3.0L tăng áp kép + mô-tơ điện',
        power: '830 cv', torque: '740 Nm', accel: '2,9 s', topSpeed: '330+ km/h',
        transmission: 'Ly hợp kép 8 cấp', drivetrain: 'Dẫn động cầu sau', seats: '2 chỗ'
      },
      colors: [
        { name: 'Rosso Imola', hex: '#9b1b1b' }, { name: 'Grigio Titanio', hex: '#5c6063' },
        { name: 'Bianco Cervino', hex: '#e9eaec' }, { name: 'Blu Corsa', hex: '#1f3a93' }
      ],
      intro: '296 GTB đánh dấu sự trở lại của động cơ V6 trên một chiếc Ferrari đường phố — nhỏ gọn, bùng nổ và kết hợp mô-tơ điện cho tổng công suất 830 cv, định nghĩa lại "fun to drive".',
      sections: [
        { tag: 'Thiết kế', title: 'Tỉ lệ cô đọng, cảm hứng 250 LM', text: 'Thân xe ngắn và đậm chất cơ bắp, gợi nhớ huyền thoại 250 LM 1963 với đuôi Kamm-tail và cánh gió chủ động tích hợp tinh tế.' },
        { tag: 'Hiệu suất', title: '"Piccolo V12" — khối V6 gầm vang', text: 'Góc xy-lanh 120° đặt turbo giữa chữ V, mang âm thanh cao vút đặc trưng. Chế độ thuần điện cho 25 km di chuyển không phát thải.' },
        { tag: 'Cảm xúc', title: 'Cân bằng và phản hồi tức thời', text: 'Trọng lượng nhẹ, phân bổ tối ưu cùng hệ thống phanh "by-wire" mang lại sự gắn kết hiếm có giữa người lái và mặt đường.' }
      ]
    }),
    car({
      id: 'ferrari-roma', brand: 'ferrari', name: 'Roma', group: 'GT', body: 'Coupé 2+2', year: 2023,
      tagline: 'Vẻ thanh lịch "La Nuova Dolce Vita".',
      price: 20000000000,
      specs: {
        engine: 'V8 3.9L tăng áp kép',
        power: '620 cv', torque: '760 Nm', accel: '3,4 s', topSpeed: '320 km/h',
        transmission: 'Ly hợp kép 8 cấp', drivetrain: 'Dẫn động cầu sau', seats: '2+2 chỗ'
      },
      colors: [
        { name: 'Rosso Portofino', hex: '#7a1f1f' }, { name: 'Grigio Silverstone', hex: '#787878' },
        { name: 'Nero', hex: '#161616' }, { name: 'Verde British', hex: '#2c4a3b' }
      ],
      intro: 'Ferrari Roma tôn vinh sự sang trọng kín đáo của thập niên 1960 tại Rome — một chiếc GT thanh lịch, tối giản nhưng vẫn ẩn chứa hiệu suất Ferrari đích thực.',
      sections: [
        { tag: 'Thiết kế', title: 'Tối giản đậm chất Ý', text: 'Ngôn ngữ thiết kế thuần khiết, bề mặt liền lạc và lưới tản nhiệt "body-colour" tạo nên vẻ đẹp vượt thời gian, ít chi tiết thừa.' },
        { tag: 'Hiệu suất', title: 'Sức mạnh ẩn dưới sự duyên dáng', text: 'Khối V8 đạt giải "Engine of the Year" mang lại 620 cv mượt mà, biến những chuyến đi dài thành trải nghiệm vừa êm ái vừa phấn khích.' },
        { tag: 'Nội thất', title: 'Hai khoang lái đối xứng', text: 'Triết lý "dual-cockpit" bao bọc cả người lái và hành khách, vật liệu thủ công cao cấp và màn hình kỹ thuật số 16 inch.' }
      ]
    }),

    /* ---------------- LAMBORGHINI ---------------- */
    car({
      id: 'lambo-revuelto', brand: 'lamborghini', name: 'Revuelto', group: 'Flagship', body: 'Coupé', year: 2024,
      featured: true,
      tagline: 'V12 hybrid 1.015 mã lực — kỷ nguyên mới của bò tót.',
      price: 45000000000,
      specs: {
        engine: 'V12 6.5L + 3 mô-tơ điện',
        power: '1.015 cv', torque: '725 Nm', accel: '2,5 s', topSpeed: '350+ km/h',
        transmission: 'Ly hợp kép 8 cấp', drivetrain: 'Dẫn động 4 bánh (Hybrid)', seats: '2 chỗ'
      },
      colors: [
        { name: 'Verde Mantis', hex: '#7ab800' }, { name: 'Arancio Apodis', hex: '#ff6a00' },
        { name: 'Nero Helene', hex: '#141414' }, { name: 'Bianco Icarus', hex: '#eceef0' }
      ],
      intro: 'Revuelto là siêu xe HPEV (plug-in hybrid hiệu năng cao) đầu tiên của Lamborghini, kế thừa Aventador với khối V12 hoàn toàn mới cùng ba mô-tơ điện cho 1.015 mã lực.',
      sections: [
        { tag: 'Thiết kế', title: 'Hình học của tương lai', text: 'Cảm hứng từ phi thuyền và hàng không, với những đường cắt sắc lẹm, cửa cắt kéo biểu tượng và bộ khuếch tán khổng lồ phía sau.' },
        { tag: 'Hiệu suất', title: 'V12 thét vang đến 9.500 vòng/phút', text: 'Khối V12 hút khí tự nhiên đặt dọc kết hợp ba mô-tơ điện và hộp số ly hợp kép hoàn toàn mới — sức mạnh chưa từng có trong lịch sử hãng.' },
        { tag: 'Nội thất', title: 'Buồng lái "feel like a pilot"', text: 'Ba màn hình số, vật liệu carbon và thiết kế bao quanh người lái như khoang lái máy bay chiến đấu.' }
      ]
    }),
    car({
      id: 'lambo-huracan', brand: 'lamborghini', name: 'Huracán', group: 'Coupé', body: 'Coupé', year: 2023,
      tagline: 'V10 hút khí tự nhiên — bản giao hưởng tốc độ.',
      price: 19000000000,
      specs: {
        engine: 'V10 5.2L hút khí tự nhiên',
        power: '640 cv', torque: '600 Nm', accel: '2,9 s', topSpeed: '325 km/h',
        transmission: 'Ly hợp kép 7 cấp', drivetrain: 'Dẫn động 4 bánh', seats: '2 chỗ'
      },
      colors: [
        { name: 'Arancio Borealis', hex: '#e8590c' }, { name: 'Verde Selvans', hex: '#2f7d32' },
        { name: 'Grigio Telesto', hex: '#6b6f73' }, { name: 'Bianco Monocerus', hex: '#eceef0' }
      ],
      intro: 'Huracán là hiện thân cuối cùng và hoàn thiện nhất của khối V10 huyền thoại — âm thanh réo rắt, phản hồi tức thì và cảm giác lái thuần tuý mà ít siêu xe nào sánh được.',
      sections: [
        { tag: 'Thiết kế', title: 'Sắc bén như nhát dao', text: 'Đường nét lấy cảm hứng từ tinh thể và hàng không, đèn LED hình chữ Y đặc trưng và khí động học tối ưu.' },
        { tag: 'Hiệu suất', title: 'Tiếng gầm V10 không thể nhầm lẫn', text: 'Khối V10 phun xăng kép đạt 640 cv, vòng tua chạm 8.500 vòng/phút — bản giao hưởng cơ khí thuần khiết không hệ thống tăng áp.' },
        { tag: 'Vận hành', title: 'Dẫn động bốn bánh, kiểm soát tuyệt đối', text: 'Hệ thống LDVI dự đoán ý định người lái, phối hợp lái bốn bánh và vi sai để bám đường ở mọi tốc độ.' }
      ]
    }),
    car({
      id: 'lambo-urus', brand: 'lamborghini', name: 'Urus', group: 'Super SUV', body: 'SUV', year: 2024,
      tagline: 'Siêu SUV — hiệu suất Lamborghini cho mọi địa hình.',
      price: 17000000000,
      specs: {
        engine: 'V8 4.0L tăng áp kép',
        power: '666 cv', torque: '850 Nm', accel: '3,3 s', topSpeed: '305 km/h',
        transmission: 'Tự động 8 cấp', drivetrain: 'Dẫn động 4 bánh', seats: '5 chỗ'
      },
      colors: [
        { name: 'Giallo Auge', hex: '#f3c000' }, { name: 'Grigio Nimbus', hex: '#7b7f83' },
        { name: 'Nero Noctis', hex: '#15171a' }, { name: 'Blu Eleos', hex: '#27406b' }
      ],
      intro: 'Urus phá vỡ ranh giới giữa siêu xe và SUV — không gian 5 chỗ thực dụng nhưng mang trong mình DNA hiệu suất và cảm xúc của một chiếc Lamborghini đích thực.',
      sections: [
        { tag: 'Thiết kế', title: 'Cơ bắp và khí động học', text: 'Tỷ lệ coupe trên thân hình SUV, các đường gân mạnh mẽ và hốc gió lớn thể hiện cá tính bò tót ngay từ cái nhìn đầu tiên.' },
        { tag: 'Hiệu suất', title: 'Sức mạnh không khoan nhượng', text: 'Khối V8 tăng áp kép 666 cv đưa Urus tăng tốc 0–100 km/h trong 3,3 giây — nhanh hơn nhiều siêu xe thể thao.' },
        { tag: 'Đa năng', title: 'Sáu chế độ lái ANIMA', text: 'Từ STRADA êm ái đến CORSA cuồng nhiệt, hay NEVE/TERRA/SABBIA cho địa hình — một chiếc xe cho mọi hành trình.' }
      ]
    }),

    /* ---------------- PORSCHE ---------------- */
    car({
      id: 'porsche-911', brand: 'porsche', name: '911 Turbo S', group: 'Thể thao', body: 'Coupé 2+2', year: 2024,
      featured: true,
      tagline: 'Biểu tượng bất tử — hoàn hảo cho cả đường đua lẫn phố.',
      price: 16500000000,
      specs: {
        engine: 'Boxer 6 3.7L tăng áp kép',
        power: '650 cv', torque: '800 Nm', accel: '2,7 s', topSpeed: '330 km/h',
        transmission: 'PDK 8 cấp', drivetrain: 'Dẫn động 4 bánh', seats: '2+2 chỗ'
      },
      colors: [
        { name: 'GT Silver', hex: '#b8bcc0' }, { name: 'Guards Red', hex: '#cc1f1f' },
        { name: 'Jet Black', hex: '#121212' }, { name: 'Gentian Blue', hex: '#1f4e8c' }
      ],
      intro: '911 Turbo S là đỉnh cao của dòng 911 — kết hợp khả năng tăng tốc kinh ngạc, độ tin cậy huyền thoại và sự tinh tế để có thể sử dụng mỗi ngày, mọi điều kiện.',
      sections: [
        { tag: 'Thiết kế', title: 'Đường cong bất biến qua sáu thập kỷ', text: 'Hình bóng 911 được tinh chỉnh liên tục nhưng không bao giờ thay đổi bản sắc — thân xe rộng hơn, cánh gió chủ động và mâm hợp kim trung tâm.' },
        { tag: 'Hiệu suất', title: 'Boxer tăng áp kép đặt sau', text: 'Khối 6 đối đỉnh 650 cv cùng hệ dẫn động bốn bánh PTM đưa xe đạt 100 km/h trong 2,7 giây — nhanh ngang nhiều siêu xe động cơ giữa.' },
        { tag: 'Vận hành', title: 'Cân bằng huyền thoại', text: 'Hệ thống treo PASM, lái bốn bánh và khung gầm tinh chỉnh tại Nürburgring mang lại sự chính xác tuyệt đối.' }
      ]
    }),
    car({
      id: 'porsche-taycan', brand: 'porsche', name: 'Taycan Turbo S', group: 'Xe điện', body: 'Sedan thể thao', year: 2024,
      tagline: 'Tương lai điện hoá mang tâm hồn Porsche.',
      price: 14000000000,
      specs: {
        engine: '2 mô-tơ điện (đồng bộ nam châm vĩnh cửu)',
        power: '700+ cv', torque: '1.110 Nm', accel: '2,4 s', topSpeed: '260 km/h',
        transmission: 'Hộp số 2 cấp (cầu sau)', drivetrain: 'Dẫn động 4 bánh', seats: '4 chỗ'
      },
      colors: [
        { name: 'Frozen Blue', hex: '#7d97a8' }, { name: 'Carmine Red', hex: '#a01818' },
        { name: 'Volcano Grey', hex: '#5b5e62' }, { name: 'Ice Grey', hex: '#d7dadd' }
      ],
      intro: 'Taycan chứng minh xe điện có thể mang trọn linh hồn Porsche — tăng tốc tức thì, khả năng vận hành lặp lại bền bỉ và thiết kế khí động học đậm chất thể thao.',
      sections: [
        { tag: 'Thiết kế', title: 'Khí động học của kỷ nguyên điện', text: 'Mui xe thấp vuốt dài, đường vai cơ bắp và đèn hậu vắt ngang đặc trưng — vẻ đẹp tối giản hướng tới hiệu quả.' },
        { tag: 'Hiệu suất', title: 'Lực kéo tức thì, lặp lại không suy giảm', text: 'Kiến trúc 800V cùng hộp số hai cấp hiếm có mang lại khả năng tăng tốc 0–100 km/h trong 2,4 giây và sạc siêu nhanh.' },
        { tag: 'Công nghệ', title: 'Buồng lái số hoá toàn diện', text: 'Cụm màn hình cong tự do, màn hình hành khách tuỳ chọn và trợ lý giọng nói — sự sang trọng kết nối.' }
      ]
    }),
    car({
      id: 'porsche-718', brand: 'porsche', name: '718 Cayman GT4 RS', group: 'Thể thao', body: 'Coupé', year: 2023,
      tagline: 'Động cơ giữa thuần khiết, vòng tua chạm 9.000.',
      price: 9500000000,
      specs: {
        engine: 'Boxer 6 4.0L hút khí tự nhiên',
        power: '500 cv', torque: '450 Nm', accel: '3,4 s', topSpeed: '315 km/h',
        transmission: 'PDK 7 cấp', drivetrain: 'Dẫn động cầu sau', seats: '2 chỗ'
      },
      colors: [
        { name: 'Arctic Grey', hex: '#9ea2a6' }, { name: 'Guards Red', hex: '#cc1f1f' },
        { name: 'Racing Yellow', hex: '#f4c400' }, { name: 'GT Silver', hex: '#b8bcc0' }
      ],
      intro: '718 Cayman GT4 RS đưa khối boxer 4.0L từ chiếc 911 GT3 vào thân xe động cơ giữa nhỏ gọn — tạo nên một trong những chiếc Porsche thuần khiết và phấn khích nhất từng được chế tạo.',
      sections: [
        { tag: 'Thiết kế', title: 'Khí động học đường đua thuần tuý', text: 'Cánh gió "swan-neck", hốc hút gió NACA trên nắp capo và bộ khuếch tán lớn — mọi chi tiết đều sinh ra từ đường đua.' },
        { tag: 'Hiệu suất', title: 'Tiếng gầm 9.000 vòng/phút', text: 'Khối boxer 6 hút khí tự nhiên đặt ngay sau lưng người lái, với cửa hút gió đặt cạnh tai — trải nghiệm âm thanh thuần khiết.' },
        { tag: 'Cảm xúc', title: 'Nhẹ, sắc, không thoả hiệp', text: 'Vật liệu carbon, kính mỏng và khung gầm tinh chỉnh mang lại sự gắn kết tối đa giữa người lái và chiếc xe.' }
      ]
    })
  ];

  /* --------- Ảnh THẬT (CarDekho, 930x620) ráp vào từng xe ---------
     Màu giữ bộ curated (hex chuẩn) vì swatch CarDekho bị xỉn do nén thumbnail. */
  var ST = 'https://stimg.cardekho.com/images/carexteriorimages/930x620/';
  var MEDIA = {
    'ferrari-sf90': { hero: ST+'Ferrari/SF90-Stradale/7858/1769146314549/front-left-side-47.jpg', gallery: [
      ST+'Ferrari/SF90-Stradale/7858/1769146314549/front-left-side-47.jpg',
      ST+'Ferrari/SF90-Stradale/7858/1591681679806/front-view-118.jpg',
      ST+'Ferrari/SF90-Stradale/7858/1591681679806/rear-view-119.jpg',
      ST+'Ferrari/SF90-Stradale/7858/1591681679806/top-view-117.jpg',
      ST+'Ferrari/SF90-Stradale/7858/1591681679806/headlight-43.jpg',
      ST+'Ferrari/SF90-Stradale/7858/1591681679806/taillight-44.jpg' ] },
    'ferrari-296': { hero: ST+'Ferrari/296-GTB/9306/1769145863621/front-left-side-47.jpg', gallery: [
      ST+'Ferrari/296-GTB/9306/1769145863621/front-left-side-47.jpg',
      ST+'Ferrari/296-GTB/9306/1734775902400/front-view-118.jpg',
      ST+'Ferrari/296-GTB/9306/1662645477500/rear-view-119.jpg',
      ST+'Ferrari/296-GTB/9306/1734775902400/rear-left-view-121.jpg',
      ST+'Ferrari/296-GTB/9306/1734775902400/headlight-43.jpg',
      ST+'Ferrari/296-GTB/9306/1734775902400/taillight-44.jpg' ] },
    'ferrari-roma': { hero: ST+'Ferrari/Roma/7857/1770881485363/front-left-side-47.jpg', gallery: [
      ST+'Ferrari/Roma/7857/1770881485363/front-left-side-47.jpg',
      ST+'Ferrari/Roma/7857/1591680935117/front-view-118.jpg',
      ST+'Ferrari/Roma/7857/1591680935117/rear-view-119.jpg',
      ST+'Ferrari/Roma/7857/1591680935117/rear-left-view-121.jpg',
      ST+'Ferrari/Roma/7857/1591680935117/headlight-43.jpg',
      ST+'Ferrari/Roma/7857/1591680935117/exterior-image-164.jpg' ] },
    'lambo-revuelto': { hero: ST+'Lamborghini/Revuelto/9770/1769059148249/front-left-side-47.jpg', gallery: [
      ST+'Lamborghini/Revuelto/9770/1769059148249/front-left-side-47.jpg',
      ST+'Lamborghini/Revuelto/9770/1680237730530/front-view-118.jpg',
      ST+'Lamborghini/Revuelto/9770/1680237730530/rear-view-119.jpg',
      ST+'Lamborghini/Revuelto/9770/1680237730530/headlight-43.jpg',
      ST+'Lamborghini/Revuelto/9770/1750061323804/exterior-image-164.jpg',
      ST+'Lamborghini/Revuelto/9770/1750061323804/exterior-image-165.jpg' ] },
    'lambo-huracan': { hero: ST+'Lamborghini/Huracan-EVO/10643/1769680298561/front-left-side-47.jpg', gallery: [
      ST+'Lamborghini/Huracan-EVO/10643/1769680298561/front-left-side-47.jpg',
      ST+'Lamborghini/Huracan-EVO/10643/1690010999692/front-view-118.jpg',
      ST+'Lamborghini/Huracan-EVO/10643/1690010999692/rear-view-119.jpg',
      ST+'Lamborghini/Huracan-EVO/10643/1690010999692/rear-left-view-121.jpg',
      ST+'Lamborghini/Huracan-EVO/10640/1750060648555/exterior-image-164.jpg',
      ST+'Lamborghini/Huracan-EVO/10640/1750060648555/exterior-image-165.jpg' ] },
    'lambo-urus': { hero: ST+'Lamborghini/Urus/10636/1769059431316/front-left-side-47.jpg', gallery: [
      ST+'Lamborghini/Urus/10636/1769059431316/front-left-side-47.jpg',
      ST+'Lamborghini/Urus/10636/1780037837103/exterior-image-164.jpg',
      ST+'Lamborghini/Urus/10636/1780037837103/rear-view-119.jpg',
      ST+'Lamborghini/Urus/10636/1780037837103/rear-left-view-121.jpg',
      ST+'Lamborghini/Urus/10635/1724844423793/headlight-43.jpg',
      ST+'Lamborghini/Urus/10635/1724844423793/taillight-44.jpg' ] },
    'porsche-911': { hero: ST+'Porsche/911/11757/1762933836560/front-left-side-47.jpg', gallery: [
      ST+'Porsche/911/11757/1762933836560/front-left-side-47.jpg',
      ST+'Porsche/911/11757/1762933836560/front-view-118.jpg',
      ST+'Porsche/911/11757/1762933836560/rear-view-119.jpg',
      ST+'Porsche/911/11757/1762933836560/rear-left-view-121.jpg',
      ST+'Porsche/911/11757/1762933836560/top-view-117.jpg',
      ST+'Porsche/911/11757/1762933836560/taillight-44.jpg' ] },
    'porsche-taycan': { hero: ST+'Porsche/Taycan/11515/1769058931913/front-left-side-47.jpg', gallery: [
      ST+'Porsche/Taycan/11515/1769058931913/front-left-side-47.jpg',
      ST+'Porsche/Taycan/12467/1750224935860/exterior-image-165.jpg',
      ST+'Porsche/Taycan/12467/1750224935860/exterior-image-166.jpg' ] },
    'porsche-718': { hero: ST+'Porsche/718/5631/1677650880931/front-left-side-47.jpg', gallery: [
      ST+'Porsche/718/5631/1677650880931/front-left-side-47.jpg',
      ST+'Porsche/718/5631/1677650880931/rear-left-view-121.jpg',
      ST+'Porsche/718/5631/1677650880931/top-view-117.jpg',
      ST+'Porsche/718/5631/1677650880931/exterior-image-164.jpg',
      ST+'Porsche/718/5631/1677650880931/exterior-image-165.jpg',
      ST+'Porsche/718/5631/1677650880931/exterior-image-166.jpg' ] }
  };
  CARS.forEach(function (c) {
    var m = MEDIA[c.id];
    if (m) { c.photoHero = m.hero; c.gallery = m.gallery; c.hero = m.hero; c.thumb = m.hero; }
  });

  /* --------- API truy vấn --------- */
  var byId = {};
  CARS.forEach(function (c) { byId[c.id] = c; });

  window.SHOWROOM = { brands: BRANDS, cars: CARS };
  window.DataAPI = {
    allCars: function () { return CARS; },
    getCar: function (id) { return byId[id] || null; },
    getCarOrDefault: function (id) { return byId[id] || CARS[0]; },
    carsByBrand: function (b) { return CARS.filter(function (c) { return c.brand === b; }); },
    getBrand: function (id) { return BRANDS.filter(function (b) { return b.id === id; })[0] || null; },
    featured: function () { return CARS.filter(function (c) { return c.featured; }); }
  };
})();
