# Untuk Rizka 🤍 — Website Ucapan Ulang Tahun

Website satu halaman, dikunci password, berisi foto, video, surat cinta,
dan amplop hadiah digital. Dibuat mobile-first supaya paling bagus
dibuka lewat HP.

## 1. Yang perlu kamu isi sebelum publish

Semua yang perlu kamu ubah ada di **satu file saja**: `js/config.js`.
Buka file itu di VS Code, lalu:

| Yang diisi | Keterangan |
|---|---|
| `PASSWORD` | 6 angka tanggal+bulan+tahun jadian kalian (format DDMMYY), sudah diisi `100325` |
| `LOVE_LETTER` | Isi surat cinta, sudah pakai gaya bahasa "abang & sayang" |
| `PHOTOS` | Nama file + caption untuk 3 foto (foto asli taruh di `assets/photos/`) |
| `VIDEO_SRC` | Biarkan default, tinggal taruh file `video.mp4` di `assets/video/` |
| `DANA_KAGET_URL` | Tempel link DANA Kaget kamu (lihat cara buatnya di bawah) |
| `MUSIC_ENABLED` | Sudah `true`, tinggal taruh file lagu di `assets/audio/song.mp3` |

Instruksi detail juga ada di file `BACA_INI.txt` di masing-masing folder
`assets/photos`, `assets/video`, `assets/audio`.

## 2. Tentang fitur hadiah — pakai DANA Kaget

Sekarang amplop di web ini akan menampilkan **tombol yang membawa Rizka
langsung ke link DANA Kaget** kamu (bukan lagi menampilkan nominal manual).

Cara membuat link DANA Kaget:
1. Buka aplikasi **DANA** di HP kamu.
2. Cari fitur **"DANA Kaget"** (biasanya ada di beranda atau menu "Kirim & Minta").
3. Isi nominal, jumlah penerima (isi 1 saja kalau khusus untuk Rizka), lalu buat link-nya.
4. Copy link yang dihasilkan.
5. Tempel link itu ke `js/config.js`, di baris:
   ```js
   DANA_KAGET_URL: "",
   ```
   ganti jadi (contoh):
   ```js
   DANA_KAGET_URL: "https://link.dana.id/kaget?...",
   ```

Setelah itu, saat Rizka membuka amplop di web dan klik tombol
**"🎁 Klaim Hadiah di DANA"**, dia langsung diarahkan ke halaman klaim
DANA Kaget kamu.

Catatan kecil: DANA Kaget biasanya punya batas waktu klaim (link kadang
kedaluwarsa dalam beberapa jam/hari tergantung ketentuan DANA saat itu),
jadi sebaiknya buat link-nya **mendekati waktu dia buka websitenya**, bukan
jauh-jauh hari sebelumnya.

Kalau `DANA_KAGET_URL` dikosongkan, web akan otomatis menampilkan teks
nominal biasa dari `GIFT_AMOUNT` sebagai cadangan.

## 3. Fitur yang sudah dibuatkan

- 🔒 Lock screen dengan segel lilin & password tanggal-bulan-tahun jadian (6 digit)
- 🌹 Hero animasi dengan nama Rizka
- 🖼️ Galeri 3 foto gaya polaroid
- 🎬 Video kenangan 15 detik (frame film, tombol suara)
- 💌 Surat cinta di atas "kertas perkamen" (gaya bahasa abang & sayang)
- ✉️ Amplop hadiah interaktif → tombol langsung ke link **DANA Kaget**
- 🌸 Kelopak bunga jatuh pelan di background + efek confetti saat amplop dibuka
- ♪ Musik latar (tinggal taruh file lagu, tombol otomatis muncul)
- 🔖 Favicon custom (segel "R") — lihat catatan di bawah
- 📱 Didesain mobile-first, responsif ke semua ukuran layar
- ♿ Menghormati preferensi "reduced motion" & fokus keyboard terlihat (aksesibilitas)

### Soal favicon (ikon kecil di tab browser)
Kalau pas tes di Live Server tab masih nunjukin logo lama: itu biasanya
**cache favicon dari browser**, bukan dari file project ini (browser suka
menyimpan favicon per-tab/per-localhost lama-lama). File `favicon.svg`
sudah ada di folder utama dan sudah dihubungkan di `index.html`. Coba:
- Hard refresh: **Ctrl+Shift+R** (Windows) / **Cmd+Shift+R** (Mac), atau
- Buka di tab **Incognito/Private**, atau
- Restart Live Server-nya

Kalau masih sama juga, biasanya beres sendiri setelah di-deploy ke domain
GitHub Pages yang baru (bukan localhost).

## 4. Saran fitur tambahan (opsional, belum dibuat)

- **Tombol "Balas lewat WhatsApp"** — paling gampang dibuat, tanpa backend:
  tombol yang buka chat WhatsApp ke nomormu dengan pesan otomatis
  ("Makasih ya bang atas websitenya 🤍"), pakai link `wa.me`.
- **Hitung mundur** menuju momen tertentu (misal countdown ke kencan berikutnya)
- **"Our story" timeline** — linimasa perjalanan kalian dari awal kenal
- **Mode gelap/terang** toggle
- **Video ucapan** tambahan (rekam video singkat ucapan langsung dari kamu)
- **Share ke story IG** — tombol untuk screenshot bagian tertentu

Bilang saja kalau salah satu ini (atau semuanya) mau ditambahkan, nanti aku bantu buatkan — nggak perlu bingung, tinggal pilih yang paling kamu suka.

## 5. Cara coba di komputer sendiri

Tidak perlu install apa-apa yang rumit. Cara termudah:
1. Buka folder ini di VS Code.
2. Install extension **Live Server** (oleh Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**.
4. Browser akan terbuka otomatis dan menampilkan websitenya.

## 6. Cara upload ke GitHub & online-kan (GitHub Pages, gratis)

```bash
# di dalam folder proyek ini
git init
git add .
git commit -m "Website ulang tahun untuk Rizka"

# buat repo baru dulu di github.com (bisa private atau public)
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Lalu di GitHub:
1. Buka repo → tab **Settings** → menu **Pages** (di sidebar kiri).
2. Bagian "Build and deployment" → Source pilih **Deploy from a branch**.
3. Branch pilih **main**, folder **/(root)** → klik **Save**.
4. Tunggu 1-2 menit, link website akan muncul di halaman yang sama,
   biasanya berbentuk: `https://USERNAME.github.io/NAMA-REPO/`

Kalau repo-nya **public**, siapa saja bisa membuka link itu (tapi tetap
terkunci password sampai dia tahu tanggalnya) — kalau mau lebih privat,
buat repo **private** lalu pakai GitHub Pages versi berbayar, atau
deploy lewat **Netlify**/**Vercel** (drag & drop folder, gratis, dan
support repo private).

## 7. Struktur folder

```
rizka-birthday/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── config.js      <- edit file ini untuk isi konten
│   └── script.js
└── assets/
    ├── photos/        <- taruh photo1.jpg, photo2.jpg, photo3.jpg
    ├── video/         <- taruh video.mp4
    └── audio/         <- (opsional) taruh song.mp3
```

Selamat mengucapkan, semoga Rizka suka! 🤍
