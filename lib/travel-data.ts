export type Activity = {
  time: string;
  title: string;
  note?: string;
};

export type ItineraryDay = {
  day: number;
  title: string;
  city: string;
  activities: Activity[];
};

export type Itinerary = {
  id: string;
  title: string;
  duration: number;
  cities: string[];
  budget: string;
  tags: string[];
  summary: string;
  days: ItineraryDay[];
};

export type Destination = {
  id: string;
  name: string;
  nameJa: string;
  region: string;
  description: string;
  highlights: string[];
  bestSeason: string;
  accent: string;
};

export const destinations: Destination[] = [
  {
    id: "tokyo",
    name: "东京",
    nameJa: "東京",
    region: "关东",
    description: "现代都市与传统文化交织，适合首次访日。",
    highlights: ["浅草寺", "涩谷", "上野公园", "teamLab"],
    bestSeason: "3–5 月、10–11 月",
    accent: "from-rose-500 to-orange-400",
  },
  {
    id: "kyoto",
    name: "京都",
    nameJa: "京都",
    region: "关西",
    description: "千年古都，神社、庭园与和服体验的首选。",
    highlights: ["伏见稻荷", "清水寺", "岚山", "祇园"],
    bestSeason: "3–4 月樱花、11 月红叶",
    accent: "from-violet-600 to-fuchsia-500",
  },
  {
    id: "osaka",
    name: "大阪",
    nameJa: "大阪",
    region: "关西",
    description: "美食之都，夜生活丰富，适合作为关西枢纽。",
    highlights: ["道顿堀", "大阪城", "环球影城", "黑门市场"],
    bestSeason: "全年，春秋更舒适",
    accent: "from-amber-500 to-red-500",
  },
  {
    id: "nara",
    name: "奈良",
    nameJa: "奈良",
    region: "关西",
    description: "小鹿与古寺，适合从京都或大阪一日游。",
    highlights: ["奈良公园", "东大寺", "春日大社"],
    bestSeason: "3–5 月、10–11 月",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    id: "hakone",
    name: "箱根",
    nameJa: "箱根",
    region: "关东",
    description: "温泉与富士山观景，东京出发约 1.5 小时。",
    highlights: ["芦之湖", "大涌谷", "温泉旅馆"],
    bestSeason: "10–2 月能见度佳",
    accent: "from-sky-500 to-indigo-500",
  },
  {
    id: "sapporo",
    name: "札幌",
    nameJa: "札幌",
    region: "北海道",
    description: "雪祭、海鲜与慢节奏，夏季避暑也很适合。",
    highlights: ["大通公园", "小樽", "富良野", "函馆"],
    bestSeason: "2 月雪祭、7–8 月薰衣草",
    accent: "from-cyan-500 to-blue-600",
  },
];

export const itineraries: Itinerary[] = [
  {
    id: "tokyo-7",
    title: "东京深度 7 日",
    duration: 7,
    cities: ["东京", "箱根"],
    budget: "约 ¥12,000–18,000 / 人（不含机票）",
    tags: ["首次访日", "经典", "温泉"],
    summary: "浅草、新宿、富士箱根一线，节奏适中，适合第一次来日本。",
    days: [
      {
        day: 1,
        title: "抵达与浅草",
        city: "东京",
        activities: [
          { time: "14:00", title: "抵达成田/羽田，入住上野或浅草" },
          { time: "16:00", title: "浅草寺 & 仲见世商店街" },
          { time: "19:00", title: "晴空塔夜景或隅田川散步" },
        ],
      },
      {
        day: 2,
        title: "涩谷 · 原宿 · 新宿",
        city: "东京",
        activities: [
          { time: "09:00", title: "明治神宫晨间散步" },
          { time: "11:00", title: "原宿竹下通、表参道" },
          { time: "15:00", title: "涩谷十字路口、Shibuya Sky" },
          { time: "18:00", title: "新宿歌舞伎町、思い出横丁晚餐" },
        ],
      },
      {
        day: 3,
        title: "上野 · 秋叶原",
        city: "东京",
        activities: [
          { time: "09:00", title: "上野公园、国立博物馆" },
          { time: "13:00", title: "秋叶原电器街、动漫周边" },
          { time: "17:00", title: "筑地外市场或丰洲寿司" },
        ],
      },
      {
        day: 4,
        title: "台场 · teamLab",
        city: "东京",
        activities: [
          { time: "10:00", title: "teamLab 预约场次（需提前预约）" },
          { time: "14:00", title: "台场海滨公园、自由女神像" },
          { time: "18:00", title: "台场夜景与摩天轮" },
        ],
      },
      {
        day: 5,
        title: "箱根温泉",
        city: "箱根",
        activities: [
          { time: "09:00", title: "小田急浪漫特快前往箱根" },
          { time: "12:00", title: "芦之湖游船、海盗船" },
          { time: "15:00", title: "大涌谷黑鸡蛋" },
          { time: "19:00", title: "温泉旅馆怀石料理" },
        ],
      },
      {
        day: 6,
        title: "富士山观景",
        city: "箱根 / 河口湖",
        activities: [
          { time: "08:00", title: "河口湖或芦之湖远眺富士山" },
          { time: "12:00", title: "返回东京" },
          { time: "16:00", title: "银座购物或日本桥" },
        ],
      },
      {
        day: 7,
        title: "返程日",
        city: "东京",
        activities: [
          { time: "10:00", title: "最后采购伴手礼" },
          { time: "13:00", title: "前往机场，建议提前 3 小时" },
        ],
      },
    ],
  },
  {
    id: "kansai-10",
    title: "关西经典 10 日",
    duration: 10,
    cities: ["大阪", "京都", "奈良"],
    budget: "约 ¥15,000–22,000 / 人（不含机票）",
    tags: ["文化", "美食", "神社"],
    summary: "大阪美食枢纽 + 京都古寺庭园 + 奈良小鹿，关西精华全覆盖。",
    days: [
      {
        day: 1,
        title: "抵达大阪",
        city: "大阪",
        activities: [
          { time: "15:00", title: "关西机场入境，南海线至难波" },
          { time: "18:00", title: "道顿堀、心斋桥夜景与章鱼烧" },
        ],
      },
      {
        day: 2,
        title: "大阪城 · 环球影城",
        city: "大阪",
        activities: [
          { time: "09:00", title: "大阪城公园、天守阁" },
          { time: "13:00", title: "日本环球影城（建议整日）" },
        ],
      },
      {
        day: 3,
        title: "京都东山",
        city: "京都",
        activities: [
          { time: "09:00", title: "清水寺、三年坂二年坂" },
          { time: "14:00", title: "祇园、花见小路" },
          { time: "17:00", title: "八坂神社黄昏" },
        ],
      },
      {
        day: 4,
        title: "岚山一日",
        city: "京都",
        activities: [
          { time: "08:00", title: "嵯峨野竹林小径" },
          { time: "10:00", title: "天龙寺、渡月桥" },
          { time: "13:00", title: "岚山观光小火车（旺季需预约）" },
        ],
      },
      {
        day: 5,
        title: "伏见稻荷 · 宇治",
        city: "京都",
        activities: [
          { time: "07:00", title: "伏见稻荷大社千本鸟居（建议早到）" },
          { time: "13:00", title: "宇治抹茶、平等院" },
        ],
      },
      {
        day: 6,
        title: "奈良小鹿",
        city: "奈良",
        activities: [
          { time: "09:00", title: "近铁前往奈良" },
          { time: "10:00", title: "奈良公园喂鹿、东大寺" },
          { time: "15:00", title: "返回大阪，黑门市场海鲜" },
        ],
      },
      {
        day: 7,
        title: "神户或有马温泉",
        city: "神户",
        activities: [
          { time: "10:00", title: "神户港、北野异人馆" },
          { time: "15:00", title: "有马温泉（可选过夜）" },
        ],
      },
      {
        day: 8,
        title: "京都自由日",
        city: "京都",
        activities: [
          { time: "全天", title: "金阁寺、银阁寺或贵船神社择一" },
          { time: "晚间", title: "河原町购物" },
        ],
      },
      {
        day: 9,
        title: "大阪最后逛吃",
        city: "大阪",
        activities: [
          { time: "10:00", title: "通天阁、新世界炸串" },
          { time: "14:00", title: "临空奥特莱斯或梅田" },
        ],
      },
      {
        day: 10,
        title: "返程",
        city: "大阪",
        activities: [
          { time: "11:00", title: "前往关西机场" },
        ],
      },
    ],
  },
  {
    id: "tokyo-5",
    title: "东京快闪 5 日",
    duration: 5,
    cities: ["东京"],
    budget: "约 ¥8,000–12,000 / 人（不含机票）",
    tags: ["短途", "购物", "美食"],
    summary: "时间紧也能玩转东京核心区域，适合周末加长假。",
    days: [
      {
        day: 1,
        title: "浅草 · 晴空塔",
        city: "东京",
        activities: [
          { time: "14:00", title: "入住，浅草寺" },
          { time: "17:00", title: "晴空塔 Skytree" },
        ],
      },
      {
        day: 2,
        title: "涩谷 · 新宿",
        city: "东京",
        activities: [
          { time: "10:00", title: "涩谷 Sky、忠犬八公" },
          { time: "16:00", title: "新宿都厅展望台（免费）" },
        ],
      },
      {
        day: 3,
        title: "购物日",
        city: "东京",
        activities: [
          { time: "10:00", title: "银座、日本桥" },
          { time: "15:00", title: "秋叶原或池袋" },
        ],
      },
      {
        day: 4,
        title: "迪士尼 or 台场",
        city: "东京",
        activities: [
          { time: "全天", title: "迪士尼乐园 / 迪士尼海洋 二选一" },
        ],
      },
      {
        day: 5,
        title: "返程",
        city: "东京",
        activities: [
          { time: "10:00", title: "伴手礼采购后前往机场" },
        ],
      },
    ],
  },
  {
    id: "japan-14",
    title: "日本纵贯 14 日",
    duration: 14,
    cities: ["东京", "京都", "大阪", "北海道"],
    budget: "约 ¥25,000–35,000 / 人（含新干线，不含机票）",
    tags: ["深度游", "JR Pass", "全景"],
    summary: "关东关西 + 北海道片段，适合假期充裕、想一次多看几个区域的人。",
    days: [
      {
        day: 1,
        title: "东京抵达",
        city: "东京",
        activities: [{ time: "下午", title: "浅草、入住" }],
      },
      {
        day: 2,
        title: "东京市区",
        city: "东京",
        activities: [{ time: "全天", title: "皇居外苑、银座" }],
      },
      {
        day: 3,
        title: "东京 → 京都",
        city: "京都",
        activities: [
          { time: "09:00", title: "新干线至京都（约 2.5h）" },
          { time: "15:00", title: "祇园散步" },
        ],
      },
      {
        day: 4,
        title: "京都东山",
        city: "京都",
        activities: [{ time: "全天", title: "清水寺、伏见稻荷" }],
      },
      {
        day: 5,
        title: "岚山",
        city: "京都",
        activities: [{ time: "全天", title: "竹林、天龙寺" }],
      },
      {
        day: 6,
        title: "奈良一日游",
        city: "奈良",
        activities: [{ time: "全天", title: "东大寺、小鹿" }],
      },
      {
        day: 7,
        title: "大阪",
        city: "大阪",
        activities: [{ time: "全天", title: "大阪城、道顿堀" }],
      },
      {
        day: 8,
        title: "大阪自由",
        city: "大阪",
        activities: [{ time: "全天", title: "环球影城 or 购物" }],
      },
      {
        day: 9,
        title: "飞往札幌",
        city: "札幌",
        activities: [{ time: "下午", title: "大通公园、拉面横丁" }],
      },
      {
        day: 10,
        title: "小樽一日游",
        city: "小樽",
        activities: [{ time: "全天", title: "运河、玻璃工坊" }],
      },
      {
        day: 11,
        title: "札幌周边",
        city: "札幌",
        activities: [{ time: "全天", title: "白色恋人公园或滑雪" }],
      },
      {
        day: 12,
        title: "返回东京",
        city: "东京",
        activities: [{ time: "下午", title: "国内航班抵东京" }],
      },
      {
        day: 13,
        title: "东京最后一日",
        city: "东京",
        activities: [{ time: "全天", title: "自由购物" }],
      },
      {
        day: 14,
        title: "返程",
        city: "东京",
        activities: [{ time: "上午", title: "前往机场" }],
      },
    ],
  },
];

export function getItinerary(id: string): Itinerary | undefined {
  return itineraries.find((item) => item.id === id);
}

export function getDestination(id: string): Destination | undefined {
  return destinations.find((item) => item.id === id);
}

export const plannerCities = [
  { id: "tokyo", label: "东京", days: [3, 4, 5, 7] },
  { id: "kyoto", label: "京都", days: [2, 3, 4] },
  { id: "osaka", label: "大阪", days: [2, 3, 4] },
  { id: "nara", label: "奈良", days: [1] },
  { id: "hakone", label: "箱根", days: [1, 2] },
  { id: "sapporo", label: "札幌", days: [2, 3, 4] },
];

export const interestOptions = [
  { id: "culture", label: "神社寺庙" },
  { id: "food", label: "美食探店" },
  { id: "nature", label: "自然风景" },
  { id: "shopping", label: "购物" },
  { id: "anime", label: "动漫二次元" },
  { id: "onsen", label: "温泉" },
];
