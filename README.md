# Kana Quiz — Belajar Bahasa Jepang 🇯🇵

Website quiz interaktif untuk belajar **Kosakata Kanji N5** dan **Kosakata JLPT N5**. Dibuat dengan HTML, CSS, dan JavaScript vanilla — **100% offline-capable**, tanpa framework, tanpa build tools.

🔗 **Live Demo**: [https://kstarid.github.io/kana-quiz/](https://kstarid.github.io/kana-quiz/)

---

## ✨ Fitur

### 📝 2 Mode Quiz

| Mode | Isi | Format | Jumlah |
|---|---|---|---:|
| **KOSAKATA KANJI** | Contoh kata ber-kanji dari flashcards Kanji N5 (24 bagian, ~30 kata/bagian) | Multiple choice arti (4 opsi) | 715 |
| **KOSAKATA** | Kosakata Keseharian (20 bagian × 30 kata sehari-hari) | Multiple choice terjemahan (4 opsi) | 600 |

### 🎯 Fitur Tambahan
- **Progress Tracking Reaktif** — badge ✓ hijau untuk kategori yang sudah dikuasai (≥80% benar dari min. 10 soal) yang ter-update seketika
- **Dark mode** (toggle light/dark, tersimpan di localStorage)
- **Filter kategori** untuk Kanji dan Kosakata
- **Auto-shuffle deck** setiap selesai
- **Real-time stats**: Streak, Benar, Salah, Total
- **Keyboard shortcuts**: `Enter` untuk submit, `→` untuk skip, `A/B/C/D` untuk jawab cepat
- **Responsive design** — bisa diakses dari HP/tablet/desktop
- **Offline-ready** — bisa disimpan sebagai PWA atau dibuka via `file://`

---

## 📚 Data Pembelajaran

### 🈁 Kosakata Kanji N5 (715 kata)
- Diekstrak dari `Kanji_N5_Flashcards.pdf`
- Dibagi 24 bagian (~30 kata per bagian) untuk memudahkan belajar bertahap
- Format soal: tampil kata kanji + furigana, pilih arti Indonesia
- Contoh: `一つ【ひとつ】 → satu buah`, `新聞【しんぶん】 → koran`

### 📖 Kosakata Keseharian (600 kata — 20 bagian)
- **20 bagian** × 30 kosakata yang sering digunakan sehari-hari
- Bagian 1: Kata kerja sehari-hari dasar (おきる, ねる, たべる, のむ, いく, くる...)
- Bagian 2: Aktivitas harian (あらう, そうじする, りょうりする, きる, あびる...)
- Bagian 3: Kata sifat kondisi & perasaan (うれしい, かなしい, たのしい, おいしい...)
- Bagian 4: Waktu & frekuensi (いま, きょう, きのう, あした, まいにち, いつも...)
- Bagian 5: Tempat & lokasi (うち, がっこう, みせ, レストラン, えき...)
- Bagian 6: Benda di rumah (つくえ, いす, ベッド, でんき, テレビ...)
- Bagian 7: Benda pribadi (かばん, さいふ, けいたい, めがね, ふく...)
- Bagian 8: Makanan & minuman (ごはん, パン, にく, さかな, みず, おちゃ...)
- Bagian 9: Alat tulis & kantor (ペン, えんぴつ, ノート, ほん, パソコン...)
- Bagian 10: Transportasi (くるま, バス, でんしゃ, ひこうき, きっぷ...)
- Bagian 11: Orang & hubungan (かぞく, ともだち, せんせい, せんぱい...)
- Bagian 12: Pekerjaan & profesi (しごと, いしゃ, エンジニア, せんせい...)
- Bagian 13: Angka & hitungan (いち, に, さん, なんにん, いくら, たくさん...)
- Bagian 14: Cuaca & alam (てんき, あめ, ゆき, たいよう, つき...)
- Bagian 15: Kesehatan & tubuh (からだ, あたま, め, けんこう, びょうき...)
- Bagian 16: Hobi & hiburan (しゅみ, スポーツ, おんがく, えいが, ゲーム...)
- Bagian 17: Teknologi & internet (インターネット, メール, アプリ, SNS...)
- Bagian 18: Uang & belanja (おかね, クレジットカード, かかく, セール...)
- Bagian 19: Ekspresi & emosi (きもち, しあわせ, おこる, つかれる...)
- Bagian 20: Kata sambung & partikel (は, が, を, に, で, と, から, まで...)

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
- `vocab.js` — 600 kosakata keseharian (20 bagian)
- `kanji.js` — 715 kosakata kanji dari flashcards (24 bagian)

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
