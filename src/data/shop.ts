export const shop = {
  name: '大銘汽車修護廠',
  tagline: '嘉義在地汽車保養維修・收費透明・老闆內行',
  address: '600嘉義市西區光路里世賢路三段246號',
  phone: {
    display: '05-236-1983',
    href: 'tel:+88652361983',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%8A%98%E6%B1%BD%E8%BB%8A%E4%BF%AE%E8%AD%B7%E5%BB%A0%20%E5%98%89%E7%BE%A9%E5%B8%82%E4%B8%96%E8%B3%A2%E8%B7%AF%E4%B8%89%E6%AE%B5246%E8%99%9F',
  geo: { lat: 23.4605581, lng: 120.4338258 },
  hours: {
    rows: [
      { days: '週一至週六', times: { opens: '08:30', closes: '18:00' } },
      { days: '週日', times: null },
    ],
    // TODO: 待店家確認是否隔週六營業。
    note: '週六營業請先來電確認',
  },
  rating: 4.6,
  reviewCount: 84,
  // TODO: 待店家確認服務清單。
  services: [
    { title: '定期保養／換機油', description: '更換機油與濾芯，依車況檢查常用耗材。', icon: '🛠️' },
    { title: '引擎檢修與漏油處理', description: '檢查引擎異常與漏油位置，說明維修選項。', icon: '🔧' },
    { title: '冷氣空調維修', description: '檢查冷氣不冷、風量不足或送風異常等問題。', icon: '❄️' },
    { title: '底盤與懸吊', description: '檢查底盤異音與行駛不穩，包含三角架、避震器等部位。', icon: '🚘' },
    { title: '電系故障診斷', description: '查找熄火、感知器或中控鎖等故障原因。', icon: '⚡' },
    { title: '輪胎與煞車', description: '檢查輪胎磨耗與煞車狀況，說明是否需要更換。', icon: '🔩' },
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
  gaId: '',
} as const;
