# Kana Quiz — Belajar Bahasa Jepang 🇯🇵

Website quiz interaktif untuk belajar **Hiragana**, **Katakana**, **Kanji N5**, dan **Kosakata JLPT N5**. Dibuat dengan HTML, CSS, dan JavaScript vanilla — **100% offline-capable**, tanpa framework, tanpa build tools.

🔗 **Live Demo**: [https://kstarid.github.io/kana-quiz/](https://kstarid.github.io/kana-quiz/)

---

## ✨ Fitur

### 📝 4 Mode Quiz

| Mode | Isi | Format | Jumlah |
|---|---|---|---:|
| **HIRAGANA** | Karakter dasar + dakuten + handakuten + combo | Ketik romaji | 104 |
| **KATAKANA** | Karakter dasar + dakuten + handakuten + combo | Ketik romaji | 104 |
| **KANJI** | Kanji JLPT N5 wajib | Multiple choice arti (4 opsi) | 100 |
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

### 🔤 Hiragana & Katakana (104 × 2 = 208 karakter)
- 46 karakter dasar (a i u e o, ka ki ku...)
- 20 dakuten (ga gi gu, za ji zu, da...)
- 5 handakuten (pa pi pu pe po)
- 33 combo yōon (kya kyu kyo, sha shu sho...)

### 🈁 Kanji N5 (100 kanji — 7 kategori)
- **numbers** (20): 一二三四五六七八九十百千万円年月日時分半
- **days** (7): 火水木金土天気
- **people** (12): 人男女子父母友先生学校名
- **places** (15): 国山川田町村上下中外左右前後間
- **verbs** (15): 見聞行来食飲読書話立休出入買売
- **adjectives** (15): 大小高安長短多少新古白黒赤青色
- **misc** (16): 本車電語文手足目耳口力門店駅道花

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
- `index.html` (32KB) — UI & logic
- `vocab.js` (12KB) — 180 kosakata
- `kanji.js` (12KB) — 100 kanji

---

## 📖 Cara Belajar (Roadmap JLPT N5)

### Minggu 1-4: Kana + Kanji Dasar
- [ ] Hafal Hiragana (104 karakter) via quiz
- [ ] Hafal Katakana (104 karakter) via quiz
- [ ] Mulai Kanji 25/minggu (target: 100 kanji dalam 4 minggu)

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

### Mode Hiragana (Ketik Romaji)
![Hiragana Mode](https://via.placeholder.com/800x400?text=Hiragana+Mode)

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
