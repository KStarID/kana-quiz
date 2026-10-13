# Kana Quiz — Belajar Bahasa Jepang 🇯🇵

Website quiz interaktif untuk belajar **Pola Kalimat N5**, **Kosakata Kanji N5**, dan **Kosakata JLPT N5**. Dibuat dengan HTML, CSS, dan JavaScript vanilla — **100% offline-capable**, tanpa framework, tanpa build tools.

🔗 **Live Demo**: [https://kstarid.github.io/kana-quiz/](https://kstarid.github.io/kana-quiz/)

---

## ✨ Fitur

### 📝 3 Mode Quiz

| Mode | Isi | Format | Jumlah |
|---|---|---|---:|
| **POLA KALIMAT** | 96 Pola Tata Bahasa Inti N5 (Partikel, -Te, Keberadaan, Ajakan, Konjugasi, Kemampuan) + Penjelasan | Multiple choice A/B/C/D | 96 |
| **KOSAKATA KANJI** | Contoh kata ber-kanji dari flashcards Kanji N5 (24 bagian, ~30 kata/bagian) | Multiple choice arti (4 opsi) | 715 |
| **KOSAKATA** | Kosakata Terpilih JLPT N5 (100% Bahasa Indonesia, 11 kategori) | Multiple choice terjemahan (4 opsi) | 252 |

### 🎯 Fitur Tambahan
- **Penjelasan Gramatikal Real-time** — pada mode Pola Kalimat, muncul catatan penjelasan tata bahasa saat menjawab (benar maupun salah)
- **Progress Tracking Reaktif** — badge ✓ hijau untuk kategori yang sudah dikuasai (≥80% benar dari min. 10 soal) yang ter-update seketika
- **Opsi Teracak (A/B/C/D)** — posisi pilihan ganda diacak dinamis pada setiap giliran
- **Dark mode** (toggle light/dark, tersimpan di localStorage)
- **Filter kategori** untuk Pola Kalimat, Kanji, dan Kosakata
- **Auto-shuffle deck** setiap selesai
- **Real-time stats**: Streak, Benar, Salah, Total
- **Keyboard shortcuts**: `Enter` untuk submit, `→` untuk skip, `A/B/C/D` untuk jawab cepat
- **Responsive design** — bisa diakses dari HP/tablet/desktop
- **Offline-ready** — bisa disimpan sebagai PWA atau dibuka via `file://`

---

## 📚 Data Pembelajaran

### 🧩 Pola Kalimat N5 (96 soal & 6 kategori)
- **Partikel**: は, が, を, に, で, へ, と, の, から, まで, も, や, だけ, しか
- **Keberadaan & Permintaan**: 〜があります, 〜がいます, 〜をください, 〜いかがですか
- **Bentuk -Te**: 〜てください, 〜てもいいです, 〜てはいけません, 〜ています, 〜てから, 〜てしまいます, 〜ておきます, 〜てもらいます/くれます
- **Keinginan & Ajakan**: 〜たいです, 〜たくないです, 〜ほしいです, 〜ませんか, 〜ましょう, 〜ましょうか, 〜に行きます
- **Bentuk -Nai & Lampau**: 〜ないでください, 〜なければなりません, 〜なくてもいいです, 〜ませんでした, konjugasi sifat -i & -na
- **Kemampuan & Alasan**: 〜ことができます, 〜たことがあります, 〜まえに, 〜あとで, 〜たり〜たり, 〜とおもいます, 〜から/ので, 〜より/のほうが

### 🈁 Kosakata Kanji N5 (715 kata)
- Diekstrak dari `Kanji_N5_Flashcards.pdf`
- Dibagi 24 bagian (~30 kata per bagian) untuk memudahkan belajar bertahap
- Format soal: tampil kata kanji + furigana, pilih arti Indonesia
- Contoh: `一つ【ひとつ】 → satu buah`, `新聞【しんぶん】 → koran`

### 📖 Kosakata N5 (252 kata — 11 kategori 100% Bahasa Indonesia)
- angka (25), waktu (25), keluarga (18), sifat -i (26), sifat -na (15)
- kata kerja (40), makanan (20), benda (33), tempat (24), kata tanya (12), profesi & negara (14)

---

## 🚀 Cara Pakai

### 1️⃣ **Online (Rekomendasi)**
Buka langsung: **[https://kstarid.github.io/kana-quiz/](https://kstarid.github.io/kana-quiz/)**

**Akses dari HP:**
- Buka link di atas dari browser HP (Chrome/Safari/Firefox)
- Bookmark (⭐) untuk akses cepat
- **Add to Home Screen** untuk shortcut seperti app native

### 2️⃣ **Offline (Download)**
```bash
git clone https://github.com/KStarID/kana-quiz.git
cd kana-quiz
# Buka index.html dengan browser
```

Atau download ZIP dari GitHub → Extract → Double-click `index.html`

---

## 🛠️ Tech Stack

- **HTML5** — struktur & markup
- **CSS3** — styling dengan CSS Variables untuk dark mode
- **JavaScript (Vanilla)** — logic quiz, SRS, state management
- **GitHub Pages** — hosting gratis

**No dependencies, no build tools, no npm** — hanya 3 file:
- `index.html` — UI & logic
- `vocab.js` — 252 kosakata N5 terpilih (11 kategori)
- `kanji.js` — 715 kosakata kanji dari flashcards (24 bagian)
- `patterns.js` — 96 pola kalimat & tata bahasa N5 + catatan penjelasan (6 kategori)

---

## 📖 Cara Belajar (Roadmap JLPT N5)

### Minggu 1-4: Pola Kalimat + Kanji Dasar
- [ ] Hafal pola partikel dasar: は/が/を/に/で/へ/と/の
- [ ] Mulai Kanji 25/minggu (target: 100 kanji dalam 4 minggu)
- [ ] Latihan kosakata 15-20 kata/hari

### Minggu 5-8: Grammar + Vocabulary
- [ ] Textbook: Genki I (Lesson 1-6) atau Tae Kim's Guide
- [ ] Kosakata: 800-1000 kata (gunakan quiz + Anki)
- [ ] Grammar: partikel は/が/を/に/で, bentuk ます/て/た

### Minggu 9-12: Listening & Reading
- [ ] NHK Easy News (15 min/hari)
- [ ] JapanesePod101 podcast (Beginner)
- [ ] Satori Reader (graded reading)

### Minggu 13-24: Mock Test & Review
- [ ] JLPT N5 past papers (gratis dari jlpt.jp)
- [ ] Review weak points
- [ ] Target: JLPT N5 passing score (80/180)

---

## 🎨 Screenshots

### Mode Pola Kalimat
![Pola Kalimat Mode](https://via.placeholder.com/800x400?text=Pola+Kalimat+Mode)

### Mode Kanji (Multiple Choice)
![Kanji Mode](https://via.placeholder.com/800x400?text=Kanji+Mode)

### Dark Mode
![Dark Mode](https://via.placeholder.com/800x400?text=Dark+Mode)

---

## 🤝 Kontribusi

Kontribusi terbuka! Bisa tambahkan:
- [ ] Grammar quiz (partikel, bentuk verb)
- [ ] Reading quiz (cara baca ON-yomi/KUN-yomi)
- [ ] Listening mode (text-to-speech)
- [ ] Spaced Repetition System (SRS) tracking

Fork repo ini dan submit PR!

---

## 📝 License

MIT License — bebas digunakan, dimodifikasi, dan didistribusikan.

---

## 🙏 Credits

- **Kanji data**: Adapted from JLPT N5 official list
- **Vocabulary**: Curated from JLPT N5 textbooks & frequency lists
- **Design inspiration**: [RealKana.com](https://realkana.com)

---

**Made with ❤️ for Japanese learners**  
頑張ってください！🇯🇵
