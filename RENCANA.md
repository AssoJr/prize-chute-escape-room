# PRIZE CHUTE — langkah 1–3 alur pemilik akun (22 Des 2026)

## Langkah 1 — brief ditulis ulang (dari API make.fun, 22 Des ~02.50 WITA)
- Lomba: `best-escape-room-game-20261221-1600` "Make the best escape room
  game", buka 21 Des 16.00 UTC, tutup 22 Des 16.00 UTC = 23 Des 00.00 WITA.
  Pool $100, 50 peringkat dibayar, entry fee null (gratis). Kuota akun:
  6/hari, belum ada entry. SubmissionCount API 8.969 saat dicek.
- Artefak: game escape room orisinal lengkap, jalan offline di desktop
  browser dari file statis, keyboard + mouse. Dinilai AI judge dua-dua
  dari screenshot (contact sheet) + outline source; bukan main langsung.
- Slot wajib terlihat di screenshot: **satu ruangan satu frame, 2–3 kunci/
  gembok, satu petunjuk tersembunyi di depan mata, keypad atau dial,
  inventory barang yang ditemukan.**
- Deliverables: repo GitHub publik milik sendiri dibuat sesudah lomba
  buka, lisensi OSI, `main.ts` Node 22 di root, `vendor/makefun-game.ts`
  dari kit tak diubah (pemilik akun setujui kit untuk lomba ini 22 Des 02.43),
  `game/index.html` + semua file di bawah `game/`, 3–4 screenshot render
  asli, transkrip sesi pembangun.
- Gate (resolution API): main.ts menulis game/ + screenshots/ +
  dossier.json ke /output, dua run byte sama; game ≤993 file & 48 MiB,
  index.html ≤1 MiB, tanpa network; screenshot 3–4, ≤256 KiB,
  1280×480; dossier ≤1,5 MiB. Top-200 dev masuk final; 50 dibayar.

## Langkah 2 — tiga kesalahan lama yang dihindari
1. **Scope mini / generik tenggelam** (Fishing 12 vs 96 spesies, Tactics,
   Card Game art emoji): ruangan ini satu frame sesuai brief, jadi
   kedalaman dipindah ke sistem yang terlihat: 12 produk bercoil yang
   bisa divend/di-examine, 3 gembok beda jenis, tilt/balance, alarm,
   8 item, 3 ending, 2 mode — semua dibangun + dites, bukan angka judul.
2. **Klise twist ramai dipakai saingan** (Spot: tide dipakai finalis
   lain): scout judul 8.969 entry — clockmaker 1.935, vault 1.278,
   observatory 685, tide 679, ninth/bell 578/624, keeper 505,
   conservatory 423, cartographer 389, lighthouse 210, lantern 192.
   Semua tema itu dilarang di entry ini. "Vending" = 0 judul,
   "snack" = 1, "prize" = 0. Mesin vending adalah celahnya.
3. **Bentuk artefak meleset dari brief** (Subject Line, Redactor):
   slot brief dicek satu-satu di COCOKKAN-BRIEF.md sebelum submit;
   screenshot pertama wajib terbaca 3 detik: ruangan, 3 gembok,
   keypad, inventory, petunjuk harga — tanpa membuka README.
   Skor struktur dinilai dari screenshot final, tidak diinflasi
   (Cold Email 12→7, Card Game 13→8).

## Langkah 3 — rencana + kalimat rasa + cabang
- Cabang: E puzzle/escape (fixed room) + sentuhan H (sumber daya
  koin/berat). Rumus: verb *vend & ambil* + twist *koin adalah
  pemberat* + constraint *tilt mesin + alarm* + loop hadiah *tiap
  gembok membuka alat/rute baru di ruangan yang sama*.
- Rasa (MDA+GFI): "aku snack terakhir di mesin yang menyala di stasiun
  kosong; setiap koin yang kubelanjakan membuat mesin miring, dan
  pintu keluar hanya mau membuka kalau mesin seimbang."
- Momen khas (P1): karakter wind-up kecil berdiri di rak tengah di
  antara 12 produk raksasa, mesin miring beberapa derajat, flap hadiah
  di bawah bercahaya — keluar lewat lubang hadiah, bukan pintu.
- Twist mengubah keputusan (P2): koin = mata uang SEKALIGUS pemberat.
  Membeli screwdriver mengurangi berat kiri; mengambil kaleng soda
  berat menambah tilt; flap gembok-3 hanya membuka saat tilt di zona
  hijau. Urutan belanja/ambil mengubah keadaan tiap langkah.
  Rute alternatif: goyang mesin (gratis, alarm +1, tilt melonjak)
  vs bayar koin (aman, tilt turun).
- Tiga gembok beda jenis: (1) coin vault keypad kode dari label harga
  coil kosong — petunjuk di depan mata; (2) panel servis 4 sekrup
  dibuka screwdriver hasil vend; (3) dial putar flap hadiah dengan
  urutan ikon dari stiker di dalam panel + syarat tilt seimbang.
- Paling rawan gagal: screenshot ramai/tidak terbaca (mitigasi: label
  besar, satu aksen warna per sistem, HUD atas satu baris tujuan);
  rantai puzzle macet (mitigasi: hint 3 tingkat, autopilot tes tamat
  dua rute, tidak ada item bisa hilang); tilt terasa hukuman acak
  (mitigasi: meter selalu terlihat, angka berat tiap item tertulis).

## Referensi desain (dibuat sebelum build; bukan screenshot)
- Palet terkunci: krem kertas #f6ead2, merah tomat mesin #d64533,
  teal dalam #14555a, mustard #e9a13b, tinta #22303a. Malam stasiun
  biru-ungu gelap di tepi frame supaya mesin menyala jadi fokus.
- Komposisi 1280×480: bar tujuan atas 44px; mesin kiri-tengah
  ±880px (kaca, 3 rak × 4 coil, flap bawah, vault + panel servis);
  kolom kanan mesin ±300px (display, keypad produk/kode, meter tilt,
  3 ikon gembok); tray inventory bawah 64px selalu terlihat.
- Karakter: wind-up toy kecil ±54px, syal mustard, kunci putar di
  punggung berputar saat jalan; jalan ke hotspot yang diklik.
- Produk: 12 paket/kaleng besar berlabel nama + harga + kode A1–C4,
  warna beda tiap produk, coil spiral di depannya.
- Celah yang dijaga: label harga coil kosong (petunjuk kode) harus
  terbaca di screenshot; gembok jangan tertutup HUD; flap + cahaya
  keluar jadi titik mata kedua sesudah karakter.

## Gerbang Nendang (sebelum build)
1. Judul 5 detik: "PRIZE CHUTE: you're the last snack in the machine —
   3 locks, 12 coils, 3 endings" — twist + 3 angka. PASS rencana.
2. Paritas scope: judul saingan kuat memuat 9 puzzle/12 item/26
   hotspot/3 ending (BLINK) — target kita 12 produk, 20 hotspot,
   8 item, 3 gembok, 3 ending, 2 mode, 8 feat. Setara, jujur dibangun.
3. Twist mengubah keputusan: koin=pemberat, urutan belanja = tilt.
4. Bukti angka: autopilot tamat 2 rute + ending lain, tes audio mock,
   screenshot asli 1280×480, tilt terukur.
5. Kalibrasi: 8.969 submission, 50 dibayar, top-200 dev ke final —
   peluang realistis hanya bila screenshot beda kelas dari klise
   clockmaker/vault; itu taruhan desain ini, bukan janji.
