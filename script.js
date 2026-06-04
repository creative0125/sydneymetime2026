const hotelOrigin =
  "Oaks Sydney Goldsbrough Suites, 243 Pyrmont St, Darling Harbour NSW 2009, Australia";

const groceries = [
  {
    name: "Friendly Grocer Pyrmont",
    image: "https://graph.facebook.com/197732046934266/picture?type=large",
    imageAlt: "Friendly Grocer Pyrmont 店家代表圖",
    badge: "最近推薦",
    kind: "便利補貨",
    walk: "步行約 3-5 分鐘",
    address: "Shop 3A / 261 Harris Street, Pyrmont NSW 2009",
    bestFor: "礦泉水、飲料、零食、早餐、簡單日用品",
    hours: "參考：多數日營業到晚間，出發前以 Google Maps 為準。",
    note: "最適合剛抵達、晚上臨時買水，或只想快速補一點點東西的家長。",
    destination: "Friendly Grocer Pyrmont, 261 Harris Street, Pyrmont NSW 2009",
    placeQuery: "Friendly Grocer Pyrmont 261 Harris Street Pyrmont NSW 2009",
  },
  {
    name: "Coles Pyrmont",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Coles_Warwick_entrance.jpg?width=1200",
    imageAlt: "Coles 超市入口",
    badge: "品項完整",
    kind: "連鎖超市",
    walk: "步行約 7-10 分鐘",
    address: "50-72 Union St & Edward St, Pyrmont NSW 2009",
    bestFor: "生鮮、水果、牛奶、熟食、早餐食材、較完整日用品",
    hours: "官方店頁顯示：每日約 7:00-23:00。",
    note: "如果要一次買齊幾天份早餐、牛奶、水果和簡單熟食，優先選這間。",
    destination: "Coles Pyrmont, 50-72 Union St & Edward St, Pyrmont NSW 2009",
    placeQuery: "Coles Pyrmont 50-72 Union St Edward St Pyrmont NSW 2009",
  },
  {
    name: "Woolworths Metro Pyrmont",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Roselea_Estate_shops_Woolworths.jpg?width=1200",
    imageAlt: "Woolworths 超市店面",
    badge: "晚間補貨",
    kind: "Metro 超市",
    walk: "步行約 8-12 分鐘",
    address: "63 Miller Street, Pyrmont NSW 2009",
    bestFor: "零食、飲料、麵包、熟食、簡易水果與日用品",
    hours: "參考：常見營業至晚間 23:00 左右，週末可能調整。",
    note: "品項比便利店多，適合晚一點還想補貨，或順路逛 Pyrmont 街區。",
    destination: "Woolworths Metro Pyrmont, 63 Miller Street, Pyrmont NSW 2009",
    placeQuery: "Woolworths Metro Pyrmont 63 Miller Street Pyrmont NSW 2009",
  },
  {
    name: "IGA Local Grocer Pyrmont + Liquor",
    image: "https://ausinds.com/wp-content/uploads/2025/01/iga-you-cant-beat-local-470-768x329.png",
    imageAlt: "IGA Local Grocer Pyrmont + Liquor 店家代表圖",
    badge: "熟食零食",
    kind: "在地超市",
    walk: "步行約 9-12 分鐘",
    address: "1-29 Bunn Street, Pyrmont NSW 2009",
    bestFor: "零食、飲料、簡易熟食、部分酒類與日常補貨",
    hours: "官方店頁顯示：平日約 6:30-22:00，週末約 7:00-22:00。",
    note: "離 Darling Harbour / Pyrmont 動線順，適合飯後回程順手買。",
    destination: "IGA Local Grocer Pyrmont + Liquor, 1-29 Bunn Street, Pyrmont NSW 2009",
    placeQuery: "IGA Local Grocer Pyrmont Liquor 1-29 Bunn Street Pyrmont NSW 2009",
  },
  {
    name: "Paddy's Markets Haymarket",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Haymarket_Market_City_entrance.JPG?width=1200",
    imageAlt: "Paddy's Markets Haymarket 的 Market City 入口",
    badge: "延伸採買",
    kind: "市場",
    walk: "步行約 18-22 分鐘",
    address: "Market City, Haymarket / 9-13 Hay Street, Haymarket NSW 2000",
    bestFor: "水果、平價小物、伴手禮、簡單逛街",
    hours: "參考：Haymarket 多為週三至週日 10:00-18:00。",
    note: "不是一般超市，但想買水果、逛市場或找便宜伴手禮時很好用。",
    destination: "Paddy's Markets Haymarket, 9-13 Hay Street, Haymarket NSW 2000",
    placeQuery: "Paddy's Markets Haymarket Sydney",
  },
  {
    name: "Broadway Shopping Centre",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Broad_Shopping_Centre%2C_Sydney%2C_Aug_2019.jpg?width=1200",
    imageAlt: "Broadway Shopping Centre 建築外觀",
    badge: "買齊日用品",
    kind: "大型商場",
    walk: "步行約 22-28 分鐘 / 短程車程",
    address: "1 Bay Street, Glebe NSW 2037",
    bestFor: "Coles、ALDI、Kmart、藥妝、服飾與餐飲",
    hours: "商場與各店營業時間不同，出發前查地圖或官網。",
    note: "若臨時需要衣物、藥妝、轉接頭、洗衣用品，這裡比單一超市更完整。",
    destination: "Broadway Shopping Centre, 1 Bay Street, Glebe NSW 2037",
    placeQuery: "Broadway Shopping Centre 1 Bay Street Glebe NSW 2037",
  },
];

const spots = [
  {
    name: "Pyrmont Bridge + Cockle Bay Walk",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pyrmont_Bridge_February_2014.jpg?width=1200",
    imageAlt: "Pyrmont Bridge 橫跨 Darling Harbour 的景色",
    badge: "最近散步",
    duration: "1-2 小時",
    access: "從飯店步行約 6-12 分鐘",
    cost: "免費",
    tags: ["walk", "free"],
    summary: "最容易掌控時間的港邊散步線。可從飯店走到 ICC、Pyrmont Bridge、Cockle Bay 一帶，看水岸、橋景與市區天際線。",
    tip: "適合只有短短一段空檔，或想在飯店附近輕鬆走走時使用。",
    destination: "Pyrmont Bridge Darling Harbour Sydney",
    placeQuery: "Pyrmont Bridge Darling Harbour Sydney",
    mode: "walking",
  },
  {
    name: "Chinese Garden of Friendship",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chinese_Garden_of_Friendship_%28looking_back_at_city%29.jpg?width=1200",
    imageAlt: "Chinese Garden of Friendship 園林與市區背景",
    badge: "安靜放空",
    duration: "1-1.5 小時",
    access: "步行約 12-16 分鐘",
    cost: "付費入園",
    tags: ["walk", "culture"],
    summary: "Darling Harbour 旁的中式庭園，節奏慢、照片好看，很適合家長安靜走走或坐一下。",
    tip: "時間不多時也很好安排，進出動線單純，逛完可直接回飯店。",
    destination: "Chinese Garden of Friendship Sydney",
    placeQuery: "Chinese Garden of Friendship Sydney",
    mode: "walking",
  },
  {
    name: "SEA LIFE / WILD LIFE Sydney",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Acuario_De_Sydney%2C_Australia_-_panoramio.jpg?width=1200",
    imageAlt: "SEA LIFE Sydney Aquarium 位於 Darling Harbour 的外觀",
    badge: "室內付費",
    duration: "1.5-2.5 小時",
    access: "步行約 12-15 分鐘",
    cost: "付費，建議先看線上票",
    tags: ["walk", "rain"],
    summary: "水族館與澳洲動物園都在 Darling Harbour，同區還有 Madame Tussauds，可依興趣選一個或買組合票。",
    tip: "雨天、太熱、或想穩定控制動線時很實用。",
    destination: "SEA LIFE Sydney Aquarium 1-5 Wheat Road Darling Harbour Sydney",
    placeQuery: "SEA LIFE Sydney Aquarium 1-5 Wheat Road Darling Harbour Sydney",
    mode: "walking",
  },
  {
    name: "Barangaroo Reserve + Wulugul Walk",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Barangaroo_waterfront%2C_May_2023_-_IMG_6066_%282%29.jpg?width=1200",
    imageAlt: "Barangaroo waterfront 水岸步道與港景",
    badge: "海港慢走",
    duration: "2-3 小時",
    access: "步行約 22-30 分鐘 / 可搭車縮短",
    cost: "免費",
    tags: ["walk", "free"],
    summary: "港灣、草地、砂岩步道和公共藝術連在一起，視野開闊，適合想散步但不想走傳統觀光路線的人。",
    tip: "午後或傍晚光線漂亮，適合慢慢走、拍照與休息。",
    destination: "Barangaroo Reserve Hickson Road Barangaroo NSW 2000",
    placeQuery: "Barangaroo Reserve Hickson Road Barangaroo NSW 2000",
    mode: "transit",
  },
  {
    name: "Art Gallery of New South Wales",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Art_Gallery_of_New_South_Wales%2C_2022%2C_09.jpg?width=1200",
    imageAlt: "Art Gallery of New South Wales 建築外觀",
    badge: "免費藝文",
    duration: "2-3 小時",
    access: "搭車約 15-25 分鐘 / 步行較久",
    cost: "一般展區多為免費，特展另計",
    tags: ["rain", "free", "culture"],
    summary: "兩棟館舍、澳洲與國際藝術收藏都很完整，適合想安靜看展、避暑或避雨的家長。",
    tip: "一般展區多為免費，若遇特展再視時間與興趣加購。",
    destination: "Art Gallery of New South Wales Art Gallery Road Sydney NSW 2000",
    placeQuery: "Art Gallery of New South Wales Art Gallery Road Sydney NSW 2000",
    mode: "transit",
  },
  {
    name: "Hyde Park Barracks",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/HydeParkBarracks.JPG?width=1200",
    imageAlt: "Hyde Park Barracks 歷史建築外觀",
    badge: "免費歷史",
    duration: "1.5-2 小時",
    access: "搭車約 15-25 分鐘",
    cost: "免費，建議先預約時段",
    tags: ["rain", "free", "culture"],
    summary: "世界遺產相關的殖民歷史建築，可用自助語音導覽理解早期雪梨與移民、囚犯歷史。",
    tip: "位在 Macquarie Street 一帶，內容完整但不需要安排太長時間。",
    destination: "Hyde Park Barracks Queens Square Macquarie Street Sydney NSW 2000",
    placeQuery: "Hyde Park Barracks Sydney",
    mode: "transit",
  },
  {
    name: "State Library of NSW + Mitchell Library",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mitchell_library.jpg?width=1200",
    imageAlt: "Mitchell Library 建築外觀",
    badge: "免費室內",
    duration: "1-2 小時",
    access: "搭車約 15-25 分鐘",
    cost: "免費",
    tags: ["rain", "free", "culture"],
    summary: "適合喜歡歷史建築、閱讀空間與展覽的家長。Mitchell Library 的老派閱讀室很有雪梨感。",
    tip: "雨天或想要安靜獨處時很適合，也能當作較低體力需求的備案。",
    destination: "State Library of New South Wales 1 Shakespeare Place Sydney NSW 2000",
    placeQuery: "State Library of New South Wales 1 Shakespeare Place Sydney NSW 2000",
    mode: "transit",
  },
  {
    name: "White Rabbit Gallery",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/White_Rabbit_gallery_December_2025.jpg?width=1200",
    imageAlt: "White Rabbit Gallery 建築外觀",
    badge: "小眾藝廊",
    duration: "1-1.5 小時",
    access: "搭車約 15-25 分鐘 / 近 Central",
    cost: "免費入場",
    tags: ["rain", "free", "culture"],
    summary: "Chippendale 的當代華人藝術藝廊，展覽尺度不大但辨識度高，很適合短時間安靜看展。",
    tip: "官方公告 2026/06/24 起有新展，週一、週二通常不開放，出發前請再查當日狀態。",
    destination: "White Rabbit Gallery 30 Balfour Street Chippendale NSW 2008",
    placeQuery: "White Rabbit Gallery 30 Balfour Street Chippendale NSW 2008",
    mode: "transit",
  },
  {
    name: "Paddington Reservoir Gardens",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Paddington_Reservoir_Gardens_2010.jpg?width=1200",
    imageAlt: "Paddington Reservoir Gardens 下沉式花園與磚拱",
    badge: "建築花園",
    duration: "2-3 小時",
    access: "搭車約 25-35 分鐘",
    cost: "免費",
    tags: ["walk", "free", "culture"],
    summary: "舊水庫改造的下沉式花園，磚拱、草地與保留結構很有特色，和市中心景點風格不同。",
    tip: "適合想拍建築感照片、又不想安排大型景點的人。",
    destination: "Paddington Reservoir Gardens 251-255 Oxford Street Paddington NSW 2021",
    placeQuery: "Paddington Reservoir Gardens 251-255 Oxford Street Paddington NSW 2021",
    mode: "transit",
  },
  {
    name: "Cockatoo Island / Wareamah",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/CockatooIslandPanorama.jpg?width=1200",
    imageAlt: "Cockatoo Island 與雪梨港全景",
    badge: "搭船小島",
    duration: "2-3 小時",
    access: "搭 ferry 前往，需預留船班時間",
    cost: "免費上島，導覽另計",
    tags: ["walk", "free", "culture"],
    summary: "雪梨港中的歷史島嶼，有工業遺構、舊監獄區與港灣視野，和既定行程中的市區景點不重複。",
    tip: "適合有完整 2.5-3 小時空檔時安排，出發前先查回程船班。",
    destination: "Cockatoo Island Sydney Harbour NSW",
    placeQuery: "Cockatoo Island Sydney Harbour NSW",
    mode: "transit",
  },
];

function directionsUrl(destination, mode = "walking") {
  const query = new URLSearchParams({
    api: "1",
    origin: hotelOrigin,
    destination,
    travelmode: mode,
  });
  return `https://www.google.com/maps/dir/?${query.toString()}`;
}

function placeUrl(queryText) {
  const query = new URLSearchParams({
    api: "1",
    query: queryText,
  });
  return `https://www.google.com/maps/search/?${query.toString()}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderGroceries() {
  const container = document.querySelector("#groceryCards");
  container.innerHTML = groceries
    .map(
      (item) => `
        <article class="card">
          <figure class="card-cover">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy" />
          </figure>
          <div class="card-body">
            <div class="card-kicker">
              <span class="pill">${escapeHtml(item.badge)}</span>
              <span class="pill alt">${escapeHtml(item.kind)}</span>
            </div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.note)}</p>
            <div class="card-meta">
              <span><i data-lucide="footprints" aria-hidden="true"></i>${escapeHtml(item.walk)}</span>
              <span><i data-lucide="map-pin" aria-hidden="true"></i>${escapeHtml(item.address)}</span>
              <span><i data-lucide="shopping-basket" aria-hidden="true"></i>${escapeHtml(item.bestFor)}</span>
              <span><i data-lucide="clock-3" aria-hidden="true"></i>${escapeHtml(item.hours)}</span>
            </div>
            <div class="card-actions">
              <a class="button primary" href="${directionsUrl(item.destination, "walking")}" target="_blank" rel="noreferrer">
                <i data-lucide="navigation" aria-hidden="true"></i>
                步行導航
              </a>
              <a class="button subtle" href="${placeUrl(item.placeQuery)}" target="_blank" rel="noreferrer">
                <i data-lucide="external-link" aria-hidden="true"></i>
                地點頁
              </a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function tagLabel(tag) {
  const labels = {
    walk: "散步",
    free: "免費優先",
    rain: "雨天",
    culture: "藝文歷史",
  };
  return labels[tag] || tag;
}

function tagClass(tag) {
  if (tag === "rain") return "alt";
  if (tag === "culture") return "gold";
  return "";
}

function renderSpots(filter = "all") {
  const container = document.querySelector("#spotCards");
  const filtered =
    filter === "all" ? spots : spots.filter((spot) => spot.tags.includes(filter));

  container.innerHTML = filtered
    .map(
      (spot) => `
        <article class="card spot-card">
          <figure class="card-cover">
            <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.imageAlt)}" loading="lazy" />
          </figure>
          <div class="card-body">
            <div class="card-kicker">
              <span class="pill">${escapeHtml(spot.badge)}</span>
              ${spot.tags
                .map(
                  (tag) =>
                    `<span class="pill ${tagClass(tag)}">${escapeHtml(tagLabel(tag))}</span>`,
                )
                .join("")}
            </div>
            <h3>${escapeHtml(spot.name)}</h3>
            <p>${escapeHtml(spot.summary)}</p>
            <div class="card-meta">
              <span><i data-lucide="timer" aria-hidden="true"></i>${escapeHtml(spot.duration)}</span>
              <span><i data-lucide="route" aria-hidden="true"></i>${escapeHtml(spot.access)}</span>
              <span><i data-lucide="wallet-cards" aria-hidden="true"></i>${escapeHtml(spot.cost)}</span>
              <span><i data-lucide="lightbulb" aria-hidden="true"></i>${escapeHtml(spot.tip)}</span>
            </div>
            <div class="card-actions">
              <a class="button primary" href="${directionsUrl(spot.destination, "walking")}" target="_blank" rel="noreferrer">
                <i data-lucide="navigation" aria-hidden="true"></i>
                步行導航
              </a>
              <a class="button subtle" href="${placeUrl(spot.placeQuery || spot.destination)}" target="_blank" rel="noreferrer">
                <i data-lucide="external-link" aria-hidden="true"></i>
                地點頁
              </a>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function bindFilters() {
  const buttons = Array.from(document.querySelectorAll(".filter-button"));
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      renderSpots(button.dataset.filter);
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  });
}

function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderGroceries();
  renderSpots();
  bindFilters();
  initIcons();
});
