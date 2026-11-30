const streetAddress = '世賢路三段246號';
const postalAddress = {
  postalCode: '600',
  addressRegion: '嘉義市',
  addressLocality: '西區',
  streetAddress: `紅瓦里${streetAddress}`,
  addressCountry: 'TW',
} as const;
const { postalCode, addressRegion, addressLocality, addressCountry } = postalAddress;
const internationalPhone = '+886-5-236-1983';
const [, phoneAreaCode, ...localPhoneNumber] = internationalPhone.split('-');
const salaryFormat = new Intl.NumberFormat('zh-TW');
const mapSearchName = '大銘汽車修護廠';
const saturdayNote = '週六不定期休假，請見 Facebook 公告或先來電確認';
const repairPolicy = '會先檢查車況，說明維修項目和費用，等你同意再施工。不亂換零件。';
const foundedDate = '1989-06';
const [foundedYear, foundedMonth] = foundedDate.split('-');

const services = [
  {
    slug: 'electrical',
    title: '電機',
    description: '充電系統、感知器、中控鎖等電系檢修，含發電機與啟動馬達維修',
    icon: 'electrical',
  },
  {
    slug: 'engine',
    title: '引擎',
    description: '引擎抖動熄火、漏油處理、引擎大修整理、引擎異音檢修',
    icon: 'engine',
  },
  {
    slug: 'aircon',
    title: '冷氣',
    description: '冷氣不冷、冷媒補充、冷氣管路清洗、壓縮機等空調系統維修',
    topics: ['冷氣管路清洗'],
    icon: 'aircon',
  },
  {
    slug: 'chassis',
    title: '底盤',
    description: '懸吊、三角架、避震器、轉向系統檢修',
    icon: 'chassis',
  },
  {
    slug: 'transmission',
    title: '變速箱',
    description: '變速箱油更換，以及閥體、油底殼等變速箱檢修',
    icon: 'transmission',
  },
  {
    slug: 'hybrid-battery',
    title: '油電車電池',
    description: '油電混合車高壓電池組檢測與模組維修',
    icon: 'hybrid-battery',
  },
  {
    slug: 'oil-service',
    title: '機油保養',
    description: '機油更換與定期保養，以及煞車油、變速箱油等定期保養',
    topics: ['煞車油保養', '變速箱油保養'],
    icon: 'oil-service',
  },
  {
    slug: 'tires',
    title: '米其林輪胎',
    description: '輪胎更換、3D 四輪定位、胎壓偵測器（TPMS）設定與更換',
    topics: ['胎壓偵測器（TPMS）'],
    icon: 'tires',
  },
] as const;

export type ServiceSlug = (typeof services)[number]['slug'];

interface GalleryPhoto {
  file: `${string}.webp`;
  alt: string;
  caption: string;
  service: ServiceSlug;
}

export function formatJobSalary(minSalary: number) {
  return `月薪 ${salaryFormat.format(minSalary)} 元起`;
}

export const shop = {
  name: mapSearchName,
  alternateName: '大銘汽車',
  foundedDate,
  history: `創立於 ${foundedYear} 年 ${Number(foundedMonth)} 月，在地經營逾三十年`,
  equipment: ['CARSTAR 電腦診斷儀', '德國 HOFMANN 3D 四輪定位設備'],
  tagline: '嘉義在地汽車保養維修・收費透明・老闆內行',
  signage: '米其林輪胎服務中心・嘉義在地汽車維修',
  serviceSummary: '汽車冷氣、電機、引擎、底盤、變速箱與油電車電池檢修，以及機油保養與米其林輪胎服務',
  address: `${postalCode}${addressRegion}${addressLocality}${postalAddress.streetAddress}`,
  postalAddress,
  plusCode: 'FC6M+6G',
  phone: {
    display: `0${phoneAreaCode}-${localPhoneNumber.join('-')}`,
    international: internationalPhone,
    href: `tel:${internationalPhone.replaceAll('-', '')}`,
  },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${mapSearchName} ${addressRegion}${streetAddress}`)}`,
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
  jobs: [
    { slug: 'assistant-technician', title: '半技師', minSalary: 39000 },
    { slug: 'technician', title: '技師', minSalary: 45000 },
  ],
  jobDetails: {
    employment: { type: 'FULL_TIME', label: '全職' },
    datePosted: '2026-11-29',
    validThrough: '2027-02-28',
    hours: '08:30–18:00（午休一小時），隔週休',
    address: `${addressRegion}${addressLocality}${streetAddress}`,
    postalAddress: { streetAddress, addressLocality: addressRegion, addressRegion, addressCountry },
    contact: '黃老闆',
    phoneDisplay: `0${phoneAreaCode}-${localPhoneNumber.join('')}`,
  },
  serviceArea: [
    { name: '嘉義市', type: 'City', localities: ['東區', '西區'] },
    { name: '嘉義縣', type: 'AdministrativeArea', localities: ['民雄鄉', '水上鄉', '太保市', '朴子市', '中埔鄉', '竹崎鄉'] },
    { name: '雲林縣', type: 'AdministrativeArea', localities: ['斗六市', '虎尾鎮', '斗南鎮'] },
    { name: '臺南市', type: 'City', label: '北臺南', localities: ['新營區', '白河區', '柳營區'] },
  ],
  faq: [
    {
      question: '冷氣有異味或不夠冷，可以做管路清洗嗎？',
      answer: '可以，我們會先檢查冷媒與空調系統，再依檢查結果建議是否需要清洗。',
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
  services,
  galleryNote: '實際施工照片，車牌與個資已遮蔽',
  gallery: [
    {
      file: 'craft-flywheel.webp',
      alt: '技師正在處理已拆下的飛輪',
      caption: '技師現場處理拆下的飛輪',
      service: 'engine',
    },
    {
      file: 'aircon-service.webp',
      alt: '汽車冷氣系統的壓力檢測與冷媒作業現場',
      caption: '冷氣系統壓力檢測與冷媒作業',
      service: 'aircon',
    },
    {
      file: 'tire-alignment.webp',
      alt: '汽車進行 3D 四輪定位',
      caption: '3D 四輪定位',
      service: 'tires',
    },
    {
      file: 'chassis-engine-mounts.webp',
      alt: '引擎腳更換作業的零件',
      caption: '引擎腳更換',
      service: 'chassis',
    },
    {
      file: 'transmission-valve-body.webp',
      alt: '檢修中的變速箱閥體',
      caption: '變速箱閥體檢修',
      service: 'transmission',
    },
    {
      file: 'hybrid-battery-modules.webp',
      alt: '檢測中的油電車電池模組',
      caption: '油電車電池模組檢測',
      service: 'hybrid-battery',
    },
    {
      file: 'electrical-battery-test.webp',
      alt: '汽車電瓶的電壓檢測作業',
      caption: '電瓶電壓檢測',
      service: 'electrical',
    },
    {
      file: 'maintenance-oil-fill.webp',
      alt: '正在加注機油的車輛',
      caption: '加注機油',
      service: 'oil-service',
    },
    {
      file: 'engine-cylinder-head.webp',
      alt: '拆解整理中的汽缸頭',
      caption: '汽缸頭拆解整理',
      service: 'engine',
    },
    {
      file: 'tpms-tool.webp',
      alt: '用於設定胎壓偵測器的工具',
      caption: '胎壓偵測器設定',
      service: 'tires',
    },
    {
      file: 'transmission-oil-pan.webp',
      alt: '清潔作業中的變速箱油底殼',
      caption: '變速箱油底殼清潔',
      service: 'transmission',
    },
    {
      file: 'hybrid-battery-repair.webp',
      alt: '維修中的電池模組',
      caption: '電池模組維修',
      service: 'hybrid-battery',
    },
    {
      file: 'engine-valve-carbon.webp',
      alt: '檢查汽門上的積碳',
      caption: '汽門積碳檢查',
      service: 'engine',
    },
    {
      file: 'engine-fuel-injectors.webp',
      alt: '拆下檢查的噴油嘴',
      caption: '噴油嘴拆檢',
      service: 'engine',
    },
    {
      file: 'engine-camshaft-timing.webp',
      alt: '作業中的凸輪軸與正時鏈條',
      caption: '凸輪軸與正時鏈條作業',
      service: 'engine',
    },
    {
      file: 'chassis-bilstein-shock.webp',
      alt: '更換避震器使用的零件',
      caption: '避震器零件更換',
      service: 'chassis',
    },
    {
      file: 'transmission-fluid-drain.webp',
      alt: '正在排出的舊變速箱油',
      caption: '排放舊變速箱油',
      service: 'transmission',
    },
    {
      file: 'tpms-dashboard.webp',
      alt: '儀表板上正常的胎壓偵測系統顯示',
      caption: '胎壓偵測系統顯示正常',
      service: 'tires',
    },
    {
      file: 'electrical-throttle-gear.webp',
      alt: '維修中的節氣門齒輪',
      caption: '節氣門齒輪維修',
      service: 'electrical',
    },
    {
      file: 'maintenance-oil-filter.webp',
      alt: '準備更換的機油與機油芯',
      caption: '機油與機油芯準備更換',
      service: 'oil-service',
    },
  ] satisfies readonly GalleryPhoto[],
  highlights: [
    '老闆與技師熟悉各類車況',
    '熟悉 BMW、賓士等歐系車',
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
