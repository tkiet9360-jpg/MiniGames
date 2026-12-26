
/* MiniGames i18n: VI / EN / EL / TR
 * Vietnamese added; original Greek and Turkish dictionary preserved.
 */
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

    var n = (navigator.language || 'vi').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) >= 0 ? n : 'vi';
  }

  var lang = pick();
  var DEBUG = /[?&]i18n_debug=1/.test(location.search);
  var MISSING = window.__i18nMissing = {};
  document.documentElement.lang = lang;

  /* VIETNAMESE */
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
    "Music":"Nhạc",
    "Effects":"Hiệu ứng",
    "Volume":"Âm lượng",
    "Mute":"Tắt tiếng",
    "Unmute":"Bật tiếng",
    "Sound effects":"Hiệu ứng âm thanh",
    "Music enabled":"Đã bật nhạc",
    "Music disabled":"Đã tắt nhạc"
  };

  /* ORIGINAL GREEK / TURKISH DICTIONARY */
  var COMMON = {
    "Settings":{"el":"Ρυθμίσεις","tr":"Ayarlar"},
    "Leaderboard":{"el":"Κατάταξη","tr":"Sıralama"},
    "How to play":{"el":"Πώς παίζεται","tr":"Nasıl oynanır"},
    "Credits":{"el":"Συντελεστές","tr":"Emeği geçenler"},
    "Achievements":{"el":"Επιτεύγματα","tr":"Başarımlar"},
    "Achievement":{"el":"Επίτευγμα","tr":"Başarım"},
    "Play":{"el":"Παίξε","tr":"Oyna"},
    "Play again":{"el":"Παίξε ξανά","tr":"Tekrar oyna"},
    "Menu":{"el":"Μενού","tr":"Menü"},
    "Main menu":{"el":"Κύριο μενού","tr":"Ana menü"},
    "Back to menu":{"el":"Πίσω στο μενού","tr":"Menüye dön"},
    "Quit to menu":{"el":"Έξοδος στο μενού","tr":"Menüye çık"},
    "Back":{"el":"Πίσω","tr":"Geri"},
    "‹ Back":{"el":"‹ Πίσω","tr":"‹ Geri"},
    "Resume":{"el":"Συνέχεια","tr":"Devam"},
    "Paused":{"el":"Παύση","tr":"Duraklatıldı"},
    "Pause":{"el":"Παύση","tr":"Duraklat"},
    "Quit":{"el":"Έξοδος","tr":"Çık"},
    "Restart":{"el":"Από την αρχή","tr":"Yeniden başlat"},
    "Retry":{"el":"Ξανά","tr":"Tekrar dene"},
    "Try again!":{"el":"Ξαναπροσπάθησε!","tr":"Tekrar dene!"},
    "Next":{"el":"Επόμενο","tr":"Sonraki"},
    "Continue":{"el":"Συνέχεια","tr":"Devam"},
    "Game over":{"el":"Τέλος παιχνιδιού","tr":"Oyun bitti"},
    "Score":{"el":"Σκορ","tr":"Skor"},
    "Final score":{"el":"Τελικό σκορ","tr":"Son skor"},
    "Best":{"el":"Ρεκόρ","tr":"En iyi"},
    "High score":{"el":"Ρεκόρ","tr":"Rekor"},
    "New high score":{"el":"Νέο ρεκόρ","tr":"Yeni rekor"},
    "New record!":{"el":"Νέο ρεκόρ!","tr":"Yeni rekor!"},
    "New best!":{"el":"Νέο ρεκόρ!","tr":"Yeni rekor!"},
    "Level":{"el":"Επίπεδο","tr":"Seviye"},
    "Levels":{"el":"Επίπεδα","tr":"Seviyeler"},
    "Lives":{"el":"Ζωές","tr":"Can"},
    "Coins":{"el":"Νομίσματα","tr":"Jeton"},
    "Time":{"el":"Χρόνος","tr":"Süre"},
    "Distance":{"el":"Απόσταση","tr":"Mesafe"},
    "Speed":{"el":"Ταχύτητα","tr":"Hız"},
    "Combo":{"el":"Σερί","tr":"Kombo"},
    "Daily":{"el":"Ημερήσιο","tr":"Günlük"},
    "Daily challenge":{"el":"Ημερήσια πρόκληση","tr":"Günlük meydan okuma"},
    "Shop":{"el":"Κατάστημα","tr":"Mağaza"},
    "Share":{"el":"Κοινοποίηση","tr":"Paylaş"},
    "Save":{"el":"Αποθήκευση","tr":"Kaydet"},
    "Copy":{"el":"Αντιγραφή","tr":"Kopyala"},
    "Suggest":{"el":"Πρόταση","tr":"Öner"},
    "Owned":{"el":"Το έχεις","tr":"Sahipsin"},
    "Equipped":{"el":"Σε χρήση","tr":"Kuşanıldı"},
    "Selected":{"el":"Επιλεγμένο","tr":"Seçili"},
    "Unlocked":{"el":"Ξεκλείδωτο","tr":"Kilidi açıldı"},
    "Locked":{"el":"Κλειδωμένο","tr":"Kilitli"},
    "Need":{"el":"Χρειάζεσαι","tr":"Gerekli"},
    "Max":{"el":"Μέγιστο","tr":"Maks"},
    "On":{"el":"Ναι","tr":"Açık"},
    "Off":{"el":"Όχι","tr":"Kapalı"},
    "Auto":{"el":"Αυτόματο","tr":"Otomatik"},
    "Theme":{"el":"Θέμα","tr":"Tema"},
    "Light":{"el":"Φωτεινό","tr":"Açık"},
    "Dark":{"el":"Σκούρο","tr":"Koyu"},
    "Haptics":{"el":"Δόνηση","tr":"Titreşim"},
    "Sound":{"el":"Ήχος","tr":"Ses"},
    "Sound on":{"el":"Ήχος: ναι","tr":"Ses açık"},
    "Sound off":{"el":"Ήχος: όχι","tr":"Ses kapalı"},
    "Toggle sound":{"el":"Ήχος ναι/όχι","tr":"Sesi aç/kapat"},
    "SFX volume":{"el":"Ένταση εφέ","tr":"Efekt sesi"},
    "Music volume":{"el":"Ένταση μουσικής","tr":"Müzik sesi"},
    "Ambience volume":{"el":"Ένταση ατμόσφαιρας","tr":"Ortam sesi"},
    "Reduced motion":{"el":"Λιγότερη κίνηση","tr":"Azaltılmış hareket"},
    "Colorblind mode":{"el":"Λειτουργία αχρωματοψίας","tr":"Renk körlüğü modu"},
    "Color-blind mode":{"el":"Λειτουργία αχρωματοψίας","tr":"Renk körlüğü modu"},
    "Colorblind palette":{"el":"Παλέτα αχρωματοψίας","tr":"Renk körü paleti"},
    "Language":{"el":"Γλώσσα","tr":"Dil"},
    "Difficulty":{"el":"Δυσκολία","tr":"Zorluk"},
    "Easy":{"el":"Εύκολο","tr":"Kolay"},
    "Normal":{"el":"Κανονικό","tr":"Normal"},
    "Hard":{"el":"Δύσκολο","tr":"Zor"},
    "Slow":{"el":"Αργά","tr":"Yavaş"},
    "Fast":{"el":"Γρήγορα","tr":"Hızlı"},
    "Turbo":{"el":"Τούρμπο","tr":"Turbo"},
    "Classic":{"el":"Κλασικό","tr":"Klasik"},
    "Local":{"el":"Τοπικά","tr":"Yerel"},
    "Global":{"el":"Παγκόσμια","tr":"Küresel"},
    "You":{"el":"Εσύ","tr":"Sen"},
    "Anonymous":{"el":"Ανώνυμος","tr":"Anonim"},
    "Your name":{"el":"Το όνομά σου","tr":"Adın"},
    "Player":{"el":"Παίκτης","tr":"Oyuncu"},
    "Player name":{"el":"Όνομα παίκτη","tr":"Oyuncu adı"},
    "Player ID":{"el":"Κωδικός παίκτη","tr":"Oyuncu kimliği"},
    "Player ID copied":{"el":"Ο κωδικός αντιγράφηκε","tr":"Kimlik kopyalandı"},
    "Suggest a name":{"el":"Πρότεινε όνομα","tr":"Bir ad öner"},
    "3-letter name":{"el":"Όνομα 3 γραμμάτων","tr":"3 harfli ad"},
    "3 letter name":{"el":"Όνομα 3 γραμμάτων","tr":"3 harfli ad"},
    "Loading…":{"el":"Φόρτωση…","tr":"Yükleniyor…"},
    "Reset progress":{"el":"Μηδενισμός προόδου","tr":"İlerlemeyi sıfırla"},
    "Reset all data":{"el":"Διαγραφή όλων","tr":"Tüm verileri sıfırla"},
    "Progress reset.":{"el":"Η πρόοδος μηδενίστηκε.","tr":"İlerleme sıfırlandı."},
    "Reset.":{"el":"Μηδενίστηκε.","tr":"Sıfırlandı."},
    "Sharing unavailable":{"el":"Η κοινοποίηση δεν είναι διαθέσιμη","tr":"Paylaşım kullanılamıyor"},
    "No scores yet.":{"el":"Δεν υπάρχουν σκορ ακόμα.","tr":"Henüz skor yok."},
    "No scores yet":{"el":"Δεν υπάρχουν σκορ ακόμα","tr":"Henüz skor yok"},
    "No global scores":{"el":"Κανένα παγκόσμιο σκορ","tr":"Küresel skor yok"},
    "No global scores yet.":{"el":"Κανένα παγκόσμιο σκορ ακόμα.","tr":"Henüz küresel skor yok."},
    "No scores yet. Be the first.":{"el":"Κανένα σκορ ακόμα. Γίνε ο πρώτος.","tr":"Henüz skor yok. İlk sen ol."},
    "Today":{"el":"Σήμερα","tr":"Bugün"},
    "Hello":{"el":"Γεια","tr":"Merhaba"},
    "Mono":{"el":"Μονόχρωμο","tr":"Tek renk"},
    "Neon":{"el":"Νέον","tr":"Neon"},
    "Pastel":{"el":"Παστέλ","tr":"Pastel"},
    "Gold":{"el":"Χρυσό","tr":"Altın"},
    "Marathon":{"el":"Μαραθώνιος","tr":"Maraton"},
    "Keyboard":{"el":"Πληκτρολόγιο","tr":"Klavye"},
    "Mouse":{"el":"Ποντίκι","tr":"Fare"},
    "Touch":{"el":"Αφή","tr":"Dokunma"},
    "Game":{"el":"Παιχνίδι","tr":"Oyun"},
    "Games":{"el":"Παιχνίδια","tr":"Oyunlar"},
    "‹ Games":{"el":"‹ Παιχνίδια","tr":"‹ Oyunlar"},
    "Back to games":{"el":"Πίσω στα παιχνίδια","tr":"Oyunlara dön"},
    "← Back to the arcade":{"el":"← Πίσω στα παιχνίδια","tr":"← Oyunlara dön"},
    "Perfect":{"el":"Τέλειο","tr":"Mükemmel"},
    "Perfect!":{"el":"Τέλειο!","tr":"Mükemmel!"},
    "Great":{"el":"Πολύ καλό","tr":"Harika"},
    "Great!":{"el":"Πολύ καλό!","tr":"Harika!"},
    "Good":{"el":"Καλό","tr":"İyi"},
    "Good!":{"el":"Καλό!","tr":"İyi!"},
    "Okay":{"el":"Οκ","tr":"Tamam"},
    "Okay!":{"el":"Οκ!","tr":"Tamam!"},
    "OK":{"el":"Οκ","tr":"Tamam"},
    "Miss":{"el":"Άστοχο","tr":"Iska"},
    "Miss!":{"el":"Άστοχο!","tr":"Iska!"},
    "Missed":{"el":"Χάθηκε","tr":"Kaçtı"},
    "Late":{"el":"Αργά","tr":"Geç"},
    "Nice":{"el":"Ωραία","tr":"Güzel"},
    "Time up":{"el":"Τέλος χρόνου","tr":"Süre doldu"}
  };

  var dict = Object.create(null);
  var lower = Object.create(null);

  /* Merge dictionaries without deleting other languages. */
  function add(d) {
    if (!d) return;

    for (var k in d) {
      if (!Object.prototype.hasOwnProperty.call(d, k)) continue;

      dict[k] = Object.assign({}, dict[k] || {}, d[k]);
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
    [/^([\d.,]+[KMBT]?) lifetime grit$/i, {
      vi:'$1 điểm tích lũy',
      el:'$1 συνολική άμμος',
      tr:'$1 toplam kum'
    }],
    [/^NEED ([\d.,]+[KMBT]?) LIFETIME GRIT$/i, {
      vi:'CẦN $1 ĐIỂM TÍCH LŨY',
      el:'ΧΡΕΙΑΖΕΣΑΙ $1 ΣΥΝΟΛΙΚΗ ΑΜΜΟ',
      tr:'$1 TOPLAM KUM GEREKLİ'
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

    if (document.title) {
      document.title = t(document.title);
    }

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

  /* CANVAS TEXT */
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

  /* NATIVE DIALOGS */
  ['alert', 'confirm', 'prompt'].forEach(function (fn) {
    var original = window[fn];
    if (!original) return;

    window[fn] = function (msg) {
      var args = Array.prototype.slice.call(arguments);

      if (typeof msg === 'string') {
        args[0] = t(msg);
      }

      return original.apply(window, args);
    };
  });

  /* CHANGE LANGUAGE */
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

  /* LOAD DICTIONARIES */
  add(COMMON);
  addLanguage('vi', VI);

  if (window.MG_DICT) {
    add(window.MG_DICT);
  }

  /* START */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
