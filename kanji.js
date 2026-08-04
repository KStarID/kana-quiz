/* ============================================================
   KANJI — JLPT N5 (100 kanji wajib)
   Format: { kanji, meanings[], readings: {on, kun} }
   Organized by theme for better SRS grouping
   ============================================================ */

const KANJI = {
  /* ANGKA & WAKTU (20) */
  numbers: [
    { kanji: "一", meanings: ["satu"], readings: { on: "イチ", kun: "ひと" } },
    { kanji: "二", meanings: ["dua"], readings: { on: "ニ", kun: "ふた" } },
    { kanji: "三", meanings: ["tiga"], readings: { on: "サン", kun: "みっ" } },
    { kanji: "四", meanings: ["empat"], readings: { on: "シ", kun: "よん" } },
    { kanji: "五", meanings: ["lima"], readings: { on: "ゴ", kun: "いつ" } },
    { kanji: "六", meanings: ["enam"], readings: { on: "ロク", kun: "むっ" } },
    { kanji: "七", meanings: ["tujuh"], readings: { on: "シチ", kun: "なな" } },
    { kanji: "八", meanings: ["delapan"], readings: { on: "ハチ", kun: "やっ" } },
    { kanji: "九", meanings: ["sembilan"], readings: { on: "キュウ", kun: "ここの" } },
    { kanji: "十", meanings: ["sepuluh"], readings: { on: "ジュウ", kun: "とお" } },
    { kanji: "百", meanings: ["ratus"], readings: { on: "ヒャク", kun: "" } },
    { kanji: "千", meanings: ["ribu"], readings: { on: "セン", kun: "ち" } },
    { kanji: "万", meanings: ["sepuluh ribu"], readings: { on: "マン", kun: "" } },
    { kanji: "円", meanings: ["yen", "lingkaran"], readings: { on: "エン", kun: "まる" } },
    { kanji: "年", meanings: ["tahun"], readings: { on: "ネン", kun: "とし" } },
    { kanji: "月", meanings: ["bulan", "tsuki"], readings: { on: "ゲツ", kun: "つき" } },
    { kanji: "日", meanings: ["hari", "matahari"], readings: { on: "ニチ", kun: "ひ" } },
    { kanji: "時", meanings: ["waktu", "jam"], readings: { on: "ジ", kun: "とき" } },
    { kanji: "分", meanings: ["menit", "membagi"], readings: { on: "フン", kun: "わける" } },
    { kanji: "半", meanings: ["setengah"], readings: { on: "ハン", kun: "なか" } },
  ],

  /* HARI & CUACA (7) */
  days: [
    { kanji: "火", meanings: ["api", "Selasa"], readings: { on: "カ", kun: "ひ" } },
    { kanji: "水", meanings: ["air", "Rabu"], readings: { on: "スイ", kun: "みず" } },
    { kanji: "木", meanings: ["pohon", "Kamis"], readings: { on: "モク", kun: "き" } },
    { kanji: "金", meanings: ["emas", "Jumat"], readings: { on: "キン", kun: "かね" } },
    { kanji: "土", meanings: ["tanah", "Sabtu"], readings: { on: "ド", kun: "つち" } },
    { kanji: "天", meanings: ["langit", "surga"], readings: { on: "テン", kun: "あめ" } },
    { kanji: "気", meanings: ["energi", "perasaan"], readings: { on: "キ", kun: "" } },
  ],

  /* ORANG & KELUARGA (12) */
  people: [
    { kanji: "人", meanings: ["orang", "manusia"], readings: { on: "ジン", kun: "ひと" } },
    { kanji: "男", meanings: ["laki-laki"], readings: { on: "ダン", kun: "おとこ" } },
    { kanji: "女", meanings: ["perempuan"], readings: { on: "ジョ", kun: "おんな" } },
    { kanji: "子", meanings: ["anak"], readings: { on: "シ", kun: "こ" } },
    { kanji: "父", meanings: ["ayah"], readings: { on: "フ", kun: "ちち" } },
    { kanji: "母", meanings: ["ibu"], readings: { on: "ボ", kun: "はは" } },
    { kanji: "友", meanings: ["teman"], readings: { on: "ユウ", kun: "とも" } },
    { kanji: "先", meanings: ["sebelumnya", "guru"], readings: { on: "セン", kun: "さき" } },
    { kanji: "生", meanings: ["hidup", "lahir"], readings: { on: "セイ", kun: "いきる" } },
    { kanji: "学", meanings: ["belajar"], readings: { on: "ガク", kun: "まなぶ" } },
    { kanji: "校", meanings: ["sekolah"], readings: { on: "コウ", kun: "" } },
    { kanji: "名", meanings: ["nama"], readings: { on: "メイ", kun: "な" } },
  ],

  /* TEMPAT & ARAH (15) */
  places: [
    { kanji: "国", meanings: ["negara"], readings: { on: "コク", kun: "くに" } },
    { kanji: "山", meanings: ["gunung"], readings: { on: "サン", kun: "やま" } },
    { kanji: "川", meanings: ["sungai"], readings: { on: "セン", kun: "かわ" } },
    { kanji: "田", meanings: ["sawah"], readings: { on: "デン", kun: "た" } },
    { kanji: "町", meanings: ["kota kecil"], readings: { on: "チョウ", kun: "まち" } },
    { kanji: "村", meanings: ["desa"], readings: { on: "ソン", kun: "むら" } },
    { kanji: "上", meanings: ["atas"], readings: { on: "ジョウ", kun: "うえ" } },
    { kanji: "下", meanings: ["bawah"], readings: { on: "カ", kun: "した" } },
    { kanji: "中", meanings: ["dalam", "tengah"], readings: { on: "チュウ", kun: "なか" } },
    { kanji: "外", meanings: ["luar"], readings: { on: "ガイ", kun: "そと" } },
    { kanji: "左", meanings: ["kiri"], readings: { on: "サ", kun: "ひだり" } },
    { kanji: "右", meanings: ["kanan"], readings: { on: "ウ", kun: "みぎ" } },
    { kanji: "前", meanings: ["depan"], readings: { on: "ゼン", kun: "まえ" } },
    { kanji: "後", meanings: ["belakang"], readings: { on: "ゴ", kun: "あと" } },
    { kanji: "間", meanings: ["antara", "ruang"], readings: { on: "カン", kun: "あいだ" } },
  ],

  /* KATA KERJA KANJI (15) */
  verbs: [
    { kanji: "見", meanings: ["melihat"], readings: { on: "ケン", kun: "みる" } },
    { kanji: "聞", meanings: ["mendengar"], readings: { on: "ブン", kun: "きく" } },
    { kanji: "行", meanings: ["pergi"], readings: { on: "コウ", kun: "いく" } },
    { kanji: "来", meanings: ["datang"], readings: { on: "ライ", kun: "くる" } },
    { kanji: "食", meanings: ["makan"], readings: { on: "ショク", kun: "たべる" } },
    { kanji: "飲", meanings: ["minum"], readings: { on: "イン", kun: "のむ" } },
    { kanji: "読", meanings: ["membaca"], readings: { on: "ドク", kun: "よむ" } },
    { kanji: "書", meanings: ["menulis"], readings: { on: "ショ", kun: "かく" } },
    { kanji: "話", meanings: ["berbicara"], readings: { on: "ワ", kun: "はなす" } },
    { kanji: "立", meanings: ["berdiri"], readings: { on: "リツ", kun: "たつ" } },
    { kanji: "休", meanings: ["istirahat"], readings: { on: "キュウ", kun: "やすむ" } },
    { kanji: "出", meanings: ["keluar"], readings: { on: "シュツ", kun: "でる" } },
    { kanji: "入", meanings: ["masuk"], readings: { on: "ニュウ", kun: "はいる" } },
    { kanji: "買", meanings: ["membeli"], readings: { on: "バイ", kun: "かう" } },
    { kanji: "売", meanings: ["menjual"], readings: { on: "バイ", kun: "うる" } },
  ],

  /* KATA SIFAT & KONSEP (15) */
  adjectives: [
    { kanji: "大", meanings: ["besar"], readings: { on: "ダイ", kun: "おおきい" } },
    { kanji: "小", meanings: ["kecil"], readings: { on: "ショウ", kun: "ちいさい" } },
    { kanji: "高", meanings: ["tinggi", "mahal"], readings: { on: "コウ", kun: "たかい" } },
    { kanji: "安", meanings: ["murah", "aman"], readings: { on: "アン", kun: "やすい" } },
    { kanji: "長", meanings: ["panjang"], readings: { on: "チョウ", kun: "ながい" } },
    { kanji: "短", meanings: ["pendek"], readings: { on: "タン", kun: "みじかい" } },
    { kanji: "多", meanings: ["banyak"], readings: { on: "タ", kun: "おおい" } },
    { kanji: "少", meanings: ["sedikit"], readings: { on: "ショウ", kun: "すこし" } },
    { kanji: "新", meanings: ["baru"], readings: { on: "シン", kun: "あたらしい" } },
    { kanji: "古", meanings: ["tua", "lama"], readings: { on: "コ", kun: "ふるい" } },
    { kanji: "白", meanings: ["putih"], readings: { on: "ハク", kun: "しろ" } },
    { kanji: "黒", meanings: ["hitam"], readings: { on: "コク", kun: "くろ" } },
    { kanji: "赤", meanings: ["merah"], readings: { on: "セキ", kun: "あか" } },
    { kanji: "青", meanings: ["biru"], readings: { on: "セイ", kun: "あお" } },
    { kanji: "色", meanings: ["warna"], readings: { on: "ショク", kun: "いろ" } },
  ],

  /* MISC ESSENTIALS (16) */
  misc: [
    { kanji: "本", meanings: ["buku", "asal"], readings: { on: "ホン", kun: "もと" } },
    { kanji: "車", meanings: ["mobil"], readings: { on: "シャ", kun: "くるま" } },
    { kanji: "電", meanings: ["listrik"], readings: { on: "デン", kun: "" } },
    { kanji: "語", meanings: ["bahasa"], readings: { on: "ゴ", kun: "かたる" } },
    { kanji: "文", meanings: ["kalimat", "teks"], readings: { on: "ブン", kun: "ふみ" } },
    { kanji: "手", meanings: ["tangan"], readings: { on: "シュ", kun: "て" } },
    { kanji: "足", meanings: ["kaki"], readings: { on: "ソク", kun: "あし" } },
    { kanji: "目", meanings: ["mata"], readings: { on: "モク", kun: "め" } },
    { kanji: "耳", meanings: ["telinga"], readings: { on: "ジ", kun: "みみ" } },
    { kanji: "口", meanings: ["mulut"], readings: { on: "コウ", kun: "くち" } },
    { kanji: "力", meanings: ["tenaga"], readings: { on: "リョク", kun: "ちから" } },
    { kanji: "門", meanings: ["gerbang"], readings: { on: "モン", kun: "かど" } },
    { kanji: "店", meanings: ["toko"], readings: { on: "テン", kun: "みせ" } },
    { kanji: "駅", meanings: ["stasiun"], readings: { on: "エキ", kun: "" } },
    { kanji: "道", meanings: ["jalan", "cara"], readings: { on: "ドウ", kun: "みち" } },
    { kanji: "花", meanings: ["bunga"], readings: { on: "カ", kun: "はな" } },
  ],
};

/* ============================================================
   Helpers
   ============================================================ */
const KANJI_CATEGORIES = Object.keys(KANJI);
const KANJI_FLAT = KANJI_CATEGORIES.flatMap((cat) =>
  KANJI[cat].map((k) => ({ ...k, category: cat }))
);

console.log(
  "KANJI total:",
  KANJI_FLAT.length,
  "categories:",
  KANJI_CATEGORIES.map((c) => `${c}=${KANJI[c].length}`).join(", ")
);
