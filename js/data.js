// Anadolu Florası — Türkiye Bitki Türleri Eğitici Veri Seti (20 Tür)

const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

const PHYTO_REGIONS = {
  akdeniz: {
    id: 'akdeniz',
    name: 'Akdeniz Fitocoğrafya Bölgesi',
    shortName: 'Akdeniz Florası',
    color: '#D97706',
    softBg: '#FEF3C7',
    border: '#F59E0B',
    climate: 'Yazları sıcak ve kurak, kışları ılık ve yağışlı',
    vegetation: 'Kızılçam, maki, garig, sedir, kıyı soğanlıları ve aromatik çalılar',
    description:
      'Güney ve Batı Anadolu kıyı şeridi ile Toroslar’ı kapsar. Kuraklığa dayanıklı aromatik bitkiler, kadim zeytinlikler, kum zambakları ve Torosların anıtsal ormanlarıyla Türkiye’nin en zengin endemizm odaklarından biridir.'
  },
  'avrupa-sibirya': {
    id: 'avrupa-sibirya',
    name: 'Avrupa-Sibirya Fitocoğrafya Bölgesi',
    shortName: 'Avrupa-Sibirya Florası',
    color: '#0D9488',
    softBg: '#CCFBF1',
    border: '#14B8A6',
    climate: 'Her mevsim yağışlı, nemli, sisli ve ılıman',
    vegetation: 'Gür geniş yapraklı ormanlar, göknar-ladin kuşakları, çay bahçeleri ve ormangülleri',
    description:
      'Kuzey Anadolu boyunca Karadeniz kıyılarını, Kuzey Anadolu Dağları’nı ve Marmara’nın kuzeyini içine alır. Yoğun sis ve yüksek nem sayesinde yıl boyu yeşil kalan zümrüt ormanlara ev sahipliği yapar.'
  },
  'iran-turan': {
    id: 'iran-turan',
    name: 'İran-Turan Fitocoğrafya Bölgesi',
    shortName: 'İran-Turan Florası',
    color: '#C2410C',
    softBg: '#FFEDD5',
    border: '#EA580C',
    climate: 'Karasal iklim; kışları soğuk ve karlı, yazları sıcak ve kurak',
    vegetation: 'Anadolu bozkırları, geven yastıkları, yüksek dağ çayırları ve nadide soğanlılar',
    description:
      'İç Anadolu, Doğu Anadolu ve Güneydoğu Anadolu’yu kapsayan en geniş flora bölgesidir. Sert kışlara ve yüksek rakımlara uyum sağlamış göz alıcı soğanlı çiçekler ve dar yayılışlı endemik türlerin merkezidir.'
  }
};

const CATEGORIES = {
  all: { id: 'all', label: 'Tüm Türler', icon: '🌿', color: '#1E5631' },
  endemik: { id: 'endemik', label: 'Endemik & Nadir', icon: '✨', color: '#BE185D' },
  agac: { id: 'agac', label: 'Orman & Ağaçlar', icon: '🌲', color: '#15803D' },
  cicek: { id: 'cicek', label: 'Çiçekler & Soğanlılar', icon: '🌷', color: '#EA580C' },
  tibbi: { id: 'tibbi', label: 'Tıbbi & Aromatik', icon: '🪻', color: '#7C3AED' },
  sucul: { id: 'sucul', label: 'Kıyı & Sulak Alan', icon: '🌊', color: '#0284C7' }
};

const BOTANIST_BADGES = [
  {
    id: 'ilk-adim',
    icon: '🌱',
    title: 'İlk Keşif',
    desc: 'En az 1 Türkiye bitki türünü öğren.',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    check: (learned) => learned.size >= 1
  },
  {
    id: 'akdeniz-kasifi',
    icon: '☀️',
    title: 'Akdeniz Kaşifi',
    desc: 'Akdeniz Florasından 4 farklı tür öğren.',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    check: (learned) =>
      PLANTS.filter((p) => p.phytoRegion === 'akdeniz' && learned.has(p.id)).length >= 4
  },
  {
    id: 'karadeniz-gezgini',
    icon: '🌧️',
    title: 'Karadeniz Gezgini',
    desc: 'Avrupa-Sibirya Florasından 3 farklı tür öğren.',
    gradient: 'linear-gradient(135deg, #0D9488, #0284C7)',
    check: (learned) =>
      PLANTS.filter((p) => p.phytoRegion === 'avrupa-sibirya' && learned.has(p.id)).length >= 3
  },
  {
    id: 'bozkir-bilgesi',
    icon: '⛰️',
    title: 'Anadolu Bozkır Bilgesi',
    desc: 'İran-Turan Florasından 4 farklı tür öğren.',
    gradient: 'linear-gradient(135deg, #EA580C, #B45309)',
    check: (learned) =>
      PLANTS.filter((p) => p.phytoRegion === 'iran-turan' && learned.has(p.id)).length >= 4
  },
  {
    id: 'endemik-koruyucu',
    icon: '✨',
    title: 'Endemik Koruyucusu',
    desc: 'Türkiye’ye özgü 4 endemik türü incele ve öğren.',
    gradient: 'linear-gradient(135deg, #EC4899, #9333EA)',
    check: (learned) =>
      PLANTS.filter((p) => p.endemic && learned.has(p.id)).length >= 4
  },
  {
    id: 'flora-ustasi',
    icon: '🏆',
    title: 'Anadolu Flora Ustası',
    desc: 'Tüm 26 Türkiye bitki türünün tamamını öğren!',
    gradient: 'linear-gradient(135deg, #EAB308, #DC2626)',
    check: (learned) => learned.size >= PLANTS.length
  }
];

const PLANTS = [
  {
    id: 'ters-lale',
    name: 'Ters Lale',
    latinName: 'Fritillaria imperialis',
    localNames: ['Ağlayan Gelin', 'Hüzün Çiçeği', 'Şah Tuğu'],
    family: 'Liliaceae (Zambakgiller)',
    category: 'cicek',
    categories: ['cicek', 'endemik'],
    endemic: false,
    endemicNote: 'Doğu Anadolu doğal yayılışlı, koruma altındaki nadide geofit',
    phytoRegion: 'iran-turan',
    geoRegion: 'Doğu & Güneydoğu Anadolu',
    provinces: ['Hakkâri', 'Van', 'Tunceli', 'Şırnak', 'Adıyaman'],
    mapCoords: { x: 882.7, y: 308.5, labelPos: 'left' },
    image: 'images/ters-lale.jpg',
    theme: {
      primary: '#D9480F',
      secondary: '#F76707',
      softBg: '#FFF4ED',
      border: '#FDBA74',
      badgeText: '#9A3412',
      gradient: 'linear-gradient(135deg, #D9480F 0%, #F59E0B 100%)',
      swatches: [
        { name: 'Ateş Turuncusu', hex: '#E8590C' },
        { name: 'Bakır Kızılı', hex: '#B93815' },
        { name: 'Taç Yaprağı Yeşili', hex: '#2F6F4E' },
        { name: 'Polen Altını', hex: '#F59F00' }
      ]
    },
    conservation: {
      code: 'VU',
      label: 'Hassas / Koruma Altında',
      color: '#D97706',
      note: 'Doğadan soğan sökümü yasaktır; yüksek para cezası ile korunmaktadır.'
    },
    stats: {
      altitudeMin: 1000,
      altitudeMax: 2500,
      heightText: '60 – 120 cm',
      lifespan: 'Çok yıllık (Soğanlı)',
      sunlight: 'Tam Güneş',
      water: 'Orta (Kar erimesiyle)'
    },
    bloomMonths: [4, 5],
    habitat: 'Yüksek dağ yamaçları, kayalık step alanlar ve karların yeni eridiği bereketli çayırlar.',
    summary:
      'Baş aşağı sarkan parlak turuncu çan biçimli çiçekleri ve tepesindeki yaprak tacıyla Anadolu’nun en görkemli bahar habercisidir. Çiçek çanağında biriken nektar damlaları sabahları yere döküldüğü için halk arasında "Ağlayan Gelin" olarak anılır.',
    identification: [
      {
        part: 'Çiçek Yapısı',
        icon: '🔔',
        detail: 'Gövdenin üst kısmında halka şeklinde dizilmiş, yere bakan 4–8 adet büyük çan biçimli turuncu-kızıl çiçek bulunur.'
      },
      {
        part: 'Yaprak Tacı',
        icon: '👑',
        detail: 'Çiçeklerin hemen üzerinde ananas yaprağını andıran dik, parlak yeşil bir yaprak demeti ("şah tuğu") yer alır.'
      },
      {
        part: 'Koku & Soğan',
        icon: '🧅',
        detail: 'Büyük ve etli yeraltı soğanı keskin, tilki kokusunu andıran özel bir koku yayar; bu koku kemirgenleri uzak tutar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Erken ilkbaharda yüksek dağlarda açtığı için yaban arıları ve ötücü kuşlar için kritik bir erken nektar kaynağıdır.',
      humanUse:
        'Anadolu’dan 16. yüzyılda Avrupa saray bahçelerine taşınmıştır. Günümüzde sadece kültür üretimiyle süs bitkisi olarak değerlendirilir.'
    },
    funFact:
      'Her bir ters lale çiçeğinin içinde inci gibi parlayan 6 beyaz nektar çukuru bulunur; bu damlalar yerçekimine rağmen uzun süre düşmeden asılı kalabilir!',
    quizHint: 'Çiçekleri yere bakar, tepesinde yeşil yaprak tacı vardır ve Hakkâri çevresinin simgesidir.'
  },
  {
    id: 'sevgi-cicegi',
    name: 'Sevgi Çiçeği',
    latinName: 'Centaurea tchihatcheffii',
    localNames: ['Yanardöner', 'Gelin Düğmesi', 'Has Türbe'],
    family: 'Asteraceae (Papatyagiller)',
    category: 'endemik',
    categories: ['endemik', 'cicek'],
    endemic: true,
    endemicNote: 'Türkiye’ye özgü nokta endemik (Yalnızca Ankara Gölbaşı çevresi)',
    phytoRegion: 'iran-turan',
    geoRegion: 'İç Anadolu',
    provinces: ['Ankara (Gölbaşı - Hacıhasan)'],
    mapCoords: { x: 390.5, y: 181.6, labelPos: 'top' },
    image: 'images/sevgi-cicegi.jpg',
    theme: {
      primary: '#C2185B',
      secondary: '#EC4899',
      softBg: '#FDF2F8',
      border: '#F9A8D4',
      badgeText: '#9D174D',
      gradient: 'linear-gradient(135deg, #BE185D 0%, #F43F5E 100%)',
      swatches: [
        { name: 'Yanardöner Fuşya', hex: '#D81B60' },
        { name: 'Gül Kırmızısı', hex: '#E11D48' },
        { name: 'İnci Pembesi', hex: '#F9A8D4' },
        { name: 'Bozkır Gümüşü', hex: '#6B8E78' }
      ]
    },
    conservation: {
      code: 'CR',
      label: 'Kritik Tehlike Altında',
      color: '#DC2626',
      note: 'Bern Sözleşmesi kapsamında dünyada yalnızca Ankara Gölbaşı’nda dar bir alanda yaşar.'
    },
    stats: {
      altitudeMin: 950,
      altitudeMax: 1100,
      heightText: '30 – 50 cm',
      lifespan: 'Tek yıllık (Tohumla çoğalır)',
      sunlight: 'Tam Güneş',
      water: 'Az (Kurakçıl)'
    },
    bloomMonths: [5, 6],
    habitat: 'Gölbaşı’ndaki kireçli-kumlu step yamaçları ve geleneksel nadas tarlalarının kenarları.',
    summary:
      'Güneş ışığının açısına ve rüzgârın yönüne göre pembeden koyu kırmızıya ve mora dönen metalik ışıltısı nedeniyle "Yanardöner" adını alan eşsiz bir endemiktir. Dünya üzerinde doğal olarak yalnızca Ankara Gölbaşı’nda yetişir.',
    identification: [
      {
        part: 'Yanardöner Taç',
        icon: '✨',
        detail: 'Yıldız şeklinde dışa doğru açılan huni biçimli kenar çiçekçikleri ışık vurduğunda sedefli, parıltılı bir yansıma verir.'
      },
      {
        part: 'Gövde & Yaprak',
        icon: '🌿',
        detail: 'İnce, dallanan gri-yeşil gövdesi ince tüylerle kaplıdır; bu yapı bozkırın sıcak rüzgârında su kaybını azaltır.'
      },
      {
        part: 'Çiçeklenme Süresi',
        icon: '⏳',
        detail: 'Mayıs ortasından Haziran ortasına kadar yalnızca yaklaşık bir ay boyunca açar ve hızla tohum bağlar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Bozkır ekosistemindeki arılar ve kelebekler için önemli bir polen kaynağıdır; aşırı tarım ilacı ve yapılaşma başlıca tehdididir.',
      humanUse:
        'Türkiye’nin doğa koruma bilincinin ve biyolojik çeşitliliğinin sembol çiçeğidir; 2002 yılında Darphane tarafından hatıra parasına basılmıştır.'
    },
    funFact:
      'Tür, adını 1848 yılında Anadolu’da botanik ve jeoloji araştırmaları yapan Rus doğa bilimci Pierre de Tchihatcheff’ten alır!',
    quizHint: 'Dünyada yalnızca Ankara Gölbaşı’nda yetişir ve güneşte rengi parıldadığı için "Yanardöner" denir.'
  },
  {
    id: 'sigla-agaci',
    name: 'Anadolu Sığla Ağacı',
    latinName: 'Liquidambar orientalis',
    localNames: ['Günlük Ağacı', 'Amber Ağacı'],
    family: 'Altingiaceae (Sığlagiller)',
    category: 'agac',
    categories: ['agac', 'endemik', 'tibbi', 'sucul'],
    endemic: true,
    endemicNote: 'Üçüncü Jeolojik Zamandan (Tersiyer) kalma relikt endemik ağaç',
    phytoRegion: 'akdeniz',
    geoRegion: 'Ege & Batı Akdeniz',
    provinces: ['Muğla (Köyceğiz, Fethiye, Marmaris)', 'Antalya', 'Burdur'],
    mapCoords: { x: 208.3, y: 344.3, labelPos: 'top' },
    image: 'images/sigla-agaci.jpg',
    theme: {
      primary: '#B45309',
      secondary: '#15803D',
      softBg: '#FFFBEB',
      border: '#FCD34D',
      badgeText: '#92400E',
      gradient: 'linear-gradient(135deg, #B45309 0%, #D97706 55%, #15803D 100%)',
      swatches: [
        { name: 'Sığla Kehribarı', hex: '#D97706' },
        { name: 'Güz Altını', hex: '#EAB308' },
        { name: 'Orman Zümrütü', hex: '#15803D' },
        { name: 'Balsam Kahvesi', hex: '#78350F' }
      ]
    },
    conservation: {
      code: 'EN',
      label: 'Tehlike Altında (Relikt)',
      color: '#EA580C',
      note: 'Sulak taban ormanları tarım ve kuruma tehdidi altında olduğundan özel koruma alanları oluşturulmuştur.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 800,
      heightText: '20 – 35 m',
      lifespan: '200 – 300 yıl',
      sunlight: 'Güneş / Yarı Gölge',
      water: 'Yüksek (Taban suyu sever)'
    },
    bloomMonths: [3, 4],
    habitat: 'Akarsu kenarları, taban suyu yüksek alüvyal ovalar ve nemli vadi tabanları.',
    summary:
      'Dinozorlar çağının ardından gelen Tersiyer döneminden günümüze ulaşmayı başarmış gerçek bir "yaşayan fosil" ağaçtır. Gövdesinden elde edilen hoş kokulu sığla yağı, antik Mısır’dan Osmanlı saraylarına kadar parfümeri ve eczacılıkta kullanılmıştır.',
    identification: [
      {
        part: 'Yıldız Yapraklar',
        icon: '🍁',
        detail: 'Çınar yaprağını andıran 5 derin loplu, parlak yeşil yaprakları sonbaharda büyüleyici kehribar ve kızıl tonlarına bürünür.'
      },
      {
        part: 'Dikenli Meyve Topu',
        icon: '🌰',
        detail: 'Uzun sapların ucunda sarkan, 2–3 cm çapında küre biçimli dikenli kapsül meyveler ağacı kolayca ele verir.'
      },
      {
        part: 'Balsamik Koku',
        icon: '💧',
        detail: 'Kabuk ve yaprakları ovulduğunda vanilya ve tarçını andıran sıcak, reçineli bir amber kokusu yayar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Köyceğiz ve Fethiye’deki sığla ormanları, kuşlar, yarasa türleri ve nemcil mikroorganizmalar için eşsiz bir sulak ekosistem sunar.',
      humanUse:
        'Gövdeden sürdürülebilir yöntemlerle elde edilen sığla yağı (storax), parfümlerde sabitleyici olarak ve geleneksel tıpta mide-cilt bakımında kullanılır.'
    },
    funFact:
      'Rivayete göre Kleopatra’nın ünlü güzellik iksirlerinin ve tütsülerinin gizli bileşenlerinden biri Anadolu Sığla yağıydı!',
    quizHint: 'Muğla Köyceğiz’de sulak alanlarda yaşayan, çınar yapraklı ve değerli amber yağı üreten relikt ağaçtır.'
  },
  {
    id: 'toros-sediri',
    name: 'Toros Sediri',
    latinName: 'Cedrus libani',
    localNames: ['Katran Ağacı', 'Lübnan Sediri'],
    family: 'Pinaceae (Çamgiller)',
    category: 'agac',
    categories: ['agac'],
    endemic: false,
    endemicNote: 'Dünyadaki en geniş ve sağlıklı doğal ormanları Türkiye Torosları’ndadır',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz (Toros Dağları)',
    provinces: ['Antalya (Elmalı)', 'Mersin', 'Adana', 'Isparta', 'Kahramanmaraş'],
    mapCoords: { x: 274.5, y: 356.0, labelPos: 'top' },
    image: 'images/toros-sediri.jpg',
    theme: {
      primary: '#1B5E20',
      secondary: '#8D5524',
      softBg: '#F0FDF4',
      border: '#86EFAC',
      badgeText: '#14532D',
      gradient: 'linear-gradient(135deg, #14532D 0%, #15803D 65%, #92400E 100%)',
      swatches: [
        { name: 'Toros İğnesi', hex: '#1B5E20' },
        { name: 'Gümüşi Mavi-Yeşil', hex: '#4A7C59' },
        { name: 'Sedir Kozalağı', hex: '#8D5524' },
        { name: 'Reçine Altını', hex: '#D4A373' }
      ]
    },
    conservation: {
      code: 'VU',
      label: 'Hassas (Anıtsal Koruma)',
      color: '#0F766E',
      note: 'Antalya Elmalı’daki Çığlıkara Sedir Ormanı 1000 yılı aşan anıt ağaçlarıyla koruma altındadır.'
    },
    stats: {
      altitudeMin: 1000,
      altitudeMax: 2100,
      heightText: '30 – 45 m',
      lifespan: '1000+ yıl',
      sunlight: 'Tam Güneş',
      water: 'Az – Orta (Kar suyu)'
    },
    bloomMonths: [9, 10],
    habitat: 'Toros Dağları’nın kireçtaşlı (karstik), karlı ve güneşli yüksek dağ yamaçları.',
    summary:
      'Yaşlandıkça şemsiye gibi düzleşen görkemli tacı ve bin yılı aşan ömrüyle Toros Dağları’nın sarsılmaz bekçisidir. Dayanıklı ve hoş kokulu ahşabı antik çağlarda gemi ve tapınak yapımında paha biçilmez kabul edilmiştir.',
    identification: [
      {
        part: 'Düzleşen Şemsiye Taç',
        icon: '🌲',
        detail: 'Gençken piramit şeklindedir; yaşlandıkça yatay katmanlar halinde yayılarak düz tepeli anıtsal bir siluet oluşturur.'
      },
      {
        part: 'Demet İğne Yapraklar',
        icon: '🌿',
        detail: 'Kısa sürgünler üzerinde 20–40 adet iğne yaprak fırça demeti gibi bir arada bulunur; çamlardan bu özelliğiyle ayrılır.'
      },
      {
        part: 'Dik Fıçı Kozalaklar',
        icon: '🪵',
        detail: 'Dalların üzerinde mum gibi dik duran, fıçı biçimli büyük kozalakları olgunlaşınca ağaç üzerinde pullarına ayrılarak dağılır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Karstik kayalık yamaçlarda derin kökleriyle erozyonu önler, dağ keçileri ve yırtıcı kuşlar için sığınak oluşturur.',
      humanUse:
        'Reçinesi ve ahşabı böceklere karşı doğal dirençlidir; geleneksel olarak "katran" elde edilmesinde ve müzik aleti/ahşap işçiliğinde kullanılır.'
    },
    funFact:
      'Antalya Elmalı’daki "Koca Katran" adlı Toros Sediri yaklaşık 2000 yaşındadır ve gövde çevresi 8 metreyi aşar!',
    quizHint: 'Dalların üstünde fıçı gibi dik duran kozalakları ve yaşlanınca düzleşen görkemli tacıyla Toroslar’ın kralıdır.'
  },
  {
    id: 'ormangulu',
    name: 'Karadeniz Ormangülü',
    latinName: 'Rhododendron ponticum',
    localNames: ['Komar', 'Mor Çiçekli Ağu'],
    family: 'Ericaceae (Fundagiller)',
    category: 'cicek',
    categories: ['cicek'],
    endemic: false,
    endemicNote: 'Avrupa-Sibirya (Öksin) florasının Doğu Karadeniz’deki karakteristik türü',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Karadeniz (Doğu & Batı)',
    provinces: ['Artvin', 'Rize', 'Trabzon', 'Giresun', 'Zonguldak'],
    mapCoords: { x: 785.0, y: 102.6, labelPos: 'right' },
    image: 'images/ormangulu.jpg',
    theme: {
      primary: '#7E22CE',
      secondary: '#A855F7',
      softBg: '#FAF5FF',
      border: '#D8B4FE',
      badgeText: '#6B21A8',
      gradient: 'linear-gradient(135deg, #6B21A8 0%, #A855F7 100%)',
      swatches: [
        { name: 'Kaçkar Moru', hex: '#7E22CE' },
        { name: 'Eflatun Taç', hex: '#C084FC' },
        { name: 'Nektar Benekleri', hex: '#CA8A04' },
        { name: 'Deri Yaprak Yeşili', hex: '#14532D' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Asgari Endişe (Yaygın)',
      color: '#16A34A',
      note: 'Karadeniz orman altlarında güçlü ve sağlıklı doğal topluluklar oluşturur.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 2100,
      heightText: '1.5 – 5 m (Çalı)',
      lifespan: '50 – 100 yıl',
      sunlight: 'Yarı Gölge / Sisli',
      water: 'Yüksek (Nemli ortam)'
    },
    bloomMonths: [5, 6, 7],
    habitat: 'Asidik topraklı, sisli ve bol yağışlı kayın-ladin ormanı altları ve yayla etekleri.',
    summary:
      'Bahar sonu ve yaz başında Karadeniz dağlarını baştan başa mor-eflatun bulutlara boyayan, her dem yeşil gösterişli bir orman çalısıdır. Çiçeklerinin nektarı, yalnızca Karadeniz’e özgü meşhur "deli bal"ın kaynağıdır.',
    identification: [
      {
        part: 'Büyük Mor Çiçek Demeti',
        icon: '🌺',
        detail: 'Huni biçimli, mor-lila çiçekler iri demetler halinde açar; üst taç yaprağının içinde yeşilimsi-sarı benekler vardır.'
      },
      {
        part: 'Deri Gibi Yapraklar',
        icon: '🍃',
        detail: 'Kışın dökülmeyen, kalın, koyu yeşil ve parlak eliptik yaprakları yağmur damlalarını kolayca süzer.'
      },
      {
        part: 'Asidik Toprak Tercihi',
        icon: '🌧️',
        detail: 'Kireçsiz, nemli ve humusça zengin orman zeminlerini sever; sık dokulu çalılıklar oluşturur.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Dik Karadeniz yamaçlarında toprağı sıkı kök ağıyla tutarak heyelan ve yüzey akışını azaltır.',
      humanUse:
        'Çiçeklerindeki "grayanotoksin" bileşiği nedeniyle arıların ürettiği deli bal çok az miktarda geleneksel amaçla kullanılır; fazlası zehirleyici olabilir!'
    },
    funFact:
      'M.Ö. 401 yılında Ksenofon’un "Onbinlerin Dönüşü" eserinde Trabzon yakınlarında askerlerin yiyip sersemlediği bal, işte bu bitkinin nektarından üretilen deli baldır!',
    quizHint: 'Doğu Karadeniz ormanlarını mora boyar ve nektarından meşhur "deli bal" üretilir.'
  },
  {
    id: 'kazdagi-goknari',
    name: 'Kazdağı Göknarı',
    latinName: 'Abies nordmanniana subsp. equi-trojani',
    localNames: ['Truva Göknarı', 'İda Göknarı'],
    family: 'Pinaceae (Çamgiller)',
    category: 'agac',
    categories: ['agac', 'endemik'],
    endemic: true,
    endemicNote: 'Kuzeybatı Anadolu’ya özgü endemik alttür (Kazdağları)',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Marmara / Kuzey Ege',
    provinces: ['Çanakkale', 'Balıkesir (Kazdağları)'],
    mapCoords: { x: 121.3, y: 182.0, labelPos: 'top' },
    image: 'images/kazdagi-goknari.jpg',
    theme: {
      primary: '#0F766E',
      secondary: '#0EA5E9',
      softBg: '#F0FDFA',
      border: '#5EEAD4',
      badgeText: '#115E59',
      gradient: 'linear-gradient(135deg, #0F766E 0%, #0284C7 100%)',
      swatches: [
        { name: 'Göknar Zümrütü', hex: '#0F766E' },
        { name: 'Gümüş İğne Altı', hex: '#99F6E4' },
        { name: 'Dağ Sisi Mavisi', hex: '#0EA5E9' },
        { name: 'Kozalak Tarçını', hex: '#9A3412' }
      ]
    },
    conservation: {
      code: 'EN',
      label: 'Tehlike Altında (Endemik)',
      color: '#0284C7',
      note: 'Kazdağı Milli Parkı sınırları içinde koruma altında olup iklim değişikliğine karşı izlenmektedir.'
    },
    stats: {
      altitudeMin: 900,
      altitudeMax: 1750,
      heightText: '25 – 35 m',
      lifespan: '300 – 400 yıl',
      sunlight: 'Yarı Gölge / Serin',
      water: 'Yüksek (Dağ nemi)'
    },
    bloomMonths: [5, 6],
    habitat: 'Kazdağları’nın kuzeye bakan serin, sisli ve oksijen deposu yüksek dağ yamaçları.',
    summary:
      'Homeros’un İlyada destanındaki "Bin Pınarlı İda" dağının (Kazdağları) en değerli endemik ağacıdır. Hızlı büyümesi, simetrik piramit formu ve temiz dağ havası üretimiyle bölgenin akciğeridir.',
    identification: [
      {
        part: 'Çift Şeritli Düz İğneler',
        icon: '❄️',
        detail: 'Yassı, parlak koyu yeşil iğne yapraklarının alt yüzeyinde belirgin iki adet gümüşi-beyaz stoma şeridi vardır.'
      },
      {
        part: 'Reçineli Dik Kozalak',
        icon: '🌲',
        detail: 'Üst dallarda dik duran silindirik kızıl-kahve kozalaklar inci gibi parlak reçine damlalarıyla kaplıdır.'
      },
      {
        part: 'Düzgün Gri Gövde',
        icon: '🪵',
        detail: 'Genç ağaçlarda pürüzsüz gümüşi-gri kabuk, yaşlandıkça boyuna ince çatlaklı bir görünüm alır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Ege’nin sıcak iklimi ile Marmara’nın serin rüzgârlarının kesişiminde benzersiz bir mikro-klima ve oksijen alanı yaratır.',
      humanUse:
        'Latince adındaki "equi-trojani" (Truva Atı) ifadesi, efsaneye göre Truva Atı’nın kerestesinin bu ağaçtan yapıldığı inancına dayanır.'
    },
    funFact:
      'Bilimsel adında "equi-trojani" yani "Truva Atı" geçen dünyadaki tek ağaç türüdür!',
    quizHint: 'Bilimsel adında "Truva Atı" anlamına gelen ifade yer alır ve yalnızca Kazdağları’nda yetişir.'
  },
  {
    id: 'safran',
    name: 'Safranbolu Safranı',
    latinName: 'Crocus sativus',
    localNames: ['Kırmızı Altın', 'Zaferan'],
    family: 'Iridaceae (Süsengiller)',
    category: 'tibbi',
    categories: ['tibbi', 'cicek'],
    endemic: false,
    endemicNote: 'AB Coğrafi İşaret tescilli Safranbolu kültürel mirası',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Batı Karadeniz',
    provinces: ['Karabük (Safranbolu)'],
    mapCoords: { x: 385.1, y: 96.8, labelPos: 'top' },
    image: 'images/safran.jpg',
    theme: {
      primary: '#6D28D9',
      secondary: '#F59E0B',
      softBg: '#F5F3FF',
      border: '#C4B5FD',
      badgeText: '#5B21B6',
      gradient: 'linear-gradient(135deg, #5B21B6 0%, #8B5CF6 65%, #F59E0B 100%)',
      swatches: [
        { name: 'Kraliyet Moru', hex: '#6D28D9' },
        { name: 'Kırmızı Altın Tepecik', hex: '#DC2626' },
        { name: 'Safran Sarısı', hex: '#F59E0B' },
        { name: 'İnce Çimen Yeşili', hex: '#15803D' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'Coğrafi İşaretli Kültür Mirası',
      color: '#7C3AED',
      note: 'Avrupa Birliği Coğrafi İşaret tescili alan Türkiye’nin ilk baharatıdır.'
    },
    stats: {
      altitudeMin: 400,
      altitudeMax: 900,
      heightText: '15 – 25 cm',
      lifespan: 'Çok yıllık (Soğan/Korm)',
      sunlight: 'Tam Güneş',
      water: 'Az – Orta'
    },
    bloomMonths: [10, 11],
    habitat: 'İyi drenajlı, kireçli-kumlu ve güneşli Batı Karadeniz geçiş vadisi tarlaları.',
    summary:
      'Kendi ağırlığının 100.000 katı suyu altın sarısına boyayabilen, dünyanın en değerli baharatıdır. Çoğu çiçeğin aksine sonbaharda açar ve adını Karabük’ün tarihi ilçesi Safranbolu’ya vermiştir.',
    identification: [
      {
        part: 'Üç Kızıl Tepecik (Stigma)',
        icon: '🔥',
        detail: 'Mor çiçeğin ortasından dışarı doğru sarkan üç adet uzun, parlak kırmızı iplikçik asıl safran baharatını oluşturur.'
      },
      {
        part: 'Damarlı Mor Taç',
        icon: '🪻',
        detail: 'Altı parçalı eflatun-mor taç yapraklar üzerinde daha koyu mor ince damar çizgileri dikkat çeker.'
      },
      {
        part: 'Sonbahar Çiçeklenmesi',
        icon: '🍂',
        detail: 'Ekim ve Kasım aylarında sabahın ilk ışıklarıyla açar; aroması kaybolmasın diye gün doğmadan elle toplanır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Kışa yakın dönemde açtığı için sonbahar polinatörlerine geç mevsim besini sağlar; kimyasal gerektirmeyen geleneksel tarıma uygundur.',
      humanUse:
        'Geleneksel zerde tatlısı, pilavlar, bitkisel çaylar, doğal kumaş boyası ve modern eczacılıkta antioksidan kaynağı olarak kullanılır.'
    },
    funFact:
      'Sadece 1 kilogram kuru safran elde edebilmek için yaklaşık 150.000 ila 170.000 adet mor safran çiçeğinin tek tek elle toplanması gerekir!',
    quizHint: 'Sonbaharda açar, 1 kilogramı için yaklaşık 150 bin çiçek gerekir ve bir ilçemize adını vermiştir.'
  },
  {
    id: 'kardelen',
    name: 'Anadolu Kardeleni',
    latinName: 'Galanthus elwesii',
    localNames: ['Toros Kardeleni', 'Akça Bardak'],
    family: 'Amaryllidaceae (Nergisgiller)',
    category: 'cicek',
    categories: ['cicek', 'endemik'],
    endemic: false,
    endemicNote: 'CITES uluslararası sözleşmesiyle ticareti sıkı denetlenen Toros geofiti',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz & Ege Dağları',
    provinces: ['Antalya (Akseki, İbradı)', 'Konya', 'İzmir', 'Mersin'],
    mapCoords: { x: 350.0, y: 342.0, labelPos: 'top' },
    image: 'images/kardelen.jpg',
    theme: {
      primary: '#0284C7',
      secondary: '#059669',
      softBg: '#F0F9FF',
      border: '#7DD3FC',
      badgeText: '#0369A1',
      gradient: 'linear-gradient(135deg, #0369A1 0%, #38BDF8 65%, #10B981 100%)',
      swatches: [
        { name: 'Kış Buz Mavisi', hex: '#0284C7' },
        { name: 'Kar Beyazı', hex: '#F1F5F9' },
        { name: 'İç Taç Zümrütü', hex: '#059669' },
        { name: 'Buzul Yaprağı', hex: '#64748B' }
      ]
    },
    conservation: {
      code: 'NT',
      label: 'CITES Koruma Altında',
      color: '#0284C7',
      note: 'Doğadan bilinçsiz sökümü yasaktır; köylülerin kontrollü üretim kotalarıyla korunmaktadır.'
    },
    stats: {
      altitudeMin: 600,
      altitudeMax: 2000,
      heightText: '15 – 25 cm',
      lifespan: 'Çok yıllık (Soğanlı)',
      sunlight: 'Yarı Gölge',
      water: 'Orta (Kar örtüsü altı)'
    },
    bloomMonths: [1, 2, 3],
    habitat: 'Toroslar’daki sedir ve meşe ormanlarının açıklıkları, kar örtüsünün erimeye başladığı kireçli yamaçlar.',
    summary:
      'Henüz kış bitmeden kar tabakasını delip beyaz zarif çanlarını açan cesur bir bahar müjdecisidir. Doğal antifriz benzeri hücresel yapısı sayesinde sıfırın altındaki don gecelerine dayanabilir.',
    identification: [
      {
        part: 'Çift Yeşil Benekli İç Taç',
        icon: '❄️',
        detail: 'Üç uzun beyaz dış taç yaprağın içindeki kısa tüpte, Anadolu kardelenine özgü İKİ adet zümrüt yeşili leke bulunur.'
      },
      {
        part: 'Mavimsi Geniş Yaprak',
        icon: '🌿',
        detail: 'Diğer kardelen türlerinden daha geniş, mumsu ve gri-mavi tonda iki şerit yaprağa sahiptir.'
      },
      {
        part: 'Kışın Ortası Çiçeklenme',
        icon: '⛄',
        detail: 'Ocak ve Mart ayları arasında karlar henüz erimeden açarak doğaya uyanış sinyali verir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Tohumlarının üzerinde karıncaların sevdiği besleyici bir doku (elaiosome) bulunur; karıncalar tohumları taşıyarak çiçeği yayar.',
      humanUse:
        'Soğanlarında bulunan "galantamin" adlı etken madde modern tıpta Alzheimer hastalığının tedavisinde kullanılan ilaçların temelini oluşturur.'
    },
    funFact:
      'Kardelen çiçekleri güneşli günlerde hafifçe ısınıp açılır, dondurucu gecelerde ise taç yapraklarını kapatarak polenlerini soğuktan korur!',
    quizHint: 'Kış ortasında karı delerek açar; iç taç yapraklarında iki yeşil benek vardır ve galantamin kaynağıdır.'
  },
  {
    id: 'salep-orkidesi',
    name: 'Anadolu Salep Orkidesi',
    latinName: 'Orchis anatolica',
    localNames: ['Anadolu Orkidesi', 'Yabani Salep'],
    family: 'Orchidaceae (Salepgiller)',
    category: 'endemik',
    categories: ['endemik', 'cicek', 'tibbi'],
    endemic: false,
    endemicNote: 'Doğu Akdeniz & Anadolu’ya özgü hassas yaban orkidesi (Doğadan toplamak yasak)',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz & Güney Anadolu',
    provinces: ['Kahramanmaraş', 'Antalya', 'Muğla', 'Mersin', 'Hatay'],
    mapCoords: { x: 575.3, y: 300.2, labelPos: 'top' },
    image: 'images/salep-orkidesi.jpg',
    theme: {
      primary: '#9333EA',
      secondary: '#DB2777',
      softBg: '#FAF5FF',
      border: '#E9D5FF',
      badgeText: '#7E22CE',
      gradient: 'linear-gradient(135deg, #86198F 0%, #C026D3 60%, #EC4899 100%)',
      swatches: [
        { name: 'Orkide Mürdümü', hex: '#86198F' },
        { name: 'Lila Taç', hex: '#C026D3' },
        { name: 'Benekli Dudak', hex: '#F472B6' },
        { name: 'Lekeli Yaprak', hex: '#166534' }
      ]
    },
    conservation: {
      code: 'VU',
      label: 'Kesin Koruma Altında',
      color: '#C026D3',
      note: 'Yumrularının doğadan sökülmesi kesinlikle yasaktır; salep ihracatı yasaklanmıştır.'
    },
    stats: {
      altitudeMin: 100,
      altitudeMax: 1800,
      heightText: '15 – 40 cm',
      lifespan: 'Çok yıllık (İki yumrulu)',
      sunlight: 'Yarı Gölge',
      water: 'Orta'
    },
    bloomMonths: [3, 4, 5],
    habitat: 'Kızılçam ve meşe ormanı açıklıkları, makilikler ve kireçtaşlı bahar çayırları.',
    summary:
      'Türkiye, Avrupa ve Ortadoğu’nun en zengin yaban orkidesi cennetidir ve 190’dan fazla doğal orkide türüne ev sahipliği yapar. Anadolu Orkidesi, zarif benekli pembe-mor çiçekleri ve yukarı kıvrık mahmuzuyla orman tabanının mücevheridir.',
    identification: [
      {
        part: 'Yukarı Kıvrık Mahmuz',
        icon: '🦋',
        detail: 'Her çiçeğin arkasında yukarı doğru zarifçe kıvrılan uzun bir mahmuz ve orta dudakta koyu mor noktalar bulunur.'
      },
      {
        part: 'Benekli Taban Yapraklar',
        icon: '🍃',
        detail: 'Toprağa yakın rozet oluşturan yeşil yaprakların üzerinde çoğunlukla koyu kahverengi-mor benekler görülür.'
      },
      {
        part: 'Mantar Ortaklığı (Mikoriza)',
        icon: '🍄',
        detail: 'Tohumları tek başına çimlenemez; topraktaki özel mikoriza mantarlarıyla ortak yaşam kurarak büyür.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Bir orkide yumrusunun sökülmesi bitkinin tamamen ölmesi anlamına gelir; tohumdan yeni bir orkidenin çiçek açması 4–7 yıl sürer!',
      humanUse:
        'Geleneksel Maraş dondurması ve sıcak salep içeceği için artık doğadan toplama yerine yalnızca izinli tarla kültürüyle üretilen salep teşvik edilmektedir.'
    },
    funFact:
      'Yaban orkidelerinin çiçekleri nektar üretmese bile arıları parlak renkleri ve şekilleriyle kandırarak tozlaşmalarını sağlar!',
    quizHint: 'Topraktaki mantarlarla ortak yaşar; yumruları doğadan sökülmeden koruma altında tutulmalıdır.'
  },
  {
    id: 'zeytin',
    name: 'Anadolu Zeytini',
    latinName: 'Olea europaea',
    localNames: ['Ölmez Ağaç', 'Delice (Yabani)'],
    family: 'Oleaceae (Zeytingiller)',
    category: 'agac',
    categories: ['agac', 'tibbi'],
    endemic: false,
    endemicNote: 'Anavatanı Anadolu & Doğu Akdeniz olan kadim medeniyet ağacı',
    phytoRegion: 'akdeniz',
    geoRegion: 'Ege, Akdeniz & Güneydoğu',
    provinces: ['Balıkesir (Ayvalık)', 'Muğla (Milas)', 'İzmir', 'Hatay', 'Gaziantep'],
    mapCoords: { x: 118.5, y: 222.0, labelPos: 'right' },
    image: 'images/zeytin.jpg',
    theme: {
      primary: '#4D7C0F',
      secondary: '#CA8A04',
      softBg: '#F7FEE7',
      border: '#BEF264',
      badgeText: '#3F6212',
      gradient: 'linear-gradient(135deg, #3F6212 0%, #65A30D 60%, #CA8A04 100%)',
      swatches: [
        { name: 'Zeytin Yeşili', hex: '#4D7C0F' },
        { name: 'Yaprak Gümüşü', hex: '#A3B18A' },
        { name: 'Sızma Altın', hex: '#CA8A04' },
        { name: 'Olgun Mor-Siyah', hex: '#3B0764' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Yasal Koruma Altında (Zeytin Kanunu)',
      color: '#4D7C0F',
      note: 'Anadolu’nun 1000–2000 yıllık anıt zeytin ağaçları kültür mirası olarak tescillidir.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 750,
      heightText: '6 – 15 m',
      lifespan: '1000 – 2000+ yıl',
      sunlight: 'Tam Güneş',
      water: 'Az (Çok kurakçıl)'
    },
    bloomMonths: [5, 6],
    habitat: 'Güneşli, rüzgârlı, taşlık ve kireçli Akdeniz-Ege tepeleri ile kıyı ovaları.',
    summary:
      'Gövdesi kurusa bile köklerinden yeniden filizlendiği için "Ölmez Ağaç" olarak anılan zeytin, ilk kez Anadolu’nun güneyinde ve Doğu Akdeniz’de evcilleştirilmiştir. Barışın, sağlığın ve Akdeniz kültürünün temel taşıdır.',
    identification: [
      {
        part: 'İki Renkli Yaprak',
        icon: '🌿',
        detail: 'Mızrak biçimli derimsi yaprakların üst yüzeyi koyu zeytin yeşili, alt yüzeyi ise güneş ışığını yansıtan gümüşi beyazdır.'
      },
      {
        part: 'Heykelsi Kıvrımlı Gövde',
        icon: '🌳',
        detail: 'Yaşlandıkça burulmuş, boğumlu ve heykelsi bir görünüm kazanan gri gövdesi binlerce yıl ayakta kalabilir.'
      },
      {
        part: 'Renk Değiştiren Meyve',
        icon: '🫒',
        detail: 'Yazın parlak yeşil olan meyveler sonbaharda pembe, mor ve olgunlaşınca koyu siyah renge döner.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Kuraklığa olağanüstü dayanıklıdır; derin kök sistemiyle taşlık yamaçlarda yaşam alanı açar ve yüzlerce kuş türüne kış besini sağlar.',
      humanUse:
        'Soğuk sıkım zeytinyağı yüksek polifenol ve E vitamini içerir; zeytin yaprağı çayı ve doğal zeytinyağı sabunu Anadolu geleneğinin parçasıdır.'
    },
    funFact:
      'İzmir Urla’da bulunan Klazomenai Zeytinyağı İşliği M.Ö. 6. yüzyıla tarihlenir ve dünyanın bilinen en eski zeytinyağı atölyelerinden biridir!',
    quizHint: 'Köklerinden yeniden filizlendiği için "Ölmez Ağaç" denir; yapraklarının altı gümüşi beyazdır.'
  },
  {
    id: 'isparta-gulu',
    name: 'Isparta Yağ Gülü',
    latinName: 'Rosa × damascena',
    localNames: ['Şam Gülü', 'Pembe Yağ Gülü', 'Gül-i Muhammedi'],
    family: 'Rosaceae (Gülgiller)',
    category: 'tibbi',
    categories: ['tibbi', 'cicek'],
    endemic: false,
    endemicNote: 'Dünya gülyağı üretiminin yaklaşık %65’ini karşılayan Isparta simgesi',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz (Göller Yöresi)',
    provinces: ['Isparta', 'Burdur', 'Afyonkarahisar'],
    mapCoords: { x: 298.0, y: 296.0, labelPos: 'right' },
    image: 'images/isparta-gulu.jpg',
    theme: {
      primary: '#E11D48',
      secondary: '#FB7185',
      softBg: '#FFF1F2',
      border: '#FDA4AF',
      badgeText: '#9F1239',
      gradient: 'linear-gradient(135deg, #BE123C 0%, #FB7185 100%)',
      swatches: [
        { name: 'Isparta Pembesi', hex: '#F43F5E' },
        { name: 'Taç Mercanı', hex: '#FB7185' },
        { name: 'Polen Sarısı', hex: '#FACC15' },
        { name: 'Gül Yaprağı Yeşili', hex: '#16A34A' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'Coğrafi İşaretli Değer',
      color: '#E11D48',
      note: 'Isparta’nın iklimi ve sabah çiyi bu gülün eşsiz uçucu yağ oranını belirler.'
    },
    stats: {
      altitudeMin: 900,
      altitudeMax: 1300,
      heightText: '1.5 – 2.5 m (Çalı)',
      lifespan: '25 – 35 yıl',
      sunlight: 'Tam Güneş',
      water: 'Orta'
    },
    bloomMonths: [5, 6],
    habitat: 'Göller Yöresi’nin sabahları serin ve çiyli, gündüzleri güneşli yüksek platoları.',
    summary:
      'Mayıs ve Haziran aylarında Isparta’nın bütün vadilerini büyüleyici bir kokuyla saran pembe katmerli güldür. Uçucu yağı güneşle buharlaşmadan yakalamak için çiçekler gün doğarken elle toplanır.',
    identification: [
      {
        part: 'Katmerli Pembe Çiçek',
        icon: '🌹',
        detail: '30’dan fazla kadifemsi pembe taç yaprağa sahiptir; açıldığında ortasında yoğun altın sarısı erkek organlar görülür.'
      },
      {
        part: 'Testere Dişli Yapraklar',
        icon: '🌿',
        detail: '5 ila 7 yaprakçıktan oluşan bileşik yaprakların kenarları ince testere dişlidir; dalları kancalı dikenlerle kaplıdır.'
      },
      {
        part: 'Yoğun Uçucu Koku',
        icon: '✨',
        detail: 'Süs güllerinden çok daha yoğun ve tatlı kokuludur; yılda yalnızca ilkbahar sonunda bir kez yoğun çiçek açar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Isparta’daki gül bahçeleri ilkbaharda bal arıları ve uğur böcekleri için bereketli bir biyolojik koridor oluşturur.',
      humanUse:
        'Buhar distilasyonu ile elde edilen saf gülyağı dünyanın en seçkin parfümlerinde kullanılır; gül suyu, gül reçeli ve lokumu da ünlüdür.'
    },
    funFact:
      'Sadece 1 kilogram saf Isparta gülyağı elde etmek için yaklaşık 3.5 ila 4 TON taze gül çiçeği damıtılır!',
    quizHint: '1 kilogram uçucu yağı için yaklaşık 4 ton taze çiçek gerekir; Göller Yöresi’nin simgesidir.'
  },
  {
    id: 'adacayi',
    name: 'Anadolu Adaçayı',
    latinName: 'Salvia fruticosa',
    localNames: ['Elma Çalısı', 'Tıbbi Adaçayı', 'Şalba'],
    family: 'Lamiaceae (Ballıbabagiller)',
    category: 'tibbi',
    categories: ['tibbi', 'cicek'],
    endemic: false,
    endemicNote: 'Türkiye, 100’ü aşkın Salvia türü ve %50’nin üzerinde endemizmle dünyanın adaçayı merkezidir',
    phytoRegion: 'akdeniz',
    geoRegion: 'Ege & Batı Akdeniz',
    provinces: ['İzmir', 'Aydın', 'Muğla', 'Manisa', 'Antalya'],
    mapCoords: { x: 148.4, y: 277.4, labelPos: 'right' },
    image: 'images/adacayi.svg',
    theme: {
      primary: '#0D9488',
      secondary: '#6366F1',
      softBg: '#F0FDFA',
      border: '#99F6E4',
      badgeText: '#115E59',
      gradient: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #6366F1 100%)',
      swatches: [
        { name: 'Adaçayı Gümüşü', hex: '#64958F' },
        { name: 'Ege Nanesi', hex: '#0D9488' },
        { name: 'Lila Dudak Çiçeği', hex: '#818CF8' },
        { name: 'Aroma Yeşili', hex: '#115E59' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Sürdürülebilir Hasat Gerekli',
      color: '#0D9488',
      note: 'Doğadan kökleyerek değil, üst dallardan makasla biçerek hasat edilmelidir.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 1000,
      heightText: '50 – 120 cm',
      lifespan: 'Çok yıllık (Yarı çalı)',
      sunlight: 'Tam Güneş',
      water: 'Az (Kurakçıl)'
    },
    bloomMonths: [4, 5, 6],
    habitat: 'Güneşli maki ve garig yamaçları, taşlık Ege tepeleri ve kızılçam açıklıkları.',
    summary:
      'Kadifemsi gümüş-yeşil yaprakları ve keskin ferahlatıcı kokusuyla Ege ve Akdeniz yamaçlarının şifa kaynağıdır. Latince cins adı "Salvia", iyileştirmek anlamına gelen "salvare" kökünden türemiştir.',
    identification: [
      {
        part: 'Üç Parçalı Kadife Yaprak',
        icon: '🍃',
        detail: 'Anadolu adaçayını ayırt eden en önemli özellik, ana yaprağın tabanında iki küçük yan kulakçık (üç loplu yapı) bulunmasıdır.'
      },
      {
        part: 'İki Dudaklı Lila Çiçek',
        icon: '🪻',
        detail: 'Dikey çiçek sapı boyunca kat kat dizilmiş açık mor-mavi çiçekler arıların konması için alt dudak oluşturur.'
      },
      {
        part: 'Uçucu Yağ Bezeleri',
        icon: '💧',
        detail: 'Yapraklara hafifçe dokunulduğunda mikroskobik yağ bezelerinden güçlü kafur ve okaliptüsü andıran taze bir koku yükselir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Kurak yaz aylarında yapraklarındaki beyaz tüyler güneş ışığını yansıtarak bitkiyi korur; bal arıları için nefis adaçayı balı kaynağıdır.',
      humanUse:
        'Kış aylarında boğaz rahatlatıcı bitki çayı olarak demlenir (kaynatılmamalı, sıcak suda 4–5 dakika demlenmelidir!); aromaterapide uçucu yağı kullanılır.'
    },
    funFact:
      'Anadolu’nun bazı Ege köylerinde bu bitkiye "Elma Çalısı" denir; çünkü dallarında küçük yeşil elmaları andıran doğal gal (mazı) kürecikleri oluşabilir!',
    quizHint: 'Latince adı "iyileştirmek" anlamına gelir; yaprak tabanında iki küçük kulakçık bulunan kadifemsi Ege şifa bitkisidir.'
  },

  // ================= 8 YENİ TÜRKİYE BİTKİ TÜRÜ =================
  {
    id: 'halfeti-karagulu',
    name: 'Halfeti Karagülü',
    latinName: 'Rosa odorata "Halfeti"',
    localNames: ['Siyah Gül', 'Fırat Karagülü', 'Arap Gelini'],
    family: 'Rosaceae (Gülgiller)',
    category: 'endemik',
    categories: ['endemik', 'cicek'],
    endemic: true,
    endemicNote: 'Şanlıurfa Halfeti’nin eşsiz mikrokliması ve Fırat toprağına özgü nadir gül',
    phytoRegion: 'iran-turan',
    geoRegion: 'Güneydoğu Anadolu',
    provinces: ['Şanlıurfa (Halfeti)'],
    mapCoords: { x: 632.0, y: 334.0, labelPos: 'bottom' },
    image: 'images/halfeti-karagulu.svg',
    theme: {
      primary: '#881337',
      secondary: '#4C0519',
      softBg: '#FFF1F2',
      border: '#FDA4AF',
      badgeText: '#881337',
      gradient: 'linear-gradient(135deg, #2A0411 0%, #881337 65%, #BE123C 100%)',
      swatches: [
        { name: 'Kadife Gece Siyahı', hex: '#1F040C' },
        { name: 'Halfeti Bordosu', hex: '#881337' },
        { name: 'Yakut Yansıması', hex: '#BE123C' },
        { name: 'Fırat Yaprağı', hex: '#28523A' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'Coğrafi İşaretli Nadir Tür',
      color: '#881337',
      note: 'Yalnızca Halfeti’nin özel pH’lı toprağında ve Fırat vadisi neminde simsiyah rengini korur.'
    },
    stats: {
      altitudeMin: 400,
      altitudeMax: 650,
      heightText: '1 – 1.8 m (Çalı)',
      lifespan: '15 – 25 yıl',
      sunlight: 'Tam Güneş',
      water: 'Orta (Fırat mikrokliması)'
    },
    bloomMonths: [4, 5, 10, 11],
    habitat: 'Fırat Nehri kıyısındaki özel mineralli, yüksek pH’lı alüvyal Halfeti bahçeleri.',
    summary:
      'Dünyada doğal rengi siyaha en yakın kadife güllerden biridir. İlkbahar ve sonbaharda tomurcuk halindeyken koyu siyah görünür, açtıkça derin bordo-kadife tonlara bürünür.',
    identification: [
      {
        part: 'Kadife Siyah-Bordo Taç',
        icon: '🖤',
        detail: 'Antosiyanin pigmentinin aşırı yoğunlaşması nedeniyle taç yaprakları ışığı emer ve kadife siyah görünüm verir.'
      },
      {
        part: 'Yılda İki Kez Çiçeklenme',
        icon: '🍂',
        detail: 'Hem Nisan-Mayıs aylarında hem de sonbahar serinliğinde yeniden açar; en koyu tonunu ilkbaharda alır.'
      },
      {
        part: 'Toprak & pH Bağlılığı',
        icon: '🌊',
        detail: 'Başka şehirlere taşındığında koyu kırmızıya döner; siyah tonu Halfeti toprağı ve Fırat suyuyla ilgilidir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Birecik Barajı sonrası mikro-iklim değişimine karşı Halfeti’de özel koruma seraları ve yerel bahçelerde yaşatılmaktadır.',
      humanUse:
        'Halfeti’nin simgesidir; reçeli, şerbeti, kolonyası ve kuru çiçek sanatıyla bölge turizmine büyük değer katar.'
    },
    funFact:
      'Halfeti Karagülü başka bir toprağa dikildiğinde ertesi yıl koyu kırmızıya dönüşür; sihirli siyah rengini yalnızca Halfeti’nin özel yeraltı suyu ve toprağında korur!',
    quizHint: 'Şanlıurfa Halfeti’nin mikroklimasında kadife siyah açan, başka toprağa ekilince kırmızılaşan eşsiz güldür.'
  },
  {
    id: 'kum-zambagi',
    name: 'Kum Zambağı',
    latinName: 'Pancratium maritimum',
    localNames: ['Deniz Nergisi', 'Kumsal Zambağı'],
    family: 'Amaryllidaceae (Nergisgiller)',
    category: 'sucul',
    categories: ['cicek', 'endemik', 'sucul'],
    endemic: false,
    endemicNote: 'Kıyı kumullarında yaşayan ve koparılması yasak nesli tehlike altındaki geofit',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz, Ege & Karadeniz Kıyıları',
    provinces: ['Antalya (Patara, Belek)', 'Muğla (İztuzu)', 'Mersin', 'Sinop', 'Şile'],
    mapCoords: { x: 230.0, y: 382.0, labelPos: 'bottom' },
    image: 'images/kum-zambagi.svg',
    theme: {
      primary: '#0891B2',
      secondary: '#D97706',
      softBg: '#ECFEFF',
      border: '#67E8F9',
      badgeText: '#155E75',
      gradient: 'linear-gradient(135deg, #0E7490 0%, #06B6D4 55%, #F59E0B 100%)',
      swatches: [
        { name: 'Akdeniz Turkuazı', hex: '#0891B2' },
        { name: 'İnci Beyazı', hex: '#F8FAFC' },
        { name: 'Patara Kumu', hex: '#EAB308' },
        { name: 'Kıyı Yaprağı', hex: '#4F8A7E' }
      ]
    },
    conservation: {
      code: 'EN',
      label: 'Kesin Koruma Altında',
      color: '#0891B2',
      note: 'Kıyı kumullarının tahrip edilmesi nedeniyle yüksek koruma altındadır; koparmanın ağır cezası vardır.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 30,
      heightText: '30 – 60 cm',
      lifespan: 'Çok yıllık (Derin soğanlı)',
      sunlight: 'Tam Güneş (Kızgın kum)',
      water: 'Çok Az (Tuzlu rüzgâra dayanıklı)'
    },
    bloomMonths: [8, 9, 10],
    habitat: 'Deniz kenarındaki el değmemiş doğal kıyı kumulları ve caretta caretta kumsalları.',
    summary:
      'Kavurucu yaz güneşinin altındaki sıcak kumsallardan mucizevi biçimde fışkıran bembeyaz, yıldız biçimli ve büyüleyici kokulu kıyı çiçeğidir. Akşam serinliğinde vanilya-zambak kokusu yayarak gece kelebeklerini çağırır.',
    identification: [
      {
        part: 'Yıldız Çiçek & Dantelli Taç',
        icon: '⭐',
        detail: 'Altı dar beyaz şerit yaprağın ortasında 12 dişli zarif bir huni taç ve altın sarısı polen keseleri bulunur.'
      },
      {
        part: 'Kömür Gibi Yüzen Tohumlar',
        icon: '🌊',
        detail: 'Hafif ve süngerimsi siyah tohumları deniz suyunda batmadan kilometrelerce yüzerek başka kumsallara ulaşır.'
      },
      {
        part: 'Yaz Sonu Çiçeklenmesi',
        icon: '🏖️',
        detail: 'Ağustos-Ekim aylarında çoğu bitki kurumuşken o kızgın kumların içinde kar gibi beyaz açar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Derin kök ve soğan sistemiyle kıyı kumullarını rüzgâr erozyonuna karşı sabitler; akşamları Şahin Güveleri tarafından tozlanır.',
      humanUse:
        'Antik Girit ve Akdeniz fresklerinde saflığın simgesi olarak resmedilmiştir; bugün doğa korumanın ve temiz plajların göstergesidir.'
    },
    funFact:
      'Kum zambağının çiçekleri yalnızca rüzgârın hızı yavaşladığında ve hava kararmaya başladığında en güçlü parfümünü salgılar!',
    quizHint: 'Kızgın plaj kumlarından Ağustos’ta bembeyaz açar; siyah tohumları denizde yüzerek başka kumsallara gider.'
  },
  {
    id: 'karadeniz-cayi',
    name: 'Karadeniz Çayı',
    latinName: 'Camellia sinensis',
    localNames: ['Rize Çayı', 'Yeşil Altın'],
    family: 'Theaceae (Çaygiller)',
    category: 'tibbi',
    categories: ['tibbi', 'agac'],
    endemic: false,
    endemicNote: 'Doğu Karadeniz’in kar altında dinlenen eşsiz doğal çay ekosistemi',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Doğu Karadeniz',
    provinces: ['Rize', 'Trabzon', 'Artvin', 'Giresun'],
    mapCoords: { x: 726.0, y: 112.4, labelPos: 'top' },
    image: 'images/karadeniz-cayi.svg',
    theme: {
      primary: '#15803D',
      secondary: '#D97706',
      softBg: '#F0FDF4',
      border: '#86EFAC',
      badgeText: '#166534',
      gradient: 'linear-gradient(135deg, #15803D 0%, #22C55E 60%, #D97706 100%)',
      swatches: [
        { name: 'Taze Filiz Yeşili', hex: '#22C55E' },
        { name: 'Rize Zümrütü', hex: '#15803D' },
        { name: 'Dem Kehribarı', hex: '#B45309' },
        { name: 'Çay Çiçeği Beyazı', hex: '#FEFCE8' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'Kültürel & Tarımsal Miras',
      color: '#15803D',
      note: 'Rize’de kışın kar yağması zararlıları doğal olarak yok ettiği için kimyasal ilaçsız yetişebilir.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 1000,
      heightText: '1 – 1.5 m (Budanmış çalı)',
      lifespan: '60 – 100 yıl',
      sunlight: 'Sisli / Nemli Güneş',
      water: 'Çok Yüksek (Bol yağış)'
    },
    bloomMonths: [10, 11],
    habitat: 'Doğu Karadeniz’in bol yağışlı, sisli ve asidik topraklı dik dağ yamaçları.',
    summary:
      'Türkiye’yi dünyanın en çok çay tüketen ülkesi yapan, her dem yeşil parlak yapraklı kadim kültür bitkisidir. Cumhuriyet’in ilk yıllarında Zihni Derin’in öncülüğünde Rize’ye kazandırılmıştır.',
    identification: [
      {
        part: 'İki Buçuk Yaprak Filiz',
        icon: '🌱',
        detail: 'En kaliteli çay, dalın en ucundaki henüz açılmamış gümüşi tomurcuk ile hemen altındaki iki taze yapraktan toplanır.'
      },
      {
        part: 'Altın Kalpli Beyaz Çiçek',
        icon: '🌼',
        detail: 'Sonbaharda açan 5–7 taç yapraklı, hafif kokulu beyaz çiçeklerin ortasında gür altın sarısı stamen demeti vardır.'
      },
      {
        part: 'Parlak Dişli Yaprak',
        icon: '🍃',
        detail: 'Kalın, parlak yeşil ve kenarları düzenli testere dişli yaprakları ovulduğunda taze bitkisel aroma verir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Asidik ve bol yağışlı yamaçlarda teraslar halinde büyüyerek toprağı tutar; kış karıyla doğal biyolojik koruma sağlar.',
      humanUse:
        'Aynı bitkinin yaprakları farklı işleme (oksidasyon) yöntemleriyle siyah çay, yeşil çay veya beyaz çay haline getirilir.'
    },
    funFact:
      'Siyah çay, yeşil çay ve beyaz çay aslında farklı bitkiler değil; hepsi aynı "Camellia sinensis" yaprağının farklı kurutma ve fermantasyon yöntemleridir!',
    quizHint: 'Siyah, yeşil ve beyaz çay aslında hep bu aynı bitkinin yapraklarından elde edilir; Rize’nin simgesidir.'
  },
  {
    id: 'datca-hurmasi',
    name: 'Datça Hurması',
    latinName: 'Phoenix theophrasti',
    localNames: ['Theophrastos Hurması', 'Yabani Palmiye'],
    family: 'Arecaceae (Palmiyegiller)',
    category: 'agac',
    categories: ['agac', 'endemik'],
    endemic: true,
    endemicNote: 'Doğu Akdeniz (Muğla Datça-Bodrum & Girit) sınırlı yayılışlı relikt palmiye',
    phytoRegion: 'akdeniz',
    geoRegion: 'Güneybatı Ege',
    provinces: ['Muğla (Datça, Bodrum, Finike)'],
    mapCoords: { x: 158.8, y: 358.0, labelPos: 'left' },
    image: 'images/datca-hurmasi.svg',
    theme: {
      primary: '#C2410C',
      secondary: '#0F766E',
      softBg: '#FFF7ED',
      border: '#FDBA74',
      badgeText: '#9A3412',
      gradient: 'linear-gradient(135deg, #0F766E 0%, #EA580C 70%, #F59E0B 100%)',
      swatches: [
        { name: 'Hurma Terrakotası', hex: '#EA580C' },
        { name: 'Ege Palmiye Yeşili', hex: '#0F766E' },
        { name: 'Altın Salkım', hex: '#EAB308' },
        { name: 'Kıyı Turkuazı', hex: '#14B8A6' }
      ]
    },
    conservation: {
      code: 'NT',
      label: 'Neredeyse Tehdit Altında (Relikt)',
      color: '#EA580C',
      note: 'Datça-Bozburun Özel Çevre Koruma Bölgesi’nde koruma altında yaşayan Avrupa’nın tek doğal hurma türüdür.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 350,
      heightText: '8 – 15 m',
      lifespan: '100 – 200 yıl',
      sunlight: 'Tam Güneş',
      water: 'Orta (Dere yatağı / kıyı)'
    },
    bloomMonths: [4, 5],
    habitat: 'Datça yarımadasındaki nemli kıyı vadileri, dere ağızları ve sıcak kalker koyları.',
    summary:
      'Türkiye’nin ve Avrupa’nın doğada kendiliğinden yetişen yegâne doğal palmiye türüdür! Adını M.Ö. 4. yüzyılda yaşayan ve "Botaniğin Babası" kabul edilen antik bilim insanı Theophrastos’tan alır.',
    identification: [
      {
        part: 'Mavimsi Dikenli Yaprak',
        icon: '🌴',
        detail: '2–3 metre uzunluğundaki tüysü yaprakları gümüşi-mavi yeşil tondadır ve dip kısımları keskin dikenlidir.'
      },
      {
        part: 'Çok Gövdeli Kümeler',
        icon: '🪵',
        detail: 'Genellikle tek gövde yerine dipten birden fazla sürgün çıkararak görkemli palmiye koruları oluşturur.'
      },
      {
        part: 'Küçük Kehribar Hurmalar',
        icon: '🟠',
        detail: 'Sarı-turuncu salkımlar halinde sarkan küçük meyveleri olgunlaşınca koyu kahverengi-kehribar rengine döner.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Yangına karşı şaşırtıcı derecede dirençlidir; gövde çevresindeki eski yaprak kınları koruyucu zırh görevi görür.',
      humanUse:
        'Meyveleri yenilebilir olsa da tarım hurmasından daha küçüktür; asıl değeri milyonlarca yıllık doğal miras ve peyzaj zenginliğidir.'
    },
    funFact:
      'Türkiye’deki tek doğal palmiye ormanını oluşturan Datça Hurması, botanik literatüründe ancak 1967 yılında ayrı bir tür olarak tanımlanabilmiştir!',
    quizHint: 'Türkiye’nin doğada kendiliğinden yetişen tek yerli palmiye türüdür ve Muğla Datça vadilerinde yaşar.'
  },
  {
    id: 'anadolu-geveni',
    name: 'Anadolu Geveni',
    latinName: 'Astragalus microcephalus',
    localNames: ['Kitre Geveni', 'Bozkır Yastığı'],
    family: 'Fabaceae (Baklagiller)',
    category: 'endemik',
    categories: ['endemik', 'tibbi'],
    endemic: true,
    endemicNote: 'Türkiye, 450’den fazla Astragalus türüyle dünyanın geven başkentidir',
    phytoRegion: 'iran-turan',
    geoRegion: 'İç & Doğu Anadolu',
    provinces: ['Sivas', 'Kayseri', 'Erzincan', 'Konya', 'Malatya'],
    mapCoords: { x: 560.9, y: 200.7, labelPos: 'top' },
    image: 'images/anadolu-geveni.svg',
    theme: {
      primary: '#CA8A04',
      secondary: '#92400E',
      softBg: '#FEFCE8',
      border: '#FDE047',
      badgeText: '#854D0E',
      gradient: 'linear-gradient(135deg, #B45309 0%, #EAB308 100%)',
      swatches: [
        { name: 'Geven Balı Altını', hex: '#EAB308' },
        { name: 'Kitre Kehribarı', hex: '#D97706' },
        { name: 'Bozkır Gümüşü', hex: '#6B8E78' },
        { name: 'Step Toprağı', hex: '#785B3C' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Erozyon Kalkanı (Kilit Tür)',
      color: '#CA8A04',
      note: 'Anadolu bozkırlarını çölleşmeden koruyan en önemli kilit ekosistem bitkisidir.'
    },
    stats: {
      altitudeMin: 900,
      altitudeMax: 2400,
      heightText: '20 – 45 cm (Yastık çalı)',
      lifespan: '20 – 40 yıl',
      sunlight: 'Tam Güneş',
      water: 'Çok Az (Sert step)'
    },
    bloomMonths: [6, 7, 8],
    habitat: 'İç ve Doğu Anadolu’nun rüzgârlı, taşlık yüksek bozkırları ve dağ etekleri.',
    summary:
      'Dikenli yarım küre yastık formuyla sert bozkır rüzgârlarına meydan okuyan Anadolu’nun kahraman bitkisidir. Türkiye’de 450’den fazla geven türü yaşar ve bunların neredeyse yarısı endemiktir.',
    identification: [
      {
        part: 'Yarım Küre Yastık Form',
        icon: '🛡️',
        detail: 'Sık dikenli dalları kubbe gibi bir yastık oluşturur; bu şekil hem rüzgârı keser hem de nemi içeride hapseder.'
      },
      {
        part: 'Yünlü Altın Çiçek Başları',
        icon: '🌼',
        detail: 'Yaz ortasında dikenlerin arasından parlak sarı, pamuksu tüylü küresel çiçek başları çıkar.'
      },
      {
        part: 'Doğal Kitre Reçinesi',
        icon: '🍯',
        detail: 'Gövdesi çizildiğinde "kitre zamkı" adı verilen değerli doğal bitkisel sakız salgılar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Toprağa azot bağlar, dik yamaçlarda erozyonu durdurur ve dikenli yastığının altında onlarca hassas bozkır çiçeğini otlamadan korur.',
      humanUse:
        'Anadolu’nun en şifalı ballarından biri olan "Geven Balı"nın kaynağıdır; kitre reçinesi geleneksel ebru sanatında suyu kıvamlandırmada kullanılır!'
    },
    funFact:
      'Geleneksel Türk Ebru sanatında boyaların su üzerinde yüzmesini sağlayan özel "kitre", işte bu Anadolu geveninin gövdesinden elde edilir!',
    quizHint: 'Bozkırı erozyondan koruyan dikenli yastık çalısıdır; hem meşhur balı hem de Ebru sanatındaki kitresi vardır.'
  },
  {
    id: 'anadolu-lalesi',
    name: 'Anadolu Yaban Lalesi',
    latinName: 'Tulipa armena',
    localNames: ['Dağ Lalesi', 'Muş Lalesi', 'Kızıl Lale'],
    family: 'Liliaceae (Zambakgiller)',
    category: 'cicek',
    categories: ['cicek', 'endemik'],
    endemic: false,
    endemicNote: 'Kültür lalelerinin yabani atalarından biri olan Doğu Anadolu bahar incisi',
    phytoRegion: 'iran-turan',
    geoRegion: 'Doğu & Kuzeydoğu Anadolu',
    provinces: ['Erzurum', 'Muş', 'Kars', 'Sivas', 'Ağrı'],
    mapCoords: { x: 775.0, y: 177.6, labelPos: 'left' },
    image: 'images/anadolu-lalesi.svg',
    theme: {
      primary: '#DC2626',
      secondary: '#18181B',
      softBg: '#FEF2F2',
      border: '#FCA5A5',
      badgeText: '#991B1B',
      gradient: 'linear-gradient(135deg, #991B1B 0%, #EF4444 72%, #FACC15 100%)',
      swatches: [
        { name: 'Anadolu Yakutu', hex: '#DC2626' },
        { name: 'Gece Çekirdeği', hex: '#18181B' },
        { name: 'Altın Halka', hex: '#FACC15' },
        { name: 'Yayla Yaprağı', hex: '#4D8A70' }
      ]
    },
    conservation: {
      code: 'VU',
      label: 'Doğadan Sökümü Yasak',
      color: '#DC2626',
      note: 'Doğu Anadolu yaylalarındaki doğal lale çayırları ekoturizm ve doğa koruma kapsamında izlenmektedir.'
    },
    stats: {
      altitudeMin: 1200,
      altitudeMax: 2700,
      heightText: '15 – 35 cm',
      lifespan: 'Çok yıllık (Soğanlı)',
      sunlight: 'Tam Güneş',
      water: 'Orta (Bahar yağmurları)'
    },
    bloomMonths: [4, 5, 6],
    habitat: 'Doğu Anadolu’nun yüksek yaylaları, taşlık volkanik yamaçları ve kar sonrası bahar ovaları.',
    summary:
      'Lalenin gerçek anavatanının Orta Asya ve Anadolu olduğunu hatırlatan göz alıcı yaban lalesidir. Kıpkırmızı çanağının tam dibindeki altın çerçeveli siyah lekesiyle hemen ayırt edilir.',
    identification: [
      {
        part: 'Altın Çerçeveli Siyah Kalp',
        icon: '❤️',
        detail: 'Parlak yakut kırmızısı taç yaprakların iç tabanında ince sarı halka ile çevrili koyu siyah bir leke bulunur.'
      },
      {
        part: 'Dalgalı Gri-Yeşil Yaprak',
        icon: '🌿',
        detail: 'Toprağa yakın çıkan 3–4 adet mavi-yeşil yaprağın kenarları hafifçe dalgalı ve mumsu dokuludur.'
      },
      {
        part: 'Güneşle Açılan Kadeh',
        icon: '☀️',
        detail: 'Güneşli öğle saatlerinde yıldız gibi tamamen açılır; akşam serinliğinde ve bulutlu havalarda kadeh gibi kapanır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Kısa süren yüksek yayla baharında hızla açıp tohum üreterek yaz kuraklığını toprak altındaki soğanında dinlenerek atlatır.',
      humanUse:
        'Selçuklu çinilerinden Osmanlı motiflerine kadar Türk sanatının en güçlü sembolüdür; 16. yüzyılda İstanbul’dan Avrupa’ya yayılmıştır.'
    },
    funFact:
      'Muş Ovası’nda her bahar açan milyonlarca yabani lale yalnızca 15 gün boyunca ovayı kıpkırmızı bir halıya çevirir!',
    quizHint: 'Yakut kırmızısı çanağının içinde sarı çerçeveli siyah bir leke taşır; Doğu Anadolu yaylalarını kırmızıya boyar.'
  },
  {
    id: 'mersin-hambeles',
    name: 'Mersin (Hambeles)',
    latinName: 'Myrtus communis',
    localNames: ['Hambeles', 'Murt', 'Yaban Mersini (Yöresel)'],
    family: 'Myrtaceae (Mersingiller)',
    category: 'tibbi',
    categories: ['tibbi', 'agac'],
    endemic: false,
    endemicNote: 'Akdeniz makisinin en hoş kokulu, Mersin iline adını veren kadim çalısı',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz & Ege Kıyıları',
    provinces: ['Mersin', 'Adana', 'Antalya', 'Hatay', 'Muğla'],
    mapCoords: { x: 471.6, y: 352.4, labelPos: 'top' },
    image: 'images/mersin-hambeles.svg',
    theme: {
      primary: '#3730A3',
      secondary: '#047857',
      softBg: '#EEF2FF',
      border: '#A5B4FC',
      badgeText: '#312E81',
      gradient: 'linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #059669 100%)',
      swatches: [
        { name: 'Hambeles İndigosu', hex: '#312E81' },
        { name: 'Maki Zümrütü', hex: '#047857' },
        { name: 'Yıldız Çiçek Beyazı', hex: '#F8FAFC' },
        { name: 'Polen Sarısı', hex: '#FACC15' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Akdeniz Kıyı Mirası',
      color: '#3730A3',
      note: 'Doğal maki örtüsünün sağlıklı kalması için yangın ve kıyı yapılaşmasından korunmalıdır.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 600,
      heightText: '1.5 – 4 m (Her dem yeşil çalı)',
      lifespan: '50 – 100 yıl',
      sunlight: 'Tam Güneş / Yarı Gölge',
      water: 'Az – Orta'
    },
    bloomMonths: [5, 6, 7],
    habitat: 'Akdeniz kıyı makilikleri, dere boyları ve kızılçam ormanı altları.',
    summary:
      'Yaprakları, kar beyazı püsküllü çiçekleri ve sonbaharda olgunlaşan mor-lacivert meyveleriyle Akdeniz’in en aromatik maki bitkisidir. Güzel Mersin şehri adını bu bereketli bitkiden almıştır.',
    identification: [
      {
        part: 'Püsküllü Beyaz Çiçekler',
        icon: '🌸',
        detail: '5 beyaz taç yaprağın ortasından onlarca ince beyaz iplikçik (stamen) kabarık bir fırça gibi dışarı uzanır.'
      },
      {
        part: 'Işığa Tutunca Noktalı Yaprak',
        icon: '🍃',
        detail: 'Parlak, sivri uçlu yaprakları güneşe tutulduğunda uçucu yağ bezecikleri minik saydam noktalar gibi parlar.'
      },
      {
        part: 'Mor & Beyaz Hambeles Meyvesi',
        icon: '🫐',
        detail: 'Sonbaharda olgunlaşan koyu lacivert (ve nadir olarak beyaz) meyveleri tatlı-buruk aromalı ve antioksidan zengindir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Sonbahar-kış döneminde göçmen kuşlar için yüksek enerjili meyve kaynağıdır; kuşlar tohumlarını doğaya yayar.',
      humanUse:
        'Hambeles meyvesi taze tüketilir, reçeli yapılır; yapraklarından elde edilen mersin yağı nefes açıcı ve doğal parfüm bileşenidir.'
    },
    funFact:
      'Antik Akdeniz uygarlıklarında mersin dalları sevgi, zafer ve sonsuz yaşamın simgesi olarak tören taçlarında kullanılırdı!',
    quizHint: 'Akdeniz’deki bir ilimize adını vermiştir; püsküllü beyaz çiçekleri ve "hambeles" denen mor meyveleri vardır.'
  },
  {
    id: 'isparta-lavantasi',
    name: 'Isparta Lavantası',
    latinName: 'Lavandula × intermedia',
    localNames: ['Kuyucak Lavantası', 'Lavandin'],
    family: 'Lamiaceae (Ballıbabagiller)',
    category: 'tibbi',
    categories: ['tibbi', 'cicek'],
    endemic: false,
    endemicNote: 'Türkiye lavanta üretiminin %90’ından fazlasını karşılayan Kuyucak mirası',
    phytoRegion: 'akdeniz',
    geoRegion: 'Akdeniz (Göller Yöresi)',
    provinces: ['Isparta (Kuyucak - Keçiborlu)', 'Burdur', 'Afyonkarahisar'],
    mapCoords: { x: 256.0, y: 280.0, labelPos: 'top' },
    image: 'images/isparta-lavantasi.svg',
    theme: {
      primary: '#7C3AED',
      secondary: '#A78BFA',
      softBg: '#F5F3FF',
      border: '#C4B5FD',
      badgeText: '#5B21B6',
      gradient: 'linear-gradient(135deg, #5B21B6 0%, #7C3AED 55%, #C084FC 100%)',
      swatches: [
        { name: 'Kuyucak Moru', hex: '#7C3AED' },
        { name: 'Lavanta Lilası', hex: '#A78BFA' },
        { name: 'Gümüşi Sap', hex: '#739E92' },
        { name: 'Gece Menekşesi', hex: '#4C1D95' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'Sürdürülebilir Kırsal Değer',
      color: '#7C3AED',
      note: 'Susuz ve kıraç yamaçları mor çiçek denizine dönüştüren doğa dostu kırsal tarım örneğidir.'
    },
    stats: {
      altitudeMin: 900,
      altitudeMax: 1400,
      heightText: '60 – 90 cm (Aromatik çalı)',
      lifespan: '15 – 20 yıl',
      sunlight: 'Tam Güneş',
      water: 'Çok Az (Susuz yetişebilir)'
    },
    bloomMonths: [6, 7, 8],
    habitat: 'Göller Yöresi’nin bol güneşli, kireçli, susuz kıraç yamaçları ve yüksek vadileri.',
    summary:
      'Haziran sonu ve Temmuz ayında Isparta’nın Kuyucak köyünü sonsuz bir mor denize dönüştüren büyüleyici kokulu aromatik bitkidir. Neredeyse hiç sulama istemeden kıraç topraklarda yetişir.',
    identification: [
      {
        part: 'Uzun Mor Başaklar',
        icon: '🪻',
        detail: 'Uzun, ince sapların ucunda kat kat dizilmiş yoğun mor-lila çiçek başakları yaz boyunca rengini korur.'
      },
      {
        part: 'Gümüşi İnce Yapraklar',
        icon: '🌿',
        detail: 'Çalının alt kısmında dar, şerit biçimli ve gümüşi-yeşil yapraklar güneş ışığını yansıtarak suyu tutar.'
      },
      {
        part: 'Sakinleştirici Koku',
        icon: '✨',
        detail: 'Başaklar hafifçe ovulduğunda içeriğindeki linalool ve linalil asetat sayesinde ferah, rahatlatıcı bir koku yayılır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Yaz sıcaklarında bal arıları, bombus arıları ve kelebekler için olağanüstü zengin bir nektar bahçesi sunar; kuraklıkla mücadelede öncü bitkidir.',
      humanUse:
        'Uçucu lavanta yağı aromaterapide rahatlatıcı olarak, doğal sabun-kozmetikte, lavanta balında ve doğal güve koruyucu keselerde kullanılır.'
    },
    funFact:
      'Isparta’nın Kuyucak köyündeki lavanta tarlaları 1975 yılında Fransa’dan getirilen yalnızca 30 ailelik fidelerle başlamış, bugün binlerce dekara ulaşmıştır!',
    quizHint: 'Haziran-Temmuz’da Isparta Kuyucak’ı mor bir denize çevirir; neredeyse hiç sulama istemez.'
  },

  // ================= 6 YENİ ÇEŞİTLENDİRİLMİŞ ANADOLU TÜRÜ =================
  {
    id: 'anadolu-suseni',
    name: 'Anadolu Süseni',
    latinName: 'Iris galatica',
    localNames: ['Nevruz Çiçeği', 'Kapadokya Süseni', 'Kurtkulağı'],
    family: 'Iridaceae (Süsengiller)',
    category: 'endemik',
    categories: ['endemik', 'cicek'],
    endemic: true,
    endemicNote: 'İç Anadolu ve Kapadokya’ya özgü erken bahar endemiği',
    phytoRegion: 'iran-turan',
    geoRegion: 'İç Anadolu (Kapadokya)',
    provinces: ['Nevşehir', 'Kayseri', 'Amasya', 'Ankara', 'Çorum'],
    mapCoords: { x: 475.7, y: 248.0, labelPos: 'top' },
    image: 'images/anadolu-suseni.svg',
    theme: {
      primary: '#3730A3',
      secondary: '#F59E0B',
      softBg: '#EEF2FF',
      border: '#A5B4FC',
      badgeText: '#312E81',
      gradient: 'linear-gradient(135deg, #312E81 0%, #6366F1 62%, #F59E0B 100%)',
      swatches: [
        { name: 'Safir Süsen', hex: '#3730A3' },
        { name: 'Gök Mavisi', hex: '#818CF8' },
        { name: 'Kapadokya Altını', hex: '#FACC15' },
        { name: 'Kılıç Yaprak', hex: '#5B9A88' }
      ]
    },
    conservation: {
      code: 'VU',
      label: 'Hassas Endemik',
      color: '#4338CA',
      note: 'Tüflü ve taşlık bozkır yamaçlarının daralması nedeniyle doğal alanları korunmalıdır.'
    },
    stats: {
      altitudeMin: 900,
      altitudeMax: 1700,
      heightText: '10 – 18 cm',
      lifespan: 'Çok yıllık (Soğanlı)',
      sunlight: 'Tam Güneş',
      water: 'Az (Kar erimesiyle)'
    },
    bloomMonths: [3, 4],
    habitat: 'Kapadokya’nın volkanik tüf yamaçları, taşlık kireçli tepeler ve erken bahar step açıklıkları.',
    summary:
      'Henüz bahar yeni başlarken İç Anadolu’nun volkanik kayalıklarından safir-mor ve altın sarısı desenleriyle fışkıran göz alıcı bir endemik süsendir. Latince adını antik Galatya (İç Anadolu) bölgesinden alır.',
    identification: [
      {
        part: 'Altın Şeritli Kadife Yaprak',
        icon: '💎',
        detail: 'Aşağı sarkan derin safir-mor taç yapraklarının tam ortasında arıları polene yönlendiren parlak sarı bir ibik şeridi vardır.'
      },
      {
        part: 'Bodur & Cesur Yapı',
        icon: '⛰️',
        detail: 'Sert bozkır rüzgârından korunmak için toprağa yakın (10–15 cm) kalır ama çiçeği gövdesine göre şaşırtıcı derecede büyüktür.'
      },
      {
        part: 'Kılıç Biçimli Yapraklar',
        icon: '🌿',
        detail: 'Çiçeklenme sırasında yaprakları henüz kısadır, çiçek geçtikten sonra uzayıp soğanı gelecek yıl için besler.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Mart ayındaki ilk güneşli günlerde uyanan yaban arıları için İç Anadolu bozkırındaki ilk nektar istasyonudur.',
      humanUse:
        'Anadolu’da baharın ve Nevruz’un müjdecisi kabul edilir; botanik gezginlerinin Kapadokya’da aradığı gözde türdür.'
    },
    funFact:
      'Aynı yamaçta yan yana açan Anadolu süsenleri bile genetik çeşitlilik nedeniyle gümüşi maviden koyu çivit moruna kadar farklı renk tonları gösterebilir!',
    quizHint: 'Kapadokya ve İç Anadolu’nun antik "Galatya" adından gelen, safir moru ve altın şeritli erken bahar endemiğidir.'
  },
  {
    id: 'abant-niluferi',
    name: 'Abant Nilüferi',
    latinName: 'Nymphaea alba',
    localNames: ['Beyaz Nilüfer', 'Su Gülü', 'Göl Zambakları'],
    family: 'Nymphaeaceae (Nilüfergiller)',
    category: 'sucul',
    categories: ['sucul', 'cicek'],
    endemic: false,
    endemicNote: 'Bolu Abant Gölü’nün yüksek rakımlı soğuk sularının eşsiz doğal süsü',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Batı Karadeniz (Bolu)',
    provinces: ['Bolu (Abant Gölü)', 'Sakarya', 'Antalya', 'Isparta'],
    mapCoords: { x: 321.0, y: 134.3, labelPos: 'left' },
    image: 'images/abant-niluferi.svg',
    theme: {
      primary: '#0284C7',
      secondary: '#EC4899',
      softBg: '#F0F9FF',
      border: '#7DD3FC',
      badgeText: '#075985',
      gradient: 'linear-gradient(135deg, #0369A1 0%, #38BDF8 55%, #F472B6 100%)',
      swatches: [
        { name: 'Abant Turkuazı', hex: '#0284C7' },
        { name: 'Nilüfer Beyazı', hex: '#FFF5F7' },
        { name: 'Göl Yaprağı Zümrütü', hex: '#047857' },
        { name: 'Güneş Merkezi', hex: '#F59E0B' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Milli Park Koruma Altında',
      color: '#0284C7',
      note: 'Abant Gölü Milli Parkı içinde koparılması yasaktır; su kalitesinin canlı göstergesidir.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 1400,
      heightText: 'Yüzen yaprak (15–30 cm çap)',
      lifespan: 'Çok yıllık (Sucul rizom)',
      sunlight: 'Tam Güneş (Durgun su)',
      water: 'Sucul (Tamamen göl içinde)'
    },
    bloomMonths: [6, 7, 8, 9],
    habitat: 'Temiz, durgun tatlı su gölleri, krater ve heyelan set göllerinin güneşli kıyıları.',
    summary:
      'Kökleri göl tabanındaki çamura tutunurken dev yuvarlak yaprakları ve kar beyazı çiçekleri suyun yüzeyinde zarifçe yüzen büyüleyici bir sucul bitkidir. Yaz boyunca Abant Gölü’nü masalsı bir tabloya dönüştürür.',
    identification: [
      {
        part: 'Yüzen Kalp Yapraklar',
        icon: '🪷',
        detail: 'Derin V şeklinde çentikli, kalın ve mumsu yuvarlak yapraklar su üzerinde hava kanalları sayesinde batmadan yüzer.'
      },
      {
        part: 'Sabah Açıp Akşam Kapanma',
        icon: '🌅',
        detail: '20’den fazla beyaz taç yapraklı çiçeği sabah güneşle açılır, öğleden sonra suya kapanarak polenlerini korur.'
      },
      {
        part: 'Altın Polen Tacı',
        icon: '☀️',
        detail: 'Bembeyaz taç yaprakların tam ortasında göz kamaştıran parlak sarı bir polen ve erkek organ tacı parlar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Su yüzeyini gölgeleyerek göl sıcaklığını dengeler; kurbağalar, yusufçuklar ve yavru balıklar için kusursuz sığınak sağlar.',
      humanUse:
        'Temiz su ekosistemlerinin simgesidir; geleneksel tıpta sakinleştirici özelliğiyle bilinmiş, ancak günümüzde yalnızca doğada izlenerek korunmaktadır.'
    },
    funFact:
      'Nilüfer yapraklarının solunum gözenekleri (stoma) diğer kara bitkilerinin aksine yaprağın altında değil, suyun üstüne bakan ÜST yüzeyinde yer alır!',
    quizHint: 'Bolu Abant Gölü’nün yüzeyinde yüzer; sabah güneşle açıp akşam kapanan kar beyazı su çiçeğidir.'
  },
  {
    id: 'antep-fistigi',
    name: 'Gaziantep Fıstığı',
    latinName: 'Pistacia vera',
    localNames: ['Yeşil Altın', 'Şam Fıstığı', 'Antep Fıstığı'],
    family: 'Anacardiaceae (Sakız Ağacıgiller)',
    category: 'agac',
    categories: ['agac', 'tibbi'],
    endemic: false,
    endemicNote: 'Gaziantep & Güneydoğu’nun binlerce yıllık "Yeşil Altın" kültür ağacı',
    phytoRegion: 'iran-turan',
    geoRegion: 'Güneydoğu Anadolu',
    provinces: ['Gaziantep', 'Şanlıurfa', 'Siirt', 'Adıyaman', 'Kilis'],
    mapCoords: { x: 586.0, y: 344.0, labelPos: 'left' },
    image: 'images/antep-fistigi.svg',
    theme: {
      primary: '#65A30D',
      secondary: '#E11D48',
      softBg: '#F7FEE7',
      border: '#BEF264',
      badgeText: '#3F6212',
      gradient: 'linear-gradient(135deg, #4D7C0F 0%, #84CC16 55%, #FB7185 100%)',
      swatches: [
        { name: 'Fıstık Zümrütü', hex: '#65A30D' },
        { name: 'Kabuk Mercanı', hex: '#FB7185' },
        { name: 'Çıtlamış Krem', hex: '#EDE3D4' },
        { name: 'Bozkır Dalı', hex: '#6B4F3B' }
      ]
    },
    conservation: {
      code: 'GI',
      label: 'AB Coğrafi İşaretli Değer',
      color: '#65A30D',
      note: 'Gaziantep baklavası ve Anadolu mutfak kültürünün dünyaca ünlü coğrafi işaretli hazinesidir.'
    },
    stats: {
      altitudeMin: 400,
      altitudeMax: 1100,
      heightText: '5 – 10 m (Yayvan ağaç)',
      lifespan: '150 – 300 yıl',
      sunlight: 'Tam Güneş (Çok sıcak sever)',
      water: 'Çok Az (Derin kök)'
    },
    bloomMonths: [4],
    habitat: 'Güneydoğu Anadolu’nun kireçli, taşlık, yazları kavurucu sıcak ve kurak tepeleri.',
    summary:
      'Kıraç ve kurak toprakları "Yeşil Altın"a dönüştüren, kuraklığa olağanüstü dayanıklı kadim Anadolu ağacıdır. Olgunlaştığında pembe-kırmızı dış kabuğu içinde sert krem kabuğu doğal olarak çıtlayarak gülümser.',
    identification: [
      {
        part: 'Doğal Çıtlayan Pembe Salkım',
        icon: '🟢',
        detail: 'Üzüm salkımı gibi sarkan meyveler yaz sonunda pembe-mercan rengine döner; içindeki sert kabuk kendiliğinden aralanır.'
      },
      {
        part: 'Erkek & Dişi Ayrı Ağaçlar',
        icon: '🌬️',
        detail: 'İki evcikli bir ağaçtır; polenler arılarla değil rüzgârla erkek ağaçtan dişi ağaçlara taşınır.'
      },
      {
        part: 'Derimsi Bileşik Yaprak',
        icon: '🌿',
        detail: '3 veya 5 adet yuvarlak-oval kalın yaprakçıktan oluşan yaprakları kavurucu yaz güneşine dayanıklıdır.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Çok derin kazık kökleriyle kurak taşlık arazileri yeşillendirir; Anadolu’da yabani menengiç (Pistacia terebinthus) ağaçlarına aşılanarak da yetiştirilir.',
      humanUse:
        'Erken hasat edilen "boz iç" canlı zümrüt rengi ve yoğun aromasıyla Gaziantep baklavasının vazgeçilmezidir; protein ve sağlıklı yağ deposudur.'
    },
    funFact:
      'Fıstık ağaçları bir yıl bol ürün verip ertesi yıl dinlenir ("periyodisite"); buna Anadolu çiftçileri "var yılı" ve "yok yılı" der!',
    quizHint: 'Rüzgârla tozlaşır, "var yılı / yok yılı" özelliği vardır ve zümrüt yeşili içi "Yeşil Altın" diye anılır.'
  },
  {
    id: 'izmir-kekigi',
    name: 'İzmir / Anadolu Kekiği',
    latinName: 'Origanum onites',
    localNames: ['Bilyalı Kekik', 'Türk Kekiği', 'Ege Kekiği'],
    family: 'Lamiaceae (Ballıbabagiller)',
    category: 'tibbi',
    categories: ['tibbi', 'cicek'],
    endemic: false,
    endemicNote: 'Dünya kekik ticaretinin %70’inden fazlasını Türkiye’ye kazandıran Ege şampiyonu',
    phytoRegion: 'akdeniz',
    geoRegion: 'Ege & Batı Akdeniz',
    provinces: ['Denizli', 'İzmir', 'Manisa', 'Aydın', 'Muğla'],
    mapCoords: { x: 215.0, y: 296.0, labelPos: 'left' },
    image: 'images/izmir-kekigi.svg',
    theme: {
      primary: '#16A34A',
      secondary: '#EC4899',
      softBg: '#F0FDF4',
      border: '#86EFAC',
      badgeText: '#166534',
      gradient: 'linear-gradient(135deg, #15803D 0%, #22C55E 55%, #EC4899 100%)',
      swatches: [
        { name: 'Ege Kekiği', hex: '#15803D' },
        { name: 'Bilya Çiçeği Pembesi', hex: '#EC4899' },
        { name: 'Taze Yaprak', hex: '#6EE7B7' },
        { name: 'Karvakrol Altını', hex: '#CA8A04' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Dünya Lideri Kültür & Doğa Türü',
      color: '#16A34A',
      note: 'Denizli başta olmak üzere tarla üretimi sayesinde doğal popülasyonlar üzerindeki baskı azaltılmıştır.'
    },
    stats: {
      altitudeMin: 0,
      altitudeMax: 1400,
      heightText: '30 – 65 cm (Yarı çalı)',
      lifespan: 'Çok yıllık (8 – 12 yıl)',
      sunlight: 'Tam Güneş',
      water: 'Az (Taşlık yamaç)'
    },
    bloomMonths: [5, 6, 7, 8],
    habitat: 'Ege ve Akdeniz’in güneşli kireçli tepeleri, makilik açıklıkları ve Denizli yaylaları.',
    summary:
      'Adı dünyanın dört bir yanında "Türk Kekiği" olarak bilinen, güçlü karvakrol aromasıyla şifa ve lezzet dağıtan Ege’nin kokulu hazinesidir. Türkiye dünya kekik üretiminin açık ara lideridir.',
    identification: [
      {
        part: 'Bilya Görünümlü Çiçek Başları',
        icon: '🌸',
        detail: 'Dalların ucunda şemsiye gibi toplanmış minik beyaz-pembe çiçekler kuruyunca küçük bilyeleri andırdığı için "bilyalı kekik" denir.'
      },
      {
        part: 'Kalp-Oval Tüylü Yaprak',
        icon: '🍃',
        detail: 'Gövde boyunca karşılıklı dizilmiş yumuşak tüylü küçük yapraklar dokunulduğunda anında keskin kekik kokusu bırakır.'
      },
      {
        part: 'Yüksek Karvakrol Oranı',
        icon: '🧪',
        detail: 'Uçucu yağındaki yüksek karvakrol ve timol bileşikleri doğal antibakteriyel ve antioksidan güç sağlar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Yaz ortasında açan binlerce minik çiçeği arılar için şifalı kekik balının kaynağıdır; erozyonu önleyen kurakçıl örtü oluşturur.',
      humanUse:
        'Anadolu mutfağının baş baharatıdır; kekik çayı, kekik suyu ve saf kekik yağı geleneksel ve modern fitoterapide yaygın kullanılır.'
    },
    funFact:
      'Dünyada tüketilen her 10 paketten yaklaşık 7’si Anadolu topraklarında yetişen Türk kekiğinden (özellikle Denizli ve Ege’den) karşılanır!',
    quizHint: 'Dünya üretiminin %70’i Türkiye’den karşılanır; çiçek başlarından dolayı "bilyalı kekik" olarak da bilinir.'
  },
  {
    id: 'dogu-ladini',
    name: 'Doğu Ladini',
    latinName: 'Picea orientalis',
    localNames: ['Karadeniz Ladini', 'Kafkas Ladini', 'Göknar (Yöresel)'],
    family: 'Pinaceae (Çamgiller)',
    category: 'agac',
    categories: ['agac'],
    endemic: false,
    endemicNote: 'Doğu Karadeniz sisli dağlarının 50 metreye ulaşan görkemli zümrüt devi',
    phytoRegion: 'avrupa-sibirya',
    geoRegion: 'Doğu Karadeniz',
    provinces: ['Trabzon', 'Giresun', 'Artvin', 'Rize', 'Ordu'],
    mapCoords: { x: 678.0, y: 126.0, labelPos: 'left' },
    image: 'images/dogu-ladini.svg',
    theme: {
      primary: '#065F46',
      secondary: '#9A3412',
      softBg: '#ECFDF5',
      border: '#6EE7B7',
      badgeText: '#064E3B',
      gradient: 'linear-gradient(135deg, #064E3B 0%, #059669 65%, #9A3412 100%)',
      swatches: [
        { name: 'Sümela Zümrütü', hex: '#065F46' },
        { name: 'Genç Sürgün', hex: '#10B981' },
        { name: 'Sarkan Kozalak', hex: '#9A3412' },
        { name: 'Yayla Sisi', hex: '#CCFBF1' }
      ]
    },
    conservation: {
      code: 'LC',
      label: 'Karadeniz Orman Kalkanı',
      color: '#065F46',
      note: 'Kabuk böceklerine karşı biyolojik mücadele ve sürdürülebilir ormancılıkla korunmaktadır.'
    },
    stats: {
      altitudeMin: 1000,
      altitudeMax: 2200,
      heightText: '35 – 55 m',
      lifespan: '400 – 500 yıl',
      sunlight: 'Gölgeye Dayanıklı / Sisli',
      water: 'Çok Yüksek (Yağış & sis)'
    },
    bloomMonths: [5, 6],
    habitat: 'Doğu Karadeniz’in sarp, bulutların içine uzanan yüksek dağ yamaçları ve yayla ormanları.',
    summary:
      'Sümela Manastırı’ndan Uzungöl’e ve Artvin yaylalarına kadar Doğu Karadeniz’e masalsı kuzey ormanı görünümünü veren 50 metrelik görkemli ağaçtır. Dünyadaki tüm ladinler içinde en kısa ve en parlak iğnelere sahiptir.',
    identification: [
      {
        part: 'Aşağı Sarkan Kozalaklar',
        icon: '🌲',
        detail: 'Göknar ve sedirden en büyük farkı: Doğu ladininin kozalakları dalların ucundan AŞAĞI DOĞRU sarkar ve bütün halde yere düşer!'
      },
      {
        part: 'En Kısa Parlak İğneler',
        icon: '✨',
        detail: 'Yalnızca 6–8 mm boyundaki koyu yeşil, parlak ve dört köşeli minik iğneler dalı sıkıca sarar.'
      },
      {
        part: 'Yere Uzanan Piramit Form',
        icon: '⛰️',
        detail: 'Sivri ve dar piramit şekli, kışın metrelerce yağan yoğun kar yükünü dallar kırılmadan yere kaydırmasını sağlar.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Bulutlardan nemi süzerek dereleri besler; boz ayı, vaşak ve huş tavuğu gibi nadir Karadeniz yaban hayatının evidir.',
      humanUse:
        'Rezonansı çok yüksek hafif ahşabı kemençe, keman ve gitar gibi yaylı çalgıların ses tablası yapımında değerlidir.'
    },
    funFact:
      'Doğada Göknar ile Ladin’i saniyesinde ayırt etmenin altın kuralı: Göknar kozalakları göğe DİK durur, Ladin kozalakları yere doğru SARKAR!',
    quizHint: 'Sümela ve Artvin dağlarını kaplayan 50 metrelik ağaçtır; göknardan farklı olarak kozalakları aşağı sarkar.'
  },
  {
    id: 'eber-sarisi',
    name: 'Eber Sarısı',
    latinName: 'Thermopsis turcica',
    localNames: ['Piyan', 'Türk Piyanı', 'Üç Meyveli Sarı'],
    family: 'Fabaceae (Baklagiller)',
    category: 'endemik',
    categories: ['endemik', 'cicek', 'sucul'],
    endemic: true,
    endemicNote: 'Dünyada TEK ÇİÇEKTEN 3 MEYVE veren yegâne baklagil endemiği (Afyonkarahisar)',
    phytoRegion: 'iran-turan',
    geoRegion: 'İç Batı Anadolu (Afyonkarahisar)',
    provinces: ['Afyonkarahisar (Eber Gölü)', 'Konya (Akşehir Gölü)'],
    mapCoords: { x: 316.5, y: 248.5, labelPos: 'top' },
    image: 'images/eber-sarisi.svg',
    theme: {
      primary: '#CA8A04',
      secondary: '#15803D',
      softBg: '#FEFCE8',
      border: '#FDE047',
      badgeText: '#854D0E',
      gradient: 'linear-gradient(135deg, #CA8A04 0%, #FACC15 58%, #16A34A 100%)',
      swatches: [
        { name: 'Eber Altın Sarısı', hex: '#FACC15' },
        { name: 'Güneş Okeri', hex: '#CA8A04' },
        { name: 'Göl Sazı Yeşili', hex: '#15803D' },
        { name: 'İpeksi Meyve', hex: '#86EFAC' }
      ]
    },
    conservation: {
      code: 'CR',
      label: 'Kritik Tehlike Altında (Dünyada Tek)',
      color: '#DC2626',
      note: 'Yalnızca Eber ve Akşehir gölleri kıyısındaki nemli çayırlarda yaşar; göl kurumasına karşı acil koruma altındadır.'
    },
    stats: {
      altitudeMin: 950,
      altitudeMax: 1050,
      heightText: '35 – 80 cm',
      lifespan: 'Çok yıllık (Rizomlu)',
      sunlight: 'Tam Güneş',
      water: 'Yüksek (Göl kıyısı nemi)'
    },
    bloomMonths: [4, 5, 6],
    habitat: 'Eber ve Akşehir göllerinin nemli sazlık sınırları ve kireçli göl kenarı çayırları.',
    summary:
      'Dünya botanik bilimini şaşkına çeviren bir Anadolu mucizesidir! Tüm baklagiller familyasında bir çiçekten yalnızca 1 meyve (fasulye/bezelye gibi) oluşurken, Eber Sarısı’nda tek bir çiçekten tam 3 ayrı meyve gelişir.',
    identification: [
      {
        part: 'Üçlü Meyve Mucizesi',
        icon: '🧬',
        detail: 'Çiçek döküldüğünde tek bir saptan üç adet gümüşi-tüylü yeşil fasulye kabuğu (karpel) bir arada gelişir — dünyada tek!'
      },
      {
        part: 'Parlak Altın Çiçek Salkımı',
        icon: '🌟',
        detail: 'Dik gövdenin ucunda kat kat dizilmiş canlı kanarya sarısı kelebek biçimli çiçekler uzaktan parlar.'
      },
      {
        part: 'Üç Yaprakçıklı Yaprak',
        icon: '☘️',
        detail: 'Büyük yoncayı andıran, üç parçalı gümüşi tüylü yeşil yaprakları nemli göl çayırlarında kolayca seçilir.'
      }
    ],
    ecologyAndUses: {
      ecology:
        'Evrimsel biyoloji açısından 20.000’den fazla türü olan baklagiller ailesinin yaşayan en gizemli geçiş halkalarından biridir.',
      humanUse:
        '1982 yılında Türk botanikçiler tarafından keşfedilerek bilim dünyasına tanıtılmıştır; Afyonkarahisar’ın doğa koruma simgesidir.'
    },
    funFact:
      'Dünyadaki yaklaşık 20.000 baklagil türü arasında tek çiçekten 3 serbest meyve üretebilen bilinen TEK tür, yalnızca Türkiye’de yaşayan Eber Sarısı’dır!',
    quizHint: 'Afyonkarahisar Eber Gölü kıyısında yaşar ve tüm baklagiller içinde tek çiçekten 3 meyve veren dünyadaki tek türdür.'
  }
];

const EXTRA_CONCEPT_QUESTIONS = [
  {
    type: 'concept',
    question: 'Türkiye’nin yaklaşık 12.000 bitki taksonuna ve %33’ün üzerinde endemizm oranına sahip olmasının en temel nedeni nedir?',
    options: [
      'Üç farklı fitocoğrafya bölgesinin (Akdeniz, Avrupa-Sibirya, İran-Turan) kesişiminde bulunması',
      'Ülkenin tamamında yalnızca tek tip okyanusal iklim görülmesi',
      'Toprak yapısının tüm bölgelerde aynı ve düz olması',
      'Yıl boyu hiç mevsim değişikliği yaşanmaması'
    ],
    correctIndex: 0,
    explanation:
      'Türkiye; Akdeniz, Avrupa-Sibirya ve İran-Turan flora bölgelerinin kesişim noktasıdır. Ayrıca yüksek dağ sıraları, mikroklima vadileri ve buzul çağlarındaki sığınak konumu eşsiz bir bitki çeşitliliği yaratmıştır.',
    accent: '#15803D'
  },
  {
    type: 'concept',
    question: 'Botanikte "Endemik Bitki" kavramı ne anlama gelir?',
    options: [
      'Yalnızca çok sıcak çöllerde büyüyebilen bitkiler',
      'Dünya üzerinde yalnızca belirli ve sınırlı bir coğrafi bölgede doğal olarak yetişen bitkiler',
      'Sadece seralarda insanlar tarafından yetiştirilen bitkiler',
      'Yalnızca kış aylarında çiçek açan soğanlı bitkiler'
    ],
    correctIndex: 1,
    explanation:
      'Endemik türler, yeryüzünde sadece belirli bir bölgeye özgüdür ve başka hiçbir yerde doğal olarak bulunmazlar. Türkiye’de 3.500’den fazla endemik bitki taksonu yaşar!',
    accent: '#BE185D'
  },
  {
    type: 'concept',
    question: 'Anadolu Sığla Ağacı veya Datça Hurması gibi milyonlarca yıl önceki jeolojik dönemlerden günümüze ulaşan türlere ne ad verilir?',
    options: [
      'Mevsimlik tür',
      'Relikt (Kalıntı) tür',
      'İstilacı tür',
      'Kültür melezi'
    ],
    correctIndex: 1,
    explanation:
      'Relikt (kalıntı) türler, geçmiş jeolojik dönemlerde çok daha geniş alanlara yayılırken iklim değişimleri sonrası yalnızca uygun mikro-iklimlere sahip sığınaklarda yaşamını sürdürebilen "yaşayan fosil" türlerdir.',
    accent: '#B45309'
  },
  {
    type: 'concept',
    question: 'Doğal yaban orkidelerinin (Salep) doğadan yumrularının sökülmesi neden büyük bir ekolojik tehdit oluşturur?',
    options: [
      'Çünkü yumrusu sökülen orkide tamamen ölür ve tohumdan yeniden büyümesi yıllar sürer',
      'Çünkü orkideler sadece 1 günde yeniden yumru üretebilir',
      'Çünkü yaban orkideleri yalnızca deniz suyunda yaşar',
      'Çünkü orkidelerin hiçbir tozlayıcıya ihtiyacı yoktur'
    ],
    correctIndex: 0,
    explanation:
      'Salep elde etmek için yumru söküldüğünde bitki yaşamını yitirir. Tohumların çimlenmesi özel toprak mantarlarına (mikoriza) bağlıdır ve çiçek açacak olgunluğa ulaşması 4–7 yıl alabilir.',
    accent: '#9333EA'
  },
  {
    type: 'concept',
    question: 'Geleneksel Türk Ebru sanatında suyun kıvamını artırmak için kullanılan "kitre" hangi Anadolu bitkisinden elde edilir?',
    options: [
      'Anadolu Geveni (Astragalus)',
      'Kum Zambağı (Pancratium)',
      'Karadeniz Çayı (Camellia)',
      'Kazdağı Göknarı (Abies)'
    ],
    correctIndex: 0,
    explanation:
      'Anadolu bozkırlarının kilit bitkisi olan Geven (Astragalus), gövdesinden değerli kitre zamkı salgılar ve aynı zamanda erozyonu önler.',
    accent: '#CA8A04'
  },
  {
    type: 'concept',
    question: 'Siyah çay, yeşil çay ve beyaz çay arasındaki temel fark nedir?',
    options: [
      'Hepsi tamamen farklı ağaç familyalarından toplanır',
      'Hepsi aynı Camellia sinensis bitkisinin farklı kurutma ve oksidasyon (fermantasyon) işlemleriyle hazırlanmasıdır',
      'Yeşil çay yalnızca kışın, siyah çay yalnızca çölde yetişir',
      'Beyaz çay yalnızca çiçek yapraklarından yapılır'
    ],
    correctIndex: 1,
    explanation:
      'Tüm gerçek çay çeşitleri aynı "Camellia sinensis" yapraklarından elde edilir; rengini ve tadını hasat zamanı ile oksidasyon derecesi belirler.',
    accent: '#15803D'
  },
  {
    type: 'concept',
    question: 'Afyonkarahisar Eber Gölü çevresinde yaşayan endemik "Eber Sarısı"nı (Thermopsis turcica) dünya botanik tarihinde eşsiz kılan özellik nedir?',
    options: [
      'Sadece kar altında çiçek açması',
      'Baklagiller familyasında tek bir çiçekten 3 ayrı meyve (karpel) oluşturabilen dünyadaki tek tür olması',
      'Deniz suyunun altında yaşaması',
      '100 metre boya ulaşan bir ağaç olması'
    ],
    correctIndex: 1,
    explanation:
      'Dünyadaki yaklaşık 20.000 baklagil türünde tek çiçekten 1 meyve oluşurken, yalnızca Türkiye’ye özgü Eber Sarısı tek çiçekten 3 serbest meyve oluşturur!',
    accent: '#CA8A04'
  },
  {
    type: 'concept',
    question: 'Doğada "Göknar" (Abies) ile "Ladin" (Picea) ağaçlarını kozalaklarına bakarak en kolay nasıl ayırt edersin?',
    options: [
      'Göknar kozalakları dalların üzerinde DİK durur, Ladin kozalakları ise AŞAĞI SARKAR',
      'Ladin ağaçlarında hiç kozalak oluşmaz',
      'Göknar kozalakları yalnızca kışın mavi renk alır',
      'İkisinin de kozalakları toprak altında büyür'
    ],
    correctIndex: 0,
    explanation:
      'Harika bir saha kuralı: Kazdağı Göknarı gibi göknarların kozalakları mum gibi yukarı dik durur; Doğu Ladini’nin kozalakları ise dallardan aşağı sarkar!',
    accent: '#065F46'
  }
];
