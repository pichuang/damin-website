const postalAddress = {
  postalCode: '600',
  addressRegion: '嘉義市',
  addressLocality: '西區',
  streetAddress: '光路里世賢路三段246號',
  addressCountry: 'TW',
} as const;
const { postalCode, addressRegion, addressLocality, streetAddress } = postalAddress;
const internationalPhone = '+886-5-236-1983';
const mapSearchName = '大銘汽車修護廠';
const saturdayNote = '週六不定期休假，請見 Facebook 公告或先來電確認';
const repairPolicy = '會先檢查車況，說明維修項目和費用，等你同意再施工。不亂換零件。';
const foundedDate = '1989-06';
const [foundedYear, foundedMonth] = foundedDate.split('-');

export const shop = {
  name: '大民汽車',
  alternateName: mapSearchName,
  foundedDate,
  history: `創立於 ${foundedYear} 年 ${Number(foundedMonth)} 月，在地經營逾三十年`,
  equipment: ['CARSTAR 電腦診斷儀', '德國 HOFMANN 3D 四輪定位設備'],
  tagline: '嘉義在地汽車保養維修・收費透明・老闆內行',
  signage: 'Mobil 1 車養護・米其林輪胎服務中心',
  serviceSummary: '汽車電機、冷氣、底盤維修，以及 Mobil 1 保養與米其林輪胎服務',
  address: `${postalCode}${addressRegion}${addressLocality}${streetAddress}`,
  postalAddress,
  plusCode: 'FC6M+6G',
  phone: {
    display: '05-236-1983',
    international: internationalPhone,
    href: `tel:${internationalPhone.replaceAll('-', '')}`,
  },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${mapSearchName} 嘉義市世賢路三段246號`)}`,
  facebookUrl: 'https://www.facebook.com/damincar',
  geo: { lat: 23.4605581, lng: 120.4338258 },
  hours: {
    rows: [
      {
        days: '週一至週六',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        times: { opens: '08:30', closes: '18:00' },
      },
      { days: '週日', dayOfWeek: ['Sunday'], times: null },
    ],
    note: saturdayNote,
  },
  serviceArea: [
    { name: '嘉義市', type: 'City', localities: ['東區', '西區'] },
    { name: '嘉義縣', type: 'AdministrativeArea', localities: ['民雄鄉', '水上鄉', '太保市', '朴子市', '中埔鄉', '竹崎鄉'] },
    { name: '雲林縣', type: 'AdministrativeArea', localities: ['斗六市', '虎尾鎮', '斗南鎮'] },
    { name: '臺南市', type: 'City', label: '北臺南', localities: ['新營區', '白河區', '柳營區'] },
  ],
  faq: [
    {
      question: '汽車冷氣不冷，可以處理嗎？',
      answer: '可以，我們會先檢查冷媒與空調系統，找出原因再建議怎麼修。',
    },
    {
      question: '底盤有異音，要檢查哪裡？',
      answer: '會先檢查懸吊、三角架、避震器和轉向系統，再依異音出現的時機找出原因。',
    },
    {
      question: '多久要換一次機油？',
      answer: '優先依車主手冊的週期更換；一般約每 5,000–10,000 公里，實際仍以車況與用車習慣為準。',
    },
    {
      question: '有米其林輪胎嗎？需要先預約嗎？',
      answer: '有米其林輪胎服務。建議先來電提供輪胎尺寸，確認庫存並預約。',
    },
    {
      question: '週六有營業嗎？',
      answer: `${saturdayNote}。`,
    },
    {
      question: '維修會先報價嗎？',
      answer: repairPolicy,
    },
    {
      question: '從雲林或臺南來，要導航到哪裡？',
      answer: '店在嘉義市西區世賢路三段，可用首頁的 Google 地圖按鈕導航。',
    },
  ],
  rating: 4.6,
  reviewCount: 84,
  repairPolicy,
  services: [
    { title: '汽車電機', description: '發動與充電系統、感知器、中控鎖等電系檢修，含發電機與啟動馬達維修', icon: '⚡' },
    { title: '冷氣', description: '冷氣不冷檢修、漏氣（漏氟）檢測、冷媒補充及壓縮機等空調系統維修', icon: '❄️' },
    { title: '底盤', description: '懸吊、三角架、避震器、轉向系統檢修', icon: '🚘' },
    {
      title: 'Mobil 1 機油保養',
      description: 'Mobil 1 機油更換，以及煞車、變速箱等定期保養，也提供煞車維修',
      topics: ['煞車保養與維修', '變速箱保養'],
      icon: '🛢️',
    },
    { title: '米其林輪胎', description: '輪胎更換、3D 四輪定位', icon: '🛞' },
  ],
  highlights: [
    '老闆與技師熟悉各類車況',
    '收費合理，維修項目與費用說明清楚',
    '先找出問題，不亂換零件',
    '場地寬敞',
    // TODO: 待店家確認是否提供代步機車及出借方式。
    '維修期間可借用機車（請先來電確認）',
  ],
  reviews: [
    '老闆和技師專業，動作快，費用也說得清楚。',
    '遇到車子突然熄火，很快就查出原因，沒多換零件。',
    '價格實在，所以一直回來做定期保養。',
  ],
  gaId: 'G-PBQPHSYQGW',
} as const;
