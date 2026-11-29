const postalAddress = {
  postalCode: '600',
  addressRegion: '嘉義市',
  addressLocality: '西區',
  streetAddress: '光路里世賢路三段246號',
  addressCountry: 'TW',
} as const;
const { postalCode, addressRegion, addressLocality, streetAddress } = postalAddress;
const internationalPhone = '+886-5-236-1983';

export const shop = {
  name: '大銘汽車修護廠',
  tagline: '嘉義在地汽車保養維修・收費透明・老闆內行',
  signage: 'Mobil 1 車養護・米其林輪胎服務中心',
  serviceSummary: '汽車電機、冷氣、底盤維修，以及 Mobil 1 保養與米其林輪胎服務',
  address: `${postalCode}${addressRegion}${addressLocality}${streetAddress}`,
  postalAddress,
  phone: {
    display: '05-236-1983',
    international: internationalPhone,
    href: `tel:${internationalPhone.replaceAll('-', '')}`,
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%8A%98%E6%B1%BD%E8%BB%8A%E4%BF%AE%E8%AD%B7%E5%BB%A0%20%E5%98%89%E7%BE%A9%E5%B8%82%E4%B8%96%E8%B3%A2%E8%B7%AF%E4%B8%89%E6%AE%B5246%E8%99%9F',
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
    note: '週六不定期休假，請見 Facebook 公告或先來電確認',
  },
  rating: 4.6,
  reviewCount: 84,
  services: [
    { title: '汽車電機', description: '發動、充電系統、感知器、中控鎖等電系故障診斷與維修', icon: '⚡' },
    { title: '冷氣', description: '冷氣不冷、冷媒補充、壓縮機等空調系統維修', icon: '❄️' },
    { title: '底盤', description: '懸吊、三角架、避震器、轉向系統檢修', icon: '🚘' },
    { title: 'Mobil 1 機油保養', description: 'Mobil 1 機油更換與定期保養', icon: '🛢️' },
    {
      title: '米其林輪胎',
      // TODO：待店家確認「定位與平衡」。
      description: '米其林輪胎服務中心，輪胎更換、定位與平衡檢查。',
      icon: '🛞',
    },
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
