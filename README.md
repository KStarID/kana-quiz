# Kana Quiz — Belajar Bahasa Jepang 🇯🇵

Website quiz interaktif untuk belajar **Pola Kalimat N5**, **Kosakata Kanji N5**, dan **Kosakata JLPT N5**. Dibuat dengan HTML, CSS, dan JavaScript vanilla — **100% offline-capable**, tanpa framework, tanpa build tools.

🔗 **Live Demo**: [https://kstarid.github.io/kana-quiz/](https://kstarid.github.io/kana-quiz/)

---

## ✨ Fitur

### 📝 3 Mode Quiz

| Mode | Isi | Format | Jumlah |
|---|---|---|---:|
| **POLA KALIMAT** | Partikel, kata kerja, bentuk dasar N5 | Multiple choice A/B/C/D | 300 |
| **KOSAKATA KANJI** | Contoh kata ber-kanji dari flashcards Kanji N5 (24 bagian, ~30 kata/bagian) | Multiple choice arti (4 opsi) | 715 |
| **KOSAKATA** | Vocabulary JLPT N5 | Multiple choice terjemahan (4 opsi) | 180 |

### 🎯 Fitur Tambahan
- **Dark mode** (toggle light/dark, tersimpan di localStorage)
- **Filter kategori** untuk Kanji & Kosakata (fokus 1 kategori)
- **Auto-shuffle deck** setiap selesai
- **Real-time stats**: Streak, Benar, Salah, Total
- **Keyboard shortcuts**: `Enter` untuk submit, `→` untuk skip, `A/B/C/D` untuk jawab cepat
- **Responsive design** — bisa diakses dari HP/tablet/desktop
- **Offline-ready** — bisa disimpan sebagai PWA atau dibuka via `file://`

---

## 📚 Data Pembelajaran

### 🧩 Pola Kalimat N5 (300 soal)
- **partikel**: は, が, を, に, で, へ, と, の
- **kata kerja**: pilih verb yang cocok dengan objek/konteks
- **bentuk**: ます/ました/ません/ましょう, sifat い/な dasar

### 🈁 Kosakata Kanji N5 (715 kata)
- Diekstrak dari `Kanji_N5_Flashcards.pdf`
- Dibagi 24 bagian (~30 kata per bagian) untuk memudahkan belajar bertahap
- Format soal: tampil kata kanji + furigana, pilih arti Indonesia
- Contoh: `一つ【ひとつ】 → satu buah`, `新聞【しんぶん】 → koran`

### 📖 Kosakata N5 (180 kata — 11 kategori)
- angka (20), waktu (20), keluarga (15)
- sifat i-adjective (15), sifat na-adjective (10)
- kata kerja (25), makanan (15), benda (20)
- kata tanya (15), negara & profesi (15), partikel (10)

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
- `vocab.js` (12KB) — 180 kosakata
- `kanji.js` — 715 kosakata kanji dari flashcards
- `patterns.js` — 300 pola kalimat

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
