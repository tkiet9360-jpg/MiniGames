
/* MiniGames i18n: VI / EN / EL / TR */
(function () {
  'use strict';

  var LANGS = ['vi', 'en', 'el', 'tr'];
  var KEY = 'mg_lang';

  function pick() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && LANGS.indexOf(q) >= 0) {
        localStorage.setItem(KEY, q);
        return q;
      }
      var s = localStorage.getItem(KEY);
      if (s && LANGS.indexOf(s) >= 0) return s;
    } catch (e) {}

    var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : 'en';
  }

  var lang = pick();
  var DEBUG = /[?&]i18n_debug=1/.test(location.search);
  var MISSING = window.__i18nMissing = {};
  document.documentElement.lang = lang;

  var dict = Object.create(null);
  var lower = Object.create(null);

  /*
   * Bản dịch tiếng Việt dùng chung.
   * Có thể bổ sung thêm câu dịch tại đây.
   */
  var VI = {
    "Settings":"Cài đặt",
    "Leaderboard":"Bảng xếp hạng",
    "How to play":"Hướng dẫn chơi",
    "Credits":"Đội ngũ phát triển",
    "Achievements":"Thành tựu",
    "Achievement":"Thành tựu",
    "Play":"Chơi",
    "Play again":"Chơi lại",
    "Menu":"Menu",
    "Main menu":"Menu chính",
    "Back to menu":"Quay lại menu",
    "Quit to menu":"Thoát về menu",
    "Back":"Quay lại",
    "‹ Back":"‹ Quay lại",
    "Resume":"Tiếp tục",
    "Paused":"Đã tạm dừng",
    "Pause":"Tạm dừng",
    "Quit":"Thoát",
    "Restart":"Chơi lại từ đầu",
    "Retry":"Thử lại",
    "Try again!":"Thử lại!",
    "Next":"Tiếp theo",
    "Continue":"Tiếp tục",
    "Game over":"Kết thúc trò chơi",
    "Score":"Điểm",
    "Final score":"Tổng điểm",
    "Best":"Tốt nhất",
    "High score":"Kỷ lục",
    "New high score":"Kỷ lục mới",
    "New record!":"Kỷ lục mới!",
    "New best!":"Thành tích tốt nhất!",
    "Level":"Cấp độ",
    "Levels":"Các cấp độ",
    "Lives":"Mạng",
    "Coins":"Xu",
    "Time":"Thời gian",
    "Distance":"Khoảng cách",
    "Speed":"Tốc độ",
    "Combo":"Combo",
    "Daily":"Hằng ngày",
    "Daily challenge":"Thử thách hằng ngày",
    "Shop":"Cửa hàng",
    "Share":"Chia sẻ",
    "Save":"Lưu",
    "Copy":"Sao chép",
    "Suggest":"Đề xuất",
    "Owned":"Đã sở hữu",
    "Equipped":"Đang sử dụng",
    "Selected":"Đã chọn",
    "Unlocked":"Đã mở khóa",
    "Locked":"Đã khóa",
    "Need":"Cần",
    "Max":"Tối đa",
    "On":"Bật",
    "Off":"Tắt",
    "Auto":"Tự động",
    "Theme":"Giao diện",
    "Light":"Sáng",
    "Dark":"Tối",
    "Haptics":"Rung",
    "Sound":"Âm thanh",
    "Sound on":"Bật âm thanh",
    "Sound off":"Tắt âm thanh",
    "Toggle sound":"Bật/tắt âm thanh",
    "SFX volume":"Âm lượng hiệu ứng",
    "Music volume":"Âm lượng nhạc",
    "Ambience volume":"Âm lượng môi trường",
    "Reduced motion":"Giảm chuyển động",
    "Colorblind mode":"Chế độ hỗ trợ mù màu",
    "Color-blind mode":"Chế độ hỗ trợ mù màu",
    "Colorblind palette":"Bảng màu hỗ trợ mù màu",
    "Language":"Ngôn ngữ",
    "Difficulty":"Độ khó",
    "Easy":"Dễ",
    "Normal":"Bình thường",
    "Hard":"Khó",
    "Slow":"Chậm",
    "Fast":"Nhanh",
    "Turbo":"Siêu tốc",
    "Classic":"Cổ điển",
    "Local":"Cục bộ",
    "Global":"Toàn cầu",
    "You":"Bạn",
    "Anonymous":"Ẩn danh",
    "Your name":"Tên của bạn",
    "Player":"Người chơi",
    "Player name":"Tên người chơi",
    "Player ID":"Mã người chơi",
    "Player ID copied":"Đã sao chép mã người chơi",
    "Suggest a name":"Gợi ý tên",
    "3-letter name":"Tên gồm 3 chữ cái",
    "3 letter name":"Tên gồm 3 chữ cái",
    "Loading…":"Đang tải…",
    "Loading...":"Đang tải...",
    "Reset progress":"Đặt lại tiến trình",
    "Reset all data":"Xóa toàn bộ dữ liệu",
    "Progress reset.":"Đã đặt lại tiến trình.",
    "Reset.":"Đã đặt lại.",
    "Sharing unavailable":"Không thể chia sẻ",
    "No scores yet.":"Chưa có điểm số.",
    "No scores yet":"Chưa có điểm số",
    "No global scores":"Chưa có bảng điểm toàn cầu",
    "No global scores yet.":"Chưa có điểm số toàn cầu.",
    "No scores yet. Be the first.":"Chưa có điểm số. Hãy là người đầu tiên!",
    "Today":"Hôm nay",
    "Hello":"Xin chào",
    "Mono":"Đơn sắc",
    "Neon":"Neon",
    "Pastel":"Pastel",
    "Gold":"Vàng",
    "Marathon":"Đường dài",
    "Keyboard":"Bàn phím",
    "Mouse":"Chuột",
    "Touch":"Cảm ứng",
    "Game":"Trò chơi",
    "Games":"Các trò chơi",
    "‹ Games":"‹ Các trò chơi",
    "Back to games":"Quay lại danh sách trò chơi",
    "← Back to the arcade":"← Quay lại sảnh trò chơi",
    "Perfect":"Hoàn hảo",
    "Perfect!":"Hoàn hảo!",
    "Great":"Tuyệt vời",
    "Great!":"Tuyệt vời!",
    "Good":"Tốt",
    "Good!":"Tốt!",
    "Okay":"Được",
    "Okay!":"Được!",
    "OK":"Đồng ý",
    "Miss":"Trượt",
    "Miss!":"Trượt!",
    "Missed":"Đã bỏ lỡ",
    "Late":"Quá muộn",
    "Nice":"Hay lắm",
    "Time up":"Hết giờ",
    "Start":"Bắt đầu",
    "Start game":"Bắt đầu trò chơi",
    "New game":"Trò chơi mới",
    "Play now":"Chơi ngay",
    "Try again":"Thử lại",
    "Congratulations!":"Chúc mừng!",
    "You win!":"Bạn chiến thắng!",
    "You lose!":"Bạn đã thua!",
    "Victory":"Chiến thắng",
    "Defeat":"Thất bại",
    "Paused!":"Đã tạm dừng!",
    "Are you sure?":"Bạn có chắc không?",
    "Yes":"Có",
    "No":"Không",
    "Cancel":"Hủy",
    "Confirm":"Xác nhận",
    "Close":"Đóng",
    "Open":"Mở",
    "Options":"Tùy chọn",
    "Controls":"Điều khiển",
    "Instructions":"Hướng dẫn",
    "Movement":"Di chuyển",
    "Jump":"Nhảy",
    "Attack":"Tấn công",
    "Move":"Di chuyển",
    "Left":"Trái",
    "Right":"Phải",
    "Up":"Lên",
    "Down":"Xuống",
    "Press any key":"Nhấn phím bất kỳ",
    "Tap to start":"Chạm để bắt đầu",
    "Tap to play":"Chạm để chơi",
    "Tap":"Chạm",
    "Click":"Nhấp",
    "Continue playing":"Tiếp tục chơi",
    "Personal best":"Kỷ lục cá nhân",
    "Your score":"Điểm của bạn",
    "Best score":"Điểm cao nhất",
    "Total score":"Tổng điểm",
    "Remaining":"Còn lại",
    "Completed":"Đã hoàn thành",
    "Complete":"Hoàn thành",
    "Failed":"Thất bại",
    "Success":"Thành công",
    "New":"Mới",
    "Free":"Miễn phí",
    "Coming soon":"Sắp ra mắt",
    "Coming Soon":"Sắp ra mắt",
    "Play again?":"Chơi lại?",
    "Are you ready?":"Bạn đã sẵn sàng chưa?",
    "Get ready!":"Chuẩn bị!",
    "Go!":"Bắt đầu!",
    "Pause game":"Tạm dừng trò chơi",
    "Resume game":"Tiếp tục trò chơi",
    "Restart game":"Chơi lại trò chơi",
    "Exit":"Thoát",
    "Home":"Trang chủ",
    "Home page":"Trang chủ",
    "Arcade":"Khu trò chơi",
    "All games":"Tất cả trò chơi",
    "Popular":"Phổ biến",
    "Featured":"Nổi bật",
    "Recently played":"Chơi gần đây",
    "Search":"Tìm kiếm",
    "Search games":"Tìm trò chơi",
    "No results":"Không tìm thấy kết quả",
    "No games found":"Không tìm thấy trò chơi",
    "Category":"Danh mục",
    "Categories":"Danh mục",
    "More":"Xem thêm",
    "View all":"Xem tất cả",
    "Details":"Chi tiết",
    "Description":"Mô tả",
    "Leaderboard loading...":"Đang tải bảng xếp hạng...",
    "Connecting...":"Đang kết nối...",
    "Connection failed":"Kết nối thất bại",
    "Try later":"Thử lại sau",
    "Error":"Lỗi",
    "Something went wrong":"Đã xảy ra lỗi",
    "Network error":"Lỗi mạng",
    "Not available":"Không khả dụng",
    "Enabled":"Đã bật",
    "Disabled":"Đã tắt",
    "On":"Bật",
    "Off":"Tắt",
    "Music":"Nhạc",
    "Effects":"Hiệu ứng",
    "Volume":"Âm lượng",
    "Mute":"Tắt tiếng",
    "Unmute":"Bật tiếng",
    "Sound effects":"Hiệu ứng âm thanh",
    "Music enabled":"Đã bật nhạc",
    "Music disabled":"Đã tắt nhạc"
  };

  /*
   * Các bản dịch Hy Lạp và Thổ Nhĩ Kỳ cơ bản.
   * Các bản dịch riêng của từng trò chơi vẫn được nạp bổ sung.
   */
  var EL = {
    "Settings":"Ρυθμίσεις",
    "Leaderboard":"Κατάταξη",
    "How to play":"Πώς παίζεται",
    "Credits":"Συντελεστές",
    "Achievements":"Επιτεύγματα",
    "Achievement":"Επίτευγμα",
    "Play":"Παίξε",
    "Play again":"Παίξε ξανά",
    "Menu":"Μενού",
    "Main menu":"Κύριο μενού",
    "Back to menu":"Πίσω στο μενού",
    "Back":"Πίσω",
    "Resume":"Συνέχεια",
    "Paused":"Παύση",
    "Pause":"Παύση",
    "Quit":"Έξοδος",
    "Restart":"Από την αρχή",
    "Retry":"Ξανά",
    "Try again!":"Ξαναπροσπάθησε!",
    "Next":"Επόμενο",
    "Continue":"Συνέχεια",
    "Game over":"Τέλος παιχνιδιού",
    "Score":"Σκορ",
    "Final score":"Τελικό σκορ",
    "Best":"Ρεκόρ",
    "High score":"Ρεκόρ",
    "Level":"Επίπεδο",
    "Levels":"Επίπεδα",
    "Lives":"Ζωές",
    "Coins":"Νομίσματα",
    "Time":"Χρόνος",
    "Distance":"Απόσταση",
    "Speed":"Ταχύτητα",
    "Settings":"Ρυθμίσεις",
    "Language":"Γλώσσα",
    "Difficulty":"Δυσκολία",
    "Easy":"Εύκολο",
    "Normal":"Κανονικό",
    "Hard":"Δύσκολο",
    "You":"Εσύ",
    "Player":"Παίκτης",
    "Loading…":"Φόρτωση…",
    "Today":"Σήμερα",
    "Hello":"Γεια",
    "Games":"Παιχνίδια",
    "Game":"Παιχνίδι",
    "Perfect!":"Τέλειο!",
    "Great!":"Πολύ καλό!",
    "Good!":"Καλό!",
    "Time up":"Τέλος χρόνου"
  };

  var TR = {
    "Settings":"Ayarlar",
    "Leaderboard":"Sıralama",
    "How to play":"Nasıl oynanır",
    "Credits":"Emeği geçenler",
    "Achievements":"Başarımlar",
    "Achievement":"Başarım",
    "Play":"Oyna",
    "Play again":"Tekrar oyna",
    "Menu":"Menü",
    "Main menu":"Ana menü",
    "Back to menu":"Menüye dön",
    "Back":"Geri",
    "Resume":"Devam",
    "Paused":"Duraklatıldı",
    "Pause":"Duraklat",
    "Quit":"Çık",
    "Restart":"Yeniden başlat",
    "Retry":"Tekrar dene",
    "Try again!":"Tekrar dene!",
    "Next":"Sonraki",
    "Continue":"Devam",
    "Game over":"Oyun bitti",
    "Score":"Skor",
    "Final score":"Son skor",
    "Best":"En iyi",
    "High score":"Rekor",
    "Level":"Seviye",
    "Levels":"Seviyeler",
    "Lives":"Can",
    "Coins":"Jeton",
    "Time":"Süre",
    "Distance":"Mesafe",
    "Speed":"Hız",
    "Language":"Dil",
    "Difficulty":"Zorluk",
    "Easy":"Kolay",
    "Normal":"Normal",
    "Hard":"Zor",
    "You":"Sen",
    "Player":"Oyuncu",
    "Loading…":"Yükleniyor…",
    "Today":"Bugün",
    "Hello":"Merhaba",
    "Games":"Oyunlar",
    "Game":"Oyun",
    "Perfect!":"Mükemmel!",
    "Great!":"Harika!",
    "Good!":"İyi!",
    "Time up":"Süre doldu"
  };

  function add(d) {
    if (!d) return;
    for (var k in d) {
      if (!Object.prototype.hasOwnProperty.call(d, k)) continue;
      if (typeof d[k] === 'string') {
        dict[k] = dict[k] || {};
        dict[k][lang] = d[k];
      } else {
        dict[k] = Object.assign({}, dict[k] || {}, d[k]);
      }
      lower[k.toLowerCase()] = dict[k];
    }
  }

  function addLanguage(language, source) {
    for (var k in source) {
      if (!Object.prototype.hasOwnProperty.call(source, k)) continue;
      dict[k] = dict[k] || {};
      dict[k][language] = source[k];
      lower[k.toLowerCase()] = dict[k];
    }
  }

  addLanguage('vi', VI);
  addLanguage('el', EL);
  addLanguage('tr', TR);

  var RULES = [
    [/^Level (\d+) locked$/i, {
      vi:'Cấp độ $1 đã bị khóa',
      el:'Επίπεδο $1, κλειδωμένο',
      tr:'Seviye $1 kilitli'
    }],
    [/^Level (\d+) \((\d+) stars?\)$/i, {
      vi:'Cấp độ $1 ($2 sao)',
      el:'Επίπεδο $1 ($2 αστέρια)',
      tr:'Seviye $1 ($2 yıldız)'
    }],
    [/^Locked — clear level (\d+) first\.$/i, {
      vi:'Đã khóa — hãy hoàn thành cấp độ $1 trước.',
      el:'Κλειδωμένο — πέρασε πρώτα το επίπεδο $1.',
      tr:'Kilitli — önce $1. seviyeyi geç.'
    }],
    [/^Need ([\d.,]+) total score$/i, {
      vi:'Cần tổng cộng $1 điểm',
      el:'Χρειάζεσαι συνολικό σκορ $1',
      tr:'Toplam $1 skor gerekli'
    }],
    [/^(.+) costs ([\d.,]+) coins$/i, {
      vi:'$1 có giá $2 xu',
      el:'$1: $2 νομίσματα',
      tr:'$1: $2 jeton'
    }],
    [/^lvl (\d+)\/(\d+)$/i, {
      vi:'cấp $1/$2',
      el:'επ. $1/$2',
      tr:'sv. $1/$2'
    }],
    [/^Preview (.+)$/i, {
      vi:'Xem trước: $1',
      el:'Προεπισκόπηση: $1',
      tr:'Önizleme: $1'
    }],
    [/^(\d+) BPM · (.+)$/i, {
      vi:'$1 BPM · $2',
      el:'$1 BPM · $2',
      tr:'$1 BPM · $2'
    }]
  ];

  function isUpper(s) {
    return /[A-Z]/.test(s) && s === s.toUpperCase();
  }

  function up(s) {
    return lang === 'tr'
      ? s.toLocaleUpperCase('tr')
      : s.toLocaleUpperCase(lang);
  }

  function lookup(s) {
    var e = dict[s];
    if (e && e[lang] != null) return e[lang];

    e = lower[s.toLowerCase()];
    if (e && e[lang] != null) {
      return isUpper(s) ? up(e[lang]) : e[lang];
    }
    return null;
  }

  var NUM = /^(.*?)([\s:·]*)([-+]?[\d.,]+\s*(?:m|s|x|%|ms)?)$/;
  var LEAD = /^([-+]?[\d.,]+\s*)(.+)$/;

  function t(s) {
    if (s == null || lang === 'en') return s;

    var str = String(s);
    var m = str.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m[2];

    if (!core || !/[A-Za-z]/.test(core)) return str;

    var r = lookup(core);

    if (r == null) {
      for (var ri = 0; ri < RULES.length; ri++) {
        var mm = core.match(RULES[ri][0]);
        if (mm && RULES[ri][1][lang] != null) {
          r = RULES[ri][1][lang].replace(/\$(\d)/g, function (_, n) {
            var v = mm[+n] || '';
            var tv = lookup(v);
            return tv == null ? v : tv;
          });
          break;
        }
      }
    }

    if (r == null) {
      var a = core.match(NUM);
      if (a && a[1] && /[A-Za-z]/.test(a[1])) {
        var lab = lookup(a[1].trim());
        if (lab != null) r = lab + a[2] + a[3];
      }
    }

    if (r == null) {
      var b = core.match(LEAD);
      if (b) {
        var tail = lookup(b[2].trim());
        if (tail != null) r = b[1] + tail;
      }
    }

    if (r == null) {
      var c = core.match(/^([^A-Za-z]*)(.*?[A-Za-z.!?])([^A-Za-z]*)$/);
      if (c && (c[1] || c[3])) {
        var mid = lookup(c[2]);
        if (mid != null) r = c[1] + mid + c[3];
      }
    }

    if (r == null && DEBUG) MISSING[core] = 1;
    return r == null ? str : m[1] + r + m[3];
  }

  var ATTRS = ['aria-label', 'title', 'placeholder', 'alt'];
  var done = new WeakMap();

  function tNode(n) {
    var v = n.nodeValue;
    if (done.get(n) === v) return;

    var r = t(v);
    if (r !== v) n.nodeValue = r;
    done.set(n, n.nodeValue);
  }

  function tEl(el) {
    if (!el || el.nodeType !== 1) return;

    var tag = el.tagName;
    if (
      tag === 'SCRIPT' ||
      tag === 'STYLE' ||
      el.hasAttribute('data-no-i18n')
    ) return;

    for (var i = 0; i < ATTRS.length; i++) {
      var a = el.getAttribute(ATTRS[i]);
      if (a) {
        var r = t(a);
        if (r !== a) el.setAttribute(ATTRS[i], r);
      }
    }

    if (
      tag === 'INPUT' &&
      (el.type === 'button' || el.type === 'submit') &&
      el.value
    ) {
      var rv = t(el.value);
      if (rv !== el.value) el.value = rv;
    }

    var w = document.createTreeWalker(
      el,
      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      null
    );

    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) {
        var p = n.parentNode;
        if (
          p &&
          (
            p.tagName === 'SCRIPT' ||
            p.tagName === 'STYLE' ||
            (p.closest && p.closest('[data-no-i18n]'))
          )
        ) continue;

        tNode(n);
      } else {
        for (var j = 0; j < ATTRS.length; j++) {
          var av = n.getAttribute(ATTRS[j]);
          if (av) {
            var ar = t(av);
            if (ar !== av) n.setAttribute(ATTRS[j], ar);
          }
        }
      }
    }
  }

  function run() {
    if (lang === 'en' || !document.body) return;

    tEl(document.body);
    if (document.title) document.title = t(document.title);

    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];

        if (m.type === 'characterData') {
          tNode(m.target);
        } else if (m.type === 'attributes') {
          tEl(m.target);
        } else {
          for (var k = 0; k < m.addedNodes.length; k++) {
            var a = m.addedNodes[k];
            if (a.nodeType === 3) tNode(a);
            else tEl(a);
          }
        }
      }
    }).observe(document.body, {
      childList:true,
      subtree:true,
      characterData:true,
      attributes:true,
      attributeFilter:ATTRS
    });
  }

  // Dịch chữ trong Canvas.
  if (window.CanvasRenderingContext2D) {
    var P = CanvasRenderingContext2D.prototype;

    ['fillText', 'strokeText', 'measureText'].forEach(function (fn) {
      var orig = P[fn];
      if (!orig) return;

      P[fn] = function (text) {
        var args = Array.prototype.slice.call(arguments);
        if (lang !== 'en' && typeof text === 'string') {
          args[0] = t(text);
        }
        return orig.apply(this, args);
      };
    });
  }

  // Dịch hộp thoại JavaScript.
  ['alert', 'confirm', 'prompt'].forEach(function (fn) {
    var original = window[fn];
    if (!original) return;

    window[fn] = function (msg) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof msg === 'string') args[0] = t(msg);
      return original.apply(window, args);
    };
  });

  function setLang(l) {
    if (LANGS.indexOf(l) < 0) return;

    try {
      localStorage.setItem(KEY, l);
    } catch (e) {}

    var u = new URL(location.href);
    u.searchParams.set('lang', l);
    location.replace(u.toString());
  }

  window.MGI18n = {
    lang:lang,
    langs:LANGS,
    t:t,
    add:add,
    setLang:setLang,
    apply:function (el) {
      tEl(el || document.body);
    }
  };

  // Nạp từ điển riêng của trang và từng trò chơi.
  if (window.MG_DICT) add(window.MG_DICT);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
