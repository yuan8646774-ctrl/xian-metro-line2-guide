const stations = [
  {
    name: "草滩",
    tag: "local",
    attraction: "渭河城市运动公园、草滩生态休闲带",
    note: "北端新开通片区，以城市绿地和滨水休闲为主，适合抵达西安北部后轻松散步。",
    tip: "附近不是传统热门景区，适合短停或作为北部住宿点。",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "红会医院北区",
    tag: "local",
    attraction: "渭河生态景观、经开区北部休闲绿道",
    note: "以医院、居住区和产业区为主，周边可安排轻量城市漫步。",
    tip: "如以旅游为主，建议继续乘车至钟楼、永宁门或小寨。",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "西安北站",
    transfer: "4号线、14号线",
    tag: "transfer",
    attraction: "西安北站、机场与高铁中转",
    note: "西安高铁门户，可换乘14号线前往机场，也可换乘4号线去大明宫、大雁塔等景区。",
    tip: "旧名北客站；赶车请预留安检和站内步行时间。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Xi%27an_North_Railway_Station_%28South%29.jpg/1280px-Xi%27an_North_Railway_Station_%28South%29.jpg"
  },
  {
    name: "北苑",
    tag: "local",
    attraction: "城市运动公园北区、经开商业街区",
    note: "生活型站点，适合寻找餐饮、酒店或短途休闲。",
    tip: "前往大景点可南下至钟楼、永宁门、小寨。",
    img: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "凤城十路",
    old: "原运动公园",
    tag: "local",
    attraction: "西安城市运动公园、经开区城市景观",
    note: "靠近北城生活圈，周边以办公、商业和公园休闲为主。",
    tip: "适合亲子散步，不属于古迹密集站。",
    img: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "行政中心",
    transfer: "4号线",
    tag: "transfer",
    attraction: "西安市城市运动公园、北城商业区",
    note: "可换乘4号线；若去大明宫遗址、大雁塔方向，4号线更直接。",
    tip: "北城住宿旅客可从这里快速进城。",
    img: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "凤城五路",
    tag: "local",
    attraction: "未央路商圈、城市餐饮街区",
    note: "周边商业成熟，适合作为北城吃饭、购物和住宿补给点。",
    tip: "旅游看点偏城市生活，非古迹主站。",
    img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "青少年中心",
    old: "原市图书馆",
    transfer: "8号线",
    tag: "transfer",
    attraction: "西安图书馆、汉城湖方向中转",
    note: "新站名为青少年中心，仍可服务北城公共文化设施；换乘8号线可环线分流。",
    tip: "旧攻略常写市图书馆，本站即对应位置。",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "大明宫西",
    tag: "walk",
    attraction: "大明宫国家遗址公园",
    note: "距大明宫遗址西侧较近，是2号线前往大明宫片区的常用站点之一。",
    tip: "想更贴近大明宫核心入口，也可结合4号线大明宫站。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Daming_Palace_National_Heritage_Park_-_Hanyuan_Hall_01.jpg/1280px-Daming_Palace_National_Heritage_Park_-_Hanyuan_Hall_01.jpg"
  },
  {
    name: "龙首原",
    tag: "local",
    attraction: "龙首村生活街区、大明宫南缘",
    note: "处在老城北部，适合体验本地餐饮和居民生活，也可步行或骑行前往大明宫南侧。",
    tip: "到钟鼓楼继续南下更省心。",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "安远门",
    tag: "walk",
    attraction: "西安城墙北门、莲湖公园",
    note: "安远门即西安城墙北门，适合从北侧进入城墙周边游览。",
    tip: "看城墙经典城门照片，永宁门更集中；这里更安静。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/%E6%B0%B8%E5%AE%81%E9%97%A8_Yongning_Gate_%28Xi%27an%29_%286150248350%29.jpg/1280px-%E6%B0%B8%E5%AE%81%E9%97%A8_Yongning_Gate_%28Xi%27an%29_%286150248350%29.jpg"
  },
  {
    name: "北大街",
    transfer: "1号线",
    tag: "transfer",
    attraction: "回民街北口、钟鼓楼商圈北侧",
    note: "1号线换乘站，步行可进入老城核心区域，也可换乘去洒金桥、永兴坊等方向。",
    tip: "高峰期站内客流较大，注意同行人员集合点。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Bell_Tower_of_Xi%27an_at_night.jpg/1280px-Bell_Tower_of_Xi%27an_at_night.jpg"
  },
  {
    name: "钟楼",
    transfer: "6号线",
    tag: "walk",
    attraction: "钟楼、鼓楼、回民街",
    note: "西安中心地标站，钟楼、鼓楼、回民街和易俗社文化街区都在步行范围内。",
    tip: "夜景和小吃人流集中，建议错峰出站。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Bell_Tower_of_Xi%27an_at_night.jpg/1280px-Bell_Tower_of_Xi%27an_at_night.jpg"
  },
  {
    name: "永宁门",
    tag: "walk",
    attraction: "西安城墙南门、书院门",
    note: "永宁门是西安城墙最具代表性的城门之一，登城墙、看南门广场、逛书院门都很方便。",
    tip: "傍晚登城墙可兼顾日落和夜景。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/%E6%B0%B8%E5%AE%81%E9%97%A8_Yongning_Gate_%28Xi%27an%29_%286150248350%29.jpg/1280px-%E6%B0%B8%E5%AE%81%E9%97%A8_Yongning_Gate_%28Xi%27an%29_%286150248350%29.jpg"
  },
  {
    name: "南稍门",
    transfer: "5号线",
    tag: "walk",
    attraction: "小雁塔、西安博物院",
    note: "前往小雁塔和西安博物院很方便，是2号线文化游的高价值站点。",
    tip: "博物馆类场馆常需预约，请提前确认开放安排。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Small_Wild_Goose_Pagoda_1.jpg/1280px-Small_Wild_Goose_Pagoda_1.jpg"
  },
  {
    name: "体育场",
    tag: "walk",
    attraction: "陕西省体育场、碑林南部商圈",
    note: "适合看赛事、演出或进入南二环周边商圈；去陕西历史博物馆也可从这里换公交或骑行。",
    tip: "大型活动散场时客流会明显增加。",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "小寨",
    transfer: "3号线",
    tag: "walk",
    attraction: "陕西历史博物馆、大兴善寺、小寨商圈",
    note: "南城最重要的旅游和商业站之一，陕西历史博物馆、大兴善寺、赛格国际购物中心都在周边。",
    tip: "陕西历史博物馆预约紧张，旺季务必提前安排。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Shaanxi_History_Museum_2.JPG/1280px-Shaanxi_History_Museum_2.JPG"
  },
  {
    name: "八里村",
    old: "原纬一街",
    tag: "walk",
    attraction: "陕西历史博物馆南侧、大兴善寺片区",
    note: "新站名为八里村，距离小寨和雁塔路文化片区较近，可作为小寨站的分流选择。",
    tip: "旧地图和旧攻略常写纬一街。",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Daxingshan_Temple_%2848801430713%29.jpg"
  },
  {
    name: "电视塔",
    old: "原会展中心",
    transfer: "8号线",
    tag: "walk",
    attraction: "西安电视塔、陕西自然博物馆、曲江会展片区",
    note: "已由会展中心更名为电视塔；适合前往电视塔、自然博物馆和会展中心片区。",
    tip: "去大雁塔、大唐不夜城可换乘或打车接驳。",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Shaanxi_TV_Tower_1.jpg/1280px-Shaanxi_TV_Tower_1.jpg"
  },
  {
    name: "三爻",
    tag: "local",
    attraction: "三爻生活区、曲江南部接驳",
    note: "以居住和商业配套为主，可作为曲江南部、雁塔南路周边接驳站。",
    tip: "核心景区建议在电视塔、小寨或换乘4号线抵达。",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "凤栖原",
    tag: "local",
    attraction: "长安区城市生活、清凉山森林公园方向",
    note: "进入长安区后，周边更偏生活和高校片区，可接驳去清凉山森林公园方向。",
    tip: "适合住宿、餐饮补给，不是热门古迹站。",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "航天城",
    transfer: "15号线",
    tag: "local",
    attraction: "航天城城市展示、长安公园方向",
    note: "航天产业新城核心区，适合看现代城市片区；可向西接驳长安公园。",
    tip: "15号线一期已于2025年12月29日开通初期运营。",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "韦曲南",
    tag: "local",
    attraction: "长安老城、杜公祠方向",
    note: "长安区老城南部站点，可接驳杜公祠、长安文化街区等小众目的地。",
    tip: "前往秦岭山口需继续换乘地面交通。",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "何家营",
    tag: "local",
    attraction: "神禾原、常宁新区田园景观",
    note: "南延段站点，周边以高校、村镇和郊野景观为主，适合慢节奏近郊游。",
    tip: "游览前确认末班车时间，避免返程过晚。",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "常宁宫",
    tag: "walk",
    attraction: "常宁宫、神禾原风景区",
    note: "2号线南端站，周边有常宁宫和神禾原一带近郊景观，适合安排半日休闲。",
    tip: "南端站点返城距离较长，建议先查好返程班次。",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
  }
];

const tagText = {
  walk: "步行直达",
  transfer: "换乘推荐",
  local: "附近可游"
};

const routeList = document.querySelector("#routeList");
const stationGrid = document.querySelector("#stationGrid");
const searchInput = document.querySelector("#searchInput");
const filters = document.querySelectorAll(".filter");
let activeFilter = "all";

function renderRoute() {
  routeList.innerHTML = stations.map((station, index) => `
    <li>
      <small>${String(index + 1).padStart(2, "0")}</small>
      <strong>${station.name}</strong>
    </li>
  `).join("");
}

function renderStations() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = stations.filter((station) => {
    const haystack = `${station.name} ${station.old || ""} ${station.attraction} ${station.note}`.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesFilter = activeFilter === "all" || station.tag === activeFilter;
    return matchesQuery && matchesFilter;
  });

  stationGrid.innerHTML = visible.map((station, index) => `
    <article class="card" data-tag="${station.tag}">
      <img src="${station.img}" alt="${station.attraction}" loading="lazy" referrerpolicy="no-referrer">
      <div class="card-body">
        <div class="station-meta">
          <span>${String(stations.indexOf(station) + 1).padStart(2, "0")} / 25</span>
          ${station.transfer ? `<span>换乘：${station.transfer}</span>` : "<span>2号线</span>"}
        </div>
        <span class="badge ${station.tag}">${tagText[station.tag]}</span>
        <h3>${station.name}</h3>
        ${station.old ? `<div class="old-name">${station.old}</div>` : ""}
        <div class="attraction">${station.attraction}</div>
        <p>${station.note}</p>
        <div class="hint">${station.tip}</div>
      </div>
    </article>
  `).join("");

  if (!visible.length) {
    stationGrid.innerHTML = `<p class="empty">没有匹配结果，试试输入“钟楼”“城墙”“大明宫”或切换筛选。</p>`;
  }
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderStations();
  });
});

searchInput.addEventListener("input", renderStations);

renderRoute();
renderStations();
