// Afterpage — tüm sahte (mock) veriler tek dosyada.
// Yalnızca kamu malı (public domain) eserler kullanılmıştır.

export const GENRES = ['Polisiye', 'Gotik', 'Fantastik', 'Bilimkurgu', 'Klasik']

export const TONES = ['Gerilim', 'Komedi', 'Romantik', 'Epik']

export const books = [
  {
    id: 'dracula',
    spine: 'Dracula',
    title: 'Dracula',
    author: 'Bram Stoker',
    year: 1897,
    genre: 'Gotik',
    tagline: 'Karpatlar’da bir şato, Londra’da bir gölge.',
    summary:
      'Genç avukat Jonathan Harker, Londra’da mülk satın almak isteyen gizemli bir kontla iş görüşmesi için Transilvanya’ya gider. Şatonun kapıları dışarıdan kilitlenince, mektuplar, günlükler ve gazete kupürleriyle örülmüş bir av başlar: karşılarında ölümsüz bir aristokrat, yanlarında yalnızca birbirleri.',
    theme: { accent: '#b3263a', soft: '#e48a95', deep: '#16070b', mid: '#3d0c16', pattern: 'arches' },
    stats: { readers: 12840, discussions: 1432, videos: 3218 },
    promptPlaceholder: 'Ya Jonathan Harker şatodan ilk gece kaçmayı başarsaydı?',
    characters: [
      { id: 'dracula', name: 'Kont Dracula', role: 'Ölümsüz aristokrat', desc: 'Yüzyıllardır Karpatlar’da yaşayan, aynada yansıması olmayan kibar ve ürkütücü ev sahibi. Kibarlığı en keskin silahıdır.' },
      { id: 'jonathan', name: 'Jonathan Harker', role: 'Genç avukat', desc: 'Bir emlak işi için şatoya gelen, günlüğüne her şeyi not eden temkinli ama cesur İngiliz.' },
      { id: 'mina', name: 'Mina Harker', role: 'Hafızanın bekçisi', desc: 'Daktilosu, keskin zekâsı ve soğukkanlılığıyla dağınık kanıtları tek bir hikâyeye dönüştüren öğretmen.' },
      { id: 'vanhelsing', name: 'Abraham Van Helsing', role: 'Profesör ve avcı', desc: 'Bilimle batıl inancı aynı çantada taşıyan Amsterdamlı doktor. İngilizcesi tuhaf, sezgileri kusursuz.' },
      { id: 'lucy', name: 'Lucy Westenra', role: 'Neşeli dost', desc: 'Mina’nın en yakın arkadaşı; üç talibi olan, uyurgezer, ışıl ışıl bir genç kadın.' },
      { id: 'renfield', name: 'R. M. Renfield', role: 'Tımarhane sakini', desc: 'Sinek ve örümcek toplayan, efendisinin gelişini herkesten önce sezen gizemli hasta.' },
    ],
    places: [
      { id: 'sato', name: 'Dracula Şatosu', desc: 'Uçurum kenarında, kapıları kilitli, koridorları sonsuz bir taş labirent.' },
      { id: 'whitby', name: 'Whitby Sahili', desc: 'Fırtınalı bir gece karaya oturan Demeter gemisi ve rüzgârlı manastır yıkıntıları.' },
      { id: 'carfax', name: 'Carfax Malikânesi', desc: 'Londra yakınında, toprak dolu sandıkların saklandığı terk edilmiş şapelli ev.' },
      { id: 'borgo', name: 'Borgo Geçidi', desc: 'Kurt ulumalarının ve mavi alevlerin eşlik ettiği karanlık dağ yolu.' },
    ],
    style: {
      palette: ['#16070b', '#3d0c16', '#8e1a2c', '#d9c7a7', '#3b3f4a'],
      words: ['Mum ışığı', 'Sis', 'Kadife', 'Gotik kemerler', 'Kurt ulumaları', 'Ay tutulması'],
      notes: [
        'Düşük anahtar ışık, yüksek kontrast. Kırmızı yalnızca kadifede, şarapta ve kanda görünür.',
        'Kamera yavaş ilerler; alçak açılar şatoyu olduğundan büyük gösterir.',
        'Mektup ve günlük sayfaları sahne geçişi olarak kullanılır.',
      ],
    },
  },
  {
    id: 'baskerville',
    spine: 'Baskerville',
    title: 'Baskerville’lerin Köpeği',
    author: 'Arthur Conan Doyle',
    year: 1902,
    genre: 'Polisiye',
    tagline: 'Bataklıkta ayak izleri. Dev bir köpeğin.',
    summary:
      'Baskerville ailesinin üzerinde dolaşan eski bir lanet, Sir Charles’ın ölümüyle yeniden canlanır. Sherlock Holmes ve Dr. Watson, sisli Dartmoor bataklıklarında efsane ile gerçeği birbirinden ayırmaya çalışır.',
    theme: { accent: '#b8975a', soft: '#e3cf9f', deep: '#0d110c', mid: '#28301f', pattern: 'grid' },
    stats: { readers: 9320, discussions: 1688, videos: 1904 },
    promptPlaceholder: 'Ya Sherlock, Baskerville’deki köpekle dost olsaydı?',
    characters: [
      { id: 'sherlock', name: 'Sherlock Holmes', role: 'Danışman dedektif', desc: 'Bir çamur lekesinden bütün bir yolculuğu okuyabilen soğukkanlı zihin.' },
      { id: 'watson', name: 'Dr. John Watson', role: 'Anlatıcı ve dost', desc: 'Bataklığa ilk inen, raporlarıyla hikâyeyi taşıyan sadık doktor.' },
      { id: 'henry', name: 'Sir Henry Baskerville', role: 'Varis', desc: 'Kanada’dan gelen, lanetle alay eden ama geceleri iyi uyuyamayan genç varis.' },
      { id: 'stapleton', name: 'Jack Stapleton', role: 'Doğa bilimci', desc: 'Kelebek ağı elinde bataklıkta dolaşan, fazla yardımsever komşu.' },
    ],
    places: [
      { id: 'moor', name: 'Dartmoor Bataklığı', desc: 'Sis içinde kaybolan patikalar, insanı yutan Grimpen çamuru.' },
      { id: 'hall', name: 'Baskerville Malikânesi', desc: 'Portrelerin izlediği uzun koridorlar, mum ışığında bekleyen pencereler.' },
      { id: 'baker', name: 'Baker Sokağı 221B', desc: 'Pipo dumanı, kimya deneyleri ve şöminede çıtırdayan ateş.' },
    ],
    style: {
      palette: ['#0d110c', '#28301f', '#5d6b4a', '#b8975a', '#e6dfcf'],
      words: ['Sis', 'Fener ışığı', 'Islak çimen', 'Pipo dumanı', 'Uzak uluma'],
      notes: ['Soluk yeşil ve toprak tonları; tek sıcak ışık kaynağı fenerdir.', 'Geniş planlarda insanlar bataklıkta küçük görünür.'],
    },
  },
  {
    id: 'alice',
    spine: 'Alice',
    title: 'Alice Harikalar Diyarında',
    author: 'Lewis Carroll',
    year: 1865,
    genre: 'Fantastik',
    tagline: 'Tavşan deliği düşündüğünden derin.',
    summary:
      'Sıkıcı bir yaz öğleden sonrası, cep saatli beyaz bir tavşanın peşine düşen Alice, mantığın tersine işlediği bir diyara yuvarlanır. Küçülür, büyür, çay partisine katılır ve sonunda bir iskambil mahkemesinde kendini savunur.',
    theme: { accent: '#b394f0', soft: '#ddd0fb', deep: '#130e22', mid: '#2c2050', pattern: 'checker' },
    stats: { readers: 15210, discussions: 1205, videos: 4102 },
    promptPlaceholder: 'Ya Alice tavşan deliğine hiç düşmeseydi?',
    characters: [
      { id: 'alice', name: 'Alice', role: 'Meraklı gezgin', desc: 'Her kapıyı açmak, her şişeden bir yudum almak isteyen, soru sormaktan yorulmayan kız.' },
      { id: 'rabbit', name: 'Beyaz Tavşan', role: 'Hep geç kalan', desc: 'Cep saatine bakıp “Geç kaldım!” diye koşturan telaşlı rehber.' },
      { id: 'hatter', name: 'Şapkacı', role: 'Sonsuz çay partisinin ev sahibi', desc: 'Saatin hep altıyı gösterdiği masada bilmeceler soran tuhaf adam.' },
      { id: 'cat', name: 'Cheshire Kedisi', role: 'Gülümseyen bilge', desc: 'Önce kendisi, sonra gülümsemesi kaybolan, yol göstermeyi sevmeyen rehber.' },
      { id: 'queen', name: 'Kupa Kraliçesi', role: 'Öfkeli hükümdar', desc: 'Her soruna aynı çözümü bulan iskambil kraliçesi: “Kafasını uçurun!”' },
    ],
    places: [
      { id: 'hole', name: 'Tavşan Deliği', desc: 'Kitap rafları, kavanozlar ve haritalarla dolu sonsuz bir düşüş.' },
      { id: 'tea', name: 'Çılgın Çay Partisi', desc: 'Uzun bir masa, kırık fincanlar, hiç bitmeyen saat altı.' },
      { id: 'garden', name: 'Kraliçenin Bahçesi', desc: 'Kırmızıya boyanan beyaz güller ve flamingolarla oynanan kroket.' },
    ],
    style: {
      palette: ['#130e22', '#2c2050', '#b394f0', '#f2b5d4', '#f6efd8'],
      words: ['Pastel', 'Rüya mantığı', 'Ölçek oyunları', 'Çay buharı', 'Kartlar'],
      notes: ['Ölçek sürekli değişir: nesneler bir anda dev ya da minik olabilir.', 'Renkler pastel, gölgeler mor.'],
    },
  },
  {
    id: 'verne',
    spine: 'Yirmi Bin Fersah',
    title: 'Denizler Altında Yirmi Bin Fersah',
    author: 'Jules Verne',
    year: 1870,
    genre: 'Bilimkurgu',
    tagline: 'Okyanusun altında bir kütüphane var.',
    summary:
      'Gizemli bir deniz canavarının izini süren Profesör Aronnax, canavarın aslında Kaptan Nemo’nun yönettiği Nautilus denizaltısı olduğunu keşfeder. Dünya denizlerinin altında hem büyüleyici hem tutsak edici bir yolculuk başlar.',
    theme: { accent: '#3aa3cf', soft: '#a6dcf0', deep: '#04121d', mid: '#0b3047', pattern: 'waves' },
    stats: { readers: 8740, discussions: 932, videos: 2611 },
    promptPlaceholder: 'Ya Kaptan Nemo, Nautilus’u İstanbul Boğazı’na getirseydi?',
    characters: [
      { id: 'nemo', name: 'Kaptan Nemo', role: 'Nautilus’un kaptanı', desc: 'Karayla bağlarını koparmış, denizin altında bir orga ve bir kütüphaneyle yaşayan dâhi.' },
      { id: 'aronnax', name: 'Prof. Pierre Aronnax', role: 'Doğa bilimci', desc: 'Merakı korkusundan büyük, anlatıcı ve gözlemci Parisli profesör.' },
      { id: 'ned', name: 'Ned Land', role: 'Zıpkıncı', desc: 'Özgürlüğe hasret, sabırsız ve yürekli Kanadalı zıpkıncı.' },
      { id: 'conseil', name: 'Conseil', role: 'Sadık yardımcı', desc: 'Her canlıyı sınıflandırmadan duramayan, efendisine bağlı uşak.' },
    ],
    places: [
      { id: 'nautilus', name: 'Nautilus Salonu', desc: 'Pirinç vanalar, dev lomboz ve on iki bin ciltlik kütüphane.' },
      { id: 'atlantis', name: 'Batık Atlantis', desc: 'Volkanik ışıkla aydınlanan kayıp şehrin sütunları.' },
      { id: 'forest', name: 'Su Altı Ormanı', desc: 'Dalgıç kıyafetleriyle yürünen, mercan ve yosun koridorları.' },
    ],
    style: {
      palette: ['#04121d', '#0b3047', '#1d6f93', '#3aa3cf', '#c9a45c'],
      words: ['Lomboz ışığı', 'Pirinç', 'Kabarcıklar', 'Derinlik', 'Biyolüminesans'],
      notes: ['Işık yukarıdan, suyun yüzeyinden süzülür.', 'Mekanik detaylarda sıcak pirinç, dışarıda soğuk mavi.'],
    },
  },
  {
    id: 'frankenstein',
    spine: 'Frankenstein',
    title: 'Frankenstein',
    author: 'Mary Shelley',
    year: 1818,
    genre: 'Gotik',
    tagline: 'Yarattığın şey sana bakıyor.',
    summary:
      'Genç bilim insanı Victor Frankenstein, ölüme meydan okuyarak cansız bedene hayat verir; ama yarattığı varlıktan dehşetle kaçar. Terk edilen yaratık, insanlığı uzaktan izleyerek konuşmayı, okumayı ve yalnızlığı öğrenir.',
    theme: { accent: '#7fbfa4', soft: '#c6e6d8', deep: '#081210', mid: '#18302a', pattern: 'bolts' },
    stats: { readers: 10450, discussions: 1529, videos: 2280 },
    promptPlaceholder: 'Ya Frankenstein’ın yaratığı bir köyde kabul görseydi?',
    characters: [
      { id: 'victor', name: 'Victor Frankenstein', role: 'Yaratıcı', desc: 'Hırsı vicdanından hızlı koşan, yarattığından kaçan Cenevreli bilim insanı.' },
      { id: 'creature', name: 'Yaratık', role: 'İsimsiz varlık', desc: 'Kitaplardan öğrendiği sözcüklerle konuşan, sevgi arayan dev ve yalnız varlık.' },
      { id: 'elizabeth', name: 'Elizabeth Lavenza', role: 'Victor’un nişanlısı', desc: 'Sıcaklığıyla ailenin merkezinde duran, şefkatli genç kadın.' },
      { id: 'walton', name: 'Kaptan Walton', role: 'Kutup kâşifi', desc: 'Buzlar arasında hikâyeyi dinleyip mektuplara döken hırslı denizci.' },
    ],
    places: [
      { id: 'lab', name: 'Ingolstadt Laboratuvarı', desc: 'Şimşek ışığında parıldayan cam kavanozlar ve bakır teller.' },
      { id: 'alps', name: 'Alpler ve Buzul', desc: 'Yaratıcı ile yaratığın yüz yüze geldiği beyaz ve sessiz zirveler.' },
      { id: 'cottage', name: 'De Lacey Kulübesi', desc: 'Yaratığın duvarın ardından ailenin hayatını izlediği orman evi.' },
      { id: 'arctic', name: 'Kutup Buzları', desc: 'Sonsuz beyazlıkta sıkışmış bir gemi ve uzaklaşan bir gölge.' },
    ],
    style: {
      palette: ['#081210', '#18302a', '#4f7d6c', '#7fbfa4', '#e9e4d6'],
      words: ['Şimşek', 'Buz', 'Yalnızlık', 'Bakır', 'Mum isi'],
      notes: ['Soğuk yeşil-gri ton; elektrik anlarında beyaz patlamalar.', 'Yaratık hep yakın planda, gözlerinden anlatılır.'],
    },
  },
  {
    id: 'omer-seyfettin',
    spine: 'Ömer Seyfettin',
    title: 'Ömer Seyfettin Hikâyeleri',
    author: 'Ömer Seyfettin',
    year: 1919,
    genre: 'Klasik',
    tagline: 'Kaşağı, Pembe İncili Kaftan ve dahası.',
    summary:
      'Çocukluk vicdanının ağırlığını taşıyan Kaşağı’dan, onuru bir kaftandan üstün tutan Pembe İncili Kaftan’a; yalın Türkçesiyle tarihin ve gündelik hayatın küçük anlarını büyük sorulara dönüştüren hikâyeler.',
    theme: { accent: '#d0683f', soft: '#f1c0a6', deep: '#140b08', mid: '#3a1d12', pattern: 'tiles' },
    stats: { readers: 11380, discussions: 1102, videos: 1745 },
    promptPlaceholder: 'Ya Kaşağı’daki çocuk o gün gerçeği söyleseydi?',
    characters: [
      { id: 'cocuk', name: 'Kaşağı’nın anlatıcısı', role: 'Vicdanlı çocuk', desc: 'Bir yalanın ağırlığını ömür boyu taşıyan, kendi hikâyesini anlatan çocuk.' },
      { id: 'hasan', name: 'Hasan', role: 'Kardeş', desc: 'Suçsuz yere cezalandırılan, sessiz ve iyi kalpli ağabey.' },
      { id: 'efruz', name: 'Efruz Bey', role: 'Hırslı memur', desc: 'Her devrin adamı olmaya çalışan, kurnazlığıyla güldüren karakter.' },
      { id: 'cevrimizade', name: 'Atmaca Ağa', role: 'Onurlu elçi', desc: 'Pembe İncili Kaftan’da hediyeyi değil onurunu taşıyan yiğit.' },
    ],
    places: [
      { id: 'ahir', name: 'Çiftlik Ahırı', desc: 'Saman kokusu, kaşağının parıltısı ve yarı açık kapıdan sızan güneş.' },
      { id: 'saray', name: 'Saray Divanı', desc: 'İpek halılar, çini duvarlar ve sessiz bir gerginlik.' },
      { id: 'konak', name: 'Ahşap Konak', desc: 'Cumbalı pencereler, avluda bir kuyu ve akşam ezanı.' },
    ],
    style: {
      palette: ['#140b08', '#3a1d12', '#8a3b22', '#d0683f', '#2a9d8f'],
      words: ['Çini', 'Toprak', 'Gaz lambası', 'Avlu', 'Hüzün'],
      notes: ['Sıcak toprak tonları, çinilerde turkuaz vurgular.', 'Gündelik eşyalar yakın planda, büyük anlam taşır.'],
    },
  },
]

export const users = {
  gececiokur: { name: '@gececiokur', hue: 350 },
  sayfa394: { name: '@sayfa394', hue: 30 },
  murekkeplekesi: { name: '@murekkeplekesi', hue: 210 },
  sisliokur: { name: '@sisliokur', hue: 120 },
  kirmizikalem: { name: '@kirmizikalem', hue: 0 },
  sonsayfa: { name: '@sonsayfa', hue: 270 },
  tozlukapak: { name: '@tozlukapak', hue: 45 },
  kayipkutuphane: { name: '@kayipkutuphane', hue: 180 },
  ayisigindaokur: { name: '@ayisigindaokur', hue: 240 },
  dipnotsever: { name: '@dipnotsever', hue: 90 },
  cayvekitap: { name: '@cayvekitap', hue: 20 },
  bogazdaokur: { name: '@bogazdaokur', hue: 195 },
}

export const videos = [
  // Öne çıkan altı senaryo
  {
    id: 'v1', bookId: 'baskerville', featured: true, user: 'sisliokur', likes: 18420, comments: 912, tone: 'Komedi', duration: 30,
    title: 'Ya Sherlock, Baskerville’deki köpekle dost olsaydı?',
    script: 'Sis dağılırken Holmes, fenerini indirip cebinden bir parça kurutulmuş et çıkarır. Dev köpek durur, burnunu çeker, sonra kuyruğunu sallar. Watson defterine şöyle yazar: “Bugün Holmes ilk kez bir tanığı sorgulamadan ikna etti.” Son sahnede ikisi Baker Sokağı’nda, köpek şöminenin önünde uyurken Holmes kemanını çalıyor.',
  },
  {
    id: 'v2', bookId: 'alice', featured: true, user: 'sonsayfa', likes: 24310, comments: 1388, tone: 'Epik', duration: 30,
    title: 'Ya Alice tavşan deliğine hiç düşmeseydi ve Harikalar Diyarı onun dünyasına gelseydi?',
    script: 'Viktorya dönemi bir çay saati. Fincanlar birden konuşmaya başlar, Cheshire Kedisi kütüphane rafında belirir ve Kupa Kraliçesi bahçedeki gülleri sorgular. Alice çayını yudumlar: “Nihayet. Burası biraz sıkıcıydı.”',
  },
  {
    id: 'v3', bookId: 'verne', featured: true, user: 'bogazdaokur', likes: 31200, comments: 2104, tone: 'Epik', duration: 30,
    title: 'Ya Kaptan Nemo, Nautilus’u İstanbul Boğazı’na getirseydi?',
    script: 'Şafak vakti, Kız Kulesi’nin önünde sular kabarır. Nautilus’un lombozundan Nemo, minareleri ve vapurları izler. Aronnax notlarına yazar: “İki denizi birleştiren bu dar boğaz, kaptanın gördüğü en kalabalık sessizlik.” Bir martı periskopa konar.',
  },
  {
    id: 'v4', bookId: 'frankenstein', featured: true, user: 'kayipkutuphane', likes: 15870, comments: 1046, tone: 'Romantik', duration: 30,
    title: 'Ya Frankenstein’ın yaratığı bir köyde kabul görseydi?',
    script: 'Kış sabahı. Köylüler kapılarını açtığında karların temizlendiğini, odunların istiflendiğini görür. Bir çocuk izleri takip eder ve ormanın kıyısında dev bir gölgeye ekmek uzatır. Son sahnede yaratık, köy okulunda çocuklara yüksek sesle kitap okuyor.',
  },
  {
    id: 'v5', bookId: 'dracula', featured: true, user: 'gececiokur', likes: 27650, comments: 1873, tone: 'Komedi', duration: 15,
    title: 'Ya Dracula modern Ankara’da yaşasaydı?',
    script: 'Gece yarısı, Kızılay. Kont, pelerinini düzeltip dolmuş durağında bekler. Güneşten kaçmak için metroyu seçer, Atakule’nin ışıklarına uzun uzun bakar. Bir simitçiye sorar: “Burada sarımsak çok mu kullanılır?” Cevap: “Abi, mantıya bol koyarız.”',
  },
  {
    id: 'v6', bookId: 'dracula', featured: true, user: 'sayfa394', likes: 21980, comments: 1509, tone: 'Gerilim', duration: 30,
    title: 'Ya Mina, Van Helsing yerine avı yönetseydi?',
    script: 'Mum ışığında bir masa. Mina haritayı açar, daktiloyla yazılmış günlükleri dizer ve tek tek görev dağıtır. Van Helsing ilk kez sessizce not alır. Borgo Geçidi’nde Kont’un arabası durduğunda, onu bekleyen kişi bir kadındır.',
  },
  // Diğerleri
  {
    id: 'v7', bookId: 'dracula', user: 'ayisigindaokur', likes: 9820, comments: 402, tone: 'Gerilim', duration: 30,
    title: 'Ya Jonathan Harker şatodan ilk gece kaçmayı başarsaydı?',
    script: 'Jonathan pencereden sarkan sarmaşığa tutunur. Aşağıda kurtlar, yukarıda Kont’un ağır adımları. Ay bulutların ardına saklandığında atlar; ama Borgo Geçidi’nde onu bekleyen arabanın sürücüsü tanıdık bir gülümsemeyle dizginleri tutuyor.',
  },
  {
    id: 'v8', bookId: 'dracula', user: 'kirmizikalem', likes: 7410, comments: 288, tone: 'Romantik', duration: 15,
    title: 'Ya Lucy üç talibinden birini değil, kendini seçseydi?',
    script: 'Whitby rüzgârında Lucy, üç mektubu da denize bırakır. Manastır yıkıntılarının arasında kendi günlüğünü açar: “Bugün ilk kez kendi hikâyemi yazıyorum.”',
  },
  {
    id: 'v9', bookId: 'dracula', user: 'dipnotsever', likes: 5230, comments: 197, tone: 'Komedi', duration: 15,
    title: 'Ya Renfield bir podcast açsaydı?',
    script: 'Tımarhane hücresinde bir mikrofon. Renfield: “Bugünkü konuğumuz bir sinek. Kendisi pek konuşkan değil.” Arka planda bir yarasa kanadını çırpıyor.',
  },
  {
    id: 'v10', bookId: 'baskerville', user: 'tozlukapak', likes: 6120, comments: 233, tone: 'Gerilim', duration: 30,
    title: 'Ya Watson bataklıkta kaybolsaydı ve Holmes onu sadece ayak izlerinden bulsaydı?',
    script: 'Sis. Holmes çömelir, çamurdaki izi ölçer: “Sol ayağına daha az yük veriyor, yorgun. Ve yine o pastaneden çikolata yemiş.” Fener ışığında Watson’ın şapkası belirir.',
  },
  {
    id: 'v11', bookId: 'alice', user: 'cayvekitap', likes: 8890, comments: 341, tone: 'Komedi', duration: 15,
    title: 'Ya Şapkacı’nın çay partisi bir Türk kahvaltısına dönüşseydi?',
    script: 'Masada simit, peynir, zeytin ve semaver. Şapkacı ince belli bardağı kaldırır: “Saat hâlâ altı, ama en azından çay demlendi.”',
  },
  {
    id: 'v12', bookId: 'verne', user: 'murekkeplekesi', likes: 4410, comments: 152, tone: 'Romantik', duration: 30,
    title: 'Ya Ned Land kaçmak yerine denizaltıda kalmayı seçseydi?',
    script: 'Lombozun önünde Ned, zıpkınını duvara asar. Nemo orgunda yeni bir parça çalarken, dışarıda bir balina sürüsü yavaşça geçer.',
  },
  {
    id: 'v13', bookId: 'frankenstein', user: 'gececiokur', likes: 6650, comments: 274, tone: 'Gerilim', duration: 15,
    title: 'Ya Victor yarattığından kaçmasaydı?',
    script: 'Şimşek çakar, yaratık gözlerini açar. Victor geri çekilmek yerine elini uzatır: “Adın ne olsun?” Sessizlik. Sonra ilk kelime: “Sen söyle.”',
  },
  {
    id: 'v14', bookId: 'omer-seyfettin', user: 'cayvekitap', likes: 7980, comments: 356, tone: 'Romantik', duration: 30,
    title: 'Ya Kaşağı’daki çocuk o gün gerçeği söyleseydi?',
    script: 'Ahırın kapısında küçük çocuk, kırık kaşağıyı iki eliyle tutar. Babasına bakar, sonra kardeşine. “Ben kırdım.” Hasan gülümser; akşam ikisi birlikte yeni bir kaşağı alır.',
  },
  {
    id: 'v15', bookId: 'omer-seyfettin', user: 'tozlukapak', likes: 5120, comments: 201, tone: 'Komedi', duration: 15,
    title: 'Ya Efruz Bey sosyal medya fenomeni olsaydı?',
    script: 'Efruz Bey her sabah yeni bir akıma uyar: bugün sporcu, yarın şair, öbür gün yatırım uzmanı. Takipçi sayısı artarken aynadaki yansıması soruyor: “Peki sen kimsin?”',
  },
]

const c = (user, text, likes, ago) => ({ user, text, likes, ago })

export const discussions = [
  {
    id: 'd1', bookId: 'dracula', title: 'Mina romanın gerçek kahramanı mı?', user: 'sayfa394', votes: 342, ago: '2 saat önce',
    tags: ['Teori'],
    body: 'Herkes Van Helsing’i lider olarak görüyor ama kanıtları toplayan, düzenleyen ve Kont’un nereye kaçtığını çözen Mina. Üstelik bunu Kont’un etkisi altındayken yapıyor. Sizce Stoker bunu bilerek mi yazdı?',
    whatIf: 'Ya Mina, Van Helsing yerine avı yönetseydi?',
    comments: [
      c('kirmizikalem', 'Kesinlikle. Daktilo ile her şeyi bir araya getirmesi romanın kendisi aslında. Kitabı Mina yazıyor gibi.', 88, '1 saat önce'),
      c('dipnotsever', 'Bir yandan da erkekler onu “korumak” için planlardan çıkarıyor ve tam o anda Kont saldırıyor. İroni çok net.', 64, '1 saat önce'),
      c('ayisigindaokur', 'Van Helsing’in “erkek beyni” övgüsü bugünden bakınca tuhaf ama dönemine göre büyük iltifat.', 31, '45 dk önce'),
    ],
  },
  {
    id: 'd2', bookId: 'dracula', title: 'Ya Jonathan şatodan ilk gece kaçmayı başarsaydı?', user: 'ayisigindaokur', votes: 287, ago: '5 saat önce',
    tags: ['What if fikri'],
    body: 'İlk geceden kapıların kilitli olduğunu fark etse ve sarmaşıktan inse… Kont İngiltere’ye yine gider miydi, yoksa Jonathan’ın peşine mi düşerdi?',
    whatIf: 'Ya Jonathan Harker şatodan ilk gece kaçmayı başarsaydı?',
    comments: [
      c('gececiokur', 'Bence Kont daha da hızlanırdı. Jonathan’ın uyarısı kimseye inandırıcı gelmezdi.', 52, '4 saat önce'),
      c('sonsayfa', 'Borgo Geçidi’nde arabayı sürenin yine Kont olması harika bir sahne olurdu.', 47, '3 saat önce'),
      c('tozlukapak', 'Bunu videoya çeviren olursa izlerim, Borgo Geçidi + kurtlar + ay ışığı.', 19, '2 saat önce'),
    ],
  },
  {
    id: 'd3', bookId: 'dracula', title: 'Lucy’nin sonu: Kitabın en acımasız sahnesi', user: 'kirmizikalem', votes: 198, ago: 'dün',
    tags: ['Spoiler'],
    body: 'Lucy’nin mezarlıkta yaşananları hâlâ aklımdan çıkmıyor. Sizce bu sahne Viktorya ahlakı hakkında ne söylüyor?',
    whatIf: 'Ya Lucy dönüşümünü kendi seçimiyle yaşasaydı?',
    comments: [
      c('murekkeplekesi', 'Bence roman Lucy’yi özgürlüğü yüzünden cezalandırıyor. Üç talip meselesi tesadüf değil.', 73, 'dün'),
      c('cayvekitap', 'Arthur’un o anki hali beni çok etkiledi. Sevgiyle korku aynı sahnede.', 28, 'dün'),
    ],
  },
  {
    id: 'd4', bookId: 'dracula', title: 'Renfield aslında kimin tarafında?', user: 'dipnotsever', votes: 156, ago: '2 gün önce',
    tags: ['Teori', 'Spoiler'],
    body: 'Hem Kont’u davet ediyor hem de Mina’yı korumaya çalışıyor. Bence romanın en trajik karakteri o. Fikirler?',
    whatIf: 'Ya Renfield, Kont’a karşı ekibe katılsaydı?',
    comments: [
      c('sisliokur', 'Mina’ya karşı nezaketi onu kurtarmaya çalışmasının sebebi. Bence o an gerçek Renfield ortaya çıkıyor.', 41, '2 gün önce'),
      c('sayfa394', 'Doktorun günlüğünde onu bir “vaka” olarak görmemiz de hikâyeyi daha karanlık yapıyor.', 22, '1 gün önce'),
    ],
  },
  {
    id: 'd5', bookId: 'dracula', title: 'Dracula bugün yazılsaydı hangi şehirde geçerdi?', user: 'gececiokur', votes: 133, ago: '3 gün önce',
    tags: ['What if fikri'],
    body: 'Viktorya Londra’sı o dönemin en modern şehriydi. Bugün aynı etkiyi yaratacak şehir hangisi olurdu? Ben Ankara diyorum, nedenini videoda anlattım.',
    whatIf: 'Ya Dracula modern Ankara’da yaşasaydı?',
    comments: [
      c('bogazdaokur', 'İstanbul daha gotik ama Ankara’nın bürokrasisiyle Kont’un tapu işleri çok iyi eşleşir.', 58, '3 gün önce'),
      c('kayipkutuphane', 'Gece yarısı Kızılay sahnesi efsane olmuş, izledim.', 36, '2 gün önce'),
    ],
  },
  // Diğer kitaplar
  {
    id: 'd6', bookId: 'baskerville', title: 'Holmes neden Watson’ı yalnız gönderdi?', user: 'tozlukapak', votes: 211, ago: '6 saat önce', tags: ['Teori'],
    body: 'Holmes’ün bataklıkta gizlice kaldığını biliyoruz ama Watson’ı habersiz bırakması dostluklarına zarar vermedi mi?',
    whatIf: 'Ya Watson, Holmes’ün gizlendiğini en başından bilseydi?',
    comments: [c('sisliokur', 'Watson’ın gerçek tepkisini görmek için. Holmes için deney gibi.', 33, '5 saat önce'), c('sayfa394', 'Bence en insani Watson bu kitapta.', 21, '4 saat önce')],
  },
  {
    id: 'd7', bookId: 'baskerville', title: 'Köpek sahnesini nasıl hayal ettiniz?', user: 'sisliokur', votes: 120, ago: 'dün', tags: ['Spoiler', 'What if fikri'],
    body: 'Fosforlu ağız tasviri o dönem için çok cesur. Bugün çekilse nasıl görünürdü?',
    whatIf: 'Ya Sherlock, Baskerville’deki köpekle dost olsaydı?',
    comments: [c('gececiokur', 'Tamamen sisin içinden sadece ışıltı görünmeli. Gerisi hayal gücü.', 18, 'dün')],
  },
  {
    id: 'd8', bookId: 'alice', title: 'Cheshire Kedisi aslında ne biliyor?', user: 'sonsayfa', votes: 264, ago: '3 saat önce', tags: ['Teori'],
    body: '“Burada herkes deli” diyor. Diyarın kurallarını bilen tek karakter o mu?',
    whatIf: 'Ya Cheshire Kedisi Alice’e çıkış yolunu gösterseydi?',
    comments: [c('cayvekitap', 'Kedi anlatıcının ta kendisi bence.', 44, '2 saat önce'), c('murekkeplekesi', 'Gülümsemenin kalması, anlamın kaybolup biçimin kalması gibi.', 39, '1 saat önce')],
  },
  {
    id: 'd9', bookId: 'verne', title: 'Nemo kahraman mı, intikamcı mı?', user: 'bogazdaokur', votes: 178, ago: 'dün', tags: ['Teori', 'Spoiler'],
    body: 'Mazlumlara altın dağıtıyor ama savaş gemilerini batırıyor. Verne bizden ne düşünmemizi istiyor?',
    whatIf: 'Ya Kaptan Nemo, Nautilus’u İstanbul Boğazı’na getirseydi?',
    comments: [c('kayipkutuphane', 'Gizemli Ada’yı okuyunca bakışım tamamen değişti.', 27, 'dün')],
  },
  {
    id: 'd10', bookId: 'frankenstein', title: 'Asıl canavar kim?', user: 'kayipkutuphane', votes: 301, ago: '4 saat önce', tags: ['Teori'],
    body: 'Yaratık okumayı, konuşmayı ve sevmeyi öğreniyor. Victor ise sorumluluktan kaçıyor. Bu soru hâlâ tartışmaya değer mi?',
    whatIf: 'Ya Frankenstein’ın yaratığı bir köyde kabul görseydi?',
    comments: [c('dipnotsever', 'Kitabın alt başlığı “Modern Prometheus” cevabı veriyor bence.', 52, '3 saat önce'), c('ayisigindaokur', 'De Lacey sahneleri en acı kısım.', 30, '2 saat önce')],
  },
  {
    id: 'd11', bookId: 'omer-seyfettin', title: 'Kaşağı’yı okulda okuduğunuzda ne hissettiniz?', user: 'cayvekitap', votes: 245, ago: '8 saat önce', tags: ['Spoiler'],
    body: 'Yıllar sonra tekrar okudum ve bambaşka bir hikâye gibi geldi. Vicdan üzerine yazılmış en kısa ve en ağır metin olabilir.',
    whatIf: 'Ya Kaşağı’daki çocuk o gün gerçeği söyleseydi?',
    comments: [c('sayfa394', 'Çocukken korkmuştum, şimdi üzülüyorum.', 61, '7 saat önce')],
  },
]

export const steps = [
  { key: 'oku', title: 'Oku', text: 'Kitabı bitir ya da yarısında dur; dünyası seni bekliyor.' },
  { key: 'tartis', title: 'Tartış', text: 'Teorini paylaş, spoiler etiketiyle rahatça konuş.' },
  { key: 'hayal', title: 'Hayal et', text: '“Ya şöyle olsaydı?” sorusunu topluluğun önüne koy.' },
  { key: 'uret', title: 'Üret', text: 'Kitabın dünya paketiyle tutarlı, kısa bir sahne oluştur.' },
  { key: 'izle', title: 'İzle', text: 'Başkalarının hayallerini izle, sonra kitaba geri dön.' },
]

export const getBook = (id) => books.find((b) => b.id === id)
export const formatNum = (n) =>
  n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' B' : String(n)
