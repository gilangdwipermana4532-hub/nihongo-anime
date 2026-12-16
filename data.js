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
  ["わ","wa","わたし (watashi) = saya"],["を","wo","(partikel objek)"],["ん","n","ほん (hon) = buku"],
  // Dakuon & Handakuon
  ["が","ga","がくせい (gakusei) = mahasiswa"],["ぎ","gi","ぎんこう (ginkou) = bank"],["ぐ","gu","ぐんたい (guntai) = militer"],["げ","ge","げんき (genki) = sehat"],["ご","go","ごはん (gohan) = nasi"],
  ["ざ","za","ざっし (zasshi) = majalah"],["じ","ji","じかん (jikan) = waktu"],["ず","zu","ずしょ (zusho) = buku"],["ぜ","ze","ぜんぶ (zenbu) = semuanya"],["ぞ","zo","ぞう (zou) = gajah"],
  ["だ","da","だいがく (daigaku) = universitas"],["ぢ","ji","鼻ぢ (hanaji) = mimisan"],["づ","zu","つづく (tsuzuku) = berlanjut"],["で","de","でんわ (denwa) = telepon"],["ど","do","ドア (doa) = pintu"],
  ["ば","ba","ばたけ (batake) = ladang"],["び","bi","びじゅつかん (bijutsukan) = museum seni"],["ぶ","bu","ぶたにく (butaniku) = daging babi"],["べ","be","べんきょう (benkyou) = belajar"],["ぼ","bo","ぼうし (boushi) = topi"],
  ["ぱ","pa","ぱん (pan) = roti"],["ぴ","pi","ぴあノ (piano) = piano"],["ぷ","pu","ぷりん (purin) = puding"],["ぺ","pe","ぺこぺこ (pekopeko) = lapar"],["ぽ","ぽ","ぽすと (posuto) = kotak pos"],
  // Yoon (Kombinasi)
  ["きゃ","kya","きゃく (kyaku) = tamu"],["きゅ","kyu","きゅうしゅう (kyuushuu) = Kyushu"],["きょ","kyo","きょうと (kyouto) = Kyoto"],
  ["しゃ","sha","しゃしん (shashin) = foto"],["しゅ","shu","しゅうまつ (shuumatsu) = akhir pekan"],["しょ","sho","しょくじ (shokuji) = makan"],
  ["ちゃ","cha","おちゃ (ocha) = teh"],["ちゅ","chu","ちゅうがく (chuugaku) = SMP"],["ちょ","cho","ちょきん (chokin) = tabungan"],
  ["にゃ","nya","にゃんこ (nyanko) = kucing"],["にゅ","nyu","にゅうがく (nyuugaku) = masuk sekolah"],["にょ","nyo","にょろにょろ (nyoronyoro) = melata"],
  ["ひゃ","hya","ひゃく (hyaku) = seratus"],["ひゅ","hyu","ひゅーひゅー (hyuu hyuu) = angin berdesing"],["ひょ","hyo","ひょっとこ (hyottoko) = topeng tradisional"],
  ["みゃ","mya","みやこ (miyako) = ibu kota"],["みゅ","myu","ミュージカル (myuujikaru) = musikal"],["みょ","myo","みょうじ (myouji) = nama keluarga"],
  ["りゃ","rya","りゃくじ (ryakuji) = kanji disederhanakan"],["りゅ","ryu","りゅう (ryuu) = naga"],["りょ","ryo","りょこう (ryokou) = tamasya"],
  ["ぎゃ","gya","ぎゃく (gyaku) = kebalikan"],["ぎゅ","gyu","ぎゅうにゅう (gyuunyuu) = susu sapi"],["ぎょ","gyo","ぎょぎょう (gyogyou) = perikanan"],
  ["じゃ","ja","じゃま (jama) = gangguan"],["じゅ","ju","じゅぎょう (jugyou) = pelajaran"],["じょ","jo","じょうず (jouzu) = pandai"],
  ["びゃ","bya","びゃくや (byakuya) = malam kutub"],["びゅ","byu","びゅーん (byuun) = melesat"],["びょ","byo","びょういん (byouin) = rumah sakit"],
  ["ぴゃ","pya","ぴゃー (pyaa) = suara ciutan"],["ぴゅ","pyu","ぴゅー (pyuu) = tiupan angin"],["ぴょ","pyo","ぴょんぴょん (pyon pyon) = melompat-lompat"]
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
    {jp:"おねがいします", romaji:"onegaishimasu", id:"Tolong / Mohon", ex:"みずをおねがいします。 (Tolong airnya.)"},
    {jp:"げんきですか", romaji:"genki desu ka", id:"Apa kabar?", ex:"げんきですか。 (Apa kabar?)"},
    {jp:"はい", romaji:"hai", id:"Ya", ex:"はい、わかりました。 (Ya, mengerti.)"},
    {jp:"いいえ", romaji:"iie", id:"Tidak", ex:"いいえ、わかりません。 (Tidak, tidak mengerti.)"},
    {jp:"わかりました", romaji:"wakarimashita", id:"Mengerti / Paham", ex:"はい、わかりました。 (Ya, mengerti.)"},
    {jp:"わかりません", romaji:"wakarimasen", id:"Tidak mengerti", ex:"すみません、わかりません。 (Maaf, tidak mengerti.)"},
    {jp:"おやすみなさい", romaji:"oyasuminasai", id:"Selamat tidur", ex:"おやすみなさい。 (Selamat tidur.)"},
    {jp:"いってらっしゃい", romaji:"itterasshai", id:"Semoga selamat", ex:"いってらっしゃい、せんせい。 (Semoga selamat, guru.)"},
    {jp:"ただいま", romaji:"tadaima", id:"Aku pulang", ex:"ただいま。 (Aku pulang.)"},
    {jp:"おかえりなさい", romaji:"okaerinasai", id:"Selamat datang pulang", ex:"おかえりなさい。 (Selamat datang pulang.)"},
    {jp:"よろしくおねがいします", romaji:"yoroshiku onegaishimasu", id:"Mohon kerja samanya", ex:"よろしくおねがいします。 (Mohon kerja samanya.)"},
    {jp:"おじゃまします", romaji:"ojamashimasu", id:"Permisi (masuk rumah)", ex:"おじゃまします。 (Permisi, saya masuk.)"},
    {jp:"おそまつさま", romaji:"osomatsukusa", id:"Terima kasih (Tahun Baru)", ex:"おそまつさま、ごちそうさまでした。 (Terima kasih, sajian enak.)"},
    {jp:"しつれいします", romaji:"shitsureishimasu", id:"Permisi (keluar rumah)", ex:"しつれいします。 (Permisi, saya pergi.)"},
    {jp:"おつかれさま", romaji:"otsukaresama", id:"Tetap semangat", ex:"おつかれさま、せんせい。 (Tetap semangat, guru.)"},
    {jp:"どういたしまして", romaji:"dou itashimashite", id:"Sama-sama / Tidak apa-apa", ex:"どういたしまして。 (Sama-sama.)"},
    {jp:"たのしい", romaji:"tanoshii", id:"Menyenangkan", ex:"きょうはたのしいです。 (Hari ini menyenangkan.)"},
    {jp:"ふしぎ", romaji:"fushigi", id:"Aneh / Heran", ex:"ふしぎなえがおです。 (Wajahnya aneh.)"},
    {jp:"きょうきん", romaji:"kioukin", id:"Gelisah", ex:"きょうきんがあります。 (Ada rasa gelisah.)"}  ],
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
,
    {jp:"ひじゅう", romaji:"hijuju", id:"Eleven (11)", ex:"ひじゅうさいです。 (Usia 11 tahun.)"},
    {jp:"じゅうに", romaji:"juuni", id:"Twelve (12)", ex:"じゅうににちです。 (Tanggal 12.)"},
    {jp:"じゅうさん", romaji:"juusan", id:"Thirteen (13)", ex:"じゅうさんさいです。 (Usia 13 tahun.)"},
    {jp:"じゅうよん", romaji:"juuyon", id:"Fourteen (14)", ex:"じゅうよんさいです。 (Usia 14 tahun.)"},
    {jp:"じゅうご", romaji:"juugo", id:"Fifteen (15)", ex:"じゅうごさいです。 (Usia 15 tahun.)"},
    {jp:"ひゃく", romaji:"hyaku", id:"Seratus (100)", ex:"ひゃくえんだ。 (Nilainya 100 yen.)"},
    {jp:"せん", romaji:"sen", id:"Seribu (1000)", ex:"せんえんあります。 (Ada 1000 yen.)"},
    {jp:"まん", romaji:"man", id:"Sepuluh ribu (10000)", ex:"まんえんです。 (10.000 yen.)"}  ],
  hari: [
    {jp:"げつようび", romaji:"getsuyoubi", id:"Senin", ex:"げつようびにテストがあります。 (Ada tes hari Senin.)"},
    {jp:"かようび", romaji:"kayoubi", id:"Selasa", ex:"かようびはやすみです。 (Selasa libur.)"},
    {jp:"すいようび", romaji:"suiyoubi", id:"Rabu", ex:"すいようびにべんきょうします。 (Belajar hari Rabu.)"},
    {jp:"もくようび", romaji:"mokuyoubi", id:"Kamis", ex:"もくようびにサッカーをします。 (Main bola hari Kamis.)"},
    {jp:"きんようび", romaji:"kinyoubi", id:"Jumat", ex:"きんようびはたのしいです。 (Jumat itu menyenangkan.)"},
    {jp:"どようび", romaji:"doyoubi", id:"Sabtu", ex:"どようびにえいがをみます。 (Nonton film hari Sabtu.)"},
    {jp:"にちようび", romaji:"nichiyoubi", id:"Minggu", ex:"にちようびはやすみます。 (Minggu istirahat.)"}
,
    {jp:"きょう", romaji:"kyou", id:"Hari ini", ex:"きょうはげつようびです。 (Hari ini Senin.)"},
    {jp:"あした", romaji:"ashita", id:"Besok", ex:"あしたはにちようびです。 (Besok Minggu.)"},
    {jp:"きのう", romaji:"kinou", id:"Kemarin", ex:"きのうはテストでした。 (Kemarin ada tes.)"},
    {jp:"まいにち", romaji:"mainichi", id:"Setiap hari", ex:"まいにちべんきょうします。 (Belajar setiap hari.)"},
    {jp:"あるき", romaji:"aruki", id:"Suatu hari / kemarin-kemarin", ex:"あるきあさって、でんしゃをみます。 (Suatu hari nanti, nonton kereta.)"}  ],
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
    {jp:"おちゃ", romaji:"ocha", id:"Teh", ex:"おちゃをのみましょう。 (Ayo minum teh.)"},
    {jp:"みかん", romaji:"mikan", id:"Jeruk mandarin", ex:"みかんをたべます。 (Makan jeruk.)"},
    {jp:"とうもろこし", romaji:"toumorokoshi", id:"Jagung", ex:"とうもろこしがおいしいです。 (Jagungnya enak.)"},
    {jp:"にんじん", romaji:"ninjin", id:"Wortel", ex:"にんじんをよくります。 (Memotong wortel.)"},
    {jp:"たまねぎ", romaji:"tamanegi", id:"Bawang bombai", ex:"たまねぎをきります。 (Memotong bawang.)"},
    {jp:"みかん", romaji:"mikan", id:"Jeruk", ex:"みかんをたべます。 (Makan jeruk.)"}
  ],
  warna: [
    {jp:"あか", romaji:"aka", id:"Merah", ex:"あかのへやがあります。 (Ada kamar merah.)"},
    {jp:"あお", romaji:"ao", id:"Biru", ex:"あおがすきです。 (Suka warna biru.)"},
    {jp:"きいろ", romaji:"kiiro", id:"Kuning", ex:"きいろのみずうみです。 (Danau kuning.)"},
    {jp:"みどりの", romaji:"midori no", id:"Hijau", ex:"みどりのはながあります。 (Ada bunga hijau.)"},
    {jp:"しろ", romaji:"shiro", id:"Putih", ex:"しろいぬがいます。 (Ada anjing putih.)"},
    {jp:"くろ", romaji:"kuro", id:"Hitam", ex:"くろいねこです。 (Kucing hitam.)"},
    {jp:"むらさき", romaji:"murasaki", id:"Ungu", ex:"むらさきのスカートをきましています。 (Memakai rok ungu.)"},
    {jp:"ちずるど", romaji:"chizurudo", id:"Pink", ex:"ちずるどがすきです。 (Suka pink.)"}
  ],
  hewancha: [
    {jp:"いぬ", romaji:"inu", id:"Anjing", ex:"いぬがいます。 (Ada anjing.)"},
    {jp:"ねこ", romaji:"neko", id:"Kucing", ex:"ねこがかわいいです。 (Kucingnya imut.)"},
    {jp:"とり", romaji:"tori", id:"Burung", ex:"とりがとんでいきます。 (Burung terbang.)"},
    {jp:"さめ", romaji:"same", id:"Hiu", ex:"さめはふかいです。 (Hinya dalam.)"},
    {jp:"うさぎ", romaji:"usagi", id:"Kelinci", ex:"うさぎははしります。 (Kelinci berlari.)"},
    {jp:"きつね", romaji:"kitsune", id:"Rubah", ex:"きつねのえがおがかわいいです。 (Wajah rubahnya lucu.)"},
    {jp:"りょうお", romaji:"ryouou", id:"Singa", ex:"りょうおはたけしいです。 (Singa itu gagah.)"},
    {jp:"しろいぬ", romaji:"shiroinu", id:"Anjing putih", ex:"しろいぬがとまっています。 (Anjing putih menunggu.)"}
  ],
  tempat: [
    {jp:"がっこう", romaji:"gakkou", id:"Sekolah", ex:"がっこうへいきます。 (Pergi ke sekolah.)"},
    {jp:"うち", romaji:"uchi", id:"Rumah", ex:"うちでおきます。 (Tidur di rumah.)"},
    {jp:"えき", romaji:"eki", id:"Stasiun", ex:"えきまでいきます。 (Pergi sampai stasiun.)"},
    {jp:"スーパー", romaji:"suupaa", id:"Supermarket", ex:"スーパーへいきます。 (Pergi ke supermarket.)"},
    {jp:"へや", romaji:"heya", id:"Kamar", ex:"へやをたいそうします。 (Berolahraga di kamar.)"},
    {jp:"トイレ", romaji:"toire", id:"Toilet", ex:"トイレをさがします。 (Mencari toilet.)"},
    {jp:"しつ", romaji:"shitsu", id:"Ruang/kelas", ex:"しつにいます。 (Ada di ruang kelas.)"},
    {jp:"でんしゃ", romaji:"densha", id:"Kereta", ex:"でんしゃにのります。 (Naik kereta.)"}
  ],
  tubuh: [
    {jp:"あたま", romaji:"atama", id:"Kepala", ex:"あたまがいたいです。 (Kepala sakit.)"},
    {jp:"め", romaji:"me", id:"Mata", ex:"めがさけていません。 (Mata belum terbuka.)"},
    {jp:"はな", romaji:"hana", id:"Hidung", ex:"はながおおきいです。 (Hidungnya besar.)"},
    {jp:"くち", romaji:"kuchi", id:"Mulut", ex:"くちをへらします。 (Memecahkan mulut — contoh sederhana.)"},
    {jp:"て", romaji:"te", id:"Tangan", ex:"てをあらいます。 (Mencuci tangan.)"},
    {jp:"あし", romaji:"ashi", id:"Kaki", ex:"あしをくじいてしまいます。 (Kaki terkilir — contoh sederhana.)"},
    {jp:"むね", romaji:"mune", id:"Dada", ex:"むねがいたいです。 (Dada sakit.)"},
    {jp:"ほおか", romaji:"hoouka", id:"Telinga", ex:"ほおかをさわたります。 (Mengorek telinga — contoh sederhana.)"}
  ],
  perasaan: [
    {jp:"たのしい", romaji:"tanshi", id:"Senang", ex:"えいががたのしいです。 (Filmnya seru.)"},
    {jp:"かなしい", romaji:"kanashii", id:"Sedih", ex:"かなしいえほんです。 (Buku yang sedih.)"},
    {jp:"おこる", romaji:"okoru", id:"Marah", ex:"おこらないでください。 (Jangan marah.)"},
    {jp:"こわい", romaji:"kowai", id:"Takut", ex:"かぶとがこわいです。 (Keraknya menakutkan.)"},
    {jp:"うれしい", romaji:"ureshii", id:"Gembira", ex:"プレゼントがうれしいです。 (Kado itu membuat gembira.)"},
    {jp:"たいへん", romaji:"taihen", id:"Panas/lelah", ex:"たいへんだったです。 (Sangat berat.)"},
    {jp:"やすむ", romaji:"yasumu", id:"Istirahat", ex:"やすみます。 (Istirahat.)"},
    {jp:"きもち", romaji:"kimochi", id:"Perasaan", ex:"きもちがいいです。 (Perasaannya enak.)"}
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
  {k:"生", meaning:"hidup / lahir", on:"セイ、ショウ", kun:"い(きる)、う(まれる)", stroke:5, words:"先生 (せんせい) — guru\n学生 (がくせい) — siswa", speak:"せんせい"},
  {k:"耳", meaning:"telinga", on:"ジ", kun:"みみ", stroke:10, words:"耳 (みみ) — telinga\n耳をすます (みみをすます) — mendengarkan", speak:"みみ"},
  {k:"手", meaning:"tangan", on:"シュ、テイ", kun:"て", stroke:4, words:"手 (て) — tangan\n手紙 (てがみ) — surat", speak:"て"},
  {k:"足", meaning:"kaki / cukup", on:"ソク、ジュク", kun:"あし、たり(る)", stroke:7, words:"足 (あし) — kaki\n足す (たす) — menambah", speak:"あし"},
  {k:"心", meaning:"hati / pikiran", on:"シン、シン", kun:"こころ", stroke:4, words:"心 (こころ) — hati\n中心 (ちゅうしん) — pusat", speak:"こころ"},
  {k:"友", meaning:"teman", on:"ユウ", kun:"とも", stroke:4, words:"友達 (ともだち) — teman\n友人 (ゆうじん) — teman/kawan", speak:"ともだち"},
  {k:"家", meaning:"rumah / keluarga", on:"カ、ケ", kun:"いえ、や", stroke:10, words:"家 (いえ) — rumah\n家族 (かぞく) — keluarga", speak:"いえ"},
  {k:"食", meaning:"makan / makanan", on:"ショク", kun:"た(べる)、く(う)", stroke:9, words:"食 (しょく) — makan\n食べ物 (たべもの) — makanan", speak:"たべもの"},
  {k:"飲", meaning:"minum", on:"イン", kun:"の(む)", stroke:12, words:"飲み物 (のみの) — minuman\n飲む (のむ) — minum", speak:"のむ"},
  {k:"買", meaning:"membeli", on:"バイ", kun:"か(う)", stroke:18, words:"買う (かう) — membeli\n買い物 (かいもの) — belanja", speak:"かいもの"},
  {k:"高", meaning:"tinggi / mahal", on:"コウ", kun:"た(かい)", stroke:10, words:"高い (たかい) — mahal/tinggi\n高 (たか) — tinggi", speak:"たかい"},
  {k:"安", meaning:"murah / tenang", on:"アン", kun:"やす(い)", stroke:9, words:"安い (やすい) — murah\n安全 (あんぜん) — aman", speak:"やすい"},
  {k:"新", meaning:"baru", on:"シン", kun:"あ(たり)", stroke:13, words:"新しい (あたらしい) — baru\n新聞 (しんぶん) — koran", speak:"あたらしい"},
  {k:"古", meaning:"lama / kuno", on:"コ", kun:"ふる(い)", stroke:6, words:"古い (ふるい) — lama\n古文 (こぶん) — tulisan kuno", speak:"ふるい"},
  {k:"快", meaning:"cepat / enak", on:"カイ", kun:"はや(い)", stroke:7, words:"早い (はやい) — cepat/awal\n快 (かい) — cepat/enak", speak:"はやい"},
  {k:"遅", meaning:"terlambat / lambat", on:"チ", kun:"おそ(い)", stroke:12, words:"遅い (おそい) — lambat/terlambat\n遅刻 (ちこく) — terlambat", speak:"おそい"},
  {k:"難", meaning:"sulit / sulit", on:"ナン", kun:"む(ずかしい)", stroke:19, words:"難しい (むずかしい) — sulit\n困難 (こんなん) — kesulitan", speak:"むずかしい"},
  {k:"易", meaning:"mudah / ringan", on:"エキ", kun:"やす(い)", stroke:8, words:"安い (やすい) — murah\n容易 (ようい) — mudah", speak:"やすい"},
  {k:"長", meaning:"panjang / lama", on:"チョウ", kun:"なが(い)", stroke:8, words:"長い (ながい) — panjang\n長い間 (ながあいだ) — lama sekali", speak:"ながい"},
  {k:"短", meaning:"pendek", on:"タン", kun:"みじ(かい)", stroke:11, words:"短い (みじかい) — pendek\n短 (たん) — pendek", speak:"みじかい"},
  {k:"広", meaning:"luas / lebar", on:"コウ", kun:"ひろ(い)", stroke:15, words:"広い (ひろい) — luas\n広場 (ひろば) — lapangan", speak:"ひろい"},
  {k:"忙", meaning:"sibuk", on:"ボウ", kun:"いそ(がしい)", stroke:11, words:"忙しい (いそがしい) — sibuk\n繁忙 (はんぼう) — sibuk/ramai", speak:"いそがしい"},
  {k:"病", meaning:"sakit / penyakit", on:"ビョウ", kun:"やまい", stroke:10, words:"病気 (びょうき) — penyakit\n病室 (びょうしつ) — ruang rawat", speak:"びょうき"},
  {k:"医", meaning:"dokter / medis", on:"イ", kun:"い(れる)、い(す)", stroke:9, words:"医者 (いしゃ) — dokter\n医学 (いがく) — kedokteran", speak:"いしゃ"},
  {k:"名", meaning:"nama / terkenal", on:"メイ、ミョウ", kun:"な", stroke:6, words:"名前 (なまえ) — nama\n有名 (ゆうめい) — terkenal", speak:"なまえ"},
  {k:"色", meaning:"warna", on:"シク、シャク", kun:"いろ", stroke:9, words:"色 (いろ) — warna\n景色 (けしき) — pemandangan", speak:"いろ"},
  {k:"味", meaning:"rasa / selera", on:"ミ", kun:"あじ", stroke:8, words:"味 (あじ) — rasa\n美味しい (おいしい) — enak", speak:"おいしい"},
  {k:"形", meaning:"bentuk / bentuk", on:"ケイ", kun:"かたち", stroke:7, words:"形 (かたち) — bentuk\n形成 (けいせい) — pembentukan", speak:"かたち"},
  {k:"空", meaning:"langit / kosong", on:"クウ", kun:"そら", stroke:8, words:"空 (そら) — langit\n空っぽ (からっぽ) — kosong", speak:"そら"},
  {k:"時", meaning:"waktu / waktu", on:"ジ、ジ", kun:"とき", stroke:9, words:"時間 (じかん) — waktu\n時 (とき) — waktu", speak:"じかん"},
  {k:"間", meaning:"antara / durasi", on:"カン", kun:"あいだ", stroke:6, words:"間 (あいだ) — antara\n中間 (ちゅうかん) — tengah", speak:"あいだ"},
  {k:"朝", meaning:"pagi / pagi", on:"チョウ、アサ", kun:"あさ", stroke:12, words:"朝 (あさ) — pagi\n朝夕 (ちょうしゃく) — pagi dan sore", speak:"あさ"},
  {k:"昼", meaning:"siang / tengah hari", on:"チュウ", kun:"ひる", stroke:8, words:"昼 (ひる) — siang\n昼間 (ひるま) — siang hari", speak:"ひる"},
  {k:"夜", meaning:"malam / malam", on:"ヤ", kun:"よる", stroke:8, words:"夜 (よる) — malam\n昨夜 (さくや) — tadi malam", speak:"よる"},
  {k:"春", meaning:"musim semi", on:"シュン", kun:"はる", stroke:9, words:"春 (はる) — musim semi\n新春 (しんしゅん) — musim semi yang baru", speak:"はる"},
  {k:"夏", meaning:"musim panas", on:"カ、ゲ", kun:"なつ", stroke:10, words:"夏 (なつ) — musim panas\n夏休み (なつやすみ) — libur musim panas", speak:"なつ"},
  {k:"秋", meaning:"musim gugur", on:"シュウ", kun:"あき", stroke:9, words:"秋 (あき) — musim gugur\n秋 (あき) — musim gugur", speak:"あき"},
  {k:"冬", meaning:"musim dingin", on:"トウ", kun:"ふゆ", stroke:5, words:"冬 (ふゆ) — musim dingin\n冬休み (ふゆやすみ) — libur musim dingin", speak:"ふゆ"},
  {k:"東", meaning:"timur / timur", on:"トウ", kun:"ひがし", stroke:8, words:"東 (ひがし) — timur\n東京 (とうきょう) — Tokyo", speak:"ひがし"},
  {k:"南", meaning:"selatan / selatan", on:"ナン", kun:"みなみ", stroke:9, words:"南 (みなみ) — selatan\n南極 (なんきょく) — kutub selatan", speak:"みなみ"},
  {k:"西", meaning:"barat / barat", on:"sei、に", kun:"にし", stroke:6, words:"西 (にし) — barat\n西 (にし) — barat", speak:"にし"},
  {k:"北", meaning:"utara / utara", on:"ホク", kun:"きた", stroke:5, words:"北 (きた) — utara\n北極 (ほっきょく) — kutub utara", speak:"きた"},
  {k:"車", meaning:"mobil / kereta", on:"シャ", kun:"くるま", stroke:7, words:"車 (くるま) — mobil\n自動車 (じどうしゃ) — mobil", speak:"くるま"},
  {k:"道", meaning:"jalan / jalan", on:"ドウ", kun:"みち", stroke:9, words:"道 (みち) — jalan\n道路 (どうろ) — jalan", speak:"みち"},
  {k:"駅", meaning:"stasiun / stasiun", on:"エキ", kun:"えき", stroke:9, words:"駅 (えき) — stasiun\n駅へ (えきへ) — ke stasiun", speak:"えき"},
  {k:"犬", meaning:"anjing / anjing", on:"ケン", kun:"いぬ", stroke:4, words:"犬 (いぬ) — anjing\n犬 (いぬ) — anjing", speak:"いぬ"},
  {k:"猫", meaning:"kucing / kucing", on:"ネコ", kun:"ねこ", stroke:9, words:"猫 (ねこ) — kucing\n猫 (ねこ) — kucing", speak:"ねこ"},
  {k:"鳥", meaning:"burung / burung", on:"チョウ", kun:"とり", stroke:11, words:"鳥 (とり) — burung\n鳥 (とり) — burung", speak:"とり"},
  {k:"石", meaning:"batu / batu", on:"セキ", kun:"いし", stroke:5, words:"石 (いし) — batu\n石 (いし) — batu", speak:"いし"},
  {k:"話", meaning:"cerita / bicara", on:"ワ、ゴ", kun:"はなし、はな(す)", stroke:13, words:"話す (はなす) — bicara\n話題 (だいはだ) — topik", speak:"はなす"},
  {k:"文", meaning:"bahasa / tulisan", on:"ブン", kun:"ぶん", stroke:4, words:"文 (ぶん) — kalimat\n文章 (ぶんしょう) — tulisan", speak:"ぶん"},
  {k:"愛", meaning:"cinta / kasih", on:"アイ", kun:"あ(い)", stroke:10, words:"愛 (あい) — cinta\n愛犬 (あいけん) — anjing kesayangan", speak:"あい"},
  {k:"幸", meaning:"bahagia / fortuna", on:"コウ", kun:"さいわい", stroke:11, words:"幸せ (しあわせ) — bahagia\n不幸 (ふこう) — naas", speak:"しあわせ"},
  {k:"強", meaning:"kuat / kuat", on:"キョウ", kun:"つよ(い)", stroke:12, words:"強い (つよい) — kuat\n強 (きょう) — kuat", speak:"つよい"},
  {k:"弱", meaning:"lemah / lemah", on:"ジャク", kun:"よわ(い)", stroke:10, words:"弱い (よわい) — lemah\n弱 (じゃく) — lemah", speak:"よわい"},
  {k:"力", meaning:"kekuatan / tenaga", on:"リク", kun:"ちから", stroke:2, words:"力 (ちから) — kekuatan\n力 (りょく) — kekuatan", speak:"ちから"},
  {k:"気", meaning:"semangat / cuaca", on:"キ", kun:"け", stroke:6, words:"天気 (てんき) — cuaca\n気持ち (きもち) — perasaan", speak:"きもち"},
  {k:"息", meaning:"napas / embusan", on:"ソク", kun:"いき", stroke:7, words:"息 (いき) — napas\n呼吸 (こきゅう) — pernapasan", speak:"いき"},
  {k:"円", meaning:"yen / lingkaran", on:"エン", kun:"まる", stroke:4, words:"円 (えん) — yen\n円 (まる) — lingkaran", speak:"えん"},
  {k:"万", meaning:"sepuluh ribu", on:"マン", kun:"よろ", stroke:3, words:"万 (まん) — sepuluh ribu\n万一 (まんいち) — kalau-kalau", speak:"まん"},
  {k:"点", meaning:"titik / poin", on:"テン", kun:"てん", stroke:9, words:"点 (てん) — titik\n時間 (じかん) — waktu", speak:"てん"},
  {k:"分", meaning:"menit / bagian", on:"ブン", kun:"ふ(ん)", stroke:4, words:"分 (ふん) — menit\n部分 (ぶぶん) — bagian", speak:"ふん"},
  {k:"先", meaning:"depan / terdahulu", on:"セン", kun:"さき", stroke:6, words:"先 (さき) — depan\n先生 (せんせい) — guru", speak:"さき"},
  {k:"後", meaning:"belakang / kemudian", on:"ゴ、コウ", kun:"あと", stroke:6, words:"後 (あと) — belakang\n午後 (ごご) — sore", speak:"あと"}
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
  },
  {
    title:"Bentuk negatif ません (masen)",
    explain:"Ganti kata kerja ます dengan ません untuk menyatakan tidak melakukan sesuatu.",
    examples:[
      {jp:"みずをのみません。", romaji:"Mizu o nomimasen.", id:"(Saya) tidak minum air."},
      {jp:"がっこうにいきません。", romaji:"Gakkou ni ikimasen.", id:"(Saya) tidak pergi ke sekolah."}
    ]
  },
  {
    title:"Bentuk lampau ました / ませんでした",
    explain:"Ganti ます menjadi ました (telah). Ganti ません menjadi ませんでした (tidak).",
    examples:[
      {jp:"きのうえいがをみました。", romaji:"Kinou eiga o mimashita.", id:"Kemarin (saya) nonton film."},
      {jp:"さくしゅうえきでんしゃにのりませんでした。", romaji:"Sakujuu eki densha ni norimasen deshita.", id:"Minggu lalu (saya) tidak naik kereta."}
    ]
  },
  {
    title:"Bentuk たい — ingin melakukan",
    explain:"Kata kerja dasar + たい desu untuk menyatakan ingin melakukan sesuatu.",
    examples:[
      {jp:"えいがをみたいです。", romaji:"Eiga o mitai desu.", id:"(Saya) ingin nonton film."},
      {jp:"にほんごをべんきょうしたいです。", romaji:"Nihongo o benkyou shitai desu.", id:"(Saya) ingin belajar bahasa Jepang."}
    ]
  },
  {
    title:"Bentuk ず — belum / tidak (formal)",
    explain:"Kata kerja dasar + ず untuk menyatakan belum atau tidak (lebih formal).",
    examples:[
      {jp:"ほんよまず。", romaji:"Hon o yomazu.", id:"Belum membaca buku."},
      {jp:"いきませんで。", romaji:"Ikimasen de.", id:"Tidak pergi."}
    ]
  },
  {
    title:"Bentuk て — sedang melakukan / dan",
    explain:"Kata kerja + て menyatakan sedang melakukan atau hubungan dan.",
    examples:[
      {jp:"いまべんきょうしています。", romaji:"Ima benkyou shite imasu.", id:"Sekarang (saya) sedang belajar."},
      {jp:"ほんをよんで、みずをのみます。", romaji:"Hon o yonde, mizu o nomimasu.", id:"Membaca buku, lalu minum air."}
    ]
  },
  {
    title:"Bentuk ている — keadaan / kebiasaan",
    explain:"Kata kerja + ている menyatakan keadaan atau kebiasaan.",
    examples:[
      {jp:"いま、ねています。", romaji:"Ima, nete imasu.", id:"Sekarang (saya) sedang tidur."},
      {jp:"まいにち、さかします。", romaji:"Mainichi, sakimasu.", id:"Setiap hari (saya) menabur."}
    ]
  },
  {
    title:"Bentuk たら — setelah / jika",
    explain:"Kata kerja + たら menyatakan setelah atau jika.",
    examples:[
      {jp:"たべたら、もうです。", romaji:"Tabetara, mou desu.", id:"Setelah makan, sudah selesai."},
      {jp:"あめがふるたら、いきません。", romaji:"Ame ga futara, ikimasen.", id:"Jika hujan turun, tidak pergi."}
    ]
  },
  {
    title:"Bentuk る — bisa / mampu",
    explain:"Kata kerja + る menyatakan bisa atau mampu.",
    examples:[
      {jp:"にほんごを話せます。", romaji:"Nihongo o hanasemasu.", id:"(Saya) bisa bicara bahasa Jepang."},
      {jp:"えきまではいけます。", romaji:"Eki made ikeyasu.", id:"(Saya) bisa sampai stasiun."}
    ]
  },
  {
    title:"Bentuk される / られる — di- / oleh",
    explain:"Kata kerja + される menyatakan di- atau oleh.",
    examples:[
      {jp:"えいがをみられる。", romaji:"Eiga o mirareru.", id:"Film dapat ditonton."},
      {jp:"かさをさす。", romaji:"Kasa o susu.", id:"Memasang payung."}
    ]
  },
  {
    title:"Bentuk も — juga",
    explain:"も berarti 'juga' untuk subjek atau objek.",
    examples:[
      {jp:"わたしもがくせいです。", romaji:"Watashi mo gakusei desu.", id:"Saya juga siswa."},
      {jp:"みずもをのみます。", romaji:"Mizu mo o nomimasu.", id:"Juga minum air."}
    ]
  },
  {
    title:"Bentuk も — juga (untuk kata kerja)",
    explain:"も bisa dipakai untuk kata kerja yang juga dilakukan.",
    examples:[
      {jp:"べんきょうもします。", romaji:"Benkyou mo shimasu.", id:"(Saya) juga belajar."},
      {jp:"あそびもします。", romaji:"Asobi mo shimasu.", id:"(Saya) juga bermain."}
    ]
  },
  {
    title:"Bentuk も — juga (untuk kata benda)",
    explain:"も bisa dipakai untuk kata benda yang juga ada atau juga dilakukan.",
    examples:[
      {jp:"ほんもがあります。", romaji:"Hon mo ga arimasu.", id:"Juga ada buku."},
      {jp:"えきもあります。", romaji:"Eki mo arimasu.", id:"Juga ada stasiun."}
    ]
  },
  {
    title:"Bentuk も — juga (untuk kata sifat)",
    explain:"も bisa dipakai untuk kata sifat yang juga berlaku.",
    examples:[
      {jp:"たかいもです。", romaji:"Takai mo desu.", id:"Juga mahal."},
      {jp:"やすいもです。", romaji:"Yasui mo desu.", id:"Juga murah."}
    ]
  },
  {
    title:"Bentuk も — juga (untuk pertanyaan)",
    explain:"も bisa dipakai untuk pertanyaan yang juga.",
    examples:[
      {jp:"えきもありません。", romaji:"Eki mo arimasen.", id:"Tidak ada stasiun juga."},
      {jp:"ほんもありません。", romaji:"Hon mo arimasen.", id:"Tidak ada buku juga."}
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
  {words:["にほんご","を","べんきょう","します"], answer:"にほんごをべんきょうします", meaning:"(Saya) belajar bahasa Jepang."},
  // Dakuon & Handakuon
  ["ガ","ga","ガス (gasu) = gas"],["ギ","gi","ギター (gitaa) = gitar"],["グ","gu","グラス (gurasu) = gelas"],["ゲ","ge","ゲーム (geemu) = game"],["ゴ","go","ゴリラ (gorira) = gorila"],
  ["ザ","za","ザル (zaru) = singkong"],["ジ","ji","ジャケット (jakketto) = jaket"],["ズ","zu","ズボン (zubon) = celana"],["ゼ","ze","ゼロ (zero) = nol"],["ゾ","zo","ゾーン (zoon) = zona"],
  ["ダ","da","ダンス (dansu) = tarian"],["ヂ","ji","ヂーゼル (jiizeru) = diesel"],["ヅ","zu","ヅラ (zura) = wig"],["デ","de","デパート (depaa) = departemen store"],["ド","do","ドア (doa) = pintu"],
  ["バ","ba","バッグ (baggu) = tas"],["ビ","bi","ビール (biiru) = bir"],["ブ","bu","ブラシ (burashi) = sikat"],["ベ","be","ベッド (beddo) = tempat tidur"],["ボ","bo","ボタン (botan) = kancing"],
  ["パ","pa","パンツ (pantsu) = celana dalam"],["ピ","pi","ピンク (pinku) = merah muda"],["プ","pu","プール (puuru) = kolam renang"],["ペ","pe","ペン (pen) = pulpen"],["ポ","po","ポケット (poketto) = saku"],
  // Yoon (Kombinasi)
  ["キャ","kya","キャップ (kyappu) = topi pet"],["キュ","kyu","キューピッド (kyuupiddo) = cupid"],["キョ","kyo","ギョーザ (gyouza) = gyoza"],
  ["シャ","sha","シャツ (shatsu) = kemeja"],["シュ","shu","シュークリーム (shuukuriimu) = kue sus"],["ショ","sho","ショップ (shoppu) = toko"],
  ["チャ","cha","チャイナ (chaina) = china"],["チュ","chu","チューリップ (chuurippu) = tulip"],["チョ","cho","チョコレート (chokoreeto) = cokelat"],
  ["ニャ","nya","ニャー (nyaa) = suara meow"],["ニュ","nyu","ニュース (nyuusu) = berita"],["ニョ","nyo","ニャンコ (nyanko) = kucing"],
  ["ヒャ","hya","ヒャク (hyaku) = seratus"],["ヒュ","hyu","ヒューズ (hyuuzu) = sekering"],["ヒょ","hyo","ヒョウ (hyou) = salju yang padat"],
  ["ミャ","mya","ミャンマー (myanmaa) = Myanmar"],["ミュ","myu","ミュージアム (myuujiamu) = museum"],["ミョ","myo","ミョウガ (myouga) = jahe jepang"],
  ["リゃ","rya","リョウ (ryou) = sehat"],["リュ","ryu","リュック (ryukku) = tas ransel"],["リョ","ryo","リョーシка (ryoushika) = ..."],
  ["ギャ","gya","ギャング (gyangu) = geng"],["ギュ","gyu","ギュッと (gyutto) = dengan erat"],["ギョ","gyo","ギョーザ (gyouza) = gyoza"],
  ["ジャ","ja","ジャケット (jakketto) = jaket"],["ジュ","ju","ジュース (juusu) = jus"],["ジョ","jo","ジョーク (jooku) = lelucon"],
  ["ビャ","bya","ヒャク (hyaku) = seratus"],["ビゅ","byu","ビュッフェ (byuffe) = prasmanan"],["ビョ","byo","ビョウ (byou) = detik"],
  ["ピャ","pya","ピョンピョン (pyon pyon) = melompat"],["ピュ","pyu","ピュア (pyua) = murni"],["ピョ","pyo","ピョンピョン (pyon pyon) = melompat-lompat"]
];
