(function () {
  'use strict';
  var SITE = window.SITE || {};
  var B = SITE.brand || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var usable = function (v) { return typeof v === 'string' && v.trim() !== ''; };
  var isRemote = function (src) { return /^(https?:)?\/\//i.test(src || ''); };
  var localImg = function (src) { return usable(src) && !isRemote(src); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  // نماذج تصاميم بهوية سمارت برنت (رسم SVG داخل الصفحة بخطوط الموقع): أفكار ننفذ مثلها، مو أعمال منفذة لزبائن
  var IDEA_ART = (function () {
    var R = '#e30613', RD = '#b3050f', K = '#101010', INK = '#161618', W = '#ffffff', F = 'Cairo, Tajawal, sans-serif', FB = 'Tajawal, Cairo, sans-serif';
    var B = SITE.brand || {}, PH = B.phoneDisplay || '0780 805 0588', SLOGAN = (B.slogan || 'واجهتك هي عنوان نجاحك').replace(/\.$/, '');
    var uid = 0;
    function t(x, y, s, w, fill, txt, a, fam) {
      var anc = a === 'r' ? ' direction="rtl" text-anchor="start"' : a === 'l' ? ' direction="ltr" text-anchor="start"' : a === 'p' ? ' direction="ltr" text-anchor="middle"' : a === 'pe' ? ' direction="ltr" text-anchor="end"' : ' text-anchor="middle"';
      return '<text x="' + x + '" y="' + y + '" font-family="' + (fam || F) + '" font-size="' + s + '" font-weight="' + w + '" fill="' + fill + '"' + anc + '>' + esc(txt) + '</text>';
    }
    function logo(x, y, r) {
      return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + R + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.86) + '" fill="none" stroke="' + W + '" stroke-width="' + (r * 0.08) + '"/>' +
        t(x, y + r * 0.3, r * 0.82, 800, W, 'SP', 'm', 'Cairo, Arial, sans-serif');
    }
    function lines(x, y, w, n, gap, c) { var o = ''; for (var i = 0; i < n; i++) o += '<rect x="' + (x - (i % 3 === 2 ? w * 0.7 : w)) + '" y="' + (y + i * gap) + '" width="' + (i % 3 === 2 ? w * 0.7 : w) + '" height="4" rx="2" fill="' + c + '"/>'; return o; }
    function svg(id, body, bg) {
      return '<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>' +
        '<filter id="sh' + id + '" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".45"/></filter>' +
        '<linearGradient id="dk' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset="1" stop-color="#101010"/></linearGradient>' +
        '<radialGradient id="gl' + id + '" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3a1416"/><stop offset="1" stop-color="#101010"/></radialGradient>' +
        '<linearGradient id="rg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + R + '"/><stop offset="1" stop-color="' + RD + '"/></linearGradient>' +
        '</defs><rect width="640" height="480" fill="' + (bg || 'url(#gl' + id + ')') + '"/>' + body + '</svg>';
    }
    function phone(id, screen) {
      return '<g filter="url(#sh' + id + ')"><rect x="215" y="28" width="210" height="424" rx="30" fill="#1c1c1f"/><rect x="225" y="40" width="190" height="400" rx="22" fill="' + W + '"/>' +
        '<rect x="290" y="48" width="60" height="10" rx="5" fill="#1c1c1f"/>' + screen + '</g>';
    }
    var A = {
      rollup: function (id) {
        var sv = ['واجهات تجارية', 'حروف ضوئية', 'طباعة إعلانية', 'تصميم وهوية'];
        return svg(id, '<rect y="400" width="640" height="80" fill="#1b1b1d"/><ellipse cx="320" cy="438" rx="150" ry="10" fill="#000" opacity=".5"/>' +
          '<g filter="url(#sh' + id + ')"><rect x="210" y="40" width="220" height="380" fill="' + K + '"/><rect x="204" y="34" width="232" height="10" rx="4" fill="#9a9ea6"/><rect x="200" y="416" width="240" height="20" rx="6" fill="#9a9ea6"/>' +
          '<path d="M210 44 H430 V170 L210 210 Z" fill="url(#rg' + id + ')"/>' + logo(320, 104, 34) + t(320, 168, 20, 800, W, 'سمارت برنت', 'm') +
          t(320, 246, 16, 700, '#e9e9ec', SLOGAN, 'm') + sv.map(function (x, i) { return '<rect x="250" y="' + (268 + i * 30) + '" width="140" height="22" rx="11" fill="#1f1f22" stroke="' + R + '"/>' + t(320, 284 + i * 30, 13, 700, W, x, 'm'); }).join('') +
          '<rect x="210" y="392" width="220" height="24" fill="' + R + '"/>' + t(320, 409, 13, 800, W, PH, 'p') + '</g>', '#2a2a2e');
      },
      housenum: function (id) {
        var st = ''; for (var r = 0; r < 12; r++) for (var c = 0; c < 6; c++) st += '<rect x="' + (c * 110 - (r % 2) * 55) + '" y="' + (r * 40) + '" width="106" height="36" fill="#d8cdbb" opacity="' + (0.85 + ((r + c) % 3) * 0.05) + '"/>';
        return svg(id, '<rect width="640" height="480" fill="#c9bca6"/>' + st + '<rect y="430" width="640" height="50" fill="#8f8577"/>' +
          '<rect x="60" y="120" width="190" height="310" fill="#3b2a20"/><rect x="72" y="132" width="166" height="298" fill="#4a3528"/><rect x="200" y="270" width="10" height="40" rx="4" fill="#c9a24a"/>' +
          '<rect x="300" y="70" width="16" height="40" fill="#222"/><circle cx="308" cy="118" r="14" fill="#ffe7a8"/><circle cx="308" cy="118" r="60" fill="#ffe7a8" opacity=".18"/>' +
          '<g filter="url(#sh' + id + ')"><rect x="360" y="150" width="220" height="140" rx="12" fill="' + K + '"/><rect x="360" y="262" width="220" height="28" fill="' + R + '"/>' +
          '<circle cx="372" cy="162" r="4" fill="#bbb"/><circle cx="568" cy="162" r="4" fill="#bbb"/>' + t(560, 194, 18, 700, '#cfcfd4', 'الدار', 'r') + t(470, 250, 64, 900, W, '12', 'p', 'Cairo, Arial, sans-serif') + t(470, 282, 13, 700, W, 'لوحة أكريليك حسب الطلب', 'm') + '</g>', '#c9bca6');
      },
      cards: function (id) {
        return svg(id, '<rect y="330" width="640" height="150" fill="#000" opacity=".25"/>' +
          '<g transform="rotate(-9 230 250)" filter="url(#sh' + id + ')"><rect x="80" y="150" width="300" height="172" rx="10" fill="' + K + '"/><rect x="80" y="300" width="300" height="22" fill="' + R + '"/>' +
          logo(344, 196, 24) + t(185, 214, 26, 800, W, 'سمارت برنت', 'm') + t(185, 244, 15, 600, '#bdbdc4', 'Smart Print', 'p', 'Cairo, Arial, sans-serif') + '</g>' +
          '<g transform="rotate(6 430 260)" filter="url(#sh' + id + ')"><rect x="290" y="190" width="300" height="172" rx="10" fill="' + W + '"/><rect x="290" y="190" width="10" height="172" fill="' + R + '"/>' +
          t(570, 236, 20, 800, K, SLOGAN, 'r') + '<rect x="440" y="250" width="130" height="3" fill="' + R + '"/>' +
          t(570, 286, 17, 700, INK, PH, 'pe') + t(570, 314, 14, 500, '#55555c', 'النجف الأشرف، حي ميسان', 'r', FB) + logo(338, 320, 22) + '</g>');
      },
      letterhead: function (id) {
        return svg(id, '<g transform="rotate(-6 200 260)" filter="url(#sh' + id + ')"><rect x="70" y="170" width="290" height="170" rx="6" fill="#f3f3f5"/><path d="M70 170 L215 265 L360 170" fill="none" stroke="#d9d9de" stroke-width="3"/>' +
          '<rect x="70" y="320" width="290" height="20" fill="' + R + '"/>' + logo(110, 210, 22) + t(290, 216, 18, 800, K, 'سمارت برنت', 'r') + '</g>' +
          '<g transform="rotate(4 430 250)" filter="url(#sh' + id + ')"><rect x="320" y="40" width="260" height="368" rx="4" fill="' + W + '"/><rect x="320" y="40" width="260" height="64" fill="' + K + '"/><rect x="320" y="104" width="260" height="6" fill="' + R + '"/>' +
          logo(358, 72, 22) + t(560, 80, 19, 800, W, 'سمارت برنت', 'r') + lines(556, 140, 200, 12, 16, '#e2e2e6') +
          '<rect x="320" y="380" width="260" height="28" fill="' + R + '"/>' + t(450, 399, 13, 700, W, PH, 'p') + '</g>');
      },
      flyer: function (id) {
        var sv = ['الواجهات التجارية', 'الحروف الضوئية', 'الطباعة الإعلانية', 'التصميم والهوية'];
        return svg(id, '<g transform="rotate(-3 320 240)" filter="url(#sh' + id + ')"><rect x="190" y="30" width="260" height="420" rx="6" fill="' + K + '"/>' +
          '<path d="M190 30 H450 V170 L190 230 Z" fill="url(#rg' + id + ')"/>' + logo(320, 86, 30) + t(320, 158, 22, 800, W, SLOGAN, 'm') +
          sv.map(function (s, i) { return '<circle cx="420" cy="' + (262 + i * 34) + '" r="6" fill="' + R + '"/>' + t(405, 268 + i * 34, 17, 700, W, s, 'r'); }).join('') +
          '<rect x="215" y="398" width="210" height="34" rx="17" fill="' + R + '"/>' + t(320, 421, 17, 800, W, PH, 'p') + '</g>', '#e9e9ec');
      },
      reception: function (id) {
        var slats = ''; for (var i = 0; i < 32; i++) slats += '<rect x="' + (i * 20) + '" y="0" width="14" height="330" fill="#5b3b28" opacity="' + (i % 2 ? .9 : 1) + '"/>';
        return svg(id, '<rect width="640" height="330" fill="#3d281c"/>' + slats + '<rect y="0" width="640" height="330" fill="url(#gl' + id + ')" opacity=".25"/>' +
          '<rect y="330" width="640" height="150" fill="#d9d4cc"/><rect x="150" y="300" width="340" height="150" rx="6" fill="' + K + '"/><rect x="150" y="300" width="340" height="12" fill="#2b2b2e"/><rect x="150" y="438" width="340" height="12" fill="' + R + '"/>' +
          '<g>' + logo(320, 112, 44) + '</g>' +
          t(323, 222, 58, 900, '#5a0b0e', 'سمارت برنت', 'm') + t(320, 218, 58, 900, R, 'سمارت برنت', 'm') +
          t(321, 263, 20, 700, '#3a3a3a', SLOGAN, 'm') + t(320, 261, 20, 700, '#f1e7dc', SLOGAN, 'm'), '#3d281c');
      },
      banner: function (id) {
        var win = ''; for (var i = 0; i < 6; i++) win += '<rect x="' + (40 + i * 100) + '" y="40" width="60" height="70" fill="#2c3440"/>';
        return svg(id, '<rect width="640" height="480" fill="#c9c2b6"/>' + win + '<rect y="380" width="640" height="100" fill="#8d8478"/>' +
          '<g filter="url(#sh' + id + ')"><rect x="40" y="140" width="560" height="200" fill="' + K + '"/><path d="M40 140 H330 L270 340 H40 Z" fill="url(#rg' + id + ')"/>' +
          logo(130, 210, 44) + t(130, 300, 18, 800, W, 'Smart Print', 'm', 'Cairo, Arial, sans-serif') +
          t(580, 220, 40, 900, W, 'سمارت برنت', 'r') + t(580, 262, 22, 700, '#e9e9ec', SLOGAN, 'r') + t(580, 312, 26, 800, R, PH, 'pe') +
          [60, 200, 340, 480, 580].map(function (x) { return '<circle cx="' + x + '" cy="152" r="4" fill="#bbb"/><circle cx="' + x + '" cy="328" r="4" fill="#bbb"/>'; }).join('') + '</g>');
      },
      glass: function (id) {
        return svg(id, '<rect width="640" height="480" fill="#1d1f24"/><rect x="0" y="400" width="640" height="80" fill="#2b2d33"/>' +
          '<rect x="150" y="30" width="340" height="420" fill="#20262e" stroke="#9aa0a8" stroke-width="10"/><rect x="155" y="35" width="330" height="410" fill="#5d7182" opacity=".35"/>' +
          '<path d="M180 35 L260 35 L170 445 L155 445 Z" fill="#fff" opacity=".07"/><path d="M300 35 L330 35 L230 445 L210 445 Z" fill="#fff" opacity=".05"/>' +
          '<rect x="460" y="220" width="10" height="90" rx="5" fill="#c9ced4"/>' +
          '<circle cx="320" cy="150" r="56" fill="none" stroke="' + W + '" stroke-width="5"/>' + t(320, 172, 52, 800, W, 'SP', 'm', 'Cairo, Arial, sans-serif') +
          t(320, 252, 34, 800, W, 'سمارت برنت', 'm') + '<rect x="250" y="270" width="140" height="2" fill="' + W + '"/>' +
          t(320, 306, 16, 700, W, 'أوقات الدوام', 'm') + t(320, 332, 15, 500, '#e6e6e6', 'من 9 صباحاً إلى 9 مساءً', 'm', FB) + t(320, 356, 15, 500, '#e6e6e6', 'الجمعة عطلة', 'm', FB) +
          '<rect x="270" y="372" width="100" height="26" rx="13" fill="' + R + '"/>' + t(320, 390, 13, 700, W, PH, 'p'));
      },
      shield: function (id) {
        return svg(id, '<rect y="380" width="640" height="100" fill="#151517"/>' +
          '<g filter="url(#sh' + id + ')"><path d="M220 60 H420 Q440 60 440 80 V300 Q440 340 400 340 H240 Q200 340 200 300 V80 Q200 60 220 60 Z" fill="#cfe3f0" opacity=".28" stroke="#e8f2f8" stroke-width="3"/>' +
          '<path d="M232 72 H300 L240 330 H226 Z" fill="#fff" opacity=".12"/>' + logo(320, 126, 34) + t(320, 206, 26, 800, W, 'شكر وتقدير', 'm') +
          '<rect x="270" y="222" width="100" height="2" fill="' + R + '"/>' + lines(392, 244, 144, 3, 14, '#ffffff99') +
          '<rect x="190" y="340" width="260" height="46" rx="4" fill="' + K + '"/><rect x="190" y="380" width="260" height="6" fill="' + R + '"/>' + t(320, 370, 15, 700, '#d8d8dc', 'سمارت برنت', 'm') + '</g>');
      },
      laser: function (id) {
        return svg(id, '<rect width="640" height="480" fill="#26282c"/>' + (function () { var g = ''; for (var i = 0; i < 16; i++) g += '<rect x="0" y="' + (i * 30) + '" width="640" height="1" fill="#33363b"/><rect x="' + (i * 40) + '" y="0" width="1" height="480" fill="#33363b"/>'; return g; })() +
          '<rect x="230" y="0" width="180" height="40" fill="#44474d"/><rect x="300" y="40" width="40" height="44" fill="#5a5e65"/><path d="M320 84 L320 150" stroke="' + R + '" stroke-width="3"/><circle cx="320" cy="152" r="7" fill="#ff4048"/><circle cx="320" cy="152" r="16" fill="#ff4048" opacity=".25"/>' +
          '<g filter="url(#sh' + id + ')"><circle cx="320" cy="268" r="104" fill="' + R + '"/><circle cx="320" cy="268" r="88" fill="none" stroke="' + W + '" stroke-width="8"/>' + t(320, 300, 88, 900, W, 'SP', 'm', 'Cairo, Arial, sans-serif') + '</g>' +
          '<circle cx="320" cy="268" r="120" fill="none" stroke="#ff4048" stroke-width="2" stroke-dasharray="8 8"/>' + t(320, 440, 20, 700, '#d8d8dc', 'قص وحفر أكريليك بالليزر', 'm'));
      },
      identity: function (id) {
        var sw = [[R, '#E30613', W], [K, '#101010', W], [W, '#FFFFFF', K]];
        return svg(id, '<rect x="30" y="30" width="580" height="420" rx="14" fill="' + W + '"/>' +
          '<rect x="30" y="30" width="290" height="250" rx="14" fill="' + K + '"/><rect x="306" y="30" width="14" height="250" fill="' + K + '"/>' + logo(175, 120, 52) + t(175, 222, 30, 800, W, 'سمارت برنت', 'm') + t(175, 252, 14, 600, '#a9a9b0', 'Smart Print', 'm', 'Cairo, Arial, sans-serif') +
          sw.map(function (c, i) { return '<rect x="' + (345 + i * 85) + '" y="60" width="70" height="110" rx="8" fill="' + c[0] + '" stroke="#d5d5da"/>' + t(380 + i * 85, 194, 12, 700, '#55555c', c[1], 'p', 'Cairo, Arial, sans-serif'); }).join('') +
          t(590, 244, 34, 900, K, 'أ ب ت', 'r') + t(590, 266, 12, 600, '#77777e', 'Cairo / Tajawal', 'pe', 'Cairo, Arial, sans-serif') +
          '<rect x="60" y="310" width="520" height="2" fill="#eee"/>' + t(320, 360, 26, 800, K, SLOGAN, 'm') + '<rect x="270" y="380" width="100" height="5" rx="2" fill="' + R + '"/>' + t(320, 420, 14, 600, '#77777e', 'دليل هوية: الشعار، الألوان، الخطوط', 'm', FB), '#e6e6ea');
      },
      social: function (id) {
        var c = [R, K, '#2a2a2e', K, R, '#2a2a2e', '#2a2a2e', R, K], g = '';
        c.forEach(function (col, i) { var x = 232 + (i % 3) * 60, y = 128 + Math.floor(i / 3) * 60; g += '<rect x="' + x + '" y="' + y + '" width="56" height="56" fill="' + col + '"/>' + (i % 4 === 0 ? '<circle cx="' + (x + 28) + '" cy="' + (y + 28) + '" r="13" fill="none" stroke="#fff" stroke-width="3"/>' : '<rect x="' + (x + 12) + '" y="' + (y + 24) + '" width="32" height="4" rx="2" fill="#fff" opacity=".8"/>'); });
        return svg(id, phone(id, logo(260, 88, 18) + t(398, 86, 15, 800, K, 'سمارت برنت', 'r') + t(398, 104, 11, 500, '#77777e', 'Smart Print', 'r', 'Cairo, Arial, sans-serif') + g +
          '<rect x="240" y="320" width="160" height="30" rx="8" fill="' + R + '"/>' + t(320, 340, 13, 700, W, 'منشورات بهوية موحّدة', 'm') + lines(400, 370, 160, 4, 14, '#e3e3e8')));
      },
      ad: function (id) {
        return svg(id, phone(id, logo(252, 84, 15) + t(398, 82, 14, 800, K, 'سمارت برنت', 'r') + t(398, 99, 11, 600, '#77777e', 'ممول', 'r', FB) +
          '<rect x="225" y="112" width="190" height="190" fill="' + K + '"/><path d="M225 112 H415 V200 L225 240 Z" fill="url(#rg' + id + ')"/>' + logo(320, 160, 26) + t(320, 268, 14, 800, W, SLOGAN, 'm') +
          lines(400, 318, 160, 2, 13, '#e3e3e8') + '<rect x="240" y="350" width="160" height="34" rx="17" fill="#25d366"/>' + t(320, 372, 13, 800, W, 'راسلنا على واتساب', 'm')));
      },
      content: function (id) {
        return svg(id, '<rect width="640" height="480" fill="#111"/><rect x="40" y="40" width="560" height="400" rx="10" fill="#2a2d33"/>' +
          '<rect x="120" y="150" width="400" height="230" fill="#3a3e46"/><rect x="120" y="150" width="400" height="70" fill="' + K + '"/>' + t(320, 198, 34, 900, R, 'سمارت برنت', 'm') +
          '<rect x="150" y="240" width="150" height="140" fill="#596470"/><rect x="340" y="240" width="150" height="140" fill="#596470"/><rect x="120" y="380" width="400" height="60" fill="#22252a"/>' +
          [[70, 70, 1, 1], [570, 70, -1, 1], [70, 410, 1, -1], [570, 410, -1, -1]].map(function (p) { return '<path d="M' + p[0] + ' ' + (p[1] + 30 * p[3]) + ' V' + p[1] + ' H' + (p[0] + 30 * p[2]) + '" fill="none" stroke="#fff" stroke-width="4"/>'; }).join('') +
          '<rect x="296" y="216" width="48" height="48" fill="none" stroke="#ffd54a" stroke-width="2"/><circle cx="80" cy="60" r="8" fill="' + R + '"/>' + t(96, 66, 15, 700, W, 'REC', 'l', 'Cairo, Arial, sans-serif'));
      },
      marketing: function (id) {
        var bars = [60, 90, 80, 120, 150, 190].map(function (h, i) { return '<rect x="' + (170 + i * 50) + '" y="' + (330 - h) + '" width="32" height="' + h + '" rx="4" fill="' + (i === 5 ? R : '#3a3a3f') + '"/>'; }).join('');
        return svg(id, '<g filter="url(#sh' + id + ')"><rect x="110" y="50" width="420" height="300" rx="14" fill="#1c1c1f"/><rect x="124" y="64" width="392" height="272" rx="6" fill="' + W + '"/>' +
          '<path d="M60 350 H580 L610 380 H30 Z" fill="#2a2a2e"/></g>' + logo(150, 92, 14) + t(500, 98, 15, 800, K, 'تسويق إلكتروني', 'r') + bars +
          '<path d="M186 250 L236 220 L286 230 L336 190 L386 160 L436 120" fill="none" stroke="' + R + '" stroke-width="4"/><circle cx="436" cy="120" r="7" fill="' + R + '"/>', '#e9e9ec');
      }
    };
    return function (key) { return A[key] ? A[key](++uid) : ''; };
  })();
  // نماذج القسم (من قائمة ideas بملف البيانات)، كل نموذج يرسم بمفتاح art
  // المشروع يظهر بقسمه الأساسي وبأي قسم ثاني مكتوب بـ also (مثلاً واجهة كاملة ويا حروف ضوئية)
  function inSec(p, id) { return !!p && (p.section === id || (Array.isArray(p.also) && p.also.indexOf(id) >= 0)); }
  function ideasOf(id) { return (Array.isArray(SITE.ideas) ? SITE.ideas : []).filter(function (x) { return x && x.section === id && IDEA_ART(x.art); }); }
  function ideaArt(x) { return '<span class="idea-art">' + IDEA_ART(x.art) + '<span class="idea-tag">نموذج تصميم</span></span>'; }
  var arr = function (v) { return Array.isArray(v) ? v : []; };
  // الأرقام العربية (٠١٢) والفارسية (۰۱۲) تتحول لأرقام إنجليزية، حتى الحساب والتحقق يشتغلون من أي كيبورد
  var digits = function (v) { return String(v == null ? '' : v).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); }).replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x6F0); }).replace(/\u066B/g, '.').replace(/\u066C/g, ''); };
  var numOf = function (v) { var n = parseFloat(digits(v).trim().replace(',', '.')); return isFinite(n) ? n : NaN; };
  var reduced = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };

  var phone = String(B.whatsapp || '9647808050588').replace(/\D/g, '');
  var telHref = 'tel:+' + phone;
  var defaultMsg = 'مرحباً سمارت برنت، أريد الاستفسار عن تنفيذ مشروع';
  var waLink = function (msg) { return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg || defaultMsg); };
  // تنظيف النص قبل ما يدخل رسالة واتساب: نشيل رموز التحكم المخفية ورموز قلب اتجاه الكتابة، ونحدد الطول
  var clean = function (v, multi, max) {
    var t = String(v == null ? '' : v).replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '').replace(/\r\n?/g, '\n');
    t = multi ? t.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n') : t.replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s{2,}/g, ' ');
    t = t.trim(); return max && t.length > max ? t.slice(0, max) : t;
  };
  var LIMITS = { text: 100, area: 800, num: 12, tel: 20 };
  function setLimits(root) {
    $$('input, textarea', root).forEach(function (el) {
      if (el.type === 'checkbox' || el.maxLength > 0) return;
      el.maxLength = el.tagName === 'TEXTAREA' ? LIMITS.area : (el.type === 'tel' ? LIMITS.tel : (/numeric|decimal/.test(el.getAttribute('inputmode') || '') ? LIMITS.num : LIMITS.text));
    });
  }
  // رقم عراقي (07xxxxxxxxx أو +9647xxxxxxxxx) أو رقم دولي يبدي بـ + أو 00
  var phoneOk = function (v) { var d = digits(v).replace(/[\s\-().]/g, ''); return /^07\d{9}$/.test(d) || /^(\+|00)?9647\d{9}$/.test(d) || /^(\+|00)[1-9]\d{7,14}$/.test(d); };

  var sections = arr(SITE.sections).filter(function (s) { return s && s.visible !== false && usable(s.id) && usable(s.name); });
  var sectionById = {}; sections.forEach(function (s) { sectionById[s.id] = s; });
  var projects = arr(SITE.projects).filter(function (p) { return p && usable(p.title) && localImg(p.cover); });
  // كل مشروع إله رابط صفحة: #/work/slug. إذا الـ slug ناقص أو مكرر، ينعطى رابط بديل حتى ما تتداخل الصفحات.
  var bySlug = {};
  projects.forEach(function (p, i) {
    p._i = i;
    var sl = typeof p.slug === 'string' && /^[a-z0-9-]{1,60}$/.test(p.slug) && !bySlug[p.slug] ? p.slug : 'w' + (i + 1);
    p._slug = sl; bySlug[sl] = p;
  });
  // روابط الصفحات صارت حقيقية (/service/...). الروابط القديمة (#/...) تتحول لها.
  function toPath(h) { return String(h || '').replace(/^#?\/?/, '/'); }
  function fixLinks(root) { $$('a[href^="' + '#' + '/' + '"]', root).forEach(function (a) { a.setAttribute('href', toPath(a.getAttribute('href'))); }); }
  var navigated = false;
  function publicLink(hash) {
    var canonical = document.querySelector('meta[property="og:url"]');
    return new URL(toPath(hash), canonical ? canonical.content : location.href).href;
  }
  var workHref = function (p) { return '/work/' + p._slug; };
  // صور المشروع: الغلاف أولاً، بعدين الصور الإضافية (images، أو gallery من النسخ القديمة)
  function projectImages(p) {
    var out = []; [p.cover].concat(arr(p.images), arr(p.gallery)).forEach(function (src) { if (localImg(src) && out.indexOf(src) < 0) out.push(src); });
    return out;
  }
  // الموقع ما يعرض أسعار. الحاسبة تحسب الأمتار بس.
  var CALC = { title: 'حاسبة الأمتار للحروف الضوئية', short: 'حاسبة الأمتار', cta: 'احسب أمتار حروفك' };
  var askLine = 'أرجو التواصل معي حتى أعرف التفاصيل.';
  var byNewest = function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) || a._i - b._i; };

  // ===== أيقونات =====
  var ICONS = {
    menu: 'M3 6h18M3 12h18M3 18h18', x: 'M6 6l12 12M18 6L6 18',
    store: 'M3 9l1.5-5h15L21 9M3 9h18M4 9v11h16V9M9 20v-6h6v6',
    check: 'M5 12.5l4.5 4.5L19 7.5', zoom: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M11 8v6M8 11h6',
    left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
    type: 'M4 7V4h16v3M9 20h6M12 4v16',
    brush: 'M18 3l3 3-9 9-3-3 9-9zM9 12c-3 0-5 2-5 5 0 1.5-1 3-2 4 4 0 8-1 9-4',
    printer: 'M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2M6 14h12v7H6z',
    window: 'M4 3h16v18H4zM4 12h16M12 3v18',
    layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
    house: 'M3 11l9-8 9 8M5 9v12h14V9M9.5 13h5v5h-5z',
    award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    laser: 'M12 2v6M9 5l3 3 3-3M12 8l-5 14M12 8l5 14M4 22h16',
    palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 22 9.8C22 6 17.5 3 12 3zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
    wa: 'M3 21l1.6-4.7A9 9 0 1 1 8 19.6L3 21zM9 8.5c0 3 2.5 6.5 6.5 6.5l1-1.6-2-1-1 1c-1-.4-2.4-1.8-2.8-2.8l1-1-1-2L9 8.5z',
    file: 'M14 3H6v18h12V7l-4-4zM14 3v4h4M9 13h6M9 17h6',
    plus: 'M12 5v14M5 12h14',
    camera: 'M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01'
  };
  function icon(name) { var d = ICONS[name]; return d ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>' : ''; }
  function paintIcons(root) { $$('.ic[data-i]', root).forEach(function (el) { if (!el.firstChild) { el.innerHTML = icon(el.getAttribute('data-i')); el.setAttribute('aria-hidden', 'true'); } }); }

  // ===== التتبع (يشتغل فقط بعد موافقة الزائر وبعد وضع معرّفات صحيحة) =====
  // المعرّفات بملف البيانات (tracking). أي معرّف بصيغة غلط ينهمل، حتى ما ينحمّل سكربت خارجي بلا داعي.
  var T = SITE.tracking || {};
  var ID_OK = { ga4: /^G-[A-Z0-9]{4,15}$/, metaPixel: /^\d{10,20}$/, tiktokPixel: /^[A-Z0-9]{15,25}$/ };
  var TID = {};
  Object.keys(ID_OK).forEach(function (k) { var v = usable(T[k]) ? T[k].trim() : ''; TID[k] = ID_OK[k].test(v) ? v : ''; if (v && !TID[k] && window.console) console.warn('Smart Print: tracking id for ' + k + ' ignored (wrong format)'); });
  var hasTracking = !!(TID.ga4 || TID.metaPixel || TID.tiktokPixel);
  var store = { get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ } } };
  var consented = false;
  function loadScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function startTracking() {
    if (consented || !hasTracking) return; consented = true;
    if (TID.ga4) {
      window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
      // وضع الموافقة: كلشي مرفوض افتراضياً، ويتفعّل هنا لأن الزائر وافق
      window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
      window.gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
      window.gtag('js', new Date()); window.gtag('config', TID.ga4, { send_page_view: false });
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TID.ga4));
    }
    if (TID.metaPixel) {
      var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      if (!window._fbq) window._fbq = f;
      f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
      loadScript('https://connect.facebook.net/en_US/fbevents.js'); window.fbq('init', TID.metaPixel);
    }
    if (TID.tiktokPixel) {
      var q = window.ttq = window.ttq || []; ['page', 'track', 'identify'].forEach(function (m) { q[m] = q[m] || function () { q.push([m].concat([].slice.call(arguments))); }; });
      loadScript('https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=' + encodeURIComponent(TID.tiktokPixel));
    }
    // أول مشاهدة: إذا الصفحة معروضة هسه (موافقة من البانر). بالتحميل الأول التوجيه يرسلها بنفسه.
    if (document.getElementById('view').firstChild) pageView();
  }
  // مشاهدة صفحة لكل تنقل داخل الموقع (الموقع صفحة وحدة، فالتنقل ما يعيد تحميل الصفحة)
  function pageView() {
    if (!consented) return;
    var path = location.pathname;
    try {
      if (window.gtag) window.gtag('event', 'page_view', { page_title: document.title, page_location: location.href, page_path: path });
      if (window.fbq) window.fbq('track', 'PageView');
      if (window.ttq && window.ttq.page) window.ttq.page();
    } catch (e) { /* ignore */ }
  }
  // أحداث مهمة تنرسل بأسماء Meta وTikTok القياسية حتى تنفع بالإعلانات الممولة
  var STD = { whatsapp_click: ['Contact', 'Contact'], call_click: ['Contact', 'Contact'], quote_request: ['Lead', 'SubmitForm'], design_request: ['Lead', 'SubmitForm'] };
  function track(name, params) {
    if (!consented) return;
    params = params || {};
    try {
      if (window.gtag) { window.gtag('event', name, params); if (name === 'quote_request' || name === 'design_request') window.gtag('event', 'generate_lead', { form: name }); }
      if (window.fbq) { if (STD[name]) window.fbq('track', STD[name][0], params); else window.fbq('trackCustom', name, params); }
      if (window.ttq && window.ttq.track) window.ttq.track(STD[name] ? STD[name][1] : name, params);
    } catch (e) { /* ignore */ }
  }
  function showConsent() { var c = $('#consent'); c.hidden = false; $('#consent-yes').focus({ preventScroll: true }); }
  if (hasTracking) {
    var choice = store.get('sp-consent');
    if (choice === 'yes') startTracking();
    else if (choice !== 'no') showConsent();
    $('#consent-yes').addEventListener('click', function () { store.set('sp-consent', 'yes'); $('#consent').hidden = true; startTracking(); });
    $('#consent-no').addEventListener('click', function () {
      store.set('sp-consent', 'no'); $('#consent').hidden = true;
      // إذا كان موافق قبل وسحب موافقته: نعيد تحميل الصفحة حتى تتوقف كل أدوات القياس
      if (consented) location.reload();
    });
    $$('[data-consent-open]').forEach(function (b) { b.hidden = false; b.addEventListener('click', showConsent); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-track]');
    if (a) track(a.getAttribute('data-track'), { page: currentRoute });
  });

  // ===== معلومات ثابتة بالصفحة =====
  function fillStatic(root) {
    $$('[data-wa]', root).forEach(function (a) { a.href = waLink(a.getAttribute('data-msg')); });
    $$('[data-tel]', root).forEach(function (a) { a.href = telHref; });
    $$('[data-phone]', root).forEach(function (el) { el.textContent = B.phoneDisplay || ''; });
    $$('[data-address]', root).forEach(function (el) { el.textContent = B.address || ''; });
    $$('[data-social]', root).forEach(function (el) {
      var soc = B.social || {}, ls = [['فيسبوك', soc.facebook], ['إنستغرام', soc.instagram], ['تيك توك', soc.tiktok]].filter(function (l) { return usable(l[1]) && /^https:\/\//.test(l[1]); });
      el.innerHTML = ls.length ? 'تابعنا: ' + ls.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + l[0] + '</a>'; }).join(' · ') : '';
      el.hidden = !ls.length;
    });
    $$('[data-hours]', root).forEach(function (el) { el.textContent = (B.hours || '') + (usable(B.dayOff) ? '، ' + B.dayOff + ' عطلة' : ''); });
    $$('[data-map]', root).forEach(function (a) { a.href = B.mapUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(B.mapQuery || B.address || '')); });
    paintIcons(root);
  }
  fillStatic(document);
  $$('[data-calc-label]').forEach(function (el) { el.textContent = el.getAttribute('data-calc-label') === 'title' ? CALC.title : CALC.short; });
  $('#year').textContent = String(new Date().getFullYear());
  $('#foot-services').innerHTML = sections.map(function (s) { return '<li><a href="/service/' + esc(s.id) + '">' + esc(s.name) + '</a></li>'; }).join('');

  // ===== أجزاء مشتركة =====
  function pageHead(title, sub, crumbs) {
    return '<header class="page-head"><div class="wrap">' +
      (crumbs ? '<p class="crumbs"><a href="/">الرئيسية</a>' + crumbs.map(function (c) { return ' / ' + (c[1] ? '<a href="' + c[1] + '">' + esc(c[0]) + '</a>' : esc(c[0])); }).join('') + '</p>' : '') +
      '<h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></header>';
  }
  function catCard(s) {
    var img = localImg(s.image), idea = img ? null : ideasOf(s.id)[0];
    // الصورة فوق بقياس 4:3 والعنوان والوصف تحتها، حتى ما يتداخل النص ويا الشغل
    return '<a class="cat-card' + (img ? '' : (idea ? ' art' : ' noimg')) + '" href="/service/' + esc(s.id) + '">' +
      '<span class="cat-media">' + (img ? '<img src="' + esc(s.image) + '" alt="" loading="lazy" width="640" height="480">' : (idea ? ideaArt(idea) : '<span class="ic big">' + icon(s.icon) + '</span>')) +
      '<span class="num">' + esc(s.num) + '</span></span>' +
      '<span class="body"><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p></span></a>';
  }
  // عدد الأقسام بصيغة عربية صحيحة: 3 إلى 10 أقسام، 11 فما فوق قسماً
  var countLabel = function (n) { return n + (n >= 3 && n <= 10 ? ' أقسام' : (n > 10 ? ' قسماً' : (n === 2 ? ' قسمان' : ' قسم'))); };
  // الأقسام مقسومة مجموعتين: التنفيذ والطباعة، والتسويق الرقمي (group: 'digital' بملف البيانات)
  function catsGrouped(level) {
    var hx = level || 'h3';
    var groups = [['التصنيع والتنفيذ والطباعة', sections.filter(function (s) { return s.group !== 'digital'; })],
      ['التصوير والتسويق الرقمي', sections.filter(function (s) { return s.group === 'digital'; })]].filter(function (g) { return g[1].length; });
    if (groups.length < 2) return '<div class="cats">' + sections.map(catCard).join('') + '</div>';
    return groups.map(function (g) { return '<' + hx + ' class="cats-group">' + esc(g[0]) + ' <small>' + countLabel(g[1].length) + '</small></' + hx + '><div class="cats">' + g[1].map(catCard).join('') + '</div>'; }).join('');
  }
  // أزرار وصول سريع للخدمات تحت الواجهة الرئيسية (quickServices بملف البيانات)
  function quickChips() {
    var list = arr(SITE.quickServices).map(function (id) { return sectionById[id]; }).filter(Boolean);
    if (!list.length) return '';
    return '<nav class="quick" aria-label="وصول سريع للخدمات"><p>شنو تحتاج؟</p><ul>' + list.map(function (s) { return '<li><a href="/service/' + esc(s.id) + '">' + esc(s.short || s.name) + '</a></li>'; }).join('') + '<li><a href="/services" class="all">كل الخدمات ←</a></li></ul></nav>';
  }
  // بطاقة عمل: رابط لصفحة تفاصيل المشروع
  // أول صورتين بالمعرض تنحمل فوراً (تظهر بأول شاشة)، والباقي لما يوصلها الزبون
  // SITE.dims ينكتب تلقائياً وقت البناء: قياس كل صورة، وهل عدها نسخة صغيرة للموبايل
  var dims = SITE.dims || {};
  function sizeAttrs(src, w, h) { var d = dims[src]; return ' width="' + (d ? d[0] : w) + '" height="' + (d ? d[1] : h) + '"'; }
  function smallSet(src, sizes) { var d = dims[src]; return d && d[2] ? ' srcset="' + esc(src.replace(/\.webp$/, '-480.webp')) + ' 480w, ' + esc(src) + ' ' + d[0] + 'w" sizes="' + sizes + '"' : ''; }
  // الإعلان العريض ينعرض كامل (بدون قص اسم المحل) فوق نسخة مموهة من نفس الصورة، والصورة الطويلة تتركز على مكان الإعلان
  function workMedia(src, attrs) {
    var d = dims[src], r = d ? d[0] / d[1] : 1.33, set = smallSet(src, '(min-width: 900px) 300px, 50vw');
    return '<span class="w-media' + (r > 1.6 ? ' wide' : (r < 0.7 ? ' tall' : (r < 1 ? ' mid' : ''))) + '">' +
      (r > 1.6 ? '<img class="w-bg" src="' + esc(src) + '"' + set + ' alt="" aria-hidden="true" loading="lazy" decoding="async"' + sizeAttrs(src, 720, 720) + '>' : '') +
      '<img src="' + esc(src) + '"' + set + sizeAttrs(src, 720, 720) + ' ' + attrs + ' decoding="async"></span>';
  }
  function workCard(p, i, eagerCount) {
    var s = sectionById[p.section], n = projectImages(p).length;
    var eager = typeof eagerCount === 'number' && i < eagerCount;
    return '<a class="work" href="' + workHref(p) + '">' + workMedia(p.cover, 'alt="" ' + (eager ? (i === 0 ? 'fetchpriority="high" ' : '') + 'loading="eager"' : 'loading="lazy"')) +
      '<div><h3>' + esc(p.title) + '</h3><p class="cat">' + esc(s ? s.short || s.name : '') + (usable(p.governorate) ? ' · ' + esc(p.governorate) : '') + '</p>' +
      (n > 1 ? '<p class="n-img">' + (n === 2 ? 'صورتان' : n + (n <= 10 ? ' صور' : ' صورة')) + '</p>' : '') + '</div></a>';
  }
  function govOptions(selected) {
    return '<option value="">اختر المحافظة</option>' + arr(SITE.governorates).map(function (g) { return '<option' + (g === selected ? ' selected' : '') + '>' + esc(g) + '</option>'; }).join('');
  }
  function sectionOptions(selected, placeholder) {
    return '<option value="">' + esc(placeholder || 'اختر الخدمة') + '</option>' + sections.map(function (s) { return '<option value="' + esc(s.name) + '"' + (s.id === selected ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('');
  }
  function bizOptions() {
    return '<option value="">اختر النشاط</option>' + arr(SITE.businessTypes).map(function (b) { return '<option>' + esc(b) + '</option>'; }).join('');
  }
  function ctaBox() {
    return '<section class="sec"><div class="wrap"><div class="cta-box"><h2>جاهز تطوّر واجهتك؟</h2><p>تواصل ويانا هسه واحصل على استشارة مجانية لمشروعك.</p><div class="actions">' +
      '<a href="#" data-wa data-track="whatsapp_click" target="_blank" rel="noopener noreferrer" class="btn white big">راسلنا على واتساب</a>' +
      '<a href="#" data-tel data-track="call_click" class="btn line big">اتصل: <span dir="ltr" data-phone></span></a></div></div></div></section>';
  }

  // ===== عارض الصور المكبّرة =====
  // يفتح أي صورة بحجم الشاشة، مع تنقل بين صور نفس المجموعة. ضغطة على الصورة تكبّرها الضعف وضغطة ثانية ترجعها.
  var lb = $('#lb'), lbImg = $('#lb-img'), lbStage = $('#lb-stage'), lbList = [], lbAt = 0, lbFrom = null;
  function lbShow(i) {
    lbAt = (i + lbList.length) % lbList.length;
    var it = lbList[lbAt];
    lb.classList.remove('zoomed');
    lbImg.src = it.src; lbImg.alt = it.alt || '';
    $('#lb-count').textContent = lbList.length > 1 ? (lbAt + 1) + ' من ' + lbList.length : '';
    $('#lb-cap').textContent = it.caption || '';
    $('#lb-prev').hidden = $('#lb-next').hidden = lbList.length < 2;
  }
  function openLightbox(list, at, from) {
    lbList = arr(list).filter(function (it) { return it && localImg(it.src); }); if (!lbList.length) return;
    lbFrom = from || document.activeElement;
    lbShow(at || 0);
    lb.hidden = false; document.body.style.overflow = 'hidden';
    $('#lb-close').focus();
    track('zoom_image', { page: currentRoute });
  }
  function closeLightbox() { if (lb.hidden) return; lb.hidden = true; lb.classList.remove('zoomed'); document.body.style.overflow = ''; if (lbFrom && lbFrom.focus) lbFrom.focus({ preventScroll: true }); }
  $('#lb-close').addEventListener('click', closeLightbox);
  $('#lb-prev').addEventListener('click', function () { lbShow(lbAt - 1); });
  $('#lb-next').addEventListener('click', function () { lbShow(lbAt + 1); });
  lbImg.addEventListener('click', function (e) {
    var r = lbImg.getBoundingClientRect(), fx = r.width ? (e.clientX - r.left) / r.width : .5, fy = r.height ? (e.clientY - r.top) / r.height : .5;
    var on = !lb.classList.contains('zoomed'); lb.classList.toggle('zoomed', on);
    if (on) { lbStage.scrollLeft = fx * lbImg.offsetWidth - lbStage.clientWidth / 2; lbStage.scrollTop = fy * lbImg.offsetHeight - lbStage.clientHeight / 2; }
  });
  // ضغطة على الخلفية السوداء تسكّر العارض
  lbStage.addEventListener('click', function (e) { if (e.target === lbStage) closeLightbox(); });
  lb.addEventListener('keydown', function (e) {
    // باتجاه الكتابة العربي: «التالي» على اليسار
    if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(lbAt + 1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(lbAt - 1); return; }
    if (e.key !== 'Tab') return;
    var f = $$('button', lb).filter(function (el) { return !el.hidden; });
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  var touchX = null;
  lbStage.addEventListener('touchstart', function (e) { touchX = e.touches.length === 1 && !lb.classList.contains('zoomed') ? e.touches[0].clientX : null; }, { passive: true });
  lbStage.addEventListener('touchend', function (e) {
    if (touchX === null) return; var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50 && lbList.length > 1) lbShow(lbAt + (dx > 0 ? 1 : -1));
  });
  // أي عنصر بيه data-zoom يفتح العارض. المجموعة تتحدد بـ data-zoom-group والترتيب حسب مكانه بالصفحة.
  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('[data-zoom]'); if (!z) return;
    e.preventDefault();
    var g = z.getAttribute('data-zoom-group'), items = $$('[data-zoom][data-zoom-group="' + g + '"]');
    var list = items.map(function (el) { return { src: el.getAttribute('data-zoom'), alt: el.getAttribute('data-alt') || '', caption: el.getAttribute('data-cap') || '' }; });
    openLightbox(list, Math.max(0, items.indexOf(z)), z);
  });

  // ===== نماذج واتساب =====
  // كل نموذج: حقول بـ data-label، الحقول المطلوبة required، وزر إرسال <a data-send>
  function bindWaForm(form, title, event, extra) {
    var send = $('[data-send]', form), notice = $('.notice', form);
    function message() {
      var lines = [title];
      $$('[data-label]', form).forEach(function (el) {
        var v = el.type === 'checkbox' ? (el.checked ? 'نعم' : '') : clean(el.hasAttribute('inputmode') ? digits(el.value) : el.value, el.tagName === 'TEXTAREA', el.maxLength > 0 ? el.maxLength : LIMITS.area);
        if (v) lines.push(el.getAttribute('data-label') + ': ' + v);
      });
      if (extra) lines = lines.concat(extra());
      lines.push(askLine);
      return lines.join('\n');
    }
    function update() { send.href = waLink(message()); }
    function say(msg, type) { notice.textContent = msg; notice.className = 'notice show ' + type; }
    function validate() {
      var bad = $$('[required]', form).filter(function (el) { var b = !clean(el.value); el.setAttribute('aria-invalid', String(b)); return b; });
      var tel = $('input[type="tel"]', form), telBad = false;
      if (tel && tel.value.trim() && !phoneOk(tel.value)) { tel.setAttribute('aria-invalid', 'true'); telBad = true; if (bad.indexOf(tel) < 0) bad.push(tel); }
      if (bad.length) {
        var names = bad.map(function (el) { var l = $('label[for="' + el.id + '"]', form); return l ? l.textContent.replace('*', '').trim() : ''; }).filter(Boolean);
        say((telBad && bad.length === 1 ? 'رقم الهاتف غير صحيح. اكتبه مثل 07XXXXXXXXX.' : 'أكمل هالحقول: ' + names.join('، ') + '.' + (telBad ? ' ورقم الهاتف يكون مثل 07XXXXXXXXX.' : '')), 'error');
        bad[0].focus(); return false;
      }
      notice.className = 'notice'; notice.textContent = '';
      return true;
    }
    setLimits(form);
    // وقت الرد من معلومات الدوام المعتمدة، حتى الزبون يعرف شوكت يوصله الجواب
    var acts = $('.form-actions', form);
    if (acts && usable(B.hours) && !$('.reply-hours', form)) { var rh = document.createElement('p'); rh.className = 'hint reply-hours'; rh.textContent = 'نرد على الطلبات بأوقات الدوام: ' + B.hours + (usable(B.dayOff) ? '، و' + B.dayOff + ' عطلة.' : '.'); acts.insertAdjacentElement('afterend', rh); }
    form.addEventListener('input', function (e) { update(); if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim() && (e.target.type !== 'tel' || phoneOk(e.target.value))) e.target.setAttribute('aria-invalid', 'false'); });
    form.addEventListener('change', update);
    send.addEventListener('click', function (e) {
      if (!validate()) { e.preventDefault(); return; }
      update(); track(event, {}); track('whatsapp_click', { page: currentRoute });
      say('تم تجهيز رسالتك. أكمل الإرسال من واتساب، وارفق الصور هناك قبل الإرسال.', 'ok');
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); if (validate()) { update(); send.click(); } });
    update();
    return update;
  }
  function field(id, label, input, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + label + '</label>' + input + '</div>'; }
  var REQ = ' <span class="req" aria-hidden="true">*</span>';

  // ===== الصفحات =====
  var views = {};

  // بطاقة كبيرة لقسم بيه أعمال (الواجهات، الحروف الضوئية...) توديه للمعرض مفلتر
  function showTile(s) {
    var list = projects.filter(function (p) { return inSec(p, s.id); }).sort(byNewest);
    var img = localImg(s.image) ? s.image : list[0].cover;
    return '<a class="show-tile" href="/works?s=' + esc(s.id) + '"><img src="' + esc(img) + '" alt="" width="720" height="720" loading="lazy" decoding="async">' +
      '<span class="body"><b>' + esc(s.name) + '</b><small>' + worksLabel(list.length) + '<span> · شوف الأعمال ←</span></small></span></a>';
  }
  views.home = function () {
    var featured = projects.filter(function (p) { return p.featured; }).sort(byNewest);
    if (!featured.length) featured = projects.slice().sort(byNewest).slice(0, 3);
    var more = projects.filter(function (p) { return featured.indexOf(p) < 0; }).sort(byNewest).slice(0, 4);
    var showcase = sections.filter(function (s) { return projects.some(function (p) { return inSec(p, s.id); }); }).slice(0, 4);
    var signsOnly = showcase.every(function (s) { return s.id === 'facades' || s.id === 'lit-signs'; });
    var quality = arr(SITE.quality).filter(function (q) { return q && usable(q.title) && usable(q.text); });
    var offers = arr(SITE.offers).filter(function (o) { return o && usable(o.title); });
    var reviews = arr(SITE.reviews).filter(function (r) { return r && usable(r.text) && usable(r.name); });
    var h = '';
    var hero = SITE.hero || {};
    h += '<section class="hero"><div class="wrap hero-in"><div class="hero-copy reveal">' +
      '<p class="kicker">سمارت برنت · Smart Print</p>' +
      '<h1>واجهتك هي <em>عنوان نجاحك</em>.</h1>' +
      '<p class="lead">واجهات تجارية وحروف ضوئية وطباعة إعلانية من التصميم حتى التركيب، وتصوير وتسويق إلكتروني لنشاطك، بكل العراق.</p>' +
      '<div class="actions"><a href="/works" class="btn red big" data-track="cta_works">شوف أعمالنا</a><a href="#" data-wa data-track="whatsapp_click" target="_blank" rel="noopener noreferrer" class="btn line big"><span class="ic" data-i="wa"></span>راسلنا على واتساب</a></div>' + quickChips() + '</div>';
    if (localImg(hero.image)) {
      h += '<figure class="hero-photo" id="hero-photo"><img src="' + esc(hero.image) + '" alt="' + esc(hero.alt || '') + '" width="825" height="500" fetchpriority="high"><button type="button" class="light-switch" id="light-switch" aria-pressed="true"><span class="ic" data-i="bulb"></span><span>الإضاءة</span></button>' + (usable(hero.caption) ? '<figcaption>' + esc(hero.caption) + '</figcaption>' : '') + '</figure>';
    } else if (featured.length) {
      h += '<figure class="hero-show" id="hero-show">' + featured.map(function (p, i) { return '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '"' + (i === 0 ? ' class="on"' : ' loading="lazy"') + '>'; }).join('') +
        '<figcaption id="hero-cap">' + esc(featured[0].title) + '</figcaption>' +
        (featured.length > 1 ? '<div class="hero-dots" role="group" aria-label="أعمال مختارة">' + featured.map(function (p, i) { return '<button type="button" aria-label="' + esc(p.title) + '" aria-pressed="' + (i === 0) + '"></button>'; }).join('') + '</div>' : '') + '</figure>';
    }
    h += '</div></section>';

    if (showcase.length) h += '<section class="sec"><div class="wrap"><div class="sec-head"><p class="kicker">من تنفيذنا</p><h2>' + (signsOnly ? 'واجهات وحروف ضوئية من تنفيذنا' : 'أعمال منفذة من تنفيذنا') + '</h2><p>صور حقيقية من مشاريع نفّذناها لزبائننا. اختار النوع وشوف الأعمال.</p></div><div class="showcase">' + showcase.map(showTile).join('') + '</div></div></section>';

    if (featured.length) h += '<section class="sec paper"><div class="wrap"><div class="sec-head row"><div><p class="kicker">أبرز أعمالنا</p><h2>مشاريع مختارة</h2></div><a class="more" href="/works">كل أعمالنا ←</a></div>' +
      '<div class="works big">' + featured.map(function (p) { return workCard(p); }).join('') + '</div>' +
      (more.length ? '<h3 class="works-sub">المزيد من أعمالنا</h3><div class="works">' + more.map(function (p) { return workCard(p); }).join('') + '</div><p class="center"><a class="btn dark" href="/works">شوف كل الأعمال</a></p>' : '') + '</div></section>';

    h += '<section class="sec dark sp-sec"><div class="wrap"><div class="sec-head"><p class="kicker">جرّب بنفسك</p><h2>شوف اسم محلك مضوي قبل ما تطلبه</h2><p>اكتب الاسم واختار النوع واللون، وأرسل الفكرة إلنا على واتساب.</p></div>' + previewHtml() + '</div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-head row"><div><p class="kicker">أقسامنا</p><h2>كل اللي يحتاجه مشروعك تحت سقف واحد</h2></div><a class="more" href="/services">كل الخدمات ←</a></div>' + catsGrouped() + '</div></section>';

    if (quality.length) h += '<section class="sec dark"><div class="wrap"><div class="sec-head"><p class="kicker">الجودة والضمان</p><h2>المواد والتنفيذ والضمان</h2></div><ul class="features quality">' + quality.map(function (f) { return '<li><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></li>'; }).join('') + '</ul></div></section>';

    if (offers.length) h += '<section class="sec"><div class="wrap"><div class="sec-head"><p class="kicker">العروض الحالية</p><h2>عروض سمارت برنت</h2></div><div class="offers">' + offers.map(function (o) { return '<article class="offer"><h3>' + esc(o.title) + '</h3><p>' + esc(o.text || '') + '</p>' + (usable(o.until) ? '<p>ينتهي العرض: ' + esc(o.until) + '</p>' : '') + '</article>'; }).join('') + '</div></div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-head"><p class="kicker">ليش سمارت برنت</p><h2>مميزات التعامل ويانا</h2></div><ul class="features">' + arr(SITE.features).map(function (f) { return '<li><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></li>'; }).join('') + '</ul></div></section>';

    h += '<section class="sec dark"><div class="wrap"><div class="sec-head"><p class="kicker">مراحل الطلب</p><h2>من أول رسالة لحد التركيب</h2></div><ol class="steps">' + arr(SITE.steps).map(function (s) { return '<li><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol></div></section>';

    if (reviews.length) h += '<section class="sec paper"><div class="wrap"><div class="sec-head"><p class="kicker">آراء زبائننا</p><h2>شنو كالوا عنا</h2></div><div class="reviews">' + reviews.map(function (r) { return '<blockquote class="review"><p>' + esc(r.text) + '</p><b>' + esc(r.name) + '</b>' + (usable(r.business) ? '<small>' + esc(r.business) + '</small>' : '') + '</blockquote>'; }).join('') + '</div></div></section>';

    if (arr(SITE.faq).length) h += '<section class="sec"><div class="wrap"><div class="sec-head row"><div><p class="kicker">قبل ما تطلب</p><h2>أسئلة يسألها زبائننا</h2></div><a class="more" href="/faq">كل الأسئلة ←</a></div>' + faqHtml(4) + '</div></section>';

    h += contactHtml();
    return h;
  };
  // زر الإضاءة على صورة الواجهة: يبيّن للزبون الفرق اللي تسويه الحروف الضوئية
  function startHome() {
    startHero(); bindPreview();
    var sw = $('#light-switch'); if (!sw) return;
    sw.addEventListener('click', function () { var on = sw.getAttribute('aria-pressed') !== 'true'; sw.setAttribute('aria-pressed', String(on)); $('#hero-photo').classList.toggle('off', !on); });
  }
  function startHero() {
    var show = $('#hero-show'); if (!show) return;
    var imgs = $$('img', show), dots = $$('.hero-dots button', show), cap = $('#hero-cap'), at = 0, timer = null;
    var featured = projects.filter(function (p) { return p.featured; }); if (!featured.length) featured = projects.slice(0, 3);
    function go(i) { at = (i + imgs.length) % imgs.length; imgs.forEach(function (im, j) { im.classList.toggle('on', j === at); }); dots.forEach(function (d, j) { d.setAttribute('aria-pressed', String(j === at)); }); cap.textContent = featured[at].title; }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); if (timer) { clearInterval(timer); timer = null; } }); });
    if (imgs.length > 1 && !reduced()) timer = setInterval(function () { if (!document.body.contains(show)) { clearInterval(timer); return; } go(at + 1); }, 4500);
  }
  function faqHtml(limit) {
    var list = arr(SITE.faq); if (limit) list = list.slice(0, limit);
    return '<div class="faq">' + list.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('') + '</div>';
  }
  function contactHtml() {
    var soc = B.social || {}, links = [['فيسبوك', soc.facebook], ['إنستغرام', soc.instagram], ['تيك توك', soc.tiktok]].filter(function (l) { return usable(l[1]) && /^https:\/\//.test(l[1]); });
    return '<section class="sec paper"><div class="wrap"><div class="sec-head"><p class="kicker">تواصل معنا</p><h2>زورنا أو راسلنا</h2></div><div class="contact-grid">' +
      '<div class="box"><h3>العنوان</h3><p data-address></p><p><a href="#" data-map target="_blank" rel="noopener noreferrer" data-track="map_click">افتح موقع الشركة على الخريطة</a></p></div>' +
      '<div class="box"><h3>الدوام</h3><p data-hours></p><p>ننفّذ ب' + esc(B.coverage || 'جميع محافظات العراق') + '.</p></div>' +
      '<div class="box"><h3>هاتف وواتساب</h3><p><a href="#" data-tel data-track="call_click" dir="ltr"><span data-phone></span></a></p><p><a href="#" data-wa data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">راسلنا على واتساب</a></p></div>' +
      (links.length ? '<div class="box"><h3>تابعنا</h3>' + links.map(function (l) { return '<p><a href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + l[0] + '</a></p>'; }).join('') + '</div>' : '') +
      '</div></div></section>';
  }

  views.services = function () {
    return pageHead('جميع الخدمات', countLabel(sections.length) + ' رئيسية. اختار القسم حتى تشوف أنواعه وأعماله وتستفسر عنه على واتساب.', [['جميع الخدمات']]) +
      '<section class="sec"><div class="wrap">' + catsGrouped('h2') + '</div></section>' + ctaBox();
  };

  views.service = function (id, q) {
    var s = sectionById[id]; if (!s) return null;
    var works = projects.filter(function (p) { return inSec(p, s.id); }).sort(byNewest);
    var seen = q && bySlug[q.p] ? bySlug[q.p] : null;
    var specs = [['الخامات المتوفرة', arr(s.materials).join('، ')], ['القياسات المتاحة', s.sizes], ['الألوان والخيارات', arr(s.options).join('، ')], ['مدة التنفيذ', s.duration], ['الضمان', s.warranty]].filter(function (x) { return usable(x[1]); });
    // مميزات الخدمة: الخاصة بالقسم إذا مكتوبة، وإلا مميزات الشركة العامة المعتمدة
    var feats = arr(s.features).filter(usable).map(function (f) { return '<li><span class="ic" data-i="check"></span><span>' + esc(f) + '</span></li>'; });
    if (!feats.length) feats = arr(SITE.features).filter(function (f) { return f && usable(f.title); }).map(function (f) { return '<li><span class="ic" data-i="check"></span><span><b>' + esc(f.title) + ':</b> ' + esc(f.text || '') + '</span></li>'; });
    var others = sections.filter(function (o) { return o.id !== s.id; });
    var at = sections.indexOf(s); var related = [others[at % others.length], others[(at + 1) % others.length], others[(at + 2) % others.length]];
    var cover = localImg(s.image) ? s.image : (works[0] ? works[0].cover : ''), ideas = ideasOf(s.id);
    var h = pageHead(s.name, s.desc, [['جميع الخدمات', '/services'], [s.name]]);
    h += '<section class="sec"><div class="wrap svc-layout"><div>' +
      (cover ? '<button type="button" class="svc-cover zoomable" data-zoom="' + esc(cover) + '" data-zoom-group="svc" data-alt="' + esc(s.name) + '" aria-label="كبّر صورة ' + esc(s.name) + '"><img src="' + esc(cover) + '" alt="' + esc(s.name) + '" width="720" height="540"><span class="zoom-hint"><span class="ic" data-i="zoom"></span></span></button>' : (ideas.length ? '<div class="svc-cover art">' + ideaArt(ideas[0]) + '</div>' : '<div class="svc-cover noimg">' + icon(s.icon) + '</div>')) +
      '<p class="svc-quick"><a href="#" data-wa data-msg="' + esc('مرحباً سمارت برنت، أريد الاستفسار عن خدمة «' + s.name + '».\n' + askLine) + '" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer" class="btn line"><span class="ic" data-i="wa"></span>اسأل عن الخدمة على واتساب</a></p>' +
      (arr(s.subs).length ? '<h2 class="svc-h">أنواع التنفيذ</h2><p class="hint" style="margin-top:0">اضغط على النوع اللي تريده حتى يتحدد برسالتك.</p><ul class="subs">' + arr(s.subs).map(function (x) { return '<li><button type="button" class="sub-pick" data-sub="' + esc(x) + '">' + esc(x) + '</button></li>'; }).join('') + '</ul>' : '') +
      (specs.length ? '<ul class="specs">' + specs.map(function (x) { return '<li><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</li>'; }).join('') + '</ul>' : '') +
      (works.length ? '<h2 class="svc-h">من أعمالنا في هالقسم</h2><div class="works mini">' + works.slice(0, 4).map(function (p) { return workCard(p); }).join('') + '</div>' +
        '<p><a class="more" href="/works?s=' + esc(s.id) + '">' + (works.length > 4 ? 'كل أعمال القسم (' + works.length + ') ←' : 'شوف أعمال القسم ←') + '</a></p>' : '') +
      (ideas.length ? '<h2 class="svc-h">نماذج تصميم ننفذ مثلها</h2><p class="hint" style="margin-top:0">نماذج صممناها بهوية سمارت برنت حتى توضح الفكرة، مو أعمال منفذة لزبائن. ننفذ مثلها باسم محلك وألوانك.</p><div class="ideas">' +
        ideas.map(function (x) {
          var modelId = x.id || x.art;
          var hash = '/service/' + encodeURIComponent(s.id) + '?model=' + encodeURIComponent(modelId);
          var msg = 'مرحباً سمارت برنت، أريد تصميم مشابه لنموذج «' + x.title + '» من قسم «' + s.name + '».\nرابط النموذج: ' + publicLink(hash);
          return '<figure class="idea" id="idea-' + esc(modelId) + '" tabindex="-1">' + ideaArt(x) +
            '<figcaption><b>' + esc(x.title) + '</b><a href="#" data-wa data-msg="' + esc(msg) +
            '" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer" class="btn line sm"><span class="ic" data-i="wa"></span>اطلب تصميم مشابه</a></figcaption></figure>';
        }).join('') + '</div>' : '') +
      (feats.length ? '<h2 class="svc-h">مميزات الخدمة</h2><ul class="svc-feats">' + feats.join('') + '</ul>' : '') +
      (s.calculator ? '<p class="actions"><a class="btn dark" href="/preview">جرّب اسم محلك مضوي</a><a class="btn line" href="/calculator">' + CALC.cta + ' بالحاسبة</a></p>' : '') +
      '</div><div class="box" id="svc-box"><h2>استفسر عن هالخدمة</h2>' +
      (seen ? '<p class="seen">تستفسر عن إعلان مشابه لمشروع «<a href="' + workHref(seen) + '">' + esc(seen.title) + '</a>». اسم المشروع ينضاف لرسالتك.</p>' : '') +
      '<form id="svc-form" novalidate><div class="form-grid">' +
      field('s-name', 'الاسم' + REQ, '<input id="s-name" type="text" autocomplete="name" required data-label="الاسم">') +
      field('s-phone', 'رقم الهاتف', '<input id="s-phone" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" data-label="الهاتف">') +
      (arr(s.subs).length ? field('s-sub', 'نوع الخدمة' + REQ, '<select id="s-sub" required data-label="نوع الخدمة"><option value="">اختر النوع</option>' + arr(s.subs).map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select>', 'full')
        : field('s-sub', 'شنو تحتاج بالضبط؟' + REQ, '<input id="s-sub" type="text" required data-label="المطلوب" placeholder="مثلاً: تصوير منتجات المحل">', 'full')) +
      formFields(s.form) +
      '</div><div class="notice" role="status" aria-live="polite"></div><div class="form-actions"><a href="#" data-send class="btn red big" target="_blank" rel="noopener noreferrer">إرسال الاستفسار عبر واتساب</a></div>' +
      '<p class="hint">' + (FORM_HINTS[s.form] || 'يفتح واتساب برسالة جاهزة بالخدمة والقياسات، ونرد عليك بالتفاصيل. ارفق صورة المكان أو الشعار هناك قبل الإرسال.') + '</p></form></div></div></section>';
    h += '<section class="sec paper"><div class="wrap"><div class="sec-head"><h2>خدمات مشابهة</h2></div><div class="cats">' + related.map(catCard).join('') + '</div></div></section>';
    return h;
  };
  // نموذج كل قسم حسب نوع الخدمة: القياسات للتنفيذ، وحقول خاصة للتصوير والتسويق والسوشيال ميديا والإعلانات الممولة.
  function formFields(kind) {
    var f = { ads: adsFields, content: contentFields, marketing: marketingFields, social: socialFields }[kind];
    return f ? f() : sizeFields();
  }
  var FORM_HINTS = {
    ads: 'يفتح واتساب برسالة جاهزة. ارفق رابط صفحتك أو صور المنتج هناك قبل الإرسال.',
    content: 'يفتح واتساب برسالة جاهزة. ارفق أمثلة لصور أو فيديوهات تعجبك هناك قبل الإرسال.',
    marketing: 'يفتح واتساب برسالة جاهزة. ارفق روابط صفحاتك هناك إذا ما كتبتها.',
    social: 'يفتح واتساب برسالة جاهزة. ارفق شعارك أو أمثلة لمنشورات تعجبك هناك قبل الإرسال.'
  };
  function selectOpts(list, ph) { return '<option value="">' + ph + '</option>' + list.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join(''); }
  function placeFields() {
    return field('s-gov', 'المحافظة', '<select id="s-gov" data-label="المحافظة">' + govOptions() + '</select>') +
      field('s-area', 'المنطقة أو المدينة', '<input id="s-area" type="text" data-label="المنطقة" placeholder="مثال: الكوفة">');
  }
  function contentFields() {
    return field('s-place', 'مكان التصوير', '<select id="s-place" data-label="مكان التصوير">' + selectOpts(['بمحلي أو مكان عملي', 'مكان ثاني (أكتبه بالملاحظات)', 'ما متأكد بعد'], 'اختر المكان') + '</select>') +
      field('s-use', 'وين راح تستخدم المحتوى', '<select id="s-use" data-label="استخدام المحتوى">' + selectOpts(['السوشيال ميديا', 'الإعلانات الممولة', 'موقع أو متجر إلكتروني', 'المطبوعات', 'أكثر من مكان'], 'اختر الاستخدام') + '</select>') +
      field('s-amount', 'الكمية التقريبية', '<input id="s-amount" type="text" data-label="الكمية التقريبية" placeholder="مثال: 20 منتج، أو 3 فيديوهات">') +
      field('s-date', 'الموعد المناسب', '<input id="s-date" type="text" data-label="الموعد المناسب" placeholder="مثال: الأسبوع الجاي صباحاً">') +
      placeFields() +
      field('s-notes', 'ملاحظات', '<textarea id="s-notes" rows="3" data-label="ملاحظات" placeholder="شنو تريد نصوّر، والستايل اللي يعجبك"></textarea>', 'full');
  }
  function marketingFields() {
    return field('s-biz', 'نوع نشاطك', '<input id="s-biz" type="text" data-label="نوع النشاط" placeholder="مثال: مطعم، محل ملابس">') +
      field('s-goal', 'شنو هدفك', '<select id="s-goal" data-label="الهدف">' + selectOpts(['زبائن أكثر للمحل', 'طلبات ورسائل أونلاين', 'التعريف بالنشاط', 'الظهور على خرائط Google', 'هدف ثاني (أكتبه بالملاحظات)'], 'اختر الهدف') + '</select>') +
      field('s-links', 'روابط صفحاتك أو موقعك', '<input id="s-links" type="text" dir="ltr" data-label="روابط الصفحات" placeholder="facebook.com/...">', 'full') +
      placeFields() +
      field('s-notes', 'ملاحظات', '<textarea id="s-notes" rows="3" data-label="ملاحظات" placeholder="شنو جربت قبل، ومنو زبائنك"></textarea>', 'full');
  }
  function socialFields() {
    return field('s-platform', 'المنصات', '<select id="s-platform" data-label="المنصات">' + selectOpts(['فيسبوك وإنستغرام', 'تيك توك', 'كل المنصات', 'ما متأكد، أحتاج استشارة'], 'اختر المنصات') + '</select>') +
      field('s-posts', 'عدد المنشورات بالشهر', '<input id="s-posts" type="text" data-label="عدد المنشورات بالشهر" placeholder="مثال: 12 منشور">') +
      field('s-biz', 'نوع نشاطك', '<input id="s-biz" type="text" data-label="نوع النشاط" placeholder="مثال: صالون، مطعم">') +
      field('s-links', 'رابط صفحتك الحالية', '<input id="s-links" type="text" dir="ltr" data-label="رابط الصفحة" placeholder="instagram.com/...">') +
      field('s-gov', 'المحافظة', '<select id="s-gov" data-label="المحافظة">' + govOptions() + '</select>') +
      field('s-notes', 'ملاحظات', '<textarea id="s-notes" rows="3" data-label="ملاحظات" placeholder="الصفحات الموجودة عندك، والستايل اللي يعجبك"></textarea>', 'full');
  }
  function sizeFields() {
    return field('s-w', 'العرض (متر)', '<input id="s-w" type="text" inputmode="decimal" autocomplete="off" data-label="العرض بالمتر">') +
      field('s-h', 'الارتفاع (متر)', '<input id="s-h" type="text" inputmode="decimal" autocomplete="off" data-label="الارتفاع بالمتر">') +
      field('s-qty', 'الكمية', '<input id="s-qty" type="text" inputmode="numeric" autocomplete="off" data-label="الكمية">') +
      field('s-gov', 'المحافظة', '<select id="s-gov" data-label="المحافظة">' + govOptions() + '</select>') +
      field('s-notes', 'ملاحظات', '<textarea id="s-notes" rows="3" data-label="ملاحظات" placeholder="الألوان، الخامة، أي تفاصيل"></textarea>', 'full');
  }
  // حقول الإعلانات الممولة: الميزانية معلومة للتخطيط بس، وما تعني موافقة على صرف أو تشغيل حملة.
  function adsFields() {
    var opt = function (list, ph) { return '<option value="">' + ph + '</option>' + list.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join(''); };
    return field('s-platform', 'المنصة', '<select id="s-platform" data-label="المنصة">' + opt(['فيسبوك وإنستغرام', 'تيك توك', 'أكثر من منصة', 'ما متأكد، أحتاج استشارة'], 'اختر المنصة') + '</select>') +
      field('s-goal', 'هدف الحملة', '<select id="s-goal" data-label="هدف الحملة">' + opt(['رسائل وطلبات على واتساب أو ماسنجر', 'زيارات للمحل', 'التعريف بالنشاط أو منتج جديد', 'زيادة المتابعين', 'هدف ثاني (أكتبه بالملاحظات)'], 'اختر الهدف') + '</select>') +
      field('s-gov', 'المحافظة', '<select id="s-gov" data-label="المحافظة">' + govOptions() + '</select>') +
      field('s-area', 'المنطقة أو المدينة', '<input id="s-area" type="text" data-label="المنطقة" placeholder="مثال: الكوفة، أو كل المحافظة">') +
      field('s-budget', 'الميزانية الإعلانية المقترحة', '<input id="s-budget" type="text" data-label="الميزانية المقترحة (للتخطيط فقط)" placeholder="مثال: مبلغ تقريبي بالشهر"><small class="hint" style="margin:4px 0 0">للتخطيط بس. ما تعني موافقة على صرف أو تشغيل أي حملة.</small>', 'full') +
      field('s-notes', 'ملاحظات', '<textarea id="s-notes" rows="3" data-label="ملاحظات" placeholder="شنو تريد تروّج، ورابط صفحتك إذا عندك"></textarea>', 'full');
  }
  function afterService(id, q) {
    var s = sectionById[id]; var form = $('#svc-form'); if (!form) return;
    var seen = q && bySlug[q.p] ? bySlug[q.p] : null;
    var refresh = bindWaForm(form, 'استفسار عن خدمة: ' + s.name, 'quote_request', seen ? function () { return ['المشروع اللي شفته بالموقع: ' + seen.title]; } : null);
    var pick = $('#s-sub');
    $$('.sub-pick').forEach(function (b) {
      b.addEventListener('click', function () {
        if (pick && pick.tagName === 'SELECT') { pick.value = b.getAttribute('data-sub'); pick.setAttribute('aria-invalid', 'false'); refresh(); }
        $$('.sub-pick').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        form.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
        var first = $('#s-name'); if (first && !first.value) setTimeout(function () { first.focus({ preventScroll: true }); }, reduced() ? 0 : 400);
      });
    });
    track('view_service', { service: s.name });
  }

  // عدد الأعمال بصيغة عربية صحيحة: عمل واحد، عملان، 3 إلى 10 أعمال، 11 فما فوق عملاً
  var worksLabel = function (n) { return n === 1 ? 'عمل واحد' : (n === 2 ? 'عملان' : n + (n >= 3 && n <= 10 ? ' أعمال' : ' عملاً')); };
  views.works = function (_, q) {
    return pageHead('أعمالنا', 'مشاريع حقيقية نفّذناها لزبائننا، مقسمة حسب نوع الإعلان. اضغط على أي عمل حتى تشوف صوره وتفاصيله.', [['أعمالنا']]) +
      '<section class="sec"><div class="wrap"><h2 class="sr-only">الأعمال</h2><div class="wf-chips" id="wchips" role="group" aria-label="نوع الخدمة"></div>' +
      '<details class="wf-more" id="wmore"><summary>فلاتر أكثر وترتيب</summary><div class="filter-bar" id="wf"></div></details>' +
      '<p class="count" id="wcount" aria-live="polite"></p><div id="wgrid"></div>' +
      '<div class="empty" id="wempty" hidden><p>ماكو أعمال تطابق هالفلتر حالياً.</p><button type="button" class="btn dark" id="wreset">عرض كل الأعمال</button></div></div></section>' + ctaBox();
  };
  function afterWorks(_, q) {
    var used = function (key) { var out = []; projects.forEach(function (p) { if (usable(p[key]) && out.indexOf(p[key]) < 0) out.push(p[key]); }); return out; };
    var secUsed = sections.filter(function (s) { return projects.some(function (p) { return inSec(p, s.id); }); });
    // نوع الخدمة أزرار سريعة، وباقي الفلاتر والترتيب داخل «فلاتر أكثر» حتى الموبايل يشوف الأعمال من أول شاشة
    var filters = [
      { key: 'governorate', label: 'المحافظة', all: 'كل المحافظات', opts: used('governorate').map(function (v) { return [v, v]; }) },
      { key: 'business', label: 'النشاط التجاري', all: 'كل الأنشطة', opts: arr(SITE.businessTypes).filter(function (b) { return used('business').indexOf(b) >= 0; }).map(function (v) { return [v, v]; }) },
      { key: 'material', label: 'الخامة', all: 'كل الخامات', opts: used('material').map(function (v) { return [v, v]; }) }
    ].filter(function (f) { return f.opts.length > 0; });
    var state = { section: sectionById[q.s] && secUsed.indexOf(sectionById[q.s]) >= 0 ? q.s : '', governorate: '', business: '', material: '', sort: 'new' };
    var chips = $('#wchips'), bar = $('#wf');
    var countIn = function (id) { return projects.filter(function (p) { return inSec(p, id); }).length; };
    chips.innerHTML = (secUsed.length > 1 ? '<button type="button" class="chip" data-sec="">الكل <small>' + projects.length + '</small></button>' : '') +
      secUsed.map(function (s) { return '<button type="button" class="chip" data-sec="' + esc(s.id) + '">' + esc(s.short || s.name) + ' <small>' + countIn(s.id) + '</small></button>'; }).join('');
    chips.hidden = secUsed.length < 2;
    bar.innerHTML = filters.map(function (f) { return '<label>' + esc(f.label) + '<select data-f="' + f.key + '"><option value="">' + esc(f.all) + '</option>' + f.opts.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; }).join('') +
      '<label>الترتيب<select data-f="sort"><option value="new">الأحدث أولاً</option><option value="old">الأقدم أولاً</option></select></label>';
    function render() {
      $$('button', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-sec') === state.section)); });
      var list = projects.filter(function (p) { return ['section', 'governorate', 'business', 'material'].every(function (k) { return !state[k] || (k === 'section' ? inSec(p, state[k]) : p[k] === state[k]); }); }).sort(byNewest);
      if (state.sort === 'old') list.reverse();
      // «الكل» بدون فلاتر: الأعمال مقسمة حسب نوع الإعلان، كل نوع بعنوانه
      var plain = !state.section && !state.governorate && !state.business && !state.material && state.sort === 'new';
      var groups = plain ? secUsed.map(function (s) { return [s, list.filter(function (p) { return p.section === s.id; })]; }).filter(function (g) { return g[1].length; }) : [];
      $('#wgrid').innerHTML = groups.length > 1
        ? groups.map(function (g, gi) { return '<h3 class="wg-title">' + esc(g[0].name) + ' <small>' + worksLabel(g[1].length) + '</small></h3><div class="works">' + g[1].map(function (p, i) { return workCard(p, i, gi === 0 ? 2 : 0); }).join('') + '</div>'; }).join('')
        : '<div class="works">' + list.map(function (p, i) { return workCard(p, i, 2); }).join('') + '</div>';
      var s = sectionById[state.section];
      $('#wcount').textContent = worksLabel(list.length) + (s ? ' في ' + s.name : '');
      $('#wempty').hidden = list.length > 0;
    }
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sec]'); if (!b) return; state.section = b.getAttribute('data-sec'); render();
      // الفلتر ينحفظ بالرابط، فلما يرجع الزبون من صفحة مشروع يلكى نفس الاختيار
      try { history.replaceState(null, '', '/works' + (state.section ? '?s=' + encodeURIComponent(state.section) : '')); } catch (err) { /* ignore */ }
      track('filter_works', { filter: 'section', value: state.section });
    });
    bar.addEventListener('change', function (e) { var k = e.target.getAttribute('data-f'); if (!k) return; state[k] = e.target.value; render(); track('filter_works', { filter: k, value: e.target.value }); });
    $('#wreset').addEventListener('click', function () { Object.keys(state).forEach(function (k) { state[k] = k === 'sort' ? 'new' : ''; }); $$('select', bar).forEach(function (s) { s.selectedIndex = 0; }); render(); });
    render();
  }

  // ===== صفحة تفاصيل المشروع =====
  var sortedProjects = function () { return projects.slice().sort(byNewest); };
  function similarMsg(p) {
    var s = sectionById[p.section];
    var url = publicLink(workHref(p));
    return 'مرحباً سمارت برنت، شفت مشروع «' + p.title + '»' + (s ? ' (' + s.name + ')' : '') + ' بموقعكم، وأريد شغل مثل هذا.' + (url ? '\nرابط المشروع: ' + url : '') + '\n' + askLine;
  }
  views.work = function (slug) {
    var p = bySlug[slug]; if (!p) return null;
    var s = sectionById[p.section], imgs = projectImages(p);
    var stages = arr(p.stages).filter(function (st) { return st && localImg(st.image); });
    var dayNight = localImg(p.dayImage) && localImg(p.nightImage);
    // تظهر بس المعلومات المؤكدة المكتوبة بملف البيانات
    var facts = [['نوع العمل', [p.section].concat(arr(p.also)).map(function (id) { return sectionById[id] ? sectionById[id].name : ''; }).filter(Boolean).join('، ')], ['النشاط', p.business === 'المشاريع الأخرى' ? '' : p.business], ['المحافظة', p.governorate], ['المواد المستخدمة', p.material], ['القياسات', p.size]].filter(function (f) { return usable(f[1]); });
    var all = sortedProjects(), at = all.indexOf(p), prev = all[(at - 1 + all.length) % all.length], next = all[(at + 1) % all.length];
    var similar = projects.filter(function (o) { return o !== p && o.section === p.section; }).sort(byNewest).slice(0, 4);
    var crumbs = [['أعمالنا', '/works']]; if (s) crumbs.push([s.short || s.name, '/works?s=' + s.id]); crumbs.push([p.title]);
    var zoomBtn = function (src, alt, cap, group, cls, w, hgt, eager) {
      return '<button type="button" class="' + cls + '" data-zoom="' + esc(src) + '" data-zoom-group="' + group + '" data-alt="' + esc(alt) + '"' + (cap ? ' data-cap="' + esc(cap) + '"' : '') + ' aria-label="كبّر الصورة: ' + esc(alt) + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + sizeAttrs(src, w, hgt) + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"><span class="zoom-hint"><span class="ic" data-i="zoom"></span></span></button>';
    };
    var h = pageHead(p.title, p.description || '', crumbs);
    h += '<section class="sec pd-sec"><div class="wrap pd"><div class="pd-media">' +
      '<div class="pd-main">' + zoomBtn(imgs[0], p.title, '', 'main', 'pd-main-btn', 720, 720, true) + '</div>' +
      (imgs.length > 1 ? '<div class="pd-thumbs" role="group" aria-label="صور المشروع">' + imgs.map(function (src, i) { return '<button type="button" class="pd-thumb" data-pick="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="الصورة ' + (i + 1) + ' من ' + imgs.length + '"><img src="' + esc(src) + '" alt="" width="120" height="120" loading="lazy"></button>'; }).join('') + '</div>' : '') +
      '<p class="hint">اضغط على الصورة حتى تكبّرها' + (imgs.length > 1 ? '، أو اختار صورة ثانية من تحت.' : '.') + '</p></div>' +
      '<div class="pd-info">' + (s ? '<p class="cat">' + esc(s.name) + '</p>' : '') +
      (facts.length ? '<dl class="pd-facts">' + facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<a class="btn red big block" id="pd-wa" href="' + esc(waLink(similarMsg(p))) + '" target="_blank" rel="noopener noreferrer" data-track="similar_request"><span class="ic" data-i="wa"></span>أريد شغل مثل هذا</a>' +
      (s ? '<a class="btn line block" href="/service/' + esc(s.id) + '?p=' + esc(p._slug) + '">أرسل قياساتك ويا الطلب</a>' : '') +
      '<p class="hint">رسالة واتساب جاهزة باسم المشروع، ونرد عليك بكل التفاصيل.</p></div></div></section>';
    if (dayNight) h += '<section class="sec paper"><div class="wrap"><div class="sec-head"><h2>بالنهار وبالليل</h2></div><div class="pd-pair">' +
      [['بالنهار', p.dayImage], ['بالليل', p.nightImage]].map(function (v) { return '<figure>' + zoomBtn(v[1], p.title + ' ' + v[0], v[0], 'dn', 'pd-fig', 720, 540) + '<figcaption>' + v[0] + '</figcaption></figure>'; }).join('') + '</div></div></section>';
    if (stages.length) h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>مراحل التنفيذ</h2></div><ol class="pd-stages">' +
      stages.map(function (st, i) { var cap = usable(st.caption) ? st.caption : 'المرحلة ' + (i + 1); return '<li><figure>' + zoomBtn(st.image, p.title + ': ' + cap, cap, 'st', 'pd-fig', 720, 540) + '<figcaption><b>' + (i + 1) + '</b> ' + esc(cap) + '</figcaption></figure></li>'; }).join('') + '</ol></div></section>';
    if (all.length > 1) h += '<nav class="wrap pd-nav" aria-label="التنقل بين المشاريع"><a href="' + workHref(prev) + '" rel="prev"><small>→ المشروع السابق</small><b>' + esc(prev.title) + '</b></a><a href="' + workHref(next) + '" rel="next"><small>المشروع التالي ←</small><b>' + esc(next.title) + '</b></a></nav>';
    if (similar.length) h += '<section class="sec paper"><div class="wrap"><div class="sec-head row"><div><p class="kicker">أعمال مشابهة</p><h2>من نفس النوع</h2></div>' + (s ? '<a class="more" href="/works?s=' + esc(s.id) + '">كل أعمال ' + esc(s.short || s.name) + ' ←</a>' : '') + '</div><div class="works">' + similar.map(workCard).join('') + '</div></div></section>';
    return h;
  };
  function afterWork(slug) {
    var p = bySlug[slug]; if (!p) return;
    var imgs = projectImages(p), main = $('.pd-main-btn'), mainImg = $('img', main);
    var mbWa = $('.mobile-bar a.main'); if (mbWa) mbWa.href = waLink(similarMsg(p));
    $$('.pd-thumb').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(b.getAttribute('data-pick'));
        main.setAttribute('data-zoom', imgs[i]); mainImg.src = imgs[i]; mainImg.alt = p.title + ' - الصورة ' + (i + 1);
        $$('.pd-thumb').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      });
    });
    // تكبير الصورة الرئيسية يفتح كل صور المشروع، ويبدأ من الصورة المختارة
    main.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var at = Math.max(0, imgs.indexOf(main.getAttribute('data-zoom')));
      openLightbox(imgs.map(function (src, i) { return { src: src, alt: p.title + ' - الصورة ' + (i + 1) }; }), at, main);
    });
    $('#pd-wa').addEventListener('click', function () { track('whatsapp_click', { page: 'work', project: p.title }); });
    track('view_project', { project: p.title });
  }

  // ===== حاسبة الحروف الضوئية =====
  var rules = arr(SITE.letterHeightRules);
  function factorFor(cm) { for (var i = 0; i < rules.length; i++) { if (cm >= rules[i].min && cm <= rules[i].max) return rules[i].factor; } return null; }
  // أنواع الحروف: أسماء نصية (أو كائنات بحقل name من النسخ القديمة)
  function letterNames() { return arr(SITE.letterTypes).map(function (t) { return typeof t === 'string' ? t : (t && t.name) || ''; }).filter(usable); }
  // أرقام إنجليزية مثل باقي الموقع ورسائل الواتساب
  var fmt = function (n) { return (Math.round(n * 100) / 100).toLocaleString('en-US'); };
  views.calculator = function () {
    var types = letterNames();
    return pageHead(CALC.title, 'احسب الأمتار المحتسبة لحروفك الضوئية حسب الارتفاع، وأرسل القياسات على واتساب حتى نرد عليك بالتفاصيل.', [[CALC.title]]) +
      '<section class="sec"><div class="wrap calc"><form id="calc" novalidate><div class="form-grid">' +
      field('c-type', 'نوع الحروف' + REQ, '<select id="c-type" required>' + types.map(function (t, i) { return '<option value="' + i + '">' + esc(t) + '</option>'; }).join('') + '</select>') +
      field('c-gov', 'المحافظة', '<select id="c-gov">' + govOptions() + '</select>') +
      '</div><h2 style="margin-top:22px;font-size:1.2rem">الكلمات والشعارات</h2><p class="hint" style="margin-top:0">أدخل كل كلمة أو شعار لحاله: طول الحروف الفعلي (مو عرض الواجهة كلها) وارتفاعها.</p>' +
      '<datalist id="c-heights">' + rules.reduce(function (o, r) { [r.min, r.max].forEach(function (v) { if (o.indexOf(v) < 0) o.push(v); }); return o; }, []).map(function (v) { return '<option value="' + v + '">'; }).join('') + '</datalist>' +
      '<div class="calc-rows" id="c-rows"></div><button type="button" class="btn line" id="c-add"><span class="ic" data-i="plus"></span>أضف كلمة أو شعار</button>' +
      '<div class="field check" style="margin-top:16px"><label for="c-install"><input type="checkbox" id="c-install">أحتاج توصيل وتركيب</label></div>' +
      '</form><aside class="result" aria-live="polite"><p style="margin:0">مجموع الأمتار المحتسبة</p><div class="big-num" id="c-total">0 <small>متر</small></div><p id="c-note"></p>' +
      '<a href="#" id="c-send" class="btn red block" target="_blank" rel="noopener noreferrer"><span class="ic" data-i="wa"></span>أرسل القياسات على واتساب</a>' +
      '<p class="hint" style="color:#b9bac2">الحاسبة تحسب الأمتار بس. نراجع قياساتك والتصميم ونرد عليك بكل التفاصيل على واتساب.</p>' +
      '<table class="rules"><caption style="text-align:start;color:#fff;font-weight:700;padding-bottom:4px">قواعد احتساب الارتفاع</caption><thead><tr><th>الارتفاع</th><th>يحتسب الطول ×</th></tr></thead><tbody>' +
      rules.map(function (r) { return '<tr><td>' + (r.min === r.max ? r.min : r.min + ' إلى ' + r.max) + ' سم</td><td>' + fmt(r.factor) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="hint" style="color:#b9bac2">أي ارتفاع غير موجود بالجدول نحدده ويّاك بعد مراجعة الطلب.</p></aside></div></section>' +
      '<section class="sec paper"><div class="wrap"><div class="sec-head"><h2>خدمات ثانية؟</h2><p>اكتب نوع الخدمة وقياساتك، ونرد عليك على واتساب بكل التفاصيل.</p></div><a class="btn dark" href="/quote">استفسر عن مشروعك</a></div></section>';
  };
  function afterCalculator() {
    var rowsEl = $('#c-rows'), n = 0, used = false;
    var types = letterNames();
    function addRow() {
      n++;
      var row = document.createElement('div'); row.className = 'calc-row';
      row.innerHTML = field('c-n' + n, 'الكلمة أو الشعار', '<input id="c-n' + n + '" type="text" data-k="name" placeholder="مثال: اسم المحل">', 'full') +
        field('c-l' + n, 'طول الحروف (متر)', '<input id="c-l' + n + '" type="text" inputmode="decimal" autocomplete="off" data-k="len">') +
        field('c-h' + n, 'ارتفاع الحروف (سم)', '<input id="c-h' + n + '" type="text" inputmode="numeric" autocomplete="off" list="c-heights" data-k="h">') +
        '<p class="line-out" data-k="out"></p>';
      if (n > 1) { var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'icon-btn rm'; rm.setAttribute('aria-label', 'حذف هذا السطر'); rm.innerHTML = icon('x'); rm.addEventListener('click', function () { row.remove(); calc(); }); row.appendChild(rm); }
      rowsEl.appendChild(row);
    }
    function readRows() {
      return $$('.calc-row', rowsEl).map(function (row, i) {
        var name = clean($('[data-k="name"]', row).value, false, 60) || ('سطر ' + (i + 1));
        var len = numOf($('[data-k="len"]', row).value), h = numOf($('[data-k="h"]', row).value);
        var r = { row: row, name: name, len: len, h: h, filled: len > 0 && h > 0, factor: null, billed: 0 };
        // حدود منطقية: الارتفاع بالسانتيمتر (أقل من 10 يعني غالباً انكتب بالمتر)، والطول بالمتر لحد 100
        if (r.filled && h < 10) r.invalid = 'الارتفاع يُكتب بالسانتيمتر، مثلاً 60 مو 0.6.';
        else if (r.filled && h > 500) r.invalid = 'الارتفاع كبير جداً، تأكد إنه بالسانتيمتر.';
        else if (r.filled && len > 100) r.invalid = 'الطول كبير جداً، تأكد إنه بالمتر مو بالسانتيمتر.';
        if (r.filled && !r.invalid) { r.factor = factorFor(h); if (r.factor !== null) r.billed = len * r.factor; }
        return r;
      });
    }
    function calc() {
      var rows = readRows(), total = 0, manual = false, any = false;
      rows.forEach(function (r) {
        var out = $('[data-k="out"]', r.row);
        out.classList.remove('manual');
        if (!r.filled) { out.textContent = ''; return; }
        if (r.invalid) { out.classList.add('manual'); out.textContent = r.invalid; return; }
        any = true;
        if (r.factor === null) { manual = true; out.classList.add('manual'); out.textContent = 'ارتفاع ' + fmt(r.h) + ' سم غير موجود بالجدول: نحدده بعد مراجعة الطلب.'; return; }
        total += r.billed; out.textContent = fmt(r.len) + ' م × ' + fmt(r.factor) + ' = ' + fmt(r.billed) + ' متر محتسب' + (r.len > 30 ? '. تأكد إن الطول بالمتر مو بالسانتيمتر.' : '');
      });
      $('#c-total').innerHTML = esc(fmt(total)) + ' <small>متر</small>';
      var tname = types[Number($('#c-type').value)] || '';
      $('#c-note').textContent = !any ? 'أدخل طول وارتفاع الحروف حتى يطلع الحساب.' : (manual ? 'بعض الأسطر ارتفاعها نحدده بعد المراجعة.' : 'أرسل القياسات على واتساب ونرد عليك بالتفاصيل.');
      if (any && !used) { used = true; track('calculator_use', {}); }
      var lines = ['استفسار عن حروف ضوئية - قياسات من حاسبة الأمتار', 'نوع الحروف: ' + tname];
      rows.forEach(function (r) { if (!r.filled || r.invalid) return; lines.push('• ' + r.name + ': طول ' + fmt(r.len) + ' م، ارتفاع ' + fmt(r.h) + ' سم' + (r.factor === null ? ' (الارتفاع خارج الجدول)' : ' = ' + fmt(r.billed) + ' متر محتسب')); });
      if (any) lines.push('مجموع الأمتار المحتسبة: ' + fmt(total));
      var gov = $('#c-gov').value; if (gov) lines.push('المحافظة: ' + gov);
      if ($('#c-install').checked) lines.push('أحتاج توصيل وتركيب');
      lines.push(askLine);
      $('#c-send').href = waLink(lines.join('\n'));
    }
    $('#c-add').addEventListener('click', function () { addRow(); calc(); paintIcons(rowsEl); $$('.calc-row', rowsEl).pop().querySelector('input').focus(); });
    $('#calc').addEventListener('input', calc); $('#calc').addEventListener('change', calc);
    $('#calc').addEventListener('submit', function (e) { e.preventDefault(); });
    $('#c-send').addEventListener('click', function () { track('calculator_send', {}); track('whatsapp_click', { page: 'calculator' }); });
    addRow(); calc(); setLimits($('#calc'));
    $('#c-add').addEventListener('click', function () { setLimits(rowsEl); });
  }

  // ===== جرّب اسم محلك: معاينة تقريبية للحروف الضوئية =====
  var PV = SITE.preview || { types: [], colors: [], fonts: [], walls: [] };
  function previewHtml() {
    var opts = function (key, label, list, draw) {
      return '<fieldset class="sp-opts"><legend>' + label + '</legend><div>' + list.map(function (x, i) { return '<button type="button" data-pv="' + key + '" data-v="' + i + '" aria-pressed="' + (i === 0) + '"' + draw(x) + '</button>'; }).join('') + '</div></fieldset>';
    };
    return '<div class="sp" id="sp"><div class="sp-stage" id="sp-stage" data-wall="' + esc(PV.walls[0][1]) + '" data-look="' + esc(PV.types[0].look) + '" role="img" aria-label="معاينة تقريبية لاسم المحل بحروف ضوئية"><span class="sp-panel"><span class="sp-sign" id="sp-sign" dir="auto">اسم محلك</span></span>' +
      '<span class="idea-tag">معاينة تقريبية</span><button type="button" class="light-switch" id="sp-light" aria-pressed="true"><span class="ic" data-i="bulb"></span><span>الإضاءة</span></button></div>' +
      '<form class="sp-form" id="sp-form" novalidate>' +
      field('sp-name', 'اسم المحل', '<input id="sp-name" type="text" maxlength="24" autocomplete="off" placeholder="اكتب اسم محلك هنا">') +
      opts('type', 'نوع الحروف', PV.types, function (t) { return '>' + esc(t.name); }) +
      opts('color', 'لون الإضاءة', PV.colors, function (c) { return ' class="dot" style="--c:' + esc(c[1]) + '" aria-label="' + esc(c[0]) + '" title="' + esc(c[0]) + '">'; }) +
      opts('font', 'شكل الخط', PV.fonts, function (f) { return ' style="font-family:\'' + esc(f[1]) + '\',Cairo,sans-serif;font-weight:' + f[2] + '">' + esc(f[0]); }) +
      opts('wall', 'الخلفية', PV.walls, function (w) { return '>' + esc(w[0]); }) +
      '<a href="#" id="sp-send" class="btn red big block" target="_blank" rel="noopener noreferrer"><span class="ic" data-i="wa"></span>أريد مثل هذا، أرسله على واتساب</a>' +
      '<p class="hint">المعاينة للفكرة بس، والتصميم النهائي يجهزه فريقنا ويتنفذ بعد موافقتك.</p></form></div>';
  }
  function bindPreview() {
    var stage = $('#sp-stage'); if (!stage) return;
    var sign = $('#sp-sign'), input = $('#sp-name'), form = $('#sp-form'), light = $('#sp-light'), send = $('#sp-send'), used = false;
    var st = { type: 0, color: 0, font: 0, wall: 0 };
    // الاسم الطويل يصغر حتى يبقى داخل اللوحة
    function fit() {
      sign.style.fontSize = '';
      var max = sign.parentNode.clientWidth * 0.86, w = sign.offsetWidth, size = parseFloat(getComputedStyle(sign).fontSize);
      if (w > max && w > 0) sign.style.fontSize = Math.max(16, Math.floor(size * max / w)) + 'px';
    }
    function draw() {
      var name = clean(input.value, false, 24), f = PV.fonts[st.font];
      sign.textContent = name || 'اسم محلك';
      sign.style.fontFamily = "'" + f[1] + "', Cairo, sans-serif"; sign.style.fontWeight = f[2];
      stage.style.setProperty('--glow', PV.colors[st.color][1]);
      stage.setAttribute('data-look', PV.types[st.type].look); stage.setAttribute('data-wall', PV.walls[st.wall][1]);
      send.href = waLink(['مرحباً سمارت برنت، جرّبت الحروف الضوئية بموقعكم وأريد مثل هالفكرة:', name ? 'اسم المحل: ' + name : '', 'نوع الحروف: ' + PV.types[st.type].name, 'لون الإضاءة: ' + PV.colors[st.color][0], 'شكل الخط: ' + f[0], 'الخلفية: ' + PV.walls[st.wall][0], askLine].filter(Boolean).join('\n'));
      fit();
      if (document.fonts && document.fonts.load) document.fonts.load(f[2] + ' 40px "' + f[1] + '"', sign.textContent).then(fit, function () { /* يبقى الخط البديل */ });
    }
    function touch() { if (!used) { used = true; track('sign_preview_use', {}); } }
    input.addEventListener('input', function () { touch(); draw(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pv]'); if (!b) return;
      var k = b.getAttribute('data-pv'); st[k] = Number(b.getAttribute('data-v'));
      $$('[data-pv="' + k + '"]', form).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      touch(); draw();
    });
    light.addEventListener('click', function () { var on = light.getAttribute('aria-pressed') !== 'true'; light.setAttribute('aria-pressed', String(on)); stage.classList.toggle('off', !on); });
    send.addEventListener('click', function () { track('design_request', { from: 'sign_preview' }); track('whatsapp_click', { page: currentRoute }); });
    if (fitPreview) window.removeEventListener('resize', fitPreview);
    fitPreview = fit; window.addEventListener('resize', fit);
    draw();
  }
  var fitPreview = null;
  views.preview = function () {
    return pageHead('جرّب اسم محلك بحروف ضوئية', 'اكتب الاسم واختار نوع الحروف ولون الإضاءة، وشوف فكرة تقريبية قبل ما تطلب التصميم.', [['جرّب اسمك']]) +
      '<section class="sec dark sp-sec"><div class="wrap">' + previewHtml() + '</div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec-head row"><div><p class="kicker">من تنفيذنا</p><h2>حروف ضوئية حقيقية نفّذناها</h2></div><a class="more" href="/works?s=lit-signs">كل أعمال الحروف الضوئية ←</a></div><div class="works">' +
      projects.filter(function (p) { return inSec(p, 'lit-signs'); }).sort(byNewest).slice(0, 4).map(function (p) { return workCard(p); }).join('') + '</div>' +
      '<p class="center"><a class="btn dark" href="/calculator">' + CALC.cta + ' بالحاسبة</a></p></div></section>';
  };

  // ===== المحافظات =====
  var areas = arr(SITE.areas), areaById = {}; areas.forEach(function (a) { areaById[a.id] = a; });
  function stepsHtml() { return '<ol class="steps">' + arr(SITE.steps).map(function (s) { return '<li><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol>'; }
  views.areas = function () {
    var byGov = {}; areas.forEach(function (a) { byGov[a.gov] = a; });
    return pageHead('ننفّذ بجميع محافظات العراق', 'مقرنا بالنجف الأشرف، ونخدم أصحاب المحلات والشركات بكل المحافظات. اختار محافظتك وراسلنا.', [['المحافظات']]) +
      '<section class="sec"><div class="wrap"><ul class="govs">' + arr(SITE.governorates).map(function (g) {
        var a = byGov[g];
        return '<li>' + (a ? '<a class="has" href="/area/' + esc(a.id) + '"><b>' + esc(g) + '</b><small>شوف أعمالنا هناك ←</small></a>'
          : '<a href="#" data-wa data-msg="' + esc('مرحباً سمارت برنت، مشروعي بمحافظة ' + g + ' وأريد الاستفسار عن التنفيذ.\n' + askLine) + '" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer"><b>' + esc(g) + '</b><small>اسألنا على واتساب ←</small></a>') + '</li>';
      }).join('') + '</ul></div></section><section class="sec dark"><div class="wrap"><div class="sec-head"><h2>كيف نشتغل وياك</h2></div>' + stepsHtml() + '</div></section>' + ctaBox();
  };
  views.area = function (id) {
    var a = areaById[id]; if (!a) return null;
    var list = projects.filter(function (p) { return p.governorate === a.gov; }).sort(byNewest);
    return pageHead('واجهات وحروف ضوئية في ' + a.name, 'تصميم وتنفيذ الواجهات التجارية والحروف الضوئية والطباعة الإعلانية في ' + a.gov + '.', [['المحافظات', '/areas'], [a.gov]]) +
      '<section class="sec"><div class="wrap"><p class="area-text">' + esc(a.text) + '</p><p class="actions"><a class="btn red big" href="#" data-wa data-msg="' + esc('مرحباً سمارت برنت، مشروعي بمحافظة ' + a.gov + ' وأريد الاستفسار عن التنفيذ.\n' + askLine) + '" data-track="whatsapp_click" target="_blank" rel="noopener noreferrer"><span class="ic" data-i="wa"></span>راسلنا عن مشروعك</a><a class="btn line big" href="/quote">املأ نموذج الاستفسار</a></p>' +
      (list.length ? '<h2 class="svc-h">من أعمالنا في ' + esc(a.gov) + '</h2><div class="works">' + list.map(function (p) { return workCard(p); }).join('') + '</div>' : '') + '</div></section>' +
      '<section class="sec paper"><div class="wrap"><div class="sec-head"><h2>خدماتنا في ' + esc(a.name) + '</h2></div><div class="cats">' + sections.filter(function (s) { return s.group !== 'digital'; }).slice(0, 8).map(catCard).join('') + '</div></div></section>' + ctaBox();
  };

  views.design = function () {
    return pageHead('اطلب تصميمك', 'املأ التفاصيل، ونجهّز لك رسالة واتساب كاملة. فريق التصميم يتواصل وياك.', [['اطلب تصميمك']]) +
      '<section class="sec"><div class="wrap"><div class="box"><form id="design-form" novalidate><div class="form-grid">' +
      field('d-name', 'اسم الزبون' + REQ, '<input id="d-name" type="text" autocomplete="name" required data-label="الاسم">') +
      field('d-phone', 'رقم الهاتف' + REQ, '<input id="d-phone" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" required data-label="الهاتف">') +
      field('d-shop', 'اسم المحل', '<input id="d-shop" type="text" data-label="اسم المحل">') +
      field('d-biz', 'نوع النشاط التجاري', '<select id="d-biz" data-label="النشاط">' + bizOptions() + '</select>') +
      field('d-gov', 'المحافظة' + REQ, '<select id="d-gov" required data-label="المحافظة">' + govOptions() + '</select>') +
      field('d-area', 'المنطقة', '<input id="d-area" type="text" data-label="المنطقة">') +
      field('d-svc', 'الخدمة المطلوبة' + REQ, '<select id="d-svc" required data-label="الخدمة">' + sectionOptions() + '</select>', 'full') +
      field('d-w', 'عرض الواجهة (متر)', '<input id="d-w" type="text" inputmode="decimal" autocomplete="off" data-label="عرض الواجهة بالمتر">') +
      field('d-h', 'ارتفاع الواجهة (متر)', '<input id="d-h" type="text" inputmode="decimal" autocomplete="off" data-label="ارتفاع الواجهة بالمتر">') +
      field('d-colors', 'الألوان المفضلة', '<input id="d-colors" type="text" data-label="الألوان المفضلة" placeholder="مثال: أحمر وأسود">', 'full') +
      field('d-notes', 'ملاحظات إضافية', '<textarea id="d-notes" rows="4" data-label="ملاحظات"></textarea>', 'full') +
      '</div><div class="notice" role="status" aria-live="polite"></div><div class="form-actions"><a href="#" data-send class="btn red big" target="_blank" rel="noopener noreferrer">إرسال الطلب عبر واتساب</a></div>' +
      '<p class="hint">بعد ما يفتح واتساب، ارفق صورة الواجهة الحالية والشعار وأي تصميم يعجبك كمرجع.</p></form></div></div></section>';
  };
  views.quote = function (_, q) {
    var seen = q && bySlug[q.p] ? bySlug[q.p] : null;
    return pageHead('استفسر عن مشروعك', 'اكتب الخدمة وقياساتك إذا تعرفها، ونجهّز لك رسالة واتساب حتى نرد عليك بكل التفاصيل.', [['استفسر عن مشروعك']]) +
      '<section class="sec"><div class="wrap"><div class="box">' + (seen ? '<p class="seen">تستفسر عن إعلان مشابه لمشروع «<a href="' + workHref(seen) + '">' + esc(seen.title) + '</a>».</p>' : '') + '<form id="quote-form" novalidate><div class="form-grid">' +
      field('q-name', 'الاسم' + REQ, '<input id="q-name" type="text" autocomplete="name" required data-label="الاسم">') +
      field('q-phone', 'رقم الهاتف', '<input id="q-phone" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" data-label="الهاتف">') +
      field('q-svc', 'الخدمة المطلوبة' + REQ, '<select id="q-svc" required data-label="الخدمة">' + sectionOptions(q && q.s) + '</select>') +
      field('q-biz', 'نوع النشاط', '<select id="q-biz" data-label="النشاط">' + bizOptions() + '</select>') +
      field('q-gov', 'المحافظة', '<select id="q-gov" data-label="المحافظة">' + govOptions() + '</select>') +
      field('q-size', 'القياسات التقريبية', '<input id="q-size" type="text" data-label="القياسات" placeholder="مثال: 4 متر × 1 متر">') +
      field('q-details', 'تفاصيل الطلب', '<textarea id="q-details" rows="4" data-label="التفاصيل" placeholder="اشرح لنا ما تحتاجه باختصار"></textarea>', 'full') +
      '</div><div class="notice" role="status" aria-live="polite"></div><div class="form-actions"><a href="#" data-send class="btn red big" target="_blank" rel="noopener noreferrer">إرسال الاستفسار عبر واتساب</a><a href="#" data-tel class="btn line" data-track="call_click">أو اتصل</a></div>' +
      '<p class="hint">يفتح واتساب برسالة جاهزة، وتگدر ترفق صور المكان هناك قبل الإرسال.</p></form></div></div></section>';
  };
  views.about = function () {
    return pageHead('من نحن', B.slogan, [['من نحن']]) +
      '<section class="sec"><div class="wrap prose"><p>سمارت برنت (Smart Print) شركة متخصصة بصناعة الإعلانات والطباعة والواجهات التجارية، ونقدّم كذلك التصوير وصناعة المحتوى والتسويق الإلكتروني وإدارة السوشيال ميديا والإعلانات الممولة. مقرنا ' + esc(B.address || '') + '، وننفّذ لزبائننا ب' + esc(B.coverage || '') + '.</p>' +
      '<p>نرافقك من الفكرة والتصميم حتى التصنيع والتركيب، حتى تطلع واجهتك وإعلانك بالشكل اللي يليق باسمك ويلفت أنظار زبائنك.</p>' +
      '<p><a class="btn red" href="/services">تعرّف على خدماتنا</a></p></div></section>' +
      '<section class="sec dark"><div class="wrap"><div class="sec-head"><h2>كيف نشتغل</h2></div><ol class="steps">' + arr(SITE.steps).map(function (s) { return '<li><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol></div></section>' + ctaBox();
  };
  views.faq = function () { return pageHead('الأسئلة الشائعة', '', [['الأسئلة الشائعة']]) + '<section class="sec"><div class="wrap prose">' + faqHtml() + '</div></section>' + ctaBox(); };
  views.contact = function () { return pageHead('تواصل معنا', B.slogan, [['تواصل معنا']]) + contactHtml(); };
  views.privacy = function () {
    return pageHead('سياسة الخصوصية', '', [['سياسة الخصوصية']]) + '<section class="sec"><div class="wrap prose">' +
      '<h2>البيانات اللي تكتبها</h2><p>النماذج بهذا الموقع ما تحفظ بياناتك على الموقع. لما تضغط «إرسال عبر واتساب» تنفتح رسالة جاهزة بتطبيق واتساب، وإنت تقرر ترسلها أو لا.</p>' +
      '<h2>استخدام البيانات</h2><p>نستخدم المعلومات اللي ترسلها بس حتى نرد على طلبك ونجهّز التصميم وتفاصيل الطلب، وما نبيعها أو نشاركها ويا جهات ثانية.</p>' +
      '<h2>قياس الزيارات</h2><p>' + (hasTracking ? 'نستخدم أدوات قياس الزيارات (' + [TID.ga4 ? 'Google Analytics' : '', TID.metaPixel ? 'Meta Pixel' : '', TID.tiktokPixel ? 'TikTok Pixel' : ''].filter(Boolean).join('، ') + ') حتى نعرف شنو يفيد زوارنا ونحسّن إعلاناتنا. ما تشتغل إلا بعد موافقتك، وتگدر تغيّر رأيك بأي وقت من «إعدادات الخصوصية» أسفل الصفحة.' : 'حالياً ما نستخدم أي أداة لقياس الزيارات. إذا فعّلناها بالمستقبل، ما تشتغل إلا بعد موافقتك وتگدر ترفضها.') + '</p>' +
      '<h2>التواصل</h2><p>لأي سؤال عن بياناتك راسلنا على واتساب: <span dir="ltr" data-phone></span>.</p></div></section>';
  };

  views.notfound = function () {
    return pageHead('الصفحة غير موجودة', 'الرابط اللي فتحته ما موجود بالموقع، أو تغيّر. هاي أسرع طرق توصل للي تريده:') +
      '<section class="sec"><div class="wrap"><div class="actions"><a class="btn red big" href="/services">شوف خدماتنا</a><a class="btn dark big" href="/works">أعمالنا</a>' +
      '<a class="btn line big" href="#" data-wa data-track="whatsapp_click" target="_blank" rel="noopener noreferrer">راسلنا على واتساب</a></div></div></section>';
  };

  // ===== التوجيه بين الصفحات =====
  var currentRoute = 'home';
  var view = $('#view');
  function parse() {
    var h = location.hash || '', old = h.indexOf('#' + '/') === 0;
    if (old) { try { history.replaceState(null, '', toPath(h)); old = (location.hash || '').indexOf('#' + '/') === 0; } catch (e) { /* ignore */ } }
    var cur = old ? h.slice(2) : location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '') + location.search;
    var parts = cur.split('?'), path = parts[0].split('/'), q = {};
    if (path[0] === 'home' || path[0] === 'index') path[0] = 'notfound';
    (parts[1] || '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); try { q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); } catch (e) { /* ignore */ } });
    return { name: path[0] || 'home', arg: path[1] ? decodeURIComponent(path[1]) : '', q: q };
  }
  var after = { home: startHome, preview: bindPreview, service: afterService, works: afterWorks, calculator: afterCalculator,
    design: function () { bindWaForm($('#design-form'), 'طلب تصميم - سمارت برنت', 'design_request'); },
    quote: function (_, q) { var seen = q && bySlug[q.p] ? bySlug[q.p] : null; bindWaForm($('#quote-form'), 'استفسار عن مشروع - سمارت برنت', 'quote_request', seen ? function () { return ['المشروع اللي شفته بالموقع: ' + seen.title]; } : null); },
    work: afterWork };
  var titles = { services: 'جميع الخدمات', works: 'أعمالنا', calculator: CALC.title, design: 'اطلب تصميمك', quote: 'استفسر عن مشروعك', about: 'من نحن', faq: 'الأسئلة الشائعة', contact: 'تواصل معنا', privacy: 'سياسة الخصوصية', preview: 'جرّب اسم محلك بحروف ضوئية', areas: 'ننفّذ بجميع محافظات العراق', notfound: 'الصفحة غير موجودة' };
  function route() {
    var r = parse(), fn = views[r.name], html = fn ? fn(r.arg, r.q) : null;
    if (html == null) { r = { name: 'notfound', arg: '', q: {} }; html = views.notfound(); }
    currentRoute = r.name;
    closeLightbox(); setDrawer(false);
    // زر واتساب بشريط الموبايل يرجع للرسالة العامة بكل صفحة، وصفحة المشروع تبدّله لرسالة المشروع
    var mbWa = $('.mobile-bar a.main'); if (mbWa) mbWa.href = waLink(mbWa.getAttribute('data-msg'));
    // الصفحة واصلة جاهزة من البناء (data-pre): ما نعيد رسمها إلا إذا الرابط بيه اختيار يغيّر المحتوى
    var ready = view.getAttribute('data-pre') === r.name + '/' + r.arg && !r.q.p && !r.q.s;
    view.removeAttribute('data-pre');
    if (!ready) view.innerHTML = '<div class="reveal">' + html + '</div>';
    fillStatic(view);
    if (window.PRERENDER) view.setAttribute('data-pre', r.name + '/' + r.arg);
    if (after[r.name] && (!window.PRERENDER || r.name === 'works')) after[r.name](r.arg, r.q);
    fixLinks(document);
    var canon = document.querySelector('link[rel="canonical"]'); if (canon) canon.href = new URL(location.pathname, canon.href).href;
    var t = r.name === 'service' ? sectionById[r.arg].name : (r.name === 'work' ? bySlug[r.arg].title : (r.name === 'area' ? 'واجهات وحروف ضوئية في ' + areaById[r.arg].name : titles[r.name]));
    // العناوين المحسّنة لمحركات البحث تنكتب بملف seo.mjs وتوصل هنا وقت البناء
    document.title = (SITE.titles || {})[location.pathname.replace(/\/$/, '') || '/'] || (t ? t + ' | سمارت برنت' : 'سمارت برنت | واجهتك هي عنوان نجاحك');
    $$('[data-nav]').forEach(function (a) { var on = a.getAttribute('data-nav') === (r.name === 'service' ? 'services' : (r.name === 'work' ? 'works' : r.name)); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var model = r.name === 'service' && r.q.model ? document.getElementById('idea-' + r.q.model) : null;
    if (model) {
      model.focus({ preventScroll: true });
      model.scrollIntoView({ block: 'center', behavior: 'instant' });
    } else {
      window.scrollTo(0, 0);
      if (r.name !== 'home' || navigated) view.focus({ preventScroll: true });
    }
    pageView();
  }

  // ===== القائمة الجانبية =====
  var drawer = $('#drawer'), backdrop = $('#drawer-backdrop'), toggle = $('#menu-toggle');
  function setDrawer(open) {
    if (!open && !drawer.classList.contains('open')) return;
    drawer.classList.toggle('open', open);
    if (open) drawer.removeAttribute('inert'); else drawer.setAttribute('inert', '');
    backdrop.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
    if (open) $('#drawer-close').focus();
  }
  toggle.addEventListener('click', function () { setDrawer(true); });
  $('#drawer-close').addEventListener('click', function () { setDrawer(false); toggle.focus(); });
  backdrop.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; closeLightbox(); if (drawer.classList.contains('open')) { setDrawer(false); toggle.focus(); } });
  $('.skip').addEventListener('click', function (e) { e.preventDefault(); view.focus(); });

  window.addEventListener('hashchange', function () { if ((location.hash || '').indexOf('#' + '/') === 0) { navigated = true; route(); } });
  window.addEventListener('popstate', function () { navigated = true; route(); });
  // التنقل داخل الموقع بدون إعادة تحميل: الرابط يتغير بشريط العنوان وتنعرض الصفحة مباشرة
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('#' + '/') === 0) href = toPath(href);
    if (href.charAt(0) !== '/' || href.charAt(1) === '/') return;
    if (/^\/(images|css|js)\//.test(href) || /\.[a-z0-9]{2,5}$/i.test(href.split(/[?#]/)[0])) return;
    e.preventDefault(); navigated = true;
    if (href !== location.pathname + location.search) history.pushState(null, '', href);
    route();
  });
  route();
})();
