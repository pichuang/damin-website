const streetName = '世賢路三段';
const streetAddress = `${streetName}246號`;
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
const phoneDisplay = `0${phoneAreaCode}-${localPhoneNumber.join('-')}`;
const salaryFormat = new Intl.NumberFormat('zh-TW');
const shopName = '大銘汽車修護廠';
const saturdayNote = '週六不定期休假，請見 Facebook 公告或先來電確認';
const repairPolicy = '會先檢查車況，說明維修項目和費用，等你同意再施工。不亂換零件。';
const foundedDate = '1989-06';
const [foundedYear, foundedMonth] = foundedDate.split('-');

const weekdayLabels = '日一二三四五六';

// 每月休假日：依店家公告更新，換月時整組替換。
const monthlyClosures = {
  label: '12 月休假日',
  dates: ['2026-12-05', '2026-12-06', '2026-12-13', '2026-12-19', '2026-12-20', '2026-12-27'],
};

function formatClosureDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = weekdayLabels[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${month}/${day}（${weekday}）`;
}

function serviceMetaDescription(details: string) {
  return `${shopName}位於${addressRegion}${addressLocality}${streetName}，${details}。預約電話：${phoneDisplay}。`;
}

const services = ([
  {
    slug: 'electrical',
    title: '電機',
    description: '充電系統、感知器、中控鎖等電系檢修，含發電機與啟動馬達維修',
    icon: 'electrical',
    heading: '嘉義汽車電機維修',
    metaDescription: serviceMetaDescription('檢查汽車啟動與充電系統，處理發電機、啟動馬達、感知器與中控鎖問題，可依警示燈與發動情況安排檢查'),
    intro: '車子不易發動、電瓶警示燈亮起，或中控鎖失靈時，可以先檢查電系。我們可檢查充電系統與感知器，也處理發電機、啟動馬達和中控鎖的問題。',
    symptoms: [
      '轉動鑰匙或按啟動鍵時只聽到喀喀聲',
      '引擎轉得慢，不易發動',
      '行駛中亮起電瓶警示燈',
      '電瓶反覆沒電',
      '中控鎖無法同步上鎖或解鎖',
    ],
    faq: [
      {
        question: '換了電瓶還是不好發動，要檢查什麼？',
        answer: '除了電瓶，接線、啟動馬達和充電系統也可能影響發動。可先來電說明換電瓶的時間，以及發動時聽到的聲音，方便安排檢查。',
      },
      {
        question: '只有一扇車門不能用中控鎖，要整組更換嗎？',
        answer: '不一定。要先確認問題是在單一車門還是中控鎖系統，可來電說明是哪扇門無法上鎖或解鎖，再安排檢查。',
      },
    ],
  },
  {
    slug: 'engine',
    title: '引擎',
    description: '引擎抖動熄火、漏油處理、引擎大修整理、引擎異音檢修',
    icon: 'engine',
    heading: '嘉義汽車引擎維修',
    metaDescription: serviceMetaDescription('處理引擎抖動、熄火、漏油與異音，依檢查結果說明修理項目，也提供引擎大修整理'),
    intro: '引擎怠速抖動、熄火、有異音，或停車後發現油漬時，我們會先查原因，再說明檢修項目。店內可處理漏油與引擎大修整理，也熟悉 BMW、賓士等歐系車。',
    symptoms: [
      '停紅燈時引擎抖動',
      '怠速轉速忽高忽低或突然熄火',
      '加速時動力變弱',
      '停車後發現車底有油漬',
      '發動或加速時聽到引擎異音',
    ],
    faq: [
      {
        question: '引擎怠速抖動，就需要大修嗎？',
        answer: '不一定。點火、供油等問題也可能造成抖動，要檢查後才能判斷。可先來電說明抖動是在冷車發動時，還是熱車後才出現。',
      },
      {
        question: '停車後看到油漬，怎麼知道是不是引擎漏油？',
        answer: '光看地面的油漬無法確認來源。可先記下油漬的位置、大小，以及是否有警示燈，再來電安排檢查漏油位置。',
      },
    ],
  },
  {
    slug: 'aircon',
    title: '冷氣',
    description: '冷氣不冷、冷媒補充、冷氣管路清洗、壓縮機等空調系統維修',
    topics: ['冷氣管路清洗'],
    icon: 'aircon',
    heading: '嘉義汽車冷氣維修',
    metaDescription: serviceMetaDescription('檢查汽車冷氣不冷、漏冷媒及壓縮機問題，依空調系統的檢查結果建議是否補充冷媒或清洗管路'),
    intro: '冷氣吹不冷或時冷時熱時，我們會先檢查冷媒與空調系統，再依結果說明處理方式。店內可檢測冷媒外漏，也提供冷媒補充、冷氣管路清洗與壓縮機檢修。',
    symptoms: [
      '出風不冷或時冷時熱',
      '停車等紅燈時冷氣變不冷',
      '開冷氣後出風量偏小',
      '開啟冷氣時出現異音',
      '補過冷媒後又變不冷',
    ],
    faq: [
      {
        question: '補過冷媒，沒多久又不冷，還要再補嗎？',
        answer: '先查原因。冷媒外漏或其他空調系統問題都可能影響冷房效果。可先來電告知上次補冷媒的時間，再安排檢查。',
      },
      {
        question: '車子開動才有冷氣，停車就變熱，能直接判斷是壓縮機嗎？',
        answer: '無法只憑這個現象判斷。散熱狀況和冷媒壓力也會影響冷房效果。來電時可說明停車多久會變熱，方便安排檢查。',
      },
    ],
  },
  {
    slug: 'chassis',
    title: '底盤',
    description: '懸吊、三角架、避震器、轉向系統檢修',
    icon: 'chassis',
    heading: '嘉義汽車底盤維修',
    metaDescription: serviceMetaDescription('檢修汽車懸吊、三角架、避震器及轉向系統。遇到過坑洞有異音、車身晃動或轉向不順，可安排檢查'),
    intro: '如果車子過坑洞時有異音、車身容易晃動，或轉動方向盤時不順，可以安排底盤檢查。我們會依症狀檢查懸吊、三角架、避震器或轉向系統。',
    symptoms: [
      '過坑洞或減速丘時有敲擊聲',
      '經過起伏路面後車身反覆彈跳',
      '轉動方向盤時有異音',
      '轉向時感覺卡頓或鬆動',
      '行駛時車身晃動比平常明顯',
    ],
    faq: [
      {
        question: '開過減速丘後車身一直晃，是避震器壞了嗎？',
        answer: '避震器是可能的原因之一，也要看其他懸吊零件的狀況。可來電描述車身晃動的情形，再安排檢查。',
      },
      {
        question: '過坑洞後方向盤變得不正，可以只做定位嗎？',
        answer: '建議先檢查底盤、轉向系統和輪胎，再決定是否需要做定位。若方向盤很難控制，請先停在安全處，再來電說明車況。',
      },
    ],
  },
  {
    slug: 'transmission',
    title: '變速箱',
    description: '變速箱油更換，以及閥體、油底殼等變速箱檢修',
    icon: 'transmission',
    heading: '嘉義汽車變速箱維修',
    metaDescription: serviceMetaDescription('檢查換檔頓挫、入檔延遲與變速箱漏油，提供閥體、油底殼檢修和變速箱換油，可依車況安排檢查'),
    intro: '換檔頓挫、排入檔位後車子反應慢，或發現變速箱附近有油漬時，先檢查再決定怎麼處理。我們提供閥體、油底殼檢修及變速箱換油。',
    symptoms: [
      '換檔時有明顯頓挫',
      '排入前進檔或倒車檔後反應慢',
      '踩油門時轉速升高，車速卻沒有跟上',
      '變速箱附近出現油漬',
      '想更換變速箱油',
    ],
    faq: [
      {
        question: '換檔會頓一下，換變速箱油就會好嗎？',
        answer: '不一定。換油是保養項目，頓挫則要檢查原因。可來電說明是冷車、熱車還是哪個檔位會頓挫，再安排檢查。',
      },
      {
        question: '變速箱油底殼附近有油漬，可以只清掉嗎？',
        answer: '清掉油漬無法處理漏油。如果清潔後又出現油漬，可來電安排檢查，先確認漏油位置，再討論要處理哪些部位。',
      },
    ],
  },
  {
    slug: 'hybrid-battery',
    title: '油電車電池',
    description: '油電混合車高壓電池組檢測與模組維修',
    icon: 'hybrid-battery',
    heading: '嘉義油電車電池檢測與維修',
    metaDescription: serviceMetaDescription('提供油電混合車高壓電池組檢測與模組維修。若亮起油電系統警示，可提供車款與儀表訊息安排檢查'),
    intro: '我們提供油電混合車的高壓電池組檢測與模組維修。若油電系統亮起警示，或電量顯示和平常差異很大，可先來電提供車款與儀表訊息。',
    symptoms: [
      '儀表顯示油電系統或電池警示',
      '高壓電池的電量顯示變化比平常快',
      '相同用車情況下，引擎比平常更常啟動',
      '剛買二手油電車，想了解高壓電池狀況',
    ],
    faq: [
      {
        question: '油電系統警示亮起，就要換整組高壓電池嗎？',
        answer: '要先檢測。油電系統的警示有不同原因，檢測後才能判斷是否適合做模組維修。可先來電告知車款與警示訊息。',
      },
      {
        question: '油電車的高壓電池和一般電瓶是同一個嗎？',
        answer: '不是。高壓電池供應驅動馬達，一般的 12 V 電瓶則供應低壓電系。如果車子無法啟動，可先來電描述儀表顯示，由技師判斷檢查方向。',
      },
    ],
  },
  {
    slug: 'oil-service',
    title: '機油保養',
    description: '機油更換與定期保養，以及煞車油、變速箱油等定期保養',
    topics: ['煞車油保養', '變速箱油保養'],
    icon: 'oil-service',
    heading: '嘉義汽車機油保養',
    metaDescription: serviceMetaDescription('提供機油更換與汽車定期保養，也可檢視煞車油及變速箱油保養需求。可依車主手冊與保養紀錄討論項目'),
    intro: '店內提供機油更換與定期保養，也可依車況討論煞車油、變速箱油是否到了保養週期。來電時可先準備車款、目前里程和上次的保養紀錄。',
    symptoms: [
      '里程或時間已到車主手冊建議的保養週期',
      '儀表顯示定期保養提醒',
      '不確定上次更換機油的時間',
      '想確認機油芯是否需要一併更換',
      '想確認煞車油或變速箱油的保養項目',
    ],
    faq: [
      {
        question: '換機油時，需要一起換機油芯嗎？',
        answer: '可依車主手冊和上次更換紀錄判斷。來電時可提供車款、里程，以及上次是否換過機油芯，方便討論保養項目。',
      },
      {
        question: '沒有上次的保養紀錄，怎麼知道這次要做哪些項目？',
        answer: '來電時可先提供車款、年份與目前里程。我們會參考車主手冊並檢查車況，再說明建議的保養項目。',
      },
    ],
  },
  {
    slug: 'tires',
    title: '米其林輪胎',
    description: '輪胎更換、3D 四輪定位、胎壓偵測器（TPMS）設定與更換',
    topics: ['胎壓偵測器（TPMS）'],
    icon: 'tires',
    heading: '嘉義米其林輪胎更換與四輪定位',
    metaDescription: serviceMetaDescription('提供米其林輪胎更換、3D 四輪定位及胎壓偵測器（TPMS）設定與更換。輪胎偏磨或胎壓燈亮起可安排檢查'),
    intro: '店內提供米其林輪胎更換、3D 四輪定位，以及胎壓偵測器（TPMS）設定與更換。如果輪胎磨耗不均或胎壓燈持續亮起，可以先安排檢查。',
    symptoms: [
      '胎紋已磨到磨耗指示記號',
      '輪胎內側或外側磨得特別快',
      '直行時車子容易偏向一側',
      '胎壓警示燈持續亮起或閃爍',
      '更換胎壓偵測器後需要設定',
    ],
    faq: [
      {
        question: '補足胎壓後警示燈還亮著，就要換胎壓偵測器嗎？',
        answer: '不一定。要先確認胎壓是否又下降，以及偵測器的設定和狀況。可來電告知車款和警示燈的狀態，再安排檢查。',
      },
      {
        question: '換輪胎後一定要做四輪定位嗎？',
        answer: '不一定。若舊輪胎偏磨、車子直行會偏向一側，或方向盤位置不正，可以先來電描述車況，再檢查是否需要定位。',
      },
    ],
  },
] as const).map((service) => ({ ...service, seoTitle: `${service.heading}｜${shopName}` }));

export type Service = (typeof services)[number];
export type ServiceSlug = Service['slug'];

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryPhoto {
  file: `${string}.webp`;
  alt: string;
  caption: string;
  service: ServiceSlug;
}

export function servicePath(slug: ServiceSlug) {
  return `/services/${slug}/`;
}

export function formatJobSalary(minSalary: number) {
  return `月薪 ${salaryFormat.format(minSalary)} 元起`;
}

export const shop = {
  name: shopName,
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
    display: phoneDisplay,
    international: internationalPhone,
    href: `tel:${internationalPhone.replaceAll('-', '')}`,
  },
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shopName} ${addressRegion}${streetAddress}`)}`,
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
    closures: {
      label: monthlyClosures.label,
      dates: monthlyClosures.dates.map((date) => ({ date, text: formatClosureDate(date) })),
      summary: `${monthlyClosures.label}：${monthlyClosures.dates.map(formatClosureDate).join('、')}`,
    },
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
