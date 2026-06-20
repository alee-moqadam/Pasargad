window.TradingMockData = {
  assets: [
    { symbol: "فولاد", name: "فولاد مبارکه اصفهان", price: "7,420", change: "-2.76%", tone: "negative", alert: "هشدار قیمت فعال" },
    { symbol: "فملی", name: "ملی صنایع مس ایران", price: "8,930", change: "+1.84%", tone: "positive", alert: "بدون هشدار" },
    { symbol: "شستا", name: "سرمایه‌گذاری تأمین اجتماعی", price: "1,286", change: "-1.12%", tone: "negative", alert: "هشدار حجم فعال" },
    { symbol: "خودرو", name: "ایران خودرو", price: "3,140", change: "+0.68%", tone: "positive", alert: "بدون هشدار" },
    { symbol: "وبملت", name: "بانک ملت", price: "4,870", change: "+0.42%", tone: "positive", alert: "هشدار قیمت فعال" },
    { symbol: "شپنا", name: "پالایش نفت اصفهان", price: "9,610", change: "-0.35%", tone: "negative", alert: "بدون هشدار" }
  ],
  stockDetails: {
    "فولاد": { name: "فولاد مبارکه اصفهان", price: 7420, lastTrade: 7420, changeAmount: -210, changePercent: -2.76, marketStatus: "بازار بسته است", volume: "84.2M", tradeValue: "621.4B ریال", marketCap: "4,283T ریال", eps: "1,240", pe: "5.95", baseVolume: "15.2M", priceRange: "7,320 تا 7,680", allowedRange: "7,160 تا 7,600", alert: "هشدار قیمت فعال", insight: "فشار عرضه در گروه فلزات اساسی باعث عقب‌نشینی قیمت شد.", chart: [7580,7550,7510,7530,7480,7460,7430,7420] },
    "فملی": { name: "ملی صنایع مس ایران", industry: "فلزات اساسی", board: "بازار اول", location: "کرمان", price: 8930, lastTrade: 8940, changeAmount: 160, changePercent: 1.84, marketStatus: "مجاز", volume: "62.8M", tradeValue: "558.7B ریال", marketCap: "5,146T ریال", eps: "1,580", pe: "5.65", baseVolume: "12.8M", priceRange: "8,720 تا 8,980", allowedRange: "8,610 تا 9,130", alert: "بدون هشدار", insight: "افزایش تقاضا برای گروه مس، فملی را در محدوده مثبت نگه داشت.", chart: [8750,8780,8810,8790,8850,8880,8910,8930] },
    "شستا": { name: "سرمایه‌گذاری تأمین اجتماعی", industry: "سرمایه‌گذاری‌ها", board: "بازار اول", location: "تهران", price: 1286, lastTrade: 1284, changeAmount: -15, changePercent: -1.12, marketStatus: "مجاز", volume: "118.4M", tradeValue: "152.2B ریال", marketCap: "2,010T ریال", eps: "186", pe: "6.91", baseVolume: "28.4M", priceRange: "1,274 تا 1,315", allowedRange: "1,250 تا 1,328", alert: "هشدار حجم فعال", insight: "حجم معاملات بالا بود اما عرضه پایانی بازده روزانه را منفی کرد.", chart: [1305,1301,1298,1300,1293,1290,1288,1286] },
    "خودرو": { name: "ایران خودرو", industry: "خودرو و قطعات", board: "بازار دوم", location: "تهران", price: 3140, lastTrade: 3145, changeAmount: 21, changePercent: 0.68, marketStatus: "مجاز", volume: "205.6M", tradeValue: "643.8B ریال", marketCap: "945T ریال", eps: "-84", pe: "—", baseVolume: "45.1M", priceRange: "3,090 تا 3,165", allowedRange: "3,020 تا 3,205", alert: "بدون هشدار", insight: "تقاضای حقیقی در نیمه دوم بازار قیمت خودرو را مثبت نگه داشت.", chart: [3100,3095,3110,3120,3115,3130,3138,3140] },
    "وبملت": { name: "بانک ملت", industry: "بانک‌ها", board: "بازار اول", location: "تهران", price: 4870, lastTrade: 4865, changeAmount: 20, changePercent: 0.42, marketStatus: "مجاز", volume: "96.3M", tradeValue: "468.9B ریال", marketCap: "1,782T ریال", eps: "812", pe: "6.00", baseVolume: "19.6M", priceRange: "4,820 تا 4,910", allowedRange: "4,710 تا 4,990", alert: "هشدار قیمت فعال", insight: "گروه بانکی با تعادل عرضه و تقاضا، رشد ملایمی ثبت کرد.", chart: [4840,4835,4850,4848,4860,4855,4868,4870] },
    "شپنا": { name: "پالایش نفت اصفهان", industry: "فرآورده‌های نفتی", board: "بازار اول", location: "اصفهان", price: 9610, lastTrade: 9600, changeAmount: -34, changePercent: -0.35, marketStatus: "مجاز", volume: "48.7M", tradeValue: "468.1B ریال", marketCap: "2,337T ریال", eps: "1,720", pe: "5.59", baseVolume: "10.4M", priceRange: "9,520 تا 9,720", allowedRange: "9,360 تا 9,920", alert: "بدون هشدار", insight: "نوسان قیمت فرآورده‌ها باعث معاملات متعادل و بازده اندکی منفی شد.", chart: [9660,9680,9650,9640,9625,9635,9618,9610] }
  },
  portfolio: {
    total: "128,640,000 ریال",
    cash: "18,420,000 ریال",
    buyingPower: "21,800,000 ریال",
    daily: "-1,240,000 ریال",
    totalProfit: "+12,860,000 ریال",
    allocation: [
      { label: "سهام", value: 52, tone: "shares" },
      { label: "صندوق درآمد ثابت", value: 18, tone: "fixed" },
      { label: "طلا", value: 10, tone: "gold" },
      { label: "نقد", value: 14, tone: "cash" },
      { label: "سایر", value: 6, tone: "other" }
    ],
    holdings: [
      { symbol: "فولاد", quantity: "1,250", value: "9,275,000 ریال", pnl: "-7.01%", tone: "negative" },
      { symbol: "فملی", quantity: "2,400", value: "21,432,000 ریال", pnl: "+6.84%", tone: "positive" },
      { symbol: "وبملت", quantity: "5,100", value: "24,837,000 ریال", pnl: "+3.12%", tone: "positive" },
      { symbol: "شستا", quantity: "8,000", value: "10,288,000 ریال", pnl: "-1.12%", tone: "negative" },
      { symbol: "خودرو", quantity: "3,200", value: "10,048,000 ریال", pnl: "+0.68%", tone: "positive" },
      { symbol: "شپنا", quantity: "900", value: "8,649,000 ریال", pnl: "-0.35%", tone: "negative" }
    ]
  },
  marketIndices: [
    { name: "شاخص کل بورس", value: "2,086,340", change: "+18,420", changePercent: "+0.89%", tone: "positive", status: "باز", updatedAt: "۱۲:۳۰", trend: [18, 22, 20, 28, 31, 29, 37, 42] },
    { name: "شاخص فرابورس", value: "21,784", change: "-96", changePercent: "-0.44%", tone: "negative", status: "باز", updatedAt: "۱۲:۳۰", trend: [42, 39, 41, 35, 34, 29, 31, 27] },
    { name: "شاخص هم‌وزن", value: "682,115", change: "+2,870", changePercent: "+0.42%", tone: "positive", status: "پیش‌گشایش", updatedAt: "۱۲:۳۰", trend: [20, 23, 21, 26, 25, 30, 32, 34] }
  ],
  funds: [
    { symbol: "کاریزما", name: "صندوق درآمد ثابت کاریزما", type: "درآمد ثابت", price: "1,286,400", changePercent: "+2.18%", weeklyReturn: "+0.55%", monthlyReturn: "+2.18%", nav: "1,286,400 ریال", risk: "کم", liquidity: "نقدشوندگی بالا", tone: "positive" },
    { symbol: "مفید", name: "صندوق درآمد ثابت مفید", type: "درآمد ثابت", price: "1,154,800", changePercent: "+2.07%", weeklyReturn: "+0.51%", monthlyReturn: "+2.07%", nav: "1,154,800 ریال", risk: "کم", liquidity: "نقدشوندگی بالا", tone: "positive" },
    { symbol: "عیار", name: "صندوق طلا عیار", type: "طلا", price: "186,720", changePercent: "+8.42%", weeklyReturn: "+3.84%", monthlyReturn: "+8.42%", nav: "186,720 ریال", risk: "متوسط", liquidity: "قابل معامله", tone: "positive" },
    { symbol: "کهربا", name: "صندوق طلا کهربا", type: "طلا", price: "142,510", changePercent: "-0.84%", weeklyReturn: "-0.82%", monthlyReturn: "+6.35%", nav: "142,510 ریال", risk: "متوسط", liquidity: "قابل معامله", tone: "negative" },
    { symbol: "آگاه", name: "صندوق سهامی آگاه", type: "سهامی", price: "842,300", changePercent: "+5.74%", weeklyReturn: "+2.16%", monthlyReturn: "+5.74%", nav: "842,300 ریال", risk: "زیاد", liquidity: "صدور و ابطال", tone: "positive" },
    { symbol: "مختلط", name: "صندوق مختلط نمونه", type: "مختلط", price: "625,900", changePercent: "+3.21%", weeklyReturn: "+1.08%", monthlyReturn: "+3.21%", nav: "625,900 ریال", risk: "متوسط", liquidity: "روزانه", tone: "positive" }
  ],
  preciousMetals: [
    { symbol: "عیار", name: "صندوق طلا عیار", type: "ETF طلا", price: "186,720", changePercent: "+8.42%", weeklyReturn: "+3.84%", monthlyReturn: "+8.42%", status: "باز", tone: "positive" },
    { symbol: "کهربا", name: "صندوق طلا کهربا", type: "ETF طلا", price: "142,510", changePercent: "-0.84%", weeklyReturn: "-0.82%", monthlyReturn: "+6.35%", status: "باز", tone: "negative" },
    { symbol: "نقره", name: "گواهی نقره نمونه", type: "نقره", price: "78,450", changePercent: "+1.28%", weeklyReturn: "+1.28%", monthlyReturn: "+4.16%", status: "پیش‌گشایش", tone: "positive" }
  ],
  fixedIncomeFunds: [
    { symbol: "پاسارگاد", name: "صندوق درآمد ثابت پاسارگاد", type: "صندوق درآمد ثابت", rank: "#1", dailyReturn: "+0.13%", cashFlow: "↗+182B", tradeValue: "1.4T", yearlyReturn: "31.8%", fundSize: "42.6T", detailUrl: "stock-detail.html?symbol=پاسارگاد", tone: "positive" },
    { symbol: "ثبات", name: "صندوق درآمد ثابت ثبات", type: "صندوق درآمد ثابت", rank: "#2", dailyReturn: "+0.15%", cashFlow: "↗+95B", tradeValue: "1.1T", yearlyReturn: "30.9%", fundSize: "36.2T", detailUrl: "stock-detail.html?symbol=ثبات", tone: "positive" },
    { symbol: "افران", name: "صندوق درآمد ثابت افران", type: "صندوق درآمد ثابت", rank: "#3", dailyReturn: "+0.09%", cashFlow: "↗+213B", tradeValue: "962B", yearlyReturn: "29.7%", fundSize: "51.4T", detailUrl: "stock-detail.html?symbol=افران", tone: "positive" },
    { symbol: "کمند", name: "صندوق درآمد ثابت کمند", type: "صندوق درآمد ثابت", rank: "#4", dailyReturn: "+0.11%", cashFlow: "↗+74B", tradeValue: "841B", yearlyReturn: "29.1%", fundSize: "28.9T", detailUrl: "stock-detail.html?symbol=کمند", tone: "positive" },
    { symbol: "کاریس", name: "صندوق درآمد ثابت کاریس", type: "صندوق درآمد ثابت", rank: "#5", dailyReturn: "+0.10%", cashFlow: "↗+58B", tradeValue: "642B", yearlyReturn: "28.8%", fundSize: "24.7T", detailUrl: "stock-detail.html?symbol=کاریس", tone: "positive" },
    { symbol: "اعتماد", name: "صندوق درآمد ثابت اعتماد", type: "صندوق درآمد ثابت", rank: "#6", dailyReturn: "+0.08%", cashFlow: "↗+34B", tradeValue: "514B", yearlyReturn: "28.4%", fundSize: "19.3T", detailUrl: "stock-detail.html?symbol=اعتماد", tone: "positive" },
    { symbol: "سپر", name: "صندوق درآمد ثابت سپر", type: "صندوق درآمد ثابت", rank: "#7", dailyReturn: "+0.07%", cashFlow: "↗+21B", tradeValue: "408B", yearlyReturn: "27.9%", fundSize: "16.8T", detailUrl: "stock-detail.html?symbol=سپر", tone: "positive" },
    { symbol: "دارا", name: "صندوق درآمد ثابت دارا", type: "صندوق درآمد ثابت قابل معامله", rank: "#8", dailyReturn: "+0.06%", cashFlow: "↗+18B", tradeValue: "386B", yearlyReturn: "27.6%", fundSize: "15.9T", detailUrl: "stock-detail.html?symbol=دارا", tone: "positive" },
    { symbol: "یاقوت", name: "صندوق درآمد ثابت یاقوت", type: "صندوق درآمد ثابت قابل معامله", rank: "#9", dailyReturn: "+0.08%", cashFlow: "↗+16B", tradeValue: "354B", yearlyReturn: "28.1%", fundSize: "14.7T", detailUrl: "stock-detail.html?symbol=یاقوت", tone: "positive" },
    { symbol: "امین", name: "صندوق درآمد ثابت امین", type: "صندوق درآمد ثابت قابل معامله", rank: "#10", dailyReturn: "+0.05%", cashFlow: "↗+12B", tradeValue: "318B", yearlyReturn: "27.4%", fundSize: "13.8T", detailUrl: "stock-detail.html?symbol=امین", tone: "positive" },
    { symbol: "تصمیم", name: "صندوق درآمد ثابت تصمیم", type: "صندوق درآمد ثابت قابل معامله", rank: "#11", dailyReturn: "+0.07%", cashFlow: "↗+9B", tradeValue: "296B", yearlyReturn: "27.2%", fundSize: "12.6T", detailUrl: "stock-detail.html?symbol=تصمیم", tone: "positive" },
    { symbol: "همای", name: "صندوق درآمد ثابت همای", type: "صندوق درآمد ثابت قابل معامله", rank: "#12", dailyReturn: "+0.06%", cashFlow: "↗+8B", tradeValue: "271B", yearlyReturn: "26.9%", fundSize: "11.8T", detailUrl: "stock-detail.html?symbol=همای", tone: "positive" },
    { symbol: "لبخند", name: "صندوق درآمد ثابت لبخند", type: "صندوق درآمد ثابت قابل معامله", rank: "#13", dailyReturn: "+0.04%", cashFlow: "↗+7B", tradeValue: "244B", yearlyReturn: "26.7%", fundSize: "10.4T", detailUrl: "stock-detail.html?symbol=لبخند", tone: "positive" },
    { symbol: "مانی", name: "صندوق درآمد ثابت مانی", type: "صندوق درآمد ثابت قابل معامله", rank: "#14", dailyReturn: "+0.05%", cashFlow: "↗+5B", tradeValue: "218B", yearlyReturn: "26.5%", fundSize: "9.9T", detailUrl: "stock-detail.html?symbol=مانی", tone: "positive" },
    { symbol: "کارا", name: "صندوق درآمد ثابت کارا", type: "صندوق درآمد ثابت قابل معامله", rank: "#15", dailyReturn: "+0.03%", cashFlow: "↘-2B", tradeValue: "196B", yearlyReturn: "26.2%", fundSize: "8.7T", detailUrl: "stock-detail.html?symbol=کارا", tone: "positive" },
    { symbol: "آوند", name: "صندوق درآمد ثابت آوند", type: "صندوق درآمد ثابت قابل معامله", rank: "#16", dailyReturn: "+0.04%", cashFlow: "↗+4B", tradeValue: "174B", yearlyReturn: "26.0%", fundSize: "7.8T", detailUrl: "stock-detail.html?symbol=آوند", tone: "positive" },
    { symbol: "رشد", name: "صندوق درآمد ثابت رشد", type: "صندوق درآمد ثابت قابل معامله", rank: "#17", dailyReturn: "+0.02%", cashFlow: "↘-1B", tradeValue: "151B", yearlyReturn: "25.8%", fundSize: "7.1T", detailUrl: "stock-detail.html?symbol=رشد", tone: "positive" },
    { symbol: "آتیه", name: "صندوق درآمد ثابت آتیه", type: "صندوق درآمد ثابت قابل معامله", rank: "#18", dailyReturn: "+0.03%", cashFlow: "↗+3B", tradeValue: "132B", yearlyReturn: "25.6%", fundSize: "6.4T", detailUrl: "stock-detail.html?symbol=آتیه", tone: "positive" },
    { symbol: "آسام", name: "صندوق درآمد ثابت آسام", type: "صندوق درآمد ثابت قابل معامله", rank: "#19", dailyReturn: "+0.04%", cashFlow: "↗+2B", tradeValue: "118B", yearlyReturn: "25.5%", fundSize: "5.9T", detailUrl: "stock-detail.html?symbol=آسام", tone: "positive" },
    { symbol: "پایا", name: "صندوق درآمد ثابت پایا", type: "صندوق درآمد ثابت قابل معامله", rank: "#20", dailyReturn: "+0.02%", cashFlow: "↘-1B", tradeValue: "106B", yearlyReturn: "25.3%", fundSize: "5.4T", detailUrl: "stock-detail.html?symbol=پایا", tone: "positive" },
    { symbol: "ثروت", name: "صندوق درآمد ثابت ثروت", type: "صندوق درآمد ثابت قابل معامله", rank: "#21", dailyReturn: "+0.03%", cashFlow: "↗+2B", tradeValue: "98B", yearlyReturn: "25.1%", fundSize: "5.1T", detailUrl: "stock-detail.html?symbol=ثروت", tone: "positive" },
    { symbol: "زرین", name: "صندوق درآمد ثابت زرین", type: "صندوق درآمد ثابت قابل معامله", rank: "#22", dailyReturn: "+0.02%", cashFlow: "↗+1B", tradeValue: "87B", yearlyReturn: "24.9%", fundSize: "4.7T", detailUrl: "stock-detail.html?symbol=زرین", tone: "positive" },
    { symbol: "سپید", name: "صندوق درآمد ثابت سپید", type: "صندوق درآمد ثابت قابل معامله", rank: "#23", dailyReturn: "+0.01%", cashFlow: "↘-2B", tradeValue: "79B", yearlyReturn: "24.8%", fundSize: "4.2T", detailUrl: "stock-detail.html?symbol=سپید", tone: "positive" },
    { symbol: "توازن", name: "صندوق درآمد ثابت توازن", type: "صندوق درآمد ثابت قابل معامله", rank: "#24", dailyReturn: "+0.03%", cashFlow: "↗+1B", tradeValue: "72B", yearlyReturn: "24.6%", fundSize: "3.9T", detailUrl: "stock-detail.html?symbol=توازن", tone: "positive" },
    { symbol: "نوین", name: "صندوق درآمد ثابت نوین", type: "صندوق درآمد ثابت قابل معامله", rank: "#25", dailyReturn: "+0.02%", cashFlow: "↗+900M", tradeValue: "66B", yearlyReturn: "24.4%", fundSize: "3.5T", detailUrl: "stock-detail.html?symbol=نوین", tone: "positive" },
    { symbol: "آرام", name: "صندوق درآمد ثابت آرام", type: "صندوق درآمد ثابت قابل معامله", rank: "#26", dailyReturn: "+0.01%", cashFlow: "↘-800M", tradeValue: "59B", yearlyReturn: "24.2%", fundSize: "3.1T", detailUrl: "stock-detail.html?symbol=آرام", tone: "positive" },
    { symbol: "آسود", name: "صندوق درآمد ثابت آسود", type: "صندوق درآمد ثابت قابل معامله", rank: "#27", dailyReturn: "+0.02%", cashFlow: "↗+700M", tradeValue: "51B", yearlyReturn: "24.0%", fundSize: "2.8T", detailUrl: "stock-detail.html?symbol=آسود", tone: "positive" },
    { symbol: "مدبر", name: "صندوق درآمد ثابت مدبر", type: "صندوق درآمد ثابت قابل معامله", rank: "#28", dailyReturn: "+0.01%", cashFlow: "↗+500M", tradeValue: "44B", yearlyReturn: "23.8%", fundSize: "2.4T", detailUrl: "stock-detail.html?symbol=مدبر", tone: "positive" }
  ],
  professionalBonds: [
    { symbol: "اراد93", type: "اراد", ytm: "30.2%", price: "805,600", remaining: "340 روز مانده", maturity: "1405/03/15", tone: "positive" },
    { symbol: "اخزا709", type: "اخزا", ytm: "29.4%", price: "941,200", remaining: "198 روز مانده", maturity: "1404/10/10", tone: "positive" },
    { symbol: "اراد88", type: "اراد", ytm: "28.1%", price: "929,800", remaining: "143 روز مانده", maturity: "1404/08/25", tone: "positive" },
    { symbol: "اخزا912", type: "اخزا", ytm: "27.8%", price: "858,400", remaining: "241 روز مانده", maturity: "1404/12/05", tone: "positive" }
  ],
  goldFunds: [
    { symbol: "ریتون", name: "صندوق طلای ریتون", type: "صندوق طلای قابل معامله", dailyReturn: "+0.82%", tradeValue: "1.8T", cashFlow: "↗+210B", bubble: "+1.8%", yearlyReturn: "42.4%", fundSize: "18.6T", rank: "#1", tone: "positive" },
    { symbol: "عیار", name: "صندوق طلا عیار", type: "صندوق طلای قابل معامله", dailyReturn: "+0.79%", tradeValue: "982B", cashFlow: "↗+85B", bubble: "+2.1%", yearlyReturn: "40.9%", fundSize: "14.2T", rank: "#2", tone: "positive" },
    { symbol: "کهربا", name: "صندوق طلا کهربا", type: "صندوق طلای قابل معامله", dailyReturn: "+0.91%", tradeValue: "764B", cashFlow: "↗+64B", bubble: "+1.4%", yearlyReturn: "39.6%", fundSize: "12.8T", rank: "#3", tone: "positive" },
    { symbol: "زر", name: "صندوق پشتوانه طلای زر", type: "صندوق طلای قابل معامله", dailyReturn: "+0.64%", tradeValue: "612B", cashFlow: "↗+42B", bubble: "+1.1%", yearlyReturn: "38.2%", fundSize: "9.4T", rank: "#4", tone: "positive" },
    { symbol: "گوهر", name: "صندوق طلای گوهر", type: "صندوق طلای قابل معامله", dailyReturn: "+0.58%", tradeValue: "488B", cashFlow: "↗+31B", bubble: "+0.9%", yearlyReturn: "36.8%", fundSize: "7.9T", rank: "#5", tone: "positive" },
    { symbol: "مثقال", name: "صندوق طلای مثقال", type: "صندوق طلای قابل معامله", dailyReturn: "+0.42%", tradeValue: "336B", cashFlow: "↗+18B", bubble: "+0.6%", yearlyReturn: "35.7%", fundSize: "6.1T", rank: "#6", tone: "positive" }
  ],
  silverFunds: [
    { symbol: "تقرابی", name: "صندوق نقره تقرابی", type: "صندوق نقره قابل معامله", dailyReturn: "+0.42%", tradeValue: "248B", cashFlow: "↗+28B", bubble: "+0.8%", yearlyReturn: "28.4%", fundSize: "4.8T", rank: "#1", tone: "positive" },
    { symbol: "سیمین", name: "صندوق نقره سیمین", type: "صندوق نقره قابل معامله", dailyReturn: "+0.38%", tradeValue: "142B", cashFlow: "↗+12B", bubble: "+0.5%", yearlyReturn: "27.6%", fundSize: "3.1T", rank: "#2", tone: "positive" },
    { symbol: "سیلور", name: "صندوق نقره سیلور", type: "صندوق نقره قابل معامله", dailyReturn: "+0.35%", tradeValue: "118B", cashFlow: "↗+9B", bubble: "+0.4%", yearlyReturn: "26.9%", fundSize: "2.7T", rank: "#3", tone: "positive" },
    { symbol: "نقره", name: "صندوق نقره بازار", type: "صندوق نقره قابل معامله", dailyReturn: "+0.31%", tradeValue: "96B", cashFlow: "↗+6B", bubble: "+0.3%", yearlyReturn: "25.8%", fundSize: "2.2T", rank: "#4", tone: "positive" },
    { symbol: "سپید", name: "صندوق نقره سپید", type: "صندوق نقره قابل معامله", dailyReturn: "-0.12%", tradeValue: "74B", cashFlow: "↘-2B", bubble: "-0.2%", yearlyReturn: "24.1%", fundSize: "1.8T", rank: "#5", tone: "negative" }
  ],
  hotSymbols: [
    { symbol: "فملی", volume: "62.8M", value: "558.7B ریال" },
    { symbol: "خودرو", volume: "205.6M", value: "643.8B ریال" },
    { symbol: "شستا", volume: "118.4M", value: "152.2B ریال" },
    { symbol: "فولاد", volume: "84.2M", value: "621.4B ریال" },
    { symbol: "وبملت", volume: "96.3M", value: "468.9B ریال" }
  ],
  home: {
    totalAssetValue: "128,640,000 ریال",
    profitLossPercent: "+8.4%",
    allocationSegments: [
      { label: "فملی", percent: 28, pnlPercent: 6.8, intensity: "profit-strong" },
      { label: "وبملت", percent: 22, pnlPercent: 3.1, intensity: "profit-medium" },
      { label: "فولاد", percent: 20, pnlPercent: -7.0, intensity: "loss-strong" },
      { label: "شستا", percent: 14, pnlPercent: -1.1, intensity: "loss-light" },
      { label: "نقد", percent: 16, pnlPercent: 0, intensity: "neutral" }
    ],
    professionalBonds: [
      { name: "اراد ۱۲۰", fullName: "اوراق مرابحه عام دولت مرحله ۱۲۰", issuer: "اسناد خزانه اسلامی", ytm: "31.8%", price: "872,400 ریال", remainingDays: "۱۴۸ روز", maturityDate: "۱۴۰۴/۱۱/۲۸", tone: "positive" },
      { name: "افران ۰۵", fullName: "اوراق مرابحه تأمین مالی افران ۰۵", issuer: "اوراق شرکتی", ytm: "30.6%", price: "918,250 ریال", remainingDays: "۹۶ روز", maturityDate: "۱۴۰۴/۱۰/۰۶", tone: "positive" },
      { name: "صایند ۱۴۰۴", fullName: "صکوک اجاره شرکت صنایع انرژی ۱۴۰۴", issuer: "صکوک اجاره", ytm: "29.9%", price: "956,100 ریال", remainingDays: "۳۱۲ روز", maturityDate: "۱۴۰۵/۰۵/۱۰", tone: "positive" },
      { name: "اخزا ۹۱۲", fullName: "اسناد خزانه اسلامی سررسید ۱۴۰۴/۱۲/۰۵", issuer: "اسناد خزانه اسلامی", ytm: "29.4%", price: "858,400 ریال", remainingDays: "۲۴۱ روز", maturityDate: "۱۴۰۴/۱۲/۰۵", tone: "positive" },
      { name: "اراد ۹۳", fullName: "اوراق مرابحه عام دولت مرحله ۹۳", issuer: "مرابحه دولتی", ytm: "30.2%", price: "805,600 ریال", remainingDays: "۳۴۰ روز", maturityDate: "۱۴۰۵/۰۶/۰۷", tone: "positive" },
      { name: "صبا ۰۷", fullName: "اوراق مرابحه شرکت صبا تأمین ۰۷", issuer: "اوراق شرکتی", ytm: "28.9%", price: "934,800 ریال", remainingDays: "۱۸۲ روز", maturityDate: "۱۴۰۴/۱۲/۲۹", tone: "positive" },
      { name: "مرابح ۰۶", fullName: "اوراق مرابحه شرکت سرمایه‌گذاری نمونه ۰۶", issuer: "مرابحه شرکتی", ytm: "28.6%", price: "902,300 ریال", remainingDays: "۱۲۴ روز", maturityDate: "۱۴۰۴/۱۱/۰۱", tone: "positive" },
      { name: "اخزا ۷۰۹", fullName: "اسناد خزانه اسلامی سررسید ۱۴۰۴/۱۰/۱۰", issuer: "اسناد خزانه اسلامی", ytm: "29.1%", price: "941,200 ریال", remainingDays: "۱۹۸ روز", maturityDate: "۱۴۰۴/۱۰/۱۰", tone: "positive" },
      { name: "گام ۰۴", fullName: "گواهی اعتبار مولد بانک نمونه ۰۴", issuer: "گواهی اعتبار مولد", ytm: "27.8%", price: "981,500 ریال", remainingDays: "۷۸ روز", maturityDate: "۱۴۰۴/۰۹/۱۸", tone: "positive" },
      { name: "اراد ۸۸", fullName: "اوراق مرابحه عام دولت مرحله ۸۸", issuer: "مرابحه دولتی", ytm: "28.1%", price: "929,800 ریال", remainingDays: "۱۴۳ روز", maturityDate: "۱۴۰۴/۱۱/۲۳", tone: "positive" },
      { name: "صکوک ۰۹", fullName: "صکوک اجاره شرکت توسعه مالی ۰۹", issuer: "صکوک اجاره", ytm: "27.4%", price: "967,250 ریال", remainingDays: "۲۶۶ روز", maturityDate: "۱۴۰۵/۰۱/۰۱", tone: "positive" },
      { name: "مرابح ۱۱", fullName: "اوراق مرابحه شرکت خدمات سرمایه ۱۱", issuer: "مرابحه شرکتی", ytm: "27.1%", price: "944,900 ریال", remainingDays: "۲۹۸ روز", maturityDate: "۱۴۰۵/۰۲/۰۲", tone: "positive" },
      { name: "اخزا ۸۰۴", fullName: "اسناد خزانه اسلامی سررسید ۱۴۰۴/۰۸/۰۴", issuer: "اسناد خزانه اسلامی", ytm: "26.9%", price: "986,700 ریال", remainingDays: "۵۶ روز", maturityDate: "۱۴۰۴/۰۸/۰۴", tone: "positive" }
    ],
    silverInstruments: [
      { symbol: "نقره", name: "گواهی نقره نمونه", type: "گواهی سپرده", price: "78,450", changePercent: "+1.28%", dailyReturn: "+1.28%", tradeValue: "24.8B ریال", flow: "+3.2B", tone: "positive" },
      { symbol: "سپید", name: "صندوق نقره سپید", type: "ETF نقره", price: "112,680", changePercent: "-0.36%", dailyReturn: "-0.36%", tradeValue: "18.4B ریال", flow: "-0.8B", tone: "negative" }
    ]
  },
  watchlists: [
    { name: "دیده‌بان منتخب", symbols: ["فولاد", "فملی", "وبملت", "خودرو", "شپنا"], performance: "+1.04%", updatedAt: "امروز" },
    { name: "فلزات اساسی", symbols: ["فولاد", "فملی", "شپنا"], performance: "-0.42%", updatedAt: "امروز" },
    { name: "بانکی‌ها", symbols: ["وبملت", "شستا", "فملی"], performance: "+0.66%", updatedAt: "دیروز" },
    { name: "خودرویی‌ها", symbols: ["خودرو", "شستا", "وبملت"], performance: "+0.31%", updatedAt: "امروز" }
  ],
  ordersPage: [
    { symbol: "فولاد", price: "3,050 ریال", amount: "30.5M", status: "انجام‌شده", statusTone: "positive", side: "خرید", sideTone: "positive", time: "دیروز", quantity: "10,000 / 10,000 سهم", buckets: ["open", "today", "history"] },
    { symbol: "ریتون", price: "44,800 ریال", amount: "22.4M", status: "انجام‌شده", statusTone: "positive", side: "خرید", sideTone: "positive", time: "دیروز", quantity: "500 / 500 سهم", buckets: ["open", "today", "history"] },
    { symbol: "پاسارگاد", price: "10,420 ریال", amount: "2.1M", status: "انجام‌شده", statusTone: "positive", side: "خرید", sideTone: "positive", time: "2 روز پیش", quantity: "200 / 200 سهم", buckets: ["open", "today", "history"] },
    { symbol: "خساپا", price: "1,850 ریال", amount: "9.3M", status: "ناموفق", statusTone: "negative", side: "فروش", sideTone: "negative", time: "2 روز پیش", quantity: "0 / 5,000 سهم", buckets: ["history"] }
  ],
  tradeReports: [
    { symbol: "فملی", side: "خرید", date: "۱۴۰۳/۰۳/۲۴", quantity: "1,000", price: "8,930 ریال", status: "انجام شده", value: "8,930,000 ریال", tone: "positive" },
    { symbol: "فولاد", side: "خرید", date: "۱۴۰۳/۰۳/۲۳", quantity: "1,000", price: "7,410 ریال", status: "در انتظار", value: "7,410,000 ریال", tone: "warning" },
    { symbol: "شستا", side: "فروش", date: "۱۴۰۳/۰۳/۲۱", quantity: "3,000", price: "1,286 ریال", status: "بخشی انجام شده", value: "3,858,000 ریال", tone: "warning" },
    { symbol: "خودرو", side: "فروش", date: "۱۴۰۳/۰۳/۲۰", quantity: "2,000", price: "3,140 ریال", status: "رد شده", value: "6,280,000 ریال", tone: "negative" }
  ],
  orders: [
    { id: "ORD-1403-8421", symbol: "فولاد", side: "خرید", status: "در انتظار", value: "7,410,000 ریال", tone: "warning" },
    { id: "ORD-1403-8370", symbol: "فملی", side: "خرید", status: "انجام شده", value: "8,930,000 ریال", tone: "positive" },
    { id: "ORD-1403-8298", symbol: "شستا", side: "فروش", status: "بخشی انجام شده", value: "3,858,000 ریال", tone: "warning" }
  ],
  banks: [
    { name: "بانک پاسارگاد", account: "•••• 4821", sheba: "IR•• 5022", status: "متصل", tone: "positive" },
    { name: "بانک ملت", account: "•••• 1934", sheba: "IR•• 7138", status: "نیازمند بررسی", tone: "warning" }
  ],
  notifications: [
    { title: "سفارش فولاد ثبت شد", text: "سفارش خرید شما در انتظار تطبیق است.", href: "order-status.html?id=ORD-1403-8421", kind: "سفارش" },
    { title: "هشدار قیمت فولاد", text: "قیمت فولاد به محدوده تعیین‌شده رسید.", href: "stock-detail.html?symbol=%D9%81%D9%88%D9%84%D8%A7%D8%AF", kind: "بازار" },
    { title: "هشدار قیمت فملی", text: "فملی با افزایش تقاضا وارد محدوده مثبت شد.", href: "stock-detail.html?symbol=فملی", kind: "بازار" },
    { title: "واریز در حال پردازش", text: "انتقال از بانک پاسارگاد در حال بررسی است.", href: "banking.html", kind: "بانک" },
    { title: "به‌روزرسانی احراز هویت", text: "اطلاعات سجام شما تأیید شد.", href: "kyc.html", kind: "حساب" },
    { title: "محدودیت موقت حساب", text: "برای ادامه معامله، اطلاعات بانکی را بررسی کنید.", href: "recovery.html?type=account-restricted", kind: "امنیت" }
  ],
  support: [
    { title: "تیکت واریز بانکی", status: "در حال بررسی", tone: "warning" },
    { title: "پرسش درباره سفارش محدود", status: "پاسخ داده شد", tone: "positive" }
  ]
};
