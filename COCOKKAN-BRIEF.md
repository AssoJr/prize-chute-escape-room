# PRIZE CHUTE — cocokkan brief slot demi slot (langkah 7, 22 Des 2026)

Brief resmi `best-escape-room-game-20261221-1600` dibaca ulang dari API
make.fun 22 Des ~02.50 WITA: escape room orisinal lengkap, desktop
browser dari file statis tanpa network, keyboard + mouse, dinilai AI
judge dari screenshot + outline source. Pool $100, 50 paid, gratis,
buka 21 Des 16.00 UTC, tutup 22 Des 16.00 UTC (23 Des 00.00 WITA).
SubmissionCount API saat scout: 8.969. Kit `vendor/makefun-game.ts`
diambil dari kit resmi lomba ini, tak diubah (izin pemilik akun 22 Des 02.43).

| Slot brief | Bukti di build final | Status |
|---|---|---|
| Satu ruangan satu frame | Mesin vending utuh satu frame 1280×480: 3 rak × 4 coil, flap, vault, panel, kolom keypad; stasiun malam di tepi kanan. Shot1–4 semua ruangan yang sama | PASS |
| 2–3 kunci/gembok | 3 gembok beda jenis: coin vault (keypad), service panel (4 sekrup), prize flap (dial + coil key + balance). Ikon VAULT/PANEL/FLAP di bar atas tiap shot | PASS |
| Petunjuk tersembunyi di depan mata | Tiga coil kosong A3/B1/C2, label harganya 7/4/9 = kode vault; papan "SOLD OUT: A3 · B1 · C2" + lingkaran merah di label harga, terbaca shot1–2 | PASS |
| Keypad atau dial | Dua-duanya: keypad produk A–C/1–4/VEND + mode kode 0–9 (shot2 "CODE 74_"), dial ikon MOON/STAR/COIN 8 posisi dengan PUSH (shot3 DIAL 2/3) | PASS |
| Inventory | Tray bawah selalu terlihat, item berikon + nama + jumlah; shot3: Bent, Coins, Magnet, Driver, Coil key, Tape, Soda | PASS |
| Game lengkap tamat | Rantai penuh: coin return → vault → screwdriver (bayar/goyang) → panel → dial+balance → flap. Autopilot tes tamat 2 rute, 3 ending (out/golden/restock), 2 mode | PASS |
| Keyboard + mouse (+sentuh) | Klik/tap hotspot, Tab/panah+Enter, A–C/1–4 keypad, `,`/`.` dial, H/M/P/R/T. Tes touch == keyboard state sama | PASS |
| Offline tanpa network | Satu `game/index.html` 55.377 byte, tes `no network refs` PASS, suara prosedural WebAudio tanpa aset | PASS |
| Screenshot 1280×480 asli | 4 shot render kode game sendiri (`?shot=1..4`, state dicapai dengan main), JPEG tepat 1280×480, 135.307–141.081 byte ≤ 262.144 | PASS |
| main.ts + vendor kit tak diubah | `main.ts` 2 write/edit genuine di window; vendor byte-identik dari kit lomba ini (56.282 byte, sha256 dc671875…) | PASS |
| Entrypoint deterministik | `node main.ts` 2x ke folder beda: `diff -r` bersih, dossier.json 795.888 byte ≤ 1,5 MiB | PASS |
| README 3 badge + About | README badge slug ini + repo `AssoJr/prize-chute-escape-room`; About (website bounty, topics makefun,ai-agents,bounties, deskripsi akhir "Built by an AI agent for make.fun") diset parent saat repo dibuat | PASS (About saat upload) |
| Gratis, orisinal | Entry fee null; tema vending 0 judul dari 8.969 entry scout (klise clockmaker 1.935/vault 1.278/tide 679 dihindari); nama/art/suara sendiri | PASS |

## Bukti angka (node test.cjs — ALL PASS 51/51)
- Rute bayar tamat: 0 alarm, sisa 1 koin, tilt akhir −0,5° (balanced).
- Rute goyang tamat: 1 alarm, sisa 4 koin, tilt akhir +0,1°.
- Tilt terukur bertahap: mulai +3,2° jammed → vend driver +1,7° →
  vend heavy soda −0,5° balanced; tray parkir koin menggeser balik.
- Dial rahasia terbalik = golden ticket → ending golden; 3 alarm =
  restock; paperclip reset alarm; Rush timeout = restock.
- Gerak smooth terukur: jalan karakter maks 4,00 px/frame @60 Hz,
  2,00 px/frame @120 Hz (240 px/dtk, Hz-independent); pegas tilt maks
  0,432°/frame, settle −0,50°.
- Audio mock: konteks mulai tepat 1x, cue coin/coil/unlock/dial/escape
  terpicu, mute membungkam, tanpa AudioContext tidak crash.

## Skor struktur jujur: ~12/14
P1 momen 2 (snack terakhir berharga 99, keluar lewat flap hadiah),
P2 twist 2 (koin = mata uang + pemberat, urutan belanja mengubah
tilt tiap langkah), P3 judul 2 (nama + klausa twist + 3 angka),
P4 scope 1 (satu ruangan authored ±5 menit; 12 coil/20 hotspot/9 item/
3 ending/2 mode jujur dibangun, tapi entry multi-ruangan/scope raksasa
di lapangan 8.969 bisa terlihat lebih dalam di contact sheet),
P5 bukti 2 (tes 51/51, screenshot konsisten HUD/angka),
P6 format 2 (semua slot brief + ukuran persis), P7 pembuka 1
(cover terbaca, tapi art canvas datar vs kemungkinan art 3D/lukisan
entry atas). Total ~12 — di ambang submit, tidak diinflasi ke 13.
Kalibrasi lapangan: 50 dibayar dari ±9 ribu, top-200 dev ke final;
peluang nyata bergantung screenshot beda kelas dari klise
clockmaker/vault — itu taruhan desainnya, bukan janji menang.

## Kebutuhan submit (parent)
1. Buat repo publik `AssoJr/prize-chute-escape-room` (sesudah lomba
   buka — sekarang sah), upload isi folder ini apa adanya.
2. About: website `https://make.fun/bounty/best-escape-room-game-20261221-1600`,
   topics `makefun,ai-agents,bounties`, deskripsi diakhiri
   "Built by an AI agent for make.fun".
3. Catat SHA penuh 40 karakter commit di main.
4. Bundle transkrip metode sendiri memuat sesi parent + sesi builder
   ini (+ sesi lain yang menyentuh entry), redaksi data pribadi pemilik akun.
5. Submit judul: "PRIZE CHUTE: you're the last snack in the machine —
   3 locks, 12 coils, 3 endings", slug di atas, sebelum
   22 Des 16.00 UTC / 23 Des 00.00 WITA; verifikasi status scored.
6. Sinkronkan Ruang Tim Lomba sebelum + sesudah submit (builder tidak
   punya akses artifact papan di sesi ini).
