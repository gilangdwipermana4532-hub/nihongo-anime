// ===== DATA =====
const HIRAGANA = [
  ["あ","a","あい (ai) = cinta"],["い","i","いぬ (inu) = anjing"],["う","u","うみ (umi) = laut"],["え","e","えき (eki) = stasiun"],["お","o","おちゃ (ocha) = teh"],
  ["か","ka","かさ (kasa) = payung"],["き","ki","き (ki) = pohon"],["く","ku","くるま (kuruma) = mobil"],["け","ke","けむし (kemushi) = ulat"],["こ","ko","こども (kodomo) = anak"],
  ["さ","sa","さかな (sakana) = ikan"],["し","shi","しお (shio) = garam"],["す","su","すし (sushi) = sushi"],["せ","se","せんせい (sensei) = guru"],["そ","so","そら (sora) = langit"],
  ["た","ta","たまご (tamago) = telur"],["ち","chi","ちず (chizu) = peta"],["つ","tsu","つき (tsuki) = bulan"],["て","te","て (te) = tangan"],["と","to","とけい (tokei) = jam"],
  ["な","na","なまえ (namae) = nama"],["に","ni","にく (niku) = daging"],["ぬ","nu","ぬの (nuno) = kain"],["ね","ne","ねこ (neko) = kucing"],["の","no","のみもの (nomimono) = minuman"],
  ["は","ha","はな (hana) = bunga"],["ひ","hi","ひこうき (hikouki) = pesawat"],["ふ","fu","ふゆ (fuyu) = musim dingin"],["へ","he","へや (heya) = kamar"],["ほ","ho","ほし (hoshi) = bintang"],
  ["ま","ma","まど (mado) = jendela"],["み","mi","みず (mizu) = air"],["む","mu","むし (mushi) = serangga"],["め","me","め (me) = mata"],["も","mo","もり (mori) = hutan"],
  ["や","ya","やま (yama) = gunung"],["ゆ","yu","ゆき (yuki) = salju"],["よ","yo","よる (yoru) = malam"],
  ["ら","ra","らいねん (rainen) = tahun depan"],["り","ri","りんご (ringo) = apel"],["る","ru","るす (rusu) = tidak di rumah"],["れ","re","れきし (rekishi) = sejarah"],["ろ","ro","ろく (roku) = enam"],
  ["わ","wa","わたし (watashi) = saya"],["を","wo","(partikel objek)"],["ん","n","ほん (hon) = buku"]
];

const KATAKANA = [
  ["ア","a","アイス (aisu) = es krim"],["イ","i","インク (inku) = tinta"],["ウ","u","ウイルス (uirusu) = virus"],["エ","e","エアコン (eakon) = AC"],["オ","o","オレンジ (orenji) = jeruk"],
  ["カ","ka","カメラ (kamera) = kamera"],["キ","ki","キー (kii) = kunci"],["ク","ku","クラス (kurasu) = kelas"],["ケ","ke","ケーキ (keeki) = kue"],["コ","ko","コーヒー (koohii) = kopi"],
  ["サ","sa","サッカー (sakkaa) = sepak bola"],["シ","shi","シャツ (shatsu) = kemeja"],["ス","su","スーパー (suupaa) = supermarket"],["セ","se","セーター (seetaa) = sweater"],["ソ","so","ソファ (sofa) = sofa"],
  ["タ","ta","タクシー (takushii) = taksi"],["チ","chi","チーズ (chiizu) = keju"],["ツ","tsu","ツアー (tsuaa) = tur"],["テ","te","テレビ (terebi) = TV"],["ト","to","トマト (tomato) = tomat"],
  ["ナ","na","ナイフ (naifu) = pisau"],["ニ","ni","ニュース (nyuusu) = berita"],["ヌ","nu","ヌードル (nuudoru) = mi"],["ネ","ne","ネクタイ (nekutai) = dasi"],["ノ","no","ノート (nooto) = buku catatan"],
  ["ハ","ha","ハンバーガー (hanbaagaa) = hamburger"],["ヒ","hi","ヒーロー (hiiroo) = pahlawan"],["フ","fu","フルーツ (furuutsu) = buah"],["ヘ","he","ヘッドホン (heddohon) = headphone"],["ホ","ho","ホテル (hoteru) = hotel"],
  ["マ","ma","マスク (masuku) = masker"],["ミ","mi","ミルク (miruku) = susu"],["ム","mu","ムード (muudo) = suasana"],["メ","me","メニュー (menyuu) = menu"],["モ","mo","モデル (moderu) = model"],
  ["ヤ","ya","ヤード (yaado) = yard"],["ユ","yu","ユニーク (yuniiku) = unik"],["ヨ","yo","ヨーグルト (yooguruto) = yogurt"],
  ["ラ","ra","ラーメン (raamen) = ramen"],["リ","ri","リモコン (rimokon) = remote"],["ル","ru","ルール (ruuru) = aturan"],["レ","re","レストラン (resutoran) = restoran"],["ロ","ro","ロボット (robotto) = robot"],
  ["ワ","wa","ワイン (wain) = wine"],["ヲ","wo","(partikel objek)"],["ン","n","パン (pan) = roti"]
];

const VOCAB = {
  salam: [
    {jp:"おはようございます", romaji:"ohayou gozaimasu", id:"Selamat pagi", ex:"おはようございます、せんせい。 (Selamat pagi, guru.)"},
    {jp:"こんにちは", romaji:"konnichiwa", id:"Halo / Selamat siang", ex:"こんにちは、げんきですか。 (Halo, apa kabar?)"},
    {jp:"こんばんは", romaji:"konbanwa", id:"Selamat malam", ex:"こんばんは、おやすみなさい。 (Selamat malam, selamat tidur.)"},
    {jp:"ありがとう", romaji:"arigatou", id:"Terima kasih", ex:"てつだってくれてありがとう。 (Terima kasih sudah membantu.)"},
    {jp:"すみません", romaji:"sumimasen", id:"Maaf / Permisi", ex:"すみません、トイレはどこですか。 (Permisi, toilet di mana?)"},
    {jp:"はじめまして", romaji:"hajimemashite", id:"Salam kenal", ex:"はじめまして、ギランです。 (Salam kenal, saya Gilang.)"},
    {jp:"さようなら", romaji:"sayounara", id:"Selamat tinggal", ex:"さようなら、またあした。 (Sampai jumpa, sampai besok.)"},
    {jp:"おねがいします", romaji:"onegaishimasu", id:"Tolong / Mohon", ex:"みずをおねがいします。 (Tolong airnya.)"}
  ],
  angka: [
    {jp:"いち", romaji:"ichi", id:"Satu (1)", ex:"りんごがいちこあります。 (Ada satu apel.)"},
    {jp:"に", romaji:"ni", id:"Dua (2)", ex:"ねこがにひきいます。 (Ada dua kucing.)"},
    {jp:"さん", romaji:"san", id:"Tiga (3)", ex:"さんにんいます。 (Ada tiga orang.)"},
    {jp:"よん", romaji:"yon", id:"Empat (4)", ex:"ほんがよんさつあります。 (Ada empat buku.)"},
    {jp:"ご", romaji:"go", id:"Lima (5)", ex:"ごじにあいましょう。 (Ayo bertemu jam 5.)"},
    {jp:"ろく", romaji:"roku", id:"Enam (6)", ex:"ろくじにおきます。 (Bangun jam 6.)"},
    {jp:"なな", romaji:"nana", id:"Tujuh (7)", ex:"ななにんのともだち。 (Tujuh teman.)"},
    {jp:"はち", romaji:"hachi", id:"Delapan (8)", ex:"はちじにがっこうへいきます。 (Pergi sekolah jam 8.)"},
    {jp:"きゅう", romaji:"kyuu", id:"Sembilan (9)", ex:"きゅうページをよんでください。 (Baca halaman 9.)"},
    {jp:"じゅう", romaji:"juu", id:"Sepuluh (10)", ex:"じゅっぷんまってください。 (Tunggu 10 menit.)"}
  ],
  hari: [
    {jp:"げつようび", romaji:"getsuyoubi", id:"Senin", ex:"げつようびにテストがあります。 (Ada tes hari Senin.)"},
    {jp:"かようび", romaji:"kayoubi", id:"Selasa", ex:"かようびはやすみです。 (Selasa libur.)"},
    {jp:"すいようび", romaji:"suiyoubi", id:"Rabu", ex:"すいようびにべんきょうします。 (Belajar hari Rabu.)"},
    {jp:"もくようび", romaji:"mokuyoubi", id:"Kamis", ex:"もくようびにサッカーをします。 (Main bola hari Kamis.)"},
    {jp:"きんようび", romaji:"kinyoubi", id:"Jumat", ex:"きんようびはたのしいです。 (Jumat itu menyenangkan.)"},
    {jp:"どようび", romaji:"doyoubi", id:"Sabtu", ex:"どようびにえいがをみます。 (Nonton film hari Sabtu.)"},
    {jp:"にちようび", romaji:"nichiyoubi", id:"Minggu", ex:"にちようびはやすみます。 (Minggu istirahat.)"}
  ],
  keluarga: [
    {jp:"おとうさん", romaji:"otousan", id:"Ayah", ex:"おとうさんはしごとにいきます。 (Ayah pergi kerja.)"},
    {jp:"おかあさん", romaji:"okaasan", id:"Ibu", ex:"おかあさんはりょうりがじょうずです。 (Ibu pintar masak.)"},
    {jp:"おにいさん", romaji:"oniisan", id:"Kakak laki-laki", ex:"おにいさんはやさしいです。 (Kakak laki-laki baik.)"},
    {jp:"おねえさん", romaji:"oneesan", id:"Kakak perempuan", ex:"おねえさんはだいがくせいです。 (Kakak perempuan mahasiswa.)"},
    {jp:"おとうと", romaji:"otouto", id:"Adik laki-laki", ex:"おとうとはゲームがすきです。 (Adik laki-laki suka game.)"},
    {jp:"いもうと", romaji:"imouto", id:"Adik perempuan", ex:"いもうとはかわいいです。 (Adik perempuan imut.)"},
    {jp:"ともだち", romaji:"tomodachi", id:"Teman", ex:"ともだちとあそびます。 (Bermain dengan teman.)"}
  ],
  sekolah: [
    {jp:"がっこう", romaji:"gakkou", id:"Sekolah", ex:"がっこうへいきます。 (Pergi ke sekolah.)"},
    {jp:"せんせい", romaji:"sensei", id:"Guru", ex:"せんせいにしつもんします。 (Bertanya kepada guru.)"},
    {jp:"がくせい", romaji:"gakusei", id:"Siswa/Murid", ex:"わたしはがくせいです。 (Saya siswa.)"},
    {jp:"ほん", romaji:"hon", id:"Buku", ex:"ほんをよみます。 (Membaca buku.)"},
    {jp:"えんぴつ", romaji:"enpitsu", id:"Pensil", ex:"えんぴつでかきます。 (Menulis dengan pensil.)"},
    {jp:"じゅぎょう", romaji:"jugyou", id:"Pelajaran/Kelas", ex:"じゅぎょうがはじまります。 (Pelajaran dimulai.)"},
    {jp:"しゅくだい", romaji:"shukudai", id:"PR", ex:"しゅくだいをします。 (Mengerjakan PR.)"},
    {jp:"べんきょう", romaji:"benkyou", id:"Belajar", ex:"にほんごをべんきょうします。 (Belajar bahasa Jepang.)"}
  ],
  makanan: [
    {jp:"ごはん", romaji:"gohan", id:"Nasi / Makanan", ex:"ごはんをたべます。 (Makan nasi.)"},
    {jp:"みず", romaji:"mizu", id:"Air", ex:"みずをのみます。 (Minum air.)"},
    {jp:"たまご", romaji:"tamago", id:"Telur", ex:"あさたまごをたべます。 (Pagi makan telur.)"},
    {jp:"にく", romaji:"niku", id:"Daging", ex:"にくがすきです。 (Suka daging.)"},
    {jp:"さかな", romaji:"sakana", id:"Ikan", ex:"さかなをたべます。 (Makan ikan.)"},
    {jp:"パン", romaji:"pan", id:"Roti", ex:"あさパンをたべます。 (Pagi makan roti.)"},
    {jp:"ラーメン", romaji:"raamen", id:"Ramen", ex:"ラーメンがだいすきです。 (Sangat suka ramen.)"},
    {jp:"おちゃ", romaji:"ocha", id:"Teh", ex:"おちゃをのみましょう。 (Ayo minum teh.)"}
  ]
};

const KANJI = [
  {k:"日", meaning:"hari / matahari", on:"ニチ、ジツ", kun:"ひ、か", stroke:4, words:"日本 (にほん) — Jepang\n日曜日 (にちようび) — Minggu", speak:"にほん"},
  {k:"月", meaning:"bulan / bulan (kalender)", on:"ゲツ、ガツ", kun:"つき", stroke:4, words:"月曜日 (げつようび) — Senin\n月 (つき) — bulan", speak:"つき"},
  {k:"火", meaning:"api", on:"カ", kun:"ひ", stroke:4, words:"火曜日 (かようび) — Selasa\n火 (ひ) — api", speak:"ひ"},
  {k:"水", meaning:"air", on:"スイ", kun:"みず", stroke:4, words:"水曜日 (すいようび) — Rabu\n水 (みず) — air", speak:"みず"},
  {k:"木", meaning:"pohon / kayu", on:"モク、ボク", kun:"き", stroke:4, words:"木曜日 (もくようび) — Kamis\n木 (き) — pohon", speak:"き"},
  {k:"金", meaning:"emas / uang", on:"キン、コン", kun:"かね", stroke:8, words:"金曜日 (きんようび) — Jumat\nお金 (おかね) — uang", speak:"おかね"},
  {k:"土", meaning:"tanah", on:"ド、ト", kun:"つち", stroke:3, words:"土曜日 (どようび) — Sabtu\n土 (つち) — tanah", speak:"つち"},
  {k:"山", meaning:"gunung", on:"サン", kun:"やま", stroke:3, words:"山 (やま) — gunung\n富士山 (ふじさん) — Gunung Fuji", speak:"やま"},
  {k:"川", meaning:"sungai", on:"セン", kun:"かわ", stroke:3, words:"川 (かわ) — sungai", speak:"かわ"},
  {k:"人", meaning:"orang", on:"ジン、ニン", kun:"ひと", stroke:2, words:"日本人 (にほんじん) — orang Jepang\n人 (ひと) — orang", speak:"ひと"},
  {k:"口", meaning:"mulut", on:"コウ、ク", kun:"くち", stroke:3, words:"口 (くち) — mulut\n入口 (いりぐち) — pintu masuk", speak:"くち"},
  {k:"目", meaning:"mata", on:"モク", kun:"め", stroke:5, words:"目 (め) — mata\n目的 (もくてき) — tujuan", speak:"め"},
  {k:"上", meaning:"atas", on:"ジョウ", kun:"うえ、あ(がる)", stroke:3, words:"上 (うえ) — atas\n上手 (じょうず) — pandai", speak:"うえ"},
  {k:"下", meaning:"bawah", on:"カ、ゲ", kun:"した、さ(がる)", stroke:3, words:"下 (した) — bawah\n地下 (ちか) — bawah tanah", speak:"した"},
  {k:"大", meaning:"besar", on:"ダイ、タイ", kun:"おお(きい)", stroke:3, words:"大きい (おおきい) — besar\n大学 (だいがく) — universitas", speak:"おおきい"},
  {k:"小", meaning:"kecil", on:"ショウ", kun:"ちい(さい)", stroke:3, words:"小さい (ちいさい) — kecil\n小学校 (しょうがっこう) — SD", speak:"ちいさい"},
  {k:"中", meaning:"tengah / dalam", on:"チュウ", kun:"なか", stroke:4, words:"中 (なか) — dalam\n中学生 (ちゅうがくせい) — siswa SMP", speak:"なか"},
  {k:"本", meaning:"buku / asal", on:"ホン", kun:"もと", stroke:5, words:"本 (ほん) — buku\n日本 (にほん) — Jepang", speak:"ほん"},
  {k:"学", meaning:"belajar", on:"ガク", kun:"まな(ぶ)", stroke:8, words:"学生 (がくせい) — siswa\n学校 (がっこう) — sekolah", speak:"がくせい"},
  {k:"生", meaning:"hidup / lahir", on:"セイ、ショウ", kun:"い(きる)、う(まれる)", stroke:5, words:"先生 (せんせい) — guru\n学生 (がくせい) — siswa", speak:"せんせい"}
];

const GRAMMAR = [
  {
    title:"Partikel は (wa) — penanda topik",
    explain:"Menandai topik kalimat. Dibaca 'wa' saat jadi partikel (ditulis は). Pola: [Topik] は [Keterangan].",
    examples:[
      {jp:"わたしはギランです。", romaji:"Watashi wa Giran desu.", id:"Saya adalah Gilang."},
      {jp:"これはほんです。", romaji:"Kore wa hon desu.", id:"Ini adalah buku."}
    ]
  },
  {
    title:"Partikel が (ga) — penanda subjek/penekanan",
    explain:"Menandai subjek, sering dipakai untuk hal baru atau penekanan. Juga dipakai dengan kata sifat/suka/bisa.",
    examples:[
      {jp:"ねこがすきです。", romaji:"Neko ga suki desu.", id:"(Saya) suka kucing."},
      {jp:"だれがきましたか。", romaji:"Dare ga kimashita ka?", id:"Siapa yang datang?"}
    ]
  },
  {
    title:"Partikel を (o/wo) — penanda objek",
    explain:"Menandai objek yang dikenai kata kerja.",
    examples:[
      {jp:"みずをのみます。", romaji:"Mizu o nomimasu.", id:"(Saya) minum air."},
      {jp:"ほんをよみます。", romaji:"Hon o yomimasu.", id:"(Saya) membaca buku."}
    ]
  },
  {
    title:"Partikel に (ni) — waktu / tujuan / lokasi ada",
    explain:"Dipakai untuk waktu, tujuan pergi, atau tempat keberadaan (dengan います/あります).",
    examples:[
      {jp:"がっこうにいきます。", romaji:"Gakkou ni ikimasu.", id:"Pergi ke sekolah."},
      {jp:"7じにおきます。", romaji:"Shichi-ji ni okimasu.", id:"Bangun jam 7."}
    ]
  },
  {
    title:"Partikel で (de) — tempat aktivitas / alat",
    explain:"Menandai tempat terjadinya aksi, atau alat/cara melakukan sesuatu.",
    examples:[
      {jp:"がっこうでべんきょうします。", romaji:"Gakkou de benkyou shimasu.", id:"Belajar di sekolah."},
      {jp:"バスでいきます。", romaji:"Basu de ikimasu.", id:"Pergi naik bus."}
    ]
  },
  {
    title:"Pola です / ます — kalimat sopan dasar",
    explain:"です = adalah (untuk kata benda/sifat). ます = bentuk sopan kata kerja.",
    examples:[
      {jp:"わたしはがくせいです。", romaji:"Watashi wa gakusei desu.", id:"Saya adalah siswa."},
      {jp:"まいにちべんきょうします。", romaji:"Mainichi benkyou shimasu.", id:"Setiap hari (saya) belajar."}
    ]
  }
];

const GRAMMAR_QUIZ = [
  {q:"わたし___がくせいです。", answer:"は", options:["は","を","に","で"], hint:"Penanda topik"},
  {q:"みず___のみます。", answer:"を", options:["は","が","を","に"], hint:"Objek dari kata kerja 'minum'"},
  {q:"がっこう___いきます。", answer:"に", options:["を","に","で","が"], hint:"Tujuan pergi"},
  {q:"うち___べんきょうします。", answer:"で", options:["に","を","で","は"], hint:"Tempat melakukan aktivitas"},
  {q:"ねこ___すきです。", answer:"が", options:["は","が","を","で"], hint:"Suka sesuatu (penekanan/subjek)"},
  {q:"ともだち___あそびます。", answer:"と", options:["と","を","に","で"], hint:"Bersama dengan (bersama teman)"},
  {q:"7じ___おきます。", answer:"に", options:["は","を","に","で"], hint:"Waktu"},
  {q:"パン___たべます。", answer:"を", options:["は","が","を","に"], hint:"Objek dari 'makan'"}
];

const LISTENING = [
  {jp:"おはようございます。", romaji:"ohayou gozaimasu", answer:"Selamat pagi", choices:["Selamat pagi","Selamat malam","Terima kasih","Sampai jumpa"]},
  {jp:"わたしはがくせいです。", romaji:"watashi wa gakusei desu", answer:"Saya adalah siswa", choices:["Saya adalah siswa","Saya suka sekolah","Saya pergi ke sekolah","Saya guru"]},
  {jp:"みずをのみます。", romaji:"mizu o nomimasu", answer:"Saya minum air", choices:["Saya makan nasi","Saya minum air","Saya membaca buku","Saya pergi ke sekolah"]},
  {jp:"これはほんです。", romaji:"kore wa hon desu", answer:"Ini adalah buku", choices:["Itu adalah tas","Ini adalah buku","Ini adalah pensil","Itu adalah sekolah"]},
  {jp:"ねこがすきです。", romaji:"neko ga suki desu", answer:"Saya suka kucing", choices:["Saya punya kucing","Saya suka kucing","Itu kucing","Kucing itu besar"]},
  {jp:"あしたがっこうにいきます。", romaji:"ashita gakkou ni ikimasu", answer:"Besok pergi ke sekolah", choices:["Besok pergi ke sekolah","Hari ini belajar","Kemarin ke sekolah","Besok libur"]},
  {jp:"おなまえはなんですか。", romaji:"onamae wa nan desu ka", answer:"Siapa namamu?", choices:["Apa kabar?","Siapa namamu?","Berapa umurmu?","Di mana rumahmu?"]},
  {jp:"すみません、トイレはどこですか。", romaji:"sumimasen, toire wa doko desu ka", answer:"Permisi, toilet di mana?", choices:["Permisi, ini apa?","Permisi, toilet di mana?","Maaf, saya terlambat","Permisi, berapa harganya?"]}
];

const SENTENCE_GAME = [
  {words:["わたし","は","がくせい","です"], answer:"わたしはがくせいです", meaning:"Saya adalah siswa."},
  {words:["みず","を","のみます"], answer:"みずをのみます", meaning:"(Saya) minum air."},
  {words:["ねこ","が","すき","です"], answer:"ねこがすきです", meaning:"(Saya) suka kucing."},
  {words:["がっこう","に","いきます"], answer:"がっこうにいきます", meaning:"(Saya) pergi ke sekolah."},
  {words:["これ","は","ほん","です"], answer:"これはほんです", meaning:"Ini adalah buku."},
  {words:["にほんご","を","べんきょう","します"], answer:"にほんごをべんきょうします", meaning:"(Saya) belajar bahasa Jepang."}
];
