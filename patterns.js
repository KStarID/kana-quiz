/* ============================================================
   POLA KALIMAT — 96 Soal Tata Bahasa N5 (Kurikulum Standar N5)
   Format: { q, a, opts, category, note }
   6 Kategori:
   - partikel (16)
   - keberadaan (14)
   - bentukTe (18)
   - keinginanAjakan (16)
   - bentukNai (16)
   - kondisiKemampuan (16)
   ============================================================ */

const PATTERN_DATA = [
  /* 1. PARTIKEL (16 soal) */
  { q: "わたし＿＿がくせいです。", a: "は", opts: ["は", "が", "を", "に"], category: "partikel", note: "は menandai topik kalimat." },
  { q: "わたしは ねこ＿＿すきです。", a: "が", opts: ["が", "を", "は", "で"], category: "partikel", note: "Objek kesukaan (すき) ditandai partikel が." },
  { q: "だれ＿＿きましたか。", a: "が", opts: ["が", "は", "を", "に"], category: "partikel", note: "Kata tanya (だれ) sebagai subjek selalu diikuti が." },
  { q: "あめ＿＿ふっています。", a: "が", opts: ["が", "を", "は", "で"], category: "partikel", note: "Fenomena alam spontan ditandai partikel が." },
  { q: "みず＿＿のみます。", a: "を", opts: ["を", "は", "に", "で"], category: "partikel", note: "を menandai objek langsung dari kata kerja." },
  { q: "まいにち 7じ＿＿おきます。", a: "に", opts: ["に", "で", "を", "へ"], category: "partikel", note: "に menandai titik waktu terjadinya aksi." },
  { q: "らいしゅう とうきょう＿＿いきます。", a: "へ", opts: ["へ", "を", "で", "から"], category: "partikel", note: "へ (dibaca 'e') menandai arah atau tujuan." },
  { q: "としょかん＿＿ほんを よみます。", a: "で", opts: ["で", "に", "を", "へ"], category: "partikel", note: "で menandai tempat dilakukannya suatu kegiatan." },
  { q: "バス＿＿がっこうへ いきます。", a: "で", opts: ["で", "に", "を", "と"], category: "partikel", note: "で menandai sarana transportasi atau alat." },
  { q: "ともだち＿＿えいがを みました。", a: "と", opts: ["と", "で", "に", "を"], category: "partikel", note: "と bermakna 'bersama dengan' orang lain." },
  { q: "これは たなかさん＿＿かばんです。", a: "の", opts: ["の", "は", "に", "で"], category: "partikel", note: "の menyatakan kepemilikan." },
  { q: "うち＿＿がっこうまで あるきます。", a: "から", opts: ["から", "まで", "より", "へ"], category: "partikel", note: "から menandai titik awal (dari)." },
  { q: "9じから 5じ＿＿はたらきます。", a: "まで", opts: ["まで", "から", "に", "で"], category: "partikel", note: "まで menandai batas akhir waktu (sampai)." },
  { q: "わたし＿＿インドネシアじんです。", a: "も", opts: ["も", "は", "が", "を"], category: "partikel", note: "も bermakna 'juga'." },
  { q: "パン＿＿たまごなどを かいました。", a: "や", opts: ["や", "と", "も", "の"], category: "partikel", note: "や digunakan untuk menyebut contoh benda (dan lain-lain)." },
  { q: "ひとつ＿＿あります。", a: "だけ", opts: ["だけ", "しか", "でも", "より"], category: "partikel", note: "だけ menandai batasan positif: 'hanya'." },

  /* 2. KEBERADAAN & PERMINTAAN (14 soal) */
  { q: "つくえの うえに ほん＿＿あります。", a: "が", opts: ["が", "を", "は", "で"], category: "keberadaan", note: "Benda mati: [tempat] に [benda] が あります." },
  { q: "きょうしつに せんせい＿＿います。", a: "が", opts: ["が", "を", "は", "で"], category: "keberadaan", note: "Makhluk hidup: [tempat] に [orang] が います." },
  { q: "ぎんこうは えきの まえ＿＿あります。", a: "に", opts: ["に", "で", "を", "へ"], category: "keberadaan", note: "Lokasi keberadaan memakai partikel に." },
  { q: "にわに いぬが 2ひき＿＿。", a: "います", opts: ["います", "あります", "します", "きます"], category: "keberadaan", note: "Anjing bernyawa, gunakan います." },
  { q: "へやに テレビが＿＿。", a: "あります", opts: ["あります", "います", "します", "なります"], category: "keberadaan", note: "Televisi benda mati, gunakan あります." },
  { q: "こうえんに だれも＿＿。", a: "いません", opts: ["いません", "ありません", "いきます", "います"], category: "keberadaan", note: "だれも + negatif = tidak ada siapa pun." },
  { q: "れいぞうこに なにも＿＿。", a: "ありません", opts: ["ありません", "いません", "あります", "います"], category: "keberadaan", note: "なにも + negatif = tidak ada apa-apa." },
  { q: "みず＿＿ください。", a: "を", opts: ["を", "が", "に", "は"], category: "keberadaan", note: "[Benda] を ください = tolong berikan / minta." },
  { q: "りんごを 3つ＿＿。", a: "ください", opts: ["ください", "あります", "います", "します"], category: "keberadaan", note: "Menyebut jumlah barang: [jumlah] ください." },
  { q: "おちゃを もう いっぱい＿＿。", a: "いかがですか", opts: ["いかがですか", "ください", "あります", "います"], category: "keberadaan", note: "Menawarkan dengan sopan: 〜はいかがですか." },
  { q: "いぬと ねこが 1ぴき＿＿います。", a: "ずつ", opts: ["ずつ", "だけ", "しか", "ごろ"], category: "keberadaan", note: "ずつ = masing-masing (seekor)." },
  { q: "さいふの なかに 100えん＿＿ありません。", a: "しか", opts: ["しか", "だけ", "でも", "ほど"], category: "keberadaan", note: "しか + negatif = hanya (berkonotasi sedikit)." },
  { q: "かばんの なかに なに＿＿ありますか。", a: "が", opts: ["が", "を", "で", "は"], category: "keberadaan", note: "Pertanyaan keberadaan subjek: なにがありますか." },
  { q: "ここに なまえを＿＿ください。", a: "かいて", opts: ["かいて", "かく", "かきます", "かいた"], category: "keberadaan", note: "Bentuk te + ください = tolong lakukan." },

  /* 3. BENTUK -TE (18 soal) */
  { q: "ちょっと まって＿＿。", a: "ください", opts: ["ください", "います", "もいいです", "はいけません"], category: "bentukTe", note: "〜てください = tolong tunggu." },
  { q: "ここで しゃしんを とって＿＿。", a: "もいいです", opts: ["もいいです", "はいけません", "ください", "います"], category: "bentukTe", note: "〜てもいいです = boleh (izin)." },
  { q: "たばこを すって＿＿。", a: "はいけません", opts: ["はいけません", "もいいです", "ください", "います"], category: "bentukTe", note: "〜てはいけません = dilarang (larangan)." },
  { q: "いま テレビを みて＿＿。", a: "います", opts: ["います", "あります", "ください", "きます"], category: "bentukTe", note: "〜ています = sedang menonton TV." },
  { q: "わたしは とうきょうに すんで＿＿。", a: "います", opts: ["います", "あります", "みます", "いきます"], category: "bentukTe", note: "すんでいます = tinggal di (menetap)." },
  { q: "たなかさんは けっこんして＿＿。", a: "います", opts: ["います", "あります", "きます", "みます"], category: "bentukTe", note: "けっこんしています = sudah menikah." },
  { q: "てを あらって＿＿、ごはんを たべます。", a: "から", opts: ["から", "まで", "ので", "のに"], category: "bentukTe", note: "V-てから = setelah mencuci tangan." },
  { q: "にほんの えいがを みて＿＿たいです。", a: "み", opts: ["み", "い", "き", "お"], category: "bentukTe", note: "〜てみます = mencoba melakukan." },
  { q: "まどを あけて＿＿か。", a: "くれません", opts: ["くれません", "あげます", "もらいます", "くれます"], category: "bentukTe", note: "〜てくれませんか = bisakah tolong buka...?" },
  { q: "パスポートを みせて＿＿。", a: "ください", opts: ["ください", "います", "あります", "します"], category: "bentukTe", note: "みせてください = tolong perlihatkan." },
  { q: "ここに すわって＿＿いいですか。", a: "も", opts: ["も", "は", "が", "を"], category: "bentukTe", note: "〜てもいいですか = bolehkah duduk di sini?" },
  { q: "きょうしつで はしって＿＿。", a: "はいけません", opts: ["はいけません", "もいいです", "てください", "ています"], category: "bentukTe", note: "はしってはいけません = dilarang berlari." },
  { q: "かさを わすれて＿＿。", a: "しまいました", opts: ["しまいました", "おきました", "みました", "いきました"], category: "bentukTe", note: "〜てしまいました = tidak sengaja tertinggal." },
  { q: "りょこうの まえに ホテルを よやくして＿＿。", a: "おきます", opts: ["おきます", "しまいます", "みます", "いきます"], category: "bentukTe", note: "〜ておきます = persiapan lebih awal." },
  { q: "あさ おきて、あさごはんを＿＿、がっこうへ いきます。", a: "たべて", opts: ["たべて", "たべる", "たべます", "たべた"], category: "bentukTe", note: "Bentuk te menyambung urutan aktivitas." },
  { q: "にもつを もって＿＿か。", a: "あげましょう", opts: ["あげましょう", "もらいましょう", "くれましょう", "いただきましょう"], category: "bentukTe", note: "〜てあげましょうか = maukah saya bantu?" },
  { q: "ともだちに にほんごを おしえて＿＿。", a: "もらいました", opts: ["もらいました", "あげました", "やりました", "くれました"], category: "bentukTe", note: "〜てもらいました = menerima bantuan." },
  { q: "せんせいが ほんを かして＿＿。", a: "くれました", opts: ["くれました", "あげました", "もらいました", "やりました"], category: "bentukTe", note: "〜てくれました = orang lain membantu saya." },

  /* 4. KEINGINAN & AJAKAN (16 soal) */
  { q: "にほんへ いき＿＿です。", a: "たい", opts: ["たい", "たくない", "ましょう", "ません"], category: "keinginanAjakan", note: "〜たいです = ingin pergi." },
  { q: "きょうは なにも たべ＿＿です。", a: "たくない", opts: ["たくない", "たい", "ません", "たいでした"], category: "keinginanAjakan", note: "〜たくないです = tidak ingin makan." },
  { q: "あたらしい くるまが＿＿です。", a: "ほしい", opts: ["ほしい", "たい", "すき", "いい"], category: "keinginanAjakan", note: "[Benda] が ほしいです = menginginkan barang." },
  { q: "いっしょに おちゃを のみ＿＿か。", a: "ませんか", opts: ["ませんか", "ましょう", "ますか", "ましたか"], category: "keinginanAjakan", note: "〜ませんか = maukah minum bersama?" },
  { q: "じかんが ありますから、すこし やすみ＿＿。", a: "ましょう", opts: ["ましょう", "ませんか", "ます", "ました"], category: "keinginanAjakan", note: "〜ましょう = mari kita istirahat." },
  { q: "てつだい＿＿か。", a: "ましょう", opts: ["ましょう", "ませんか", "ます", "たい"], category: "keinginanAjakan", note: "〜ましょうか = perlukah saya bantu?" },
  { q: "えきへ ともだちを むかえ＿＿ いきます。", a: "に", opts: ["に", "で", "を", "へ"], category: "keinginanAjakan", note: "V-stem + に いきます = pergi untuk menjemput." },
  { q: "デパートへ かいもの＿＿ いきました。", a: "に", opts: ["に", "で", "を", "へ"], category: "keinginanAjakan", note: "[Noun] に いきます = pergi untuk belanja." },
  { q: "にほんりょうりを たべに＿＿。", a: "いきたいです", opts: ["いきたいです", "いきますか", "いきましたか", "いきましょう"], category: "keinginanAjakan", note: "Gabungan tujuan [に] + keinginan [いきたいです]." },
  { q: "こどもの とき、パイロットに なり＿＿です。", a: "たかった", opts: ["たかった", "たい", "たくなければ", "たいでした"], category: "keinginanAjakan", note: "〜たかったです = dulu ingin menjadi." },
  { q: "どこかへ＿＿ですか。", a: "いきたい", opts: ["いきたい", "いく", "いって", "いった"], category: "keinginanAjakan", note: "どこかへ いきたいですか = ingin pergi ke suatu tempat?" },
  { q: "ロビーで まち＿＿。", a: "ましょう", opts: ["ましょう", "ませんか", "ました", "ます"], category: "keinginanAjakan", note: "まちましょう = ayo menunggu di lobi." },
  { q: "えいがを みに＿＿か。", a: "いきませんか", opts: ["いきませんか", "いきました", "いきます", "いこう"], category: "keinginanAjakan", note: "みに いきませんか = maukah nonton film?" },
  { q: "なにが いちばん＿＿ですか。", a: "ほしい", opts: ["ほしい", "たい", "すき", "よい"], category: "keinginanAjakan", note: "なにが いちばん ほしいですか = apa yang paling diinginkan?" },
  { q: "すこし やすみ＿＿。", a: "ましょうか", opts: ["ましょうか", "ませんか", "たいですか", "ますか"], category: "keinginanAjakan", note: "やすみましょうか = bagaimana kalau istirahat sebentar?" },
  { q: "つぎの にちようび、どこへも いき＿＿。", a: "たくないです", opts: ["たくないです", "たいです", "ません", "たいでした"], category: "keinginanAjakan", note: "どこへも いきたくないです = tidak ingin ke mana-mana." },

  /* 5. BENTUK -NAI & KONJUGASI (16 soal) */
  { q: "ここに はいら＿＿で ください。", a: "ない", opts: ["ない", "なく", "なかった", "ず"], category: "bentukNai", note: "V-ないでください = tolong jangan masuk." },
  { q: "あした びょういんへ いかなければ＿＿。", a: "なりません", opts: ["なりません", "いいです", "いけません", "あります"], category: "bentukNai", note: "〜なければなりません = harus pergi ke RS." },
  { q: "くつを ぬがなくても＿＿。", a: "いいです", opts: ["いいです", "いけません", "だめです", "なりません"], category: "bentukNai", note: "〜なくてもいいです = tidak perlu melepas sepatu." },
  { q: "きのうは べんきょうし＿＿。", a: "ませんでした", opts: ["ませんでした", "ません", "ました", "ないでした"], category: "bentukNai", note: "〜ませんでした = lampau negatif kata kerja." },
  { q: "おとといは あめ＿＿。", a: "ではありませんでした", opts: ["ではありませんでした", "ではありません", "でした", "くないでした"], category: "bentukNai", note: "〜ではありませんでした = lampau negatif nomina." },
  { q: "きのうの テストは＿＿。", a: "むずかしかったです", opts: ["むずかしかったです", "むずかしいでした", "むずかしくないです", "むずかしいです"], category: "bentukNai", note: "Sifat -i lampau positif: 〜かったです." },
  { q: "この りょうりは あまり＿＿。", a: "おいしくないです", opts: ["おいしくないです", "おいしいくないです", "おいしくありませんでした", "おいしいではありません"], category: "bentukNai", note: "Sifat -i negatif: 〜くないです." },
  { q: "きのうは＿＿。", a: "さむくなかったです", opts: ["さむくなかったです", "さむくないでした", "さむいでした", "さむくないです"], category: "bentukNai", note: "Sifat -i lampau negatif: 〜くなかったです." },
  { q: "この へやは＿＿。", a: "しずかではありません", opts: ["しずかではありません", "しずかくないです", "しずかではないです", "しずかでした"], category: "bentukNai", note: "Sifat -na negatif formal: 〜ではありません." },
  { q: "まだ ひるごはんを たべて＿＿。", a: "いません", opts: ["いません", "ありません", "ないです", "ませんでした"], category: "bentukNai", note: "まだ 〜ていません = belum melakukan." },
  { q: "かさを もって いかなくても＿＿。", a: "かまいません", opts: ["かまいません", "いけません", "だめです", "なりません"], category: "bentukNai", note: "〜なくてもかまいません = tidak apa-apa kalau tidak." },
  { q: "なまえを かか＿＿で ください。", a: "ない", opts: ["ない", "ず", "なくて", "なく"], category: "bentukNai", note: "かかないでください = tolong jangan menulis." },
  { q: "パスポートを わすれては＿＿。", a: "いけません", opts: ["いけません", "いいです", "なりません", "あります"], category: "bentukNai", note: "〜てはいけません = dilarang / tidak boleh." },
  { q: "くすりを のまなけれ＿＿なりません。", a: "ば", opts: ["ば", "たら", "と", "なら"], category: "bentukNai", note: "V-なければなりません = harus minum obat." },
  { q: "きのうは とても＿＿です。", a: "あつかった", opts: ["あつかった", "あついです", "あつかったい", "あついでした"], category: "bentukNai", note: "あつかったです = kemarin sangat panas." },
  { q: "その えいがは おもしろく＿＿。", a: "なかったです", opts: ["なかったです", "ないでした", "ありません", "でした"], category: "bentukNai", note: "おもしろくなかったです = tidak menarik (lampau)." },

  /* 6. KONDISI & KEMAMPUAN (16 soal) */
  { q: "わたしは くるまの うんてんが＿＿。", a: "できます", opts: ["できます", "します", "あります", "います"], category: "kondisiKemampuan", note: "[Noun] が できます = bisa mengemudi." },
  { q: "ピアノを ひくこと＿＿できます。", a: "が", opts: ["が", "を", "に", "は"], category: "kondisiKemampuan", note: "V-kamus + ことができます = bisa bermain piano." },
  { q: "にほんへ いったこと＿＿ありますか。", a: "が", opts: ["が", "を", "は", "に"], category: "kondisiKemampuan", note: "V-た + ことがあります = pernah pergi ke Jepang?" },
  { q: "いちども すしを たべたことが＿＿。", a: "ありません", opts: ["ありません", "いません", "あります", "ないです"], category: "kondisiKemampuan", note: "たべたことが ありません = belum pernah makan." },
  { q: "ごはんを たべる＿＿、てを あらいます。", a: "まえに", opts: ["まえに", "あとで", "から", "ので"], category: "kondisiKemampuan", note: "V-kamus + まえに = sebelum makan." },
  { q: "ごはんを たべた＿＿、はを みがきます。", a: "あとで", opts: ["あとで", "まえに", "とき", "から"], category: "kondisiKemampuan", note: "V-た + あとで = setelah makan." },
  { q: "にちようびは テニスを したり、ほんを＿＿り します。", a: "よんだ", opts: ["よんだ", "よむ", "よんで", "よみます"], category: "kondisiKemampuan", note: "〜たり 〜たり します memakai bentuk lampau (V-た)." },
  { q: "あした あめが ふる＿＿おもいます。", a: "と", opts: ["と", "を", "が", "に"], category: "kondisiKemampuan", note: "[Bentuk biasa] と おもいます = saya pikir / berpendapat." },
  { q: "たなかさんは あした やすむ＿＿いいました。", a: "と", opts: ["と", "を", "が", "に"], category: "kondisiKemampuan", note: "[Bentuk biasa] と いいました = berkata bahwa..." },
  { q: "あたまが いたいです＿＿、はやく かえります。", a: "から", opts: ["から", "まで", "より", "けど"], category: "kondisiKemampuan", note: "[Kalimat] から = karena sakit kepala." },
  { q: "バスが こなかった＿＿、ちこくしました。", a: "ので", opts: ["ので", "のに", "から", "でも"], category: "kondisiKemampuan", note: "[Kalimat] ので = karena bus tidak datang." },
  { q: "ひこうきは でんしゃ＿＿はやいです。", a: "より", opts: ["より", "ほど", "のほう", "から"], category: "kondisiKemampuan", note: "A は B より [sifat] = A lebih cepat dari B." },
  { q: "りんごと みかんと、どちらの＿＿が すきですか。", a: "ほう", opts: ["ほう", "より", "から", "だけ"], category: "kondisiKemampuan", note: "どちらの ほうが すきですか = mana yang lebih disukai?" },
  { q: "にほんの たべものの なかで、ラーメンが いちばん＿＿。", a: "すきです", opts: ["すきです", "よりすきです", "すきでした", "すきではありません"], category: "kondisiKemampuan", note: "[Kelompok] の なかで [benda] が いちばん [sifat]." },
  { q: "しんごうが あかく＿＿、とまります。", a: "なると", opts: ["なると", "なって", "なるから", "なれば"], category: "kondisiKemampuan", note: "V-kamus + と = jika kondisi alamiah/pasti terjadi." },
  { q: "ひまな＿＿、えいがを みます。", a: "とき", opts: ["とき", "あと", "まえ", "ころ"], category: "kondisiKemampuan", note: "Sifat-na + な とき = saat/ketika luang." }
];

const PATTERN_CATEGORIES = [
  "partikel",
  "keberadaan",
  "bentukTe",
  "keinginanAjakan",
  "bentukNai",
  "kondisiKemampuan"
];

const PATTERN_FLAT = PATTERN_DATA;
const PATTERNS = {};
for (const cat of PATTERN_CATEGORIES) {
  PATTERNS[cat] = PATTERN_FLAT.filter((p) => p.category === cat);
}

console.log("PATTERN total:", PATTERN_FLAT.length, "categories:", PATTERN_CATEGORIES.length);
