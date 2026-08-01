/* ============================================================
   KONFIGURASI — edit bagian ini saja, tidak perlu sentuh file lain
   ============================================================ */

const CONFIG = {

  // ---------- KUNCI HALAMAN (LOCK SCREEN) ----------
  // Password = tanggal + bulan + tahun jadian kalian, format 6 digit: DDMMYY
  // 10 Maret 2025 -> "100325"
  PASSWORD: "100325",

  // ---------- NAMA & UCAPAN ----------
  HER_NAME: "Rizka Nurhidayah",
  HER_NICKNAME: "Rizka",          // dipakai di teks-teks singkat
  FROM_NAME: "Diriku yang Dirimu sayangi",             // ganti kalau panggilanmu beda

  HERO_TITLE: "Selamat Ulang Tahun,",
  HERO_SUBTITLE: "Semoga setiap detik hari ini semanis senyum sayang abang.",

  LOVE_LETTER: [
    "Rizka sayang,",
    "Di hari kelahiran sayang nii, abang cuma mau sayang tahu satu hal: abang bersyukur kali ni haa sayang ada dan jadi bagian dari hidup abang.",
    "Makasih yo udah jadi tempat pulang paling nyaman, jadi alasan bang semangat jalanin hari, dan bikin abang mau sangat jadi versi terbaik buat sayang.",
    "Semoga di umur baru koh, semua yang sayang harapkan apapun itu jadi kenyataan. Bang janji bakal selalu ada di samping sayang eh sekarang di HP, ikut bahagia di setiap langkah kecil maupun besar.",
    "Selamat ulang tahun, sayang. Bang sayang banget sama sayang nya, hari ini dan selamanya."
  ],

  // ---------- GALERI FOTO (3 foto) ----------
  // Taruh 3 foto terbaik kalian di folder assets/photos/
  // lalu tulis nama filenya di sini (harus persis sama).
  PHOTOS: [
    { src: "assets/photos/photo1.jpg", caption: "Udah mirip poto prewed" },
    { src: "assets/photos/photo2.jpg", caption: "Jadi ingat taman ini yang ada di galeri" },
    { src: "assets/photos/photo3.jpg", caption: "Abangnya aja yang nampak keren" }
  ],

  // ---------- VIDEO KENANGAN (± 15 detik) ----------
  // Taruh video kalian di assets/video/ dengan nama video.mp4
  VIDEO_SRC: "assets/video/video.mp4",
  VIDEO_CAPTION: "Walaupun sayang yg edit, tapi abg sukaa",

  // ---------- HADIAH (AMPLOP DIGITAL) ----------
  // Klik amplop akan membuka animasi surat, lalu muncul tombol yang
  // membawa Rizka langsung ke link DANA Kaget kamu.
  //
  // Cara bikin link DANA Kaget:
  // 1. Buka aplikasi DANA -> cari fitur "DANA Kaget" / "Kirim Uang" -> "Bagi-bagi DANA Kaget"
  // 2. Isi nominal & jumlah penerima (bisa 1 orang saja), buat link-nya
  // 3. Copy link yang dihasilkan, tempel di DANA_KAGET_URL di bawah ini
  GIFT_ENABLED: true,
  DANA_KAGET_URL: "https://link.dana.id/danakaget?c=ssh6jx37r&r=jNlgYS&orderId=20260801101214328715010300166084990613288",   // <-- tempel link DANA Kaget kamu di sini, contoh: "https://link.dana.id/kaget?..."
  GIFT_MESSAGE: "Ada kejutan sikit buat sayang nya. Klik tombol di bawah yap 💌",
  GIFT_BUTTON_LABEL: "🎁 Klaim Hadiah di DANA",

  // Fallback: kalau DANA_KAGET_URL dikosongkan, yang tampil cuma teks ini (tanpa tombol link)
  GIFT_AMOUNT: "",

  // (Opsional) kalau mau tampilkan QR e-wallet (misalnya QR statis DANA/OVO/GoPay kamu
  // supaya dia bisa scan untuk konfirmasi/ucapan balik), taruh gambar QR di
  // assets/photos/qr.png lalu ubah baris di bawah jadi true.


  // ---------- MUSIK LATAR ----------
  // Taruh file mp3 instrumental (misalnya instrumental "Happy Birthday" atau lagu
  // romantis lain yang memang kamu punya hak pakai) di assets/audio/song.mp3
  // Lihat assets/audio/BACA_INI.txt untuk saran sumber lagu yang aman dipakai.
  MUSIC_ENABLED: true,
  MUSIC_SRC: "assets/audio/song.mp3",

  // ---------- PENUTUP ----------
  CLOSING_TEXT: "Makasih udah jadi sayang yang paling abang sayangi. Selamat ulang tahun, sayang 🤍"
};
