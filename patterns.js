/* POLA KALIMAT — JLPT N5 / dasar, pilihan A-D */
const PATTERNS = {
  partikel: [
    { q: "ちち＿＿にわ＿＿しんぶん＿＿よみます。", a: "は・で・を", opts: ["は・も・を", "も・で・が", "は・で・を", "の・で・も"], note: "Ayah membaca koran di halaman." },
    { q: "わたし＿＿がくせいです。", a: "は", opts: ["は", "を", "で", "に"], note: "は menandai topik: saya adalah siswa." },
    { q: "みず＿＿のみます。", a: "を", opts: ["は", "を", "で", "に"], note: "を menandai objek yang diminum." },
    { q: "がっこう＿＿べんきょうします。", a: "で", opts: ["に", "を", "で", "が"], note: "で menandai tempat aktivitas." },
    { q: "あした とうきょう＿＿いきます。", a: "へ", opts: ["を", "へ", "で", "が"], note: "へ menandai arah/tujuan pergi." },
    { q: "ともだち＿＿えいがをみます。", a: "と", opts: ["と", "を", "の", "へ"], note: "と berarti bersama/dengan." },
    { q: "これは わたし＿＿ほんです。", a: "の", opts: ["を", "に", "の", "が"], note: "の menandai kepemilikan." },
    { q: "7じ＿＿おきます。", a: "に", opts: ["を", "に", "で", "へ"], note: "に dipakai untuk waktu spesifik." },
    { q: "パン＿＿コーヒー＿＿ください。", a: "と・を", opts: ["と・を", "を・と", "に・が", "で・は"], note: "パンとコーヒーをください = tolong beri roti dan kopi." },
    { q: "へや＿＿ねこ＿＿います。", a: "に・が", opts: ["で・を", "に・が", "は・で", "を・に"], note: "に tempat keberadaan, が subjek yang ada." },
  ],
  kataKerja: [
    { q: "さかなを＿＿＿＿。", a: "たべます", opts: ["よみます", "つくります", "たべます", "のみます"], note: "Ikan dimakan: さかなをたべます。" },
    { q: "みずを＿＿＿＿。", a: "のみます", opts: ["のみます", "よみます", "かきます", "いきます"], note: "Air diminum." },
    { q: "ほんを＿＿＿＿。", a: "よみます", opts: ["たべます", "よみます", "のみます", "きます"], note: "Buku dibaca." },
    { q: "てがみを＿＿＿＿。", a: "かきます", opts: ["ききます", "かきます", "みます", "ねます"], note: "Surat ditulis." },
    { q: "おんがくを＿＿＿＿。", a: "ききます", opts: ["はなします", "ききます", "かえります", "たべます"], note: "Musik didengar." },
    { q: "テレビを＿＿＿＿。", a: "みます", opts: ["みます", "のみます", "いきます", "よみます"], note: "TV ditonton/dilihat." },
    { q: "あした がっこうへ＿＿＿＿。", a: "いきます", opts: ["たべます", "いきます", "のみます", "よみます"], note: "Pergi ke sekolah." },
    { q: "うちへ＿＿＿＿。", a: "かえります", opts: ["ききます", "かえります", "かきます", "みます"], note: "Pulang ke rumah." },
    { q: "にほんごを＿＿＿＿。", a: "べんきょうします", opts: ["そうじします", "べんきょうします", "せんたくします", "りょうりします"], note: "Bahasa Jepang dipelajari." },
    { q: "へやを＿＿＿＿。", a: "そうじします", opts: ["そうじします", "べんきょうします", "のみます", "よみます"], note: "Kamar dibersihkan." },
  ],
  bentuk: [
    { q: "きのう えいがを＿＿＿＿。", a: "みました", opts: ["みます", "みました", "みません", "みませんでした"], note: "きのう = lampau, jadi みました." },
    { q: "あした がっこうへ＿＿＿＿。", a: "いきます", opts: ["いきました", "いきませんでした", "いきます", "いきませんでしたか"], note: "あした = masa depan/kebiasaan: いきます." },
    { q: "きのう コーヒーを＿＿＿＿。", a: "のみました", opts: ["のみます", "のみました", "のみません", "のみませんか"], note: "Lampau positif: のみました." },
    { q: "きょうは がっこうへ＿＿＿＿。", a: "いきません", opts: ["いきました", "いきません", "いきます", "いきませんでした"], note: "Tidak pergi hari ini: いきません." },
    { q: "いっしょに ごはんを＿＿＿＿。", a: "たべましょう", opts: ["たべました", "たべません", "たべましょう", "たべませんでした"], note: "ましょう = mari/ayo." },
    { q: "これは あたらしい＿＿＿＿。", a: "ほんです", opts: ["ほんです", "ほんでした", "ほんません", "ほんます"], note: "あたらしい modifies noun directly: あたらしいほんです." },
    { q: "このへやは しずか＿＿＿＿。", a: "です", opts: ["いです", "なです", "です", "をです"], note: "Na-adj as predicate uses です." },
    { q: "きのうは あつかった＿＿＿＿。", a: "です", opts: ["です", "ます", "でした", "ありません"], note: "い-adj past: あつかったです." },
    { q: "このほんは おもしろく＿＿＿＿。", a: "ないです", opts: ["ないです", "ありません", "ません", "でした"], note: "い-adj negative: おもしろくないです." },
    { q: "わたしは すしが＿＿＿＿。", a: "すきです", opts: ["すきです", "すきます", "すきでした", "すきません"], note: "すきです = suka." },
  ],
};

const PATTERN_CATEGORIES = Object.keys(PATTERNS);
const PATTERN_FLAT = PATTERN_CATEGORIES.flatMap((category) =>
  PATTERNS[category].map((p) => ({ ...p, category }))
);
console.log("PATTERN total:", PATTERN_FLAT.length);
