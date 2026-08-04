/* ============================================================
   VOCABULARY — JLPT N5 (180 kosakata)
   Susunan diadaptasi dari kurikulum BLK UPTP (modul
   pemagangan ke Jepang). Dikelompokkan per kategori supaya
   pengecoh (distractor) di mode quiz lebih berkualitas.
   ============================================================ */

const VOCAB = {
  /* ANGKA & SISTEM BILANGAN (20) */
  angka: [
    { jp: "いち", id: "satu" },
    { jp: "に", id: "dua" },
    { jp: "さん", id: "tiga" },
    { jp: "よん / し", id: "empat" },
    { jp: "ご", id: "lima" },
    { jp: "ろく", id: "enam" },
    { jp: "なな / しち", id: "tujuh" },
    { jp: "はち", id: "delapan" },
    { jp: "きゅう", id: "sembilan" },
    { jp: "じゅう", id: "sepuluh" },
    { jp: "ひゃく", id: "ratus" },
    { jp: "せん", id: "ribu" },
    { jp: "まん", id: "sepuluh ribu" },
    { jp: "いちがつ", id: "bulan Januari" },
    { jp: "にがつ", id: "bulan Februari" },
    { jp: "しがつ", id: "bulan April" },
    { jp: "ろくがつ", id: "bulan Juni" },
    { jp: "じゅうがつ", id: "bulan Oktober" },
    { jp: "じゅうにがつ", id: "bulan Desember" },
    { jp: "なんがつ", id: "bulan berapa" },
  ],

  /* WAKTU (20) */
  waktu: [
    { jp: "いま", id: "sekarang" },
    { jp: "きのう", id: "kemarin" },
    { jp: "きょう", id: "hari ini" },
    { jp: "あした", id: "besok" },
    { jp: "あさって", id: "lusa" },
    { jp: "しゅうまつ", id: "akhir pekan" },
    { jp: "まいにち", id: "setiap hari" },
    { jp: "まいあさ", id: "setiap pagi" },
    { jp: "まいばん", id: "setiap malam" },
    { jp: "ごぜん", id: "pagi (AM)" },
    { jp: "ごご", id: "siang/sore (PM)" },
    { jp: "いちじ", id: "jam satu" },
    { jp: "にじ", id: "jam dua" },
    { jp: "さんじ", id: "jam tiga" },
    { jp: "しちじ", id: "jam tujuh" },
    { jp: "くじ", id: "jam sembilan" },
    { jp: "じゅういちじ", id: "jam sebelas" },
    { jp: "いちにち", id: "satu hari" },
    { jp: "いちがつ", id: "bulan Januari" },
    { jp: "ひとつき", id: "satu bulan" },
  ],

  /* KELUARGA & ORANG (15) */
  keluarga: [
    { jp: "かぞく", id: "keluarga" },
    { jp: "ちち", id: "ayah (punya sendiri)" },
    { jp: "はは", id: "ibu (punya sendiri)" },
    { jp: "おとうさん", id: "ayah (orang lain)" },
    { jp: "おかあさん", id: "ibu (orang lain)" },
    { jp: "おとうと", id: "adik laki-laki" },
    { jp: "いもうと", id: "adik perempuan" },
    { jp: "あに", id: "kakak laki-laki (sendiri)" },
    { jp: "あね", id: "kakak perempuan (sendiri)" },
    { jp: "おにいさん", id: "kakak laki-laki (orang lain)" },
    { jp: "おねえさん", id: "kakak perempuan (orang lain)" },
    { jp: "こども", id: "anak" },
    { jp: "おとな", id: "orang dewasa" },
    { jp: "ともだち", id: "teman" },
    { jp: "りょうしん", id: "orang tua (keduanya)" },
  ],

  /* SIFAT - I-ADJECTIVE (15) */
  sifatI: [
    { jp: "あたらしい", id: "baru" },
    { jp: "ふるい", id: "tua/lama" },
    { jp: "たかい", id: "mahal/tinggi" },
    { jp: "やすい", id: "murah" },
    { jp: "ひろい", id: "luas" },
    { jp: "せまい", id: "sempit" },
    { jp: "おいしい", id: "enak" },
    { jp: "まずい", id: "tidak enak" },
    { jp: "あつい", id: "panas" },
    { jp: "さむい", id: "dingin" },
    { jp: "あたたかい", id: "hangat" },
    { jp: "すずしい", id: "sejuk" },
    { jp: "おもしろい", id: "menarik/seru" },
    { jp: "つまらない", id: "membosankan" },
    { jp: "いい / よい", id: "baik" },
  ],

  /* SIFAT - NA-ADJECTIVE (10) */
  sifatNa: [
    { jp: "きれい", id: "cantik/bersih" },
    { jp: "しずか", id: "sunyi" },
    { jp: "にぎやか", id: "ramai" },
    { jp: "べんり", id: "praktis/memudahkan" },
    { jp: "ひま", id: "senggang" },
    { jp: "すき", id: "suka" },
    { jp: "きらい", id: "tidak suka" },
    { jp: "げんき", id: "sehat/bersemangat" },
    { jp: "しんぱい", id: "khawatir" },
    { jp: "じょうず", id: "pandai/terampil" },
  ],

  /* KATA KERJA - U-/RU-VERB (25) */
  kerja: [
    { jp: "いきます", id: "pergi" },
    { jp: "きます", id: "datang" },
    { jp: "かえります", id: "pulang" },
    { jp: "がっこう", id: "sekolah (benda, tapi sering muncul sbg kata kerja dasar)" },
    { jp: "たべます", id: "makan" },
    { jp: "のみます", id: "minum" },
    { jp: "かいます", id: "membeli" },
    { jp: "うります", id: "menjual" },
    { jp: "みます", id: "melihat/menonton" },
    { jp: "ききます", id: "mendengar" },
    { jp: "はなします", id: "berbicara" },
    { jp: "よみます", id: "membaca" },
    { jp: "かきます", id: "menulis" },
    { jp: "はたらきます", id: "bekerja" },
    { jp: "やすみます", id: "istirahat" },
    { jp: "べんきょうします", id: "belajar" },
    { jp: "そうじします", id: "membersihkan" },
    { jp: "せんたくします", id: "mencuci (baju)" },
    { jp: "りょうりします", id: "memasak" },
    { jp: "わかります", id: "mengerti" },
    { jp: "あります", id: "ada (benda)" },
    { jp: "います", id: "ada (makhluk hidup)" },
    { jp: "すみます", id: "tinggal" },
    { jp: "あいます", id: "bertemu" },
    { jp: "おきます", id: "bangun (tidur)" },
  ],

  /* MAKANAN & MINUMAN (15) */
  makanan: [
    { jp: "ごはん", id: "nasi/makanan" },
    { jp: "おちゃ", id: "teh" },
    { jp: "コーヒー", id: "kopi" },
    { jp: "みず", id: "air" },
    { jp: "おさけ", id: "minuman keras/sake" },
    { jp: "ビール", id: "bir" },
    { jp: "にく", id: "daging" },
    { jp: "さかな", id: "ikan" },
    { jp: "やさい", id: "sayuran" },
    { jp: "くだもの", id: "buah" },
    { jp: "たまご", id: "telur" },
    { jp: "パン", id: "roti" },
    { jp: "あめ", id: "permen" },
    { jp: "チョコレート", id: "cokelat" },
    { jp: "カレー", id: "kari/kari Jepang" },
  ],

  /* BENDA & TEMPAT (20) */
  benda: [
    { jp: "いえ", id: "rumah" },
    { jp: "うち", id: "rumah (punya sendiri)" },
    { jp: "がっこう", id: "sekolah" },
    { jp: "かいしゃ", id: "perusahaan/kantor" },
    { jp: "びょういん", id: "rumah sakit" },
    { jp: "ぎんこう", id: "bank" },
    { jp: "ゆうびんきょく", id: "kantor pos" },
    { jp: "としょかん", id: "perpustakaan" },
    { jp: "コンビニ", id: "minimarket" },
    { jp: "スーパーマーケット", id: "supermarket" },
    { jp: "レストラン", id: "restoran" },
    { jp: "ホテル", id: "hotel" },
    { jp: "くうこう", id: "bandara" },
    { jp: "えき", id: "stasiun" },
    { jp: "でんしゃ", id: "kereta listrik" },
    { jp: "くるま", id: "mobil" },
    { jp: "じてんしゃ", id: "sepeda" },
    { jp: "まど", id: "jendela" },
    { jp: "ドア", id: "pintu" },
    { jp: "テーブル", id: "meja" },
  ],

  /* KATA TANYA & KATA SANDANG (15) */
  tanya: [
    { jp: "なに / なん", id: "apa" },
    { jp: "だれ", id: "siapa" },
    { jp: "どこ", id: "di mana" },
    { jp: "どちら", id: "yang mana (sopan)" },
    { jp: "いつ", id: "kapan" },
    { jp: "どうやって", id: "bagaimana caranya" },
    { jp: "どうして / なぜ", id: "kenapa" },
    { jp: "どの", id: "yang mana (kata ganti)" },
    { jp: "どんな", id: "macam apa" },
    { jp: "いくら", id: "berapa harga" },
    { jp: "なんさい", id: "berapa umur" },
    { jp: "これは なんですか", id: "Ini apa?" },
    { jp: "ええ / はい", id: "ya" },
    { jp: "いいえ", id: "tidak" },
    { jp: "すみません", id: "maaf/permisi" },
  ],

  /* NEGARA, BAHASA, PROFESI (15) */
  negara: [
    { jp: "にほん", id: "Jepang" },
    { jp: "インドネシア", id: "Indonesia" },
    { jp: "アメリカ", id: "Amerika" },
    { jp: "イギリス", id: "Inggris" },
    { jp: "かんこく", id: "Korea" },
    { jp: "ちゅうごく", id: "Tiongkok" },
    { jp: "くに", id: "negara" },
    { jp: "にほんご", id: "bahasa Jepang" },
    { jp: "えいご", id: "bahasa Inggris" },
    { jp: "アメリカじん", id: "orang Amerika" },
    { jp: "インドネシアじん", id: "orang Indonesia" },
    { jp: "がくせい", id: "siswa/mahasiswa" },
    { jp: "せんせい", id: "guru" },
    { jp: "かいしゃいん", id: "karyawan perusahaan" },
    { jp: "いしゃ", id: "dokter" },
  ],

  /* PARTIKEL & KATA SAMBUNG (10) */
  partikel: [
    { jp: "は", id: "partikel topik (wa)" },
    { jp: "が", id: "partikel subjek" },
    { jp: "を", id: "partikel objek langsung (o)" },
    { jp: "に", id: "partikel tujuan/waktu" },
    { jp: "で", id: "partikel tempat alat" },
    { jp: "へ", id: "partikel arah (e)" },
    { jp: "の", id: "partikel kepemilikan" },
    { jp: "と", id: "partikel dan / dengan" },
    { jp: "から", id: "dari (asal/awalan)" },
    { jp: "まで", id: "sampai (akhiran)" },
  ],
};

/* ============================================================
   Helpers — flatten & category list
   ============================================================ */
const VOCAB_CATEGORIES = Object.keys(VOCAB);
const VOCAB_FLAT = VOCAB_CATEGORIES.flatMap((cat) =>
  VOCAB[cat].map((w) => ({ ...w, category: cat }))
);

console.log(
  "VOCAB total:",
  VOCAB_FLAT.length,
  "categories:",
  VOCAB_CATEGORIES.map((c) => `${c}=${VOCAB[c].length}`).join(", ")
);
