// 由 npm run build:offline 生成。请修改 js 源文件与 data 数据。
const localScriptUrl = document.currentScript.src;
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __glob = (map) => (path) => {
    var fn = map[path];
    if (fn) return fn();
    throw new Error("Module not found in bundle: " + path);
  };
  var __esm = (fn, res) => function() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __export = (target, all2) => {
    for (var name2 in all2)
      __defProp(target, name2, { get: all2[name2], enumerable: !0 });
  };

  // <define:__GIFT_DATA__>
  var define_GIFT_DATA_default, init_define_GIFT_DATA = __esm({
    "<define:__GIFT_DATA__>"() {
      define_GIFT_DATA_default = { gifts: [{ id: "G001", name: "定制3D打印挂件／拼豆挂件", description: "可按喜欢的图案定制，挂在钥匙或书包上。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "100–200元", price_min: 100, price_max: 200, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "纪念日", "节日"], tags: ["DIY", "定制", "手作", "动漫"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第1项（G001）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E5%AE%9A%E5%88%B63D%E6%89%93%E5%8D%B0%E6%8C%82%E4%BB%B6%20%E6%8B%BC%E8%B1%86%E6%8C%82%E4%BB%B6", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "两种定制挂件合列；讨论是否以定制挂件作为同一推荐条目。" }, { id: "G002", name: "磁吸防水小音响", description: "连接手机就能播放音乐，部分款式支持磁吸和防水。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "50–300元", price_min: 50, price_max: 300, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "日常赠礼"], tags: ["音乐", "蓝牙", "数码", "便携"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第2项（G002）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E7%A3%81%E5%90%B8%E9%98%B2%E6%B0%B4%E8%93%9D%E7%89%99%E9%9F%B3%E7%AE%B1", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G013同属蓝牙音箱，需核对是否具有独立的内容定位；暂不合并。" }, { id: "G003", name: "拍立得", description: "拍完就能拿到照片，适合记录旅行和聚会。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "550–650元（相纸另购）", price_min: 550, price_max: 650, recipient: ["朋友", "恋人/伴侣"], occasion: ["生日", "毕业", "纪念日"], tags: ["摄影", "旅行"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第3项（G003）", image_kind: "未说明", source: "https://www.fujifilm.com.cn/cn/zh-hans/consumer/instax/cameras", source_kind: "官网或平台入口", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G004", name: "品牌卡通玩偶（迪士尼／Jellycat等）", description: "迪士尼、Jellycat等品牌的毛绒玩偶，适合喜欢卡通角色的人。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "迪士尼50–350元；Jellycat 200–350元", price_min: 50, price_max: 350, recipient: ["朋友", "恋人/伴侣"], occasion: ["生日", "节日", "纪念日"], tags: ["卡通", "玩偶", "IP周边"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第4项（G004）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BF%AA%E5%A3%AB%E5%B0%BC%20Jellycat%20%E6%AF%9B%E7%BB%92%E7%8E%A9%E5%81%B6", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G005", name: "手工礼物（尼泊尔本／手工皂／定制雕刻）", description: "尼泊尔本适合写字和做手账；手工皂、雕刻作品适合留念。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "50–300元", price_min: 50, price_max: 300, recipient: ["朋友", "同学"], occasion: ["生日", "毕业", "纪念日"], tags: ["手作", "手账", "文创", "定制"], custom: "部分款式", format: "图文", image: "内容收集与内容清单.docx / 第5项（G005）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E5%B0%BC%E6%B3%8A%E5%B0%94%E6%89%8B%E5%B7%A5%E6%9C%AC%20%E6%89%8B%E5%B7%A5%E7%9A%82%20%E5%AE%9A%E5%88%B6%E9%9B%95%E5%88%BB", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "混合手工本、手工皂、雕刻；暂归P03，需明确主体或拆分，手工皂应归P02。" }, { id: "G006", name: "实用型礼物（亚朵枕头／按摩仪／人体工学椅）", description: "枕头、按摩仪和人体工学椅，都是日常能用到的礼物。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "亚朵枕头250–450元；按摩仪250–600元；人体工学椅400–2000元", price_min: 250, price_max: 2e3, recipient: ["家人/亲戚", "朋友"], occasion: ["生日", "节日", "乔迁"], tags: ["居家生活", "办公", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第6项（G006）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E4%BA%9A%E6%9C%B5%E6%9E%95%E5%A4%B4%20%E6%8C%89%E6%91%A9%E4%BB%AA%20%E4%BA%BA%E4%BD%93%E5%B7%A5%E5%AD%A6%E6%A4%85", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "枕头、按摩仪和人体工学椅合列，价格跨度大；需明确条目粒度。" }, { id: "G007", name: "星巴克杯子", description: "有马克杯、随行杯等款式，适合日常喝水或咖啡。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–250元", price_min: 50, price_max: 250, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "入职"], tags: ["咖啡", "杯子", "品牌周边"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第7项（G007）", image_kind: "未说明", source: "https://www.jd.com/brand/61963ff1066a275f426c.html", source_kind: "品牌聚合页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G008", name: "香薰", description: "放在书桌或卧室，让房间多一点香味。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "20–100元", price_min: 20, price_max: 100, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "乔迁"], tags: ["香氛", "居家生活", "氛围感"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第8项（G008）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E6%97%A0%E7%81%AB%E9%A6%99%E8%96%B0%20%E8%97%A4%E6%9D%A1%E6%89%A9%E9%A6%99", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G009", name: "视频网站会员", description: "赠送视频平台会员，适合平时喜欢看剧、看电影的人。", parent: "数字权益", code: "D01", path: "数字权益 > 影音游戏", price_note: "10–250元（按会员时长）", price_min: 10, price_max: 250, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "日常赠礼"], tags: ["影视", "追剧", "数字礼物"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第9项（G009）", image_kind: "未说明", source: "视频平台官方网站／App内会员中心", source_kind: "应用内路径说明", update: "实时更新（计划）", source_check: "待补具体来源", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "来源仅为平台会员中心说明，尚无可定位的具体链接；需补充。" }, { id: "G010", name: "运动手表", description: "可记录运动数据，也能查看时间和消息提醒。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "650–1200元", price_min: 650, price_max: 1200, recipient: ["朋友", "恋人/伴侣"], occasion: ["生日", "毕业", "节日"], tags: ["运动", "智能设备", "跑步"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第10项（G010）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BF%90%E5%8A%A8%E6%99%BA%E8%83%BD%E6%89%8B%E8%A1%A8", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "智能穿戴暂归P01；运动用途保留在兴趣标签中，供卡片验证。" }, { id: "G011", name: "王者荣耀皮肤", description: "可赠送《王者荣耀》中的角色皮肤，适合经常玩这款游戏的朋友。", parent: "数字权益", code: "D01", path: "数字权益 > 影音游戏", price_note: "50–1000元（依皮肤类型）", price_min: 50, price_max: 1e3, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "纪念日"], tags: ["王者荣耀", "游戏皮肤", "手游"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第11项（G011）", image_kind: "未说明", source: "《王者荣耀》游戏App内商城", source_kind: "应用内路径说明", update: "实时更新（计划）", source_check: "待补具体来源", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "来源仅为游戏内商城说明；需记录具体权益及获取路径。" }, { id: "G012", name: "电动牙刷", description: "适合日常使用，可按刷牙模式、续航和刷头选择。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "100–200元", price_min: 100, price_max: 200, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["生日", "节日", "开学"], tags: ["个人护理", "清洁", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第12项（G012）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E7%94%B5%E5%8A%A8%E7%89%99%E5%88%B7", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G013", name: "便携式蓝牙音箱", description: "无线连接手机播放音乐，适合宿舍、野餐及日常放松。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "50–300元", price_min: 50, price_max: 300, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "节日", "乔迁"], tags: ["音乐", "数码", "便携"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第13项（G013）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%93%9D%E7%89%99%E9%9F%B3%E7%AE%B1", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G002可能重叠；保留独立编号，待内容负责人判断。" }, { id: "G014", name: "磁吸无线充电宝", description: "可贴合兼容手机进行无线充电，外出携带方便；购买前需确认机型兼容性。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "100–250元", price_min: 100, price_max: 250, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "开学", "旅行"], tags: ["数码", "实用", "出行"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第14项（G014）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E7%A3%81%E5%90%B8%E6%97%A0%E7%BA%BF%E5%85%85%E7%94%B5%E5%AE%9D", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G015", name: "桌面氛围灯／智能夜灯", description: "提供柔和的桌面照明，部分款式支持调光与定时。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–200元", price_min: 50, price_max: 200, recipient: ["同学", "朋友", "室友"], occasion: ["生日", "乔迁", "开学"], tags: ["桌面布置", "氛围感", "智能家居"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第15项（G015）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E6%A1%8C%E9%9D%A2%E6%B0%9B%E5%9B%B4%E7%81%AF", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "主用途为室内照明，暂归P02；智能功能作为属性。" }, { id: "G016", name: "迷你热敏照片打印机", description: "通过手机连接打印照片或便签，适合制作手账和纪念小卡。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "100–300元", price_min: 100, price_max: 300, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "纪念日", "毕业"], tags: ["摄影", "手账", "创意"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第16项（G016）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BF%B7%E4%BD%A0%E7%83%AD%E6%95%8F%E6%89%93%E5%8D%B0%E6%9C%BA", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "设备本身归P01；制作手账的用途作为兴趣标签。" }, { id: "G017", name: "无线蓝牙耳机", description: "适合通勤听歌、网课和运动时使用，选购时注意佩戴舒适度。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "100–400元", price_min: 100, price_max: 400, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["生日", "开学", "节日"], tags: ["音乐", "数码", "通勤"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第17项（G017）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E6%97%A0%E7%BA%BF%E8%93%9D%E7%89%99%E8%80%B3%E6%9C%BA", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G026同属蓝牙耳机，需明确普通与降噪内容差异。" }, { id: "G018", name: "多接口桌面充电站", description: "集中为手机、耳机等设备供电，帮助整理桌面线材。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "50–250元", price_min: 50, price_max: 250, recipient: ["同学", "朋友", "家人/亲戚"], occasion: ["生日", "乔迁", "开学"], tags: ["效率", "桌面布置", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第18项（G018）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E6%A1%8C%E9%9D%A2%E5%85%85%E7%94%B5%E7%AB%99", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G019", name: "不锈钢保温运动水杯", description: "适合日常补水和运动携带，保温保冷性能因型号而异。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–200元", price_min: 50, price_max: 200, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["生日", "开学", "节日"], tags: ["健身", "户外活动", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第19项（G019）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BF%90%E5%8A%A8%E4%BF%9D%E6%B8%A9%E6%B0%B4%E6%9D%AF", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "杯具暂统一归P02；运动用途作为标签，避免与G041重复建类。" }, { id: "G020", name: "轻量徒步双肩包", description: "用于短途徒步、骑行或周末出游，可收纳水杯与随身物品。", parent: "实物礼物", code: "P04", path: "实物礼物 > 运动户外", price_note: "100–350元", price_min: 100, price_max: 350, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "旅行", "节日"], tags: ["徒步", "旅行", "户外活动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第20项（G020）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BD%BB%E9%87%8F%E5%BE%92%E6%AD%A5%E8%83%8C%E5%8C%85", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G021", name: "运动弹力带套装", description: "可用于拉伸、力量辅助训练及居家锻炼，轻便易收纳。", parent: "实物礼物", code: "P04", path: "实物礼物 > 运动户外", price_note: "30–150元", price_min: 30, price_max: 150, recipient: ["同学", "朋友"], occasion: ["生日", "节日", "健身入门"], tags: ["健身", "瑜伽", "居家运动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第21项（G021）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E8%BF%90%E5%8A%A8%E5%BC%B9%E5%8A%9B%E5%B8%A6%E5%A5%97%E8%A3%85", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G022", name: "便携野餐垫", description: "可折叠收纳，适合公园野餐、露营和户外休闲。", parent: "实物礼物", code: "P04", path: "实物礼物 > 运动户外", price_note: "40–200元", price_min: 40, price_max: 200, recipient: ["朋友", "恋人/伴侣", "家人/亲戚"], occasion: ["生日", "旅行", "节日"], tags: ["露营", "野餐", "户外活动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第22项（G022）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E4%BE%BF%E6%90%BA%E9%87%8E%E9%A4%90%E5%9E%AB", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G023", name: "LED充电式露营灯", description: "为露营、夜间散步或停电应急提供辅助照明。", parent: "实物礼物", code: "P04", path: "实物礼物 > 运动户外", price_note: "50–250元", price_min: 50, price_max: 250, recipient: ["朋友", "家人/亲戚"], occasion: ["生日", "节日", "旅行"], tags: ["露营", "户外活动", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第23项（G023）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E5%85%85%E7%94%B5%E5%BC%8F%E9%9C%B2%E8%90%A5%E7%81%AF", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G024", name: "速干运动毛巾套装", description: "吸水快、易携带，适合健身房、游泳及旅行使用。", parent: "实物礼物", code: "P04", path: "实物礼物 > 运动户外", price_note: "30–100元", price_min: 30, price_max: 100, recipient: ["同学", "朋友"], occasion: ["生日", "开学", "节日"], tags: ["健身", "游泳", "旅行"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第24项（G024）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E9%80%9F%E5%B9%B2%E8%BF%90%E5%8A%A8%E6%AF%9B%E5%B7%BE", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G025", name: "墨水屏电子阅读器", description: "采用墨水屏显示的电子阅读设备，适合阅读电子书及通勤使用。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "800–1000元", price_min: 800, price_max: 1e3, recipient: ["朋友", "同学"], occasion: ["生日", "毕业", "节日"], tags: ["阅读", "学习", "数码"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第25项（G025）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100085745007.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "电子阅读器归P01；阅读兴趣不改变设备主类。" }, { id: "G026", name: "降噪蓝牙耳机", description: "具有降噪功能的蓝牙耳机，可用于听歌和网课；具体效果需按型号核验。", parent: "实物礼物", code: "P01", path: "实物礼物 > 数码科技", price_note: "150–250元", price_min: 150, price_max: 250, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "毕业", "节日"], tags: ["音乐", "数码", "学习"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第26项（G026）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/product/FdOWD8a5EzxK9MkJkXR8gw.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G017可能重叠；原Word明确图片为商品风格示意图。" }, { id: "G027", name: "护眼台灯", description: "用于桌面阅读和书写的台灯，可按亮度、色温与产品规格选择；具体性能待核验。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["生日", "开学", "乔迁"], tags: ["学习", "护眼", "居家生活"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第27项（G027）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100007918878.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G028", name: "乐高积木", description: "可以自己动手拼装，成品能摆在桌上做装饰，适合爱动手的人。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "150–250元", price_min: 150, price_max: 250, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "纪念日"], tags: ["积木", "拼装", "收藏"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第28项（G028）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100318937784.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G029", name: "聚会桌游（UNO／卡坦岛等）", description: "几个人一起玩的卡牌或桌面游戏，适合宿舍和朋友聚会。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "20–300元（按桌游类型）", price_min: 20, price_max: 300, recipient: ["朋友", "同学", "室友"], occasion: ["生日", "聚会", "节日"], tags: ["桌游", "聚会", "社交"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第29项（G029）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100097314672.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: null }, { id: "G030", name: "故宫文创礼盒（书签／胶带／折扇等）", description: "带有中国传统纹样的小文创，适合送给外国朋友或喜欢传统文化的人。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "老师/长辈"], occasion: ["节日", "毕业", "感谢"], tags: ["传统文化", "文创", "纪念"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第30项（G030）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100292636448.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "礼盒包含多种示例品，暂作为文创礼盒推荐条目。" }, { id: "G031", name: "经典名著／双语书籍套装", description: "精选中外文学或双语读物，适合想提高阅读和语言水平的人。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "老师/长辈"], occasion: ["生日", "毕业", "感谢"], tags: ["阅读", "文学", "语言学习"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第31项（G031）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/12227858.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G032", name: "羊毛围巾／手套套装", description: "天冷时实用的保暖小礼物，颜色和花纹可按对方喜好选择。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "150–250元", price_min: 150, price_max: 250, recipient: ["朋友", "家人/亲戚", "恋人/伴侣"], occasion: ["冬季", "节日", "生日", "感谢"], tags: ["穿搭", "保暖", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第32项（G032）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100220427677.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G033", name: "充电暖手宝", description: "冬天在教室和路上都能暖手，有的款式还能给手机应急充电。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "100–200元", price_min: 100, price_max: 200, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["冬季", "生日", "日常赠礼"], tags: ["保暖", "便携", "实用"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第33项（G033）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/10203238868383.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G034", name: "护手霜礼盒", description: "冬天手容易干，几支不同香味的护手霜放在一起，小巧又不贵。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "家人/亲戚"], occasion: ["生日", "节日", "感谢"], tags: ["护肤", "香氛", "个人护理"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第34项（G034）", image_kind: "示意图（原Word注明）", source: "https://item.jd.com/100291236542.html", source_kind: "商品详情链接", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G035", name: "展览／音乐会／话剧门票", description: "送一次一起看展或看演出的机会，比普通礼物更有回忆。", parent: "体验服务", code: "E01", path: "体验服务 > 展演写真", price_note: "100–800元（按场次）", price_min: 100, price_max: 800, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "纪念日", "节日"], tags: ["艺术", "演出", "线下体验"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第35项（G035）", image_kind: "示意图（原Word注明）", source: "https://www.damai.cn/", source_kind: "官网或平台入口", update: "按场次更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "多种展演门票合列；仍为体验服务，后续可按具体场次细化。  价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G036", name: "星空投影灯", description: "将星空投射在天花板或墙面上，在房间里营造浪漫、梦幻的氛围，让普通的夜晚也多一份仪式感。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "150–250元", price_min: 150, price_max: 250, recipient: ["恋人/伴侣", "朋友", "同学"], occasion: ["生日", "纪念日", "乔迁"], tags: ["星空", "氛围布置"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第36项（G036）", image_kind: "未说明", source: "https://c.tb.cn/h.jQuvJ81k0O0heDq?tk=ARP56euXSYD", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G037", name: "香薰蜡烛", description: "点燃后散发香气，配合柔和的烛光营造温馨氛围，为忙碌的日常增添一段放松的时光。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "30–50元", price_min: 30, price_max: 50, recipient: ["恋人/伴侣", "朋友", "同学", "同事"], occasion: ["生日", "节日"], tags: ["香氛", "居家生活"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第37项（G037）", image_kind: "未说明", source: "https://c.tb.cn/h.jQuzfDZfuKBbpZB?tk=qwiG6eu4Owp", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G038", name: "桌面绿植", description: "小巧的绿植可以点缀书桌或办公桌，为日常工作和学习的空间增添一抹绿色，也是一份能够长期陪伴的礼物。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "20–50元", price_min: 20, price_max: 50, recipient: ["朋友", "同学", "同事"], occasion: ["生日", "乔迁", "感谢"], tags: ["园艺", "植物"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第38项（G038）", image_kind: "未说明", source: "https://c.tb.cn/h.jPRsAsTkjRfnqSs?tk=nPvA6evOf7Z", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G039", name: "胶囊咖啡机", description: "无需复杂的冲泡步骤，在家就能方便地制作咖啡，让日常喝咖啡变得更轻松，也增添一点生活仪式感。", parent: "实物礼物", code: "P05", path: "实物礼物 > 美食饮品", price_note: "400–500元", price_min: 400, price_max: 500, recipient: ["恋人/伴侣", "家人/亲戚"], occasion: ["生日", "乔迁"], tags: ["咖啡", "居家生活"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第39项（G039）", image_kind: "未说明", source: "https://c.tb.cn/h.j9zGcZceDv9D5Em?tk=A6te6evpq6V", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "按咖啡制备用途归P05；不因带电而归入数码科技。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G040", name: "人体工学腰靠", description: "为久坐时的腰背提供支撑，适合经常伏案工作或学习的人，用一件日常实用品表达关心。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "100–200元", price_min: 100, price_max: 200, recipient: ["家人/亲戚", "朋友", "同学", "同事"], occasion: ["感谢", "乔迁"], tags: ["办公", "人体工学"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第40项（G040）", image_kind: "未说明", source: "https://c.tb.cn/h.jQEUkoBw1bpYG0a?tk=hhNZ6evII32", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G041", name: "保温杯", description: "在天气转凉时送上一只对方喜欢的颜色的保温杯，让对方在上课、工作或出行时随时能喝上热饮，是一份实用又温暖的心意。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "100–200元", price_min: 100, price_max: 200, recipient: ["朋友", "同学", "恋人/伴侣", "同事"], occasion: ["生日", "节日", "感谢"], tags: ["居家生活", "户外活动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第41项（G041）", image_kind: "未说明", source: "https://c.tb.cn/h.jP8Y7namykyV6qP?tk=md0Z6evuQR2", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G019同为杯具，但使用情境不同；需核对区分理由。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G042", name: "创意猫爬架", description: "为猫咪提供攀爬、玩耍和休息的空间，让养猫的收礼人和宠物一起享受这份礼物，也能为家中增添趣味。", parent: "实物礼物", code: "P02", path: "实物礼物 > 家居个护", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "乔迁"], tags: ["宠物", "养猫"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第42项（G042）", image_kind: "未说明", source: "https://c.tb.cn/h.jP8dfzwkjz6UEuc?tk=P3y36evxn37", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G043", name: "家乡特色茶叶", description: "茶叶是较为传统、得体的送礼选择，适合赠送给有饮茶习惯的长辈。挑选家乡或当地具有代表性的特色茶叶，既能让收礼人品尝不同地区的茶叶风味，也能表达尊重与心意。", parent: "实物礼物", code: "P05", path: "实物礼物 > 美食饮品", price_note: "200–300元", price_min: 200, price_max: 300, recipient: ["家人/亲戚", "老师/长辈"], occasion: ["节日", "感谢", "探望"], tags: ["品茶", "茶文化"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第43项（G043）", image_kind: "未说明", source: "https://c.tb.cn/h.jP8OftLdNZD5B2g?tk=Zxlw6eE6xIQ", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G044", name: "燕窝礼盒", description: "以燕窝为主要内容的食品礼盒，具体配料与规格以商品说明为准。", parent: "实物礼物", code: "P05", path: "实物礼物 > 美食饮品", price_note: "250–350元", price_min: 250, price_max: 350, recipient: ["家人/亲戚", "老师/长辈", "恋人/伴侣", "其他"], occasion: ["节日", "感谢", "探望"], tags: ["滋补食品", "养生"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第44项（G044）", image_kind: "未说明", source: "https://c.tb.cn/h.j9AlxXxHWTdGOy3?tk=Hhxv6eEjFEk", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "原文含滋补养颜表述，发布前需核验并避免无依据功效描述。 原对象含病人，规范为其他；不据此作医疗适用性判断。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G045", name: "酒心巧克力", description: "将巧克力的香甜与酒香结合，口味层次丰富，比普通巧克力多一份特别的味觉体验，适合送给喜欢这两种风味的成年人。", parent: "实物礼物", code: "P05", path: "实物礼物 > 美食饮品", price_note: "50–100元", price_min: 50, price_max: 100, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "纪念日", "节日"], tags: ["巧克力", "甜品"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第45项（G045）", image_kind: "未说明", source: "https://c.tb.cn/h.jQwZC10vN54DMEc?tk=lTMV6eEnSvM", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G046", name: "瑞幸200元礼品卡", description: "无需自己制作咖啡，收礼人可以根据当天的心情和口味自由选择饮品，让一份礼物融入日常的咖啡时光。", parent: "数字权益", code: "D02", path: "数字权益 > 消费礼卡", price_note: "200元（固定面额）", price_min: 200, price_max: 200, recipient: ["朋友", "同学", "同事"], occasion: ["生日", "感谢"], tags: ["咖啡", "饮品"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第46项（G046）", image_kind: "未说明", source: "https://search.jd.com/Search?keyword=%E7%91%9E%E5%B9%B8%E5%92%96%E5%95%A1%20200%E5%85%83%E7%A4%BC%E5%93%81%E5%8D%A1", source_kind: "搜索结果页", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "礼品卡是数字权益，咖啡是兴趣标签；需核验固定面额与兑换规则。 原表200元为固定面额，未独立确认实际售价及兑换规则。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G047", name: "抹茶主题零食组合", description: "将抹茶饼干、巧克力等不同抹茶口味的零食组合在一起，既可以自行挑选搭配，也可以购买现成的组合礼盒，送给喜欢抹茶口味的人，投其所好。", parent: "实物礼物", code: "P05", path: "实物礼物 > 美食饮品", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "节日"], tags: ["抹茶", "零食"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第47项（G047）", image_kind: "未说明", source: "https://c.tb.cn/h.jQw3GBu63RAYOLl?tk=3hJw6eEs4BW", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G048", name: "双人写真体验券", description: "包含造型、拍摄与精修照片，定格好友或情侣之间的美好瞬间。", parent: "体验服务", code: "E01", path: "体验服务 > 展演写真", price_note: "250–600元", price_min: 250, price_max: 600, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "毕业", "纪念日"], tags: ["写真", "摄影", "纪念", "体验活动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第48项（G048）", image_kind: "未说明", source: "http://dpurl.cn/08DFHtSz", source_kind: "短链接待解析", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G049", name: "陶艺DIY手作体验", description: "门店专人指导，亲手捏制杯子或小碗，烧制后可带走专属陶瓷成品。", parent: "体验服务", code: "E02", path: "体验服务 > 手作烘焙", price_note: "100–300元", price_min: 100, price_max: 300, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "节日", "约会"], tags: ["陶艺", "手作", "DIY", "线下体验"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第49项（G049）", image_kind: "未说明", source: "https://www.dianping.com/", source_kind: "官网或平台入口", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "体验产生的陶瓷成品不另建同一条目的实物主归类。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G050", name: "定制照片书（纪念相册）", description: "上传照片并搭配文字排版印刷成册，适合记录一段共同的回忆。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "10–250元", price_min: 10, price_max: 250, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["毕业", "生日", "纪念日"], tags: ["照片定制", "纪念", "相册", "文创"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第50项（G050）", image_kind: "未说明", source: "https://e.tb.cn/h.jO54y9EIjx2ptga?tk=be436V0r954", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G051", name: "油画体验课", description: "画室提供画材与教学，零基础也能完成一幅画作，可装框带回家。", parent: "体验服务", code: "E02", path: "体验服务 > 手作烘焙", price_note: "50–400元", price_min: 50, price_max: 400, recipient: ["朋友", "同学", "其他"], occasion: ["生日", "节日", "日常赠礼"], tags: ["绘画", "艺术", "解压", "手作体验"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第51项（G051）", image_kind: "未说明", source: "http://dpurl.cn/CzmjQs7z", source_kind: "短链接待解析", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "文艺爱好者是兴趣描述，对象暂规范为其他，保留原值供确认。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G052", name: "银饰DIY打银体验", description: "在工作室内亲手敲打、打磨戒指或手链，并刻上名字与日期留作纪念。", parent: "体验服务", code: "E02", path: "体验服务 > 手作烘焙", price_note: "100–400元", price_min: 100, price_max: 400, recipient: ["朋友", "恋人/伴侣"], occasion: ["纪念日", "生日", "成人礼"], tags: ["银饰", "打银", "手作", "刻字定制"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第52项（G052）", image_kind: "未说明", source: "http://dpurl.cn/wgRx4M0z", source_kind: "短链接待解析", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "购买的是到店制作体验，定制属性不改变E02主类。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G053", name: "香薰蜡烛DIY体验套餐", description: "自选香调、蜡材与装饰，亲手制作香薰蜡烛，成品可自留或摆放。", parent: "体验服务", code: "E02", path: "体验服务 > 手作烘焙", price_note: "150–250元", price_min: 150, price_max: 250, recipient: ["朋友", "同学"], occasion: ["生日", "节日", "约会"], tags: ["香氛", "DIY", "手作", "氛围感"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第53项（G053）", image_kind: "未说明", source: "http://dpurl.cn/Y7Bbqr0z", source_kind: "短链接待解析", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "与G037区分成品和制作体验。 闺蜜统一为朋友；下午茶约会统一为约会。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G054", name: "专属语音唱片定制", description: "录入语音与歌单做成可播放的装饰唱片，并印上照片与寄语。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "30–150元", price_min: 30, price_max: 150, recipient: ["朋友", "恋人/伴侣"], occasion: ["生日", "纪念日", "离别"], tags: ["声音纪念", "唱片", "定制", "音频"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第54项（G054）", image_kind: "未说明", source: "https://e.tb.cn/h.jO5NaYdEDxthiJ2?tk=nkD16VbZFQK", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "按纪念定制成品归P03；可播放功能不是主要送礼目的，需验证。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G055", name: "密室逃脱／剧本杀双人券", description: "兑换一次线下剧本杀或密室体验，一起沉浸式游玩并创造共同回忆。", parent: "体验服务", code: "E03", path: "体验服务 > 聚会娱乐", price_note: "100–500元", price_min: 100, price_max: 500, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "节日", "聚会"], tags: ["剧本杀", "密室逃脱", "线下娱乐", "体验活动"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第55项（G055）", image_kind: "未说明", source: "https://www.dianping.com/", source_kind: "官网或平台入口", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "两种线下活动合列；需补充具体门店或项目来源。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G056", name: "植物压花相框定制", description: "用干花与压花搭配照片设计制作立体植物相框，清新文艺，适合摆放。", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "10–300元", price_min: 10, price_max: 300, recipient: ["朋友", "同学", "其他"], occasion: ["生日", "毕业", "感谢"], tags: ["干花", "植物", "压花", "定制相框"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第56项（G056）", image_kind: "未说明", source: "https://e.tb.cn/h.jkWMjKc9ENFBRjN?tk=zEoE6VbW1ad", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "文艺爱好者是兴趣描述，对象暂规范为其他，保留原值供确认。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G057", name: "DIY蛋糕体验", description: "烘焙店提供食材与指导，亲手制作蛋糕或曲奇，成品可打包带走品尝。", parent: "体验服务", code: "E02", path: "体验服务 > 手作烘焙", price_note: "100–250元", price_min: 100, price_max: 250, recipient: ["朋友", "同学", "恋人/伴侣"], occasion: ["生日", "节日", "约会"], tags: ["烘焙", "甜品", "DIY", "美食体验"], custom: "是", format: "图文", image: "内容收集与内容清单.docx / 第57项（G057）", image_kind: "未说明", source: "http://dpurl.cn/vx869SQz", source_kind: "短链接待解析", update: "按预约情况更新", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "归E02制作体验；区别于P05可直接购买的食品。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G058", name: "写诗原创小日历", description: "不只是日历，页面上的裁切线保留了翻动与撕历的仪式感，给你365种珍惜日常的方式", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "20–100元", price_min: 20, price_max: 100, recipient: ["朋友", "恋人/伴侣", "家人/亲戚"], occasion: ["生日", "节日", "毕业"], tags: ["日历", "日常陪伴"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第58项（G058）", image_kind: "未说明", source: "https://e.tb.cn/h.jPogK77wVC4lL9T?tk=EbjL6VbH4lD", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }, { id: "G059", name: "数字生命潮玩·我吃一口系列搪胶毛绒盲盒", description: "作为毛绒玩具盲盒，其外观可爱、手感很好，质量优良，同时支持手机互动，趣味性与纪念意义并存", parent: "实物礼物", code: "P03", path: "实物礼物 > 文创娱乐", price_note: "50–150元", price_min: 50, price_max: 150, recipient: ["朋友", "同学", "家人/亲戚", "恋人/伴侣"], occasion: ["生日", "纪念日", "节日"], tags: ["日常陪伴", "电子宠护", "毛绒玩具"], custom: "未说明", format: "图文", image: "内容收集与内容清单.docx / 第59项（G059）", image_kind: "未说明", source: "https://v.douyin.com/UujKT_LDHd8/", source_kind: "短链接待解析", update: "实时更新（计划）", source_check: "未核验", image_check: "待核对文件", classification_status: "待共同确认", maintenance: "与分类词表及卡片同步维护", checked_date: null, note: "主要为毛绒潮玩，暂归P03；手机互动能力需核验。 价格与商品描述沿用任务一；标签为规范化建议，来源未访问核验。 图片已收录于内容收集与内容清单.docx，图片内容与来源仍待核对。" }], taxonomy: { recipient: ["朋友", "同学", "恋人/伴侣", "家人/亲戚", "老师/长辈", "同事", "室友", "其他"], occasion: ["乔迁", "健身入门", "入职", "冬季", "开学", "感谢", "成人礼", "探望", "旅行", "日常赠礼", "毕业", "生日", "离别", "约会", "纪念日", "聚会", "节日"], tags: ["DIY", "IP周边", "个人护理", "人体工学", "传统文化", "体验活动", "便携", "保暖", "健身", "养猫", "养生", "写真", "出行", "创意", "刻字定制", "剧本杀", "办公", "动漫", "卡通", "压花", "咖啡", "品牌周边", "品茶", "唱片", "园艺", "声音纪念", "学习", "定制", "定制相框", "实用", "宠物", "密室逃脱", "居家生活", "居家运动", "巧克力", "干花", "影视", "徒步", "户外活动", "手作", "手作体验", "手游", "手账", "打银", "护眼", "护肤", "抹茶", "拼装", "摄影", "收藏", "效率", "数字礼物", "数码", "文创", "文学", "旅行", "日历", "日常陪伴", "星空", "智能家居", "智能设备", "杯子", "桌游", "桌面布置", "植物", "毛绒玩具", "氛围布置", "氛围感", "清洁", "游戏皮肤", "游泳", "滋补食品", "演出", "烘焙", "照片定制", "王者荣耀", "玩偶", "瑜伽", "甜品", "电子宠护", "相册", "社交", "积木", "穿搭", "纪念", "线下体验", "线下娱乐", "绘画", "美食体验", "聚会", "艺术", "茶文化", "蓝牙", "解压", "语言学习", "跑步", "运动", "追剧", "通勤", "野餐", "银饰", "阅读", "陶艺", "零食", "露营", "音乐", "音频", "饮品", "香氛"], categories: [{ code: "D01", parent: "数字权益", name: "影音游戏" }, { code: "D02", parent: "数字权益", name: "消费礼卡" }, { code: "E01", parent: "体验服务", name: "展演写真" }, { code: "E02", parent: "体验服务", name: "手作烘焙" }, { code: "E03", parent: "体验服务", name: "聚会娱乐" }, { code: "P01", parent: "实物礼物", name: "数码科技" }, { code: "P02", parent: "实物礼物", name: "家居个护" }, { code: "P03", parent: "实物礼物", name: "文创娱乐" }, { code: "P04", parent: "实物礼物", name: "运动户外" }, { code: "P05", parent: "实物礼物", name: "美食饮品" }], budgets: [{ id: "0", min: 0, max: 50 }, { id: "50", min: 50, max: 100 }, { id: "100", min: 100, max: 200 }, { id: "200", min: 200, max: 500 }, { id: "500", min: 500, max: null }], custom: ["是", "否", "部分款式", "未说明"] }, "gift-extra": { G001: { imagePath: "assets/images/G001.webp", reason: "图案可以按对方的兴趣或共同回忆定制，体积小，能挂在钥匙或书包上，适合想送一份有个人特色、又方便日常使用的小礼物。", caution: "先确定具体是3D打印还是拼豆款，并核对尺寸、材质、颜色和挂扣结构；定制图案要清晰且有使用授权，制作周期也要留足。" }, G002: { imagePath: "assets/images/G002.webp", reason: "适合平时喜欢听音乐、需要在宿舍、桌面或短途出行时播放音乐的人；体积通常较小，日常使用场景比较灵活。", caution: "磁吸和防水并非所有款式都具备，购买前核对防水等级、磁吸方式、续航和接口；没有明确防水标识时不要按可浸水产品使用。" }, G003: { imagePath: "assets/images/G003.webp", reason: "拍摄后可以立即得到实体照片，适合喜欢记录旅行、聚会和日常瞬间的人，也能把共同经历变成可保存的纪念。", caution: "相机价格之外还要考虑相纸的持续开销；确认相机型号、相纸规格和耗材供应，并了解成像尺寸及闪光灯等功能是否符合使用习惯。" }, G004: { imagePath: "assets/images/G004.webp", reason: "如果对方喜欢某个动画、电影或玩偶形象，角色周边更容易体现兴趣匹配；毛绒玩偶也适合作为陪伴和桌面摆设。", caution: "先确认对方喜欢的具体角色、尺寸和款式，并核对品牌授权、做工、填充材质及清洁方式；不要只凭图片判断大小或真伪。" }, G005: { imagePath: "assets/images/G005.webp", reason: "手账本、手工皂或定制雕刻都带有手作属性，适合喜欢文具、手工或有纪念需求的人；选择具体品类后可以做得更贴合收礼人的兴趣。", caution: "这一条目包含不同商品，购买前必须先确定实际送的是手账本、手工皂还是雕刻品；分别核对纸张规格、香料成分或刻字内容，避免把不同商品的价格和图片混为一谈。" }, G006: { imagePath: "assets/images/G006.webp", reason: "枕头、按摩仪和人体工学椅都偏向日常实用，适合确实有相关使用需求、且愿意接受功能型礼物的家人或朋友。", caution: "该条目包含三种差异很大的商品，价格和使用需求不能直接比较；先确定具体品类，再核对尺寸、适配性、功能和售后。按摩产品不应被当作医疗设备，椅子和枕头也需要考虑个人体型与偏好。" }, G007: { imagePath: "assets/images/G007.webp", reason: "马克杯或随行杯能融入喝水、喝咖啡等日常习惯；如果对方喜欢咖啡或品牌周边，选择其偏好的系列和颜色会更有针对性。", caution: "先确认对方是否常用杯子，并核对容量、材质、杯盖密封性和清洗要求；不同系列的尺寸、保温能力及价格可能不同。" }, G008: { imagePath: "assets/images/G008.webp", reason: "香薰适合喜欢布置房间、营造放松氛围的人，体积和预算通常比较灵活，也适合作为乔迁或日常小礼物。", caution: "香味偏好差异很大，先确认对方是否接受香氛；留意香料成分、扩香方式和使用空间。对香味敏感、有宠物或幼儿的家庭，应谨慎选择并查看安全说明。" }, G009: { imagePath: "assets/images/G009.webp", reason: "适合经常使用对应视频平台、喜欢追剧或看电影的人；数字会员不占空间，使用门槛相对低。", caution: "先确认对方常用的平台、账号地区和现有会员状态，并核对会员时长、权益范围、自动续费及兑换方式；不要购买来路不明的共享账号。" }, G010: { imagePath: "assets/images/G010.webp", reason: "适合有跑步、健身或日常运动记录习惯的人，可以把运动数据、时间和消息提醒集中在腕上查看。", caution: "先确认手机系统兼容、腕围佩戴感、续航和所需运动功能；不同型号的防水能力与数据准确度不同，运动记录不能替代医疗检测。" }, G011: { imagePath: "assets/images/G011.webp", reason: "如果对方长期玩《王者荣耀》并明确喜欢某个英雄或皮肤，游戏内赠礼比泛泛选择周边更贴合其兴趣。", caution: "确认对方所在游戏区服、账号和皮肤是否支持赠送，并核对赠送条件、活动期限及实际价格；不要把账号密码交给第三方代充。" }, G012: { imagePath: "assets/images/G012.webp", reason: "电动牙刷属于高频日用品，适合已经习惯使用电动牙刷、或明确想尝试的人；刷牙模式和续航可以按实际需求选择。", caution: "确认对方是否愿意使用电动牙刷，并核对刷头型号、替换成本、充电方式和售后；刷头属于个人卫生用品，不宜与他人共用。" }, G013: { imagePath: "assets/images/G013.webp", reason: "适合喜欢音乐、宿舍休闲或户外小聚的人，便携音箱能让手机播放从个人聆听变成多人共享。", caution: "与磁吸防水小音响的定位可能接近，选购时应比较体积、音量、续航和连接方式；不要默认具备防水或磁吸功能，需以具体型号参数为准。" }, G014: { imagePath: "assets/images/G014.webp", reason: "适合经常外出、手机电量消耗较快的人；磁吸式设计在兼容设备上可以减少插拔线材的麻烦。", caution: "重点核对手机是否支持相应磁吸或无线充电协议、手机壳是否影响吸附，以及容量、输出功率、发热和重量；不兼容的机型可能无法实现预期体验。" }, G015: { imagePath: "assets/images/G015.webp", reason: "适合喜欢布置书桌、卧室或宿舍环境的人，柔和照明和氛围效果能改善空间观感；部分款式还提供调光或定时功能。", caution: "先区分氛围灯与真正用于阅读的台灯；核对亮度、色温、供电方式和智能家居兼容性。若作夜灯使用，应确认最低亮度和操作指示灯是否会影响睡眠。" }, G016: { imagePath: "assets/images/G016.webp", reason: "适合喜欢拍照、做手账或制作纪念卡片的人，可以把手机里的照片和文字转成小尺寸实体素材。", caution: "热敏打印通常不等于彩色照片打印，先确认打印效果、纸张规格、耗材价格和手机App兼容性；热敏纸可能受高温、光照影响而褪色。" }, G017: { imagePath: "assets/images/G017.webp", reason: "适合通勤、上课、网课或日常听音乐的人，使用场景较广，作为数码礼物也比较容易融入日常。", caution: "耳机佩戴舒适度因人而异，尽量确认耳塞尺寸、重量、续航、连接设备和退换政策；不要默认普通款具备主动降噪功能。" }, G018: { imagePath: "assets/images/G018.webp", reason: "适合桌面上有多台电子设备、经常需要充电的人，可以集中整理线材，让桌面更整洁。", caution: "核对接口种类、各接口输出功率和多设备同时充电时的总功率，并确认是否需要另配充电器或线材；不要仅凭接口数量判断充电速度。" }, G019: { imagePath: "assets/images/G019.webp", reason: "适合健身、上课、通勤或户外活动时随身补水的人；运动水杯强调便携，日常使用频率通常较高。", caution: "确认容量、杯口大小、密封性和清洗难度；保温保冷效果取决于具体结构和材质，不要仅凭“不锈钢”字样判断性能。" }, G020: { imagePath: "assets/images/G020.webp", reason: "适合喜欢徒步、骑行或周末短途出游的人，可以集中收纳水杯、衣物和随身用品。", caution: "先按出行时长确认容量、背负舒适度、肩带和背部支撑；核对防泼水能力、收纳分区及是否适合对方身高体型，避免买得过大或过重。" }, G021: { imagePath: "assets/images/G021.webp", reason: "适合有居家健身、瑜伽或拉伸习惯的人，弹力带轻便易收纳，可以辅助多种训练动作。", caution: "核对阻力等级、长度、材质和是否含乳胶；初次使用应确认动作方法及固定点是否牢靠，避免过度拉伸或突然回弹。" }, G022: { imagePath: "assets/images/G022.webp", reason: "适合喜欢野餐、露营或公园休闲的人，可折叠收纳，适合多人共享户外时光。", caution: "先确认展开尺寸是否够用、折叠后的重量和收纳方式，并查看底层是否防潮、是否容易清洁；不要把普通野餐垫当作专业防水地垫。" }, G023: { imagePath: "assets/images/G023.webp", reason: "适合露营、夜间户外活动或需要备用照明的人，充电式设计减少了频繁更换电池的麻烦。", caution: "核对亮度档位、续航、充电接口、电池容量和防水等级；实际续航会随亮度变化，不能只看宣传中的最长时长。" }, G024: { imagePath: "assets/images/G024.webp", reason: "适合健身、游泳或旅行时携带，速干材质和套装形式方便收纳，也适合作为预算较低的实用礼物。", caution: "确认毛巾尺寸、材质、吸水性和套装件数；部分速干面料手感与普通棉毛巾不同，先考虑对方是否介意。" }, G025: { imagePath: "assets/images/G025.webp", reason: "适合阅读量较大、经常通勤或希望减少纸质书携带负担的人；墨水屏阅读体验更接近纸面阅读。", caution: "价格相对较高，购买前核对屏幕尺寸、存储空间、支持格式、书城资源和文件传输方式；不同品牌的内容生态可能存在限制。" }, G026: { imagePath: "assets/images/G026.webp", reason: "适合经常在通勤、学习或嘈杂环境中听音乐的人，降噪功能可以帮助降低部分持续环境噪声。", caution: "主动降噪效果因型号、佩戴密封性和噪声类型而异，不代表完全隔绝外界声音；核对设备兼容、耳塞尺寸、续航和通透模式，过马路时注意环境声。" }, G027: { imagePath: "assets/images/G027.webp", reason: "适合经常在书桌阅读、写字或学习的人，台灯可以提供比环境照明更集中的桌面光线。", caution: "不要仅凭“护眼”宣传判断效果；核对照度、均匀度、色温、显色性及相关检测信息，并确认灯臂高度、照射范围和调节方式符合桌面需求。" }, G028: { imagePath: "assets/images/G028.webp", reason: "适合喜欢动手拼装、收藏或把成品作为桌面摆设的人；拼搭过程本身也能成为休闲活动。", caution: "确认主题是否符合对方兴趣、年龄建议、零件数量和成品尺寸；小零件不适合低龄儿童，价格也会随系列和授权主题差异较大。" }, G029: { imagePath: "assets/images/G029.webp", reason: "适合有固定朋友或室友聚会场景的人，桌游能提供共同参与的活动，比单纯赠送物品更强调互动。", caution: "先确认人数、语言版本、游戏时长和规则复杂度；不同桌游对人数要求不同，双人或小人数场景未必适用。" }, G030: { imagePath: "assets/images/G030.webp", reason: "适合喜欢中国传统文化、博物馆文创或具有纪念意义小物的人；礼盒组合比单件文创更有整体感。", caution: "确认礼盒实际包含哪些物品、尺寸和材质，并核对是否为正规授权商品；展示图片可能只是组合示意，不要默认所有配件都包含。" }, G031: { imagePath: "assets/images/G031.webp", reason: "适合有明确阅读兴趣、语言学习需求或喜欢收藏书籍的人；经典作品和双语版本可以兼顾阅读与学习。", caution: "先确认书目、语言版本、译者或出版社、阅读难度及对方是否已经拥有；不要只因“经典”或“双语”标签就默认适合所有读者。" }, G032: { imagePath: "assets/images/G032.webp", reason: "适合冬季需要围巾或手套、且重视穿搭搭配的人；成套选择更容易形成协调的日常配饰。", caution: "确认围巾长度、手套尺码、材质成分和洗护方式；羊毛或混纺面料的触感、保暖性和价格差异较大，敏感肌应先确认材质。" }, G033: { imagePath: "assets/images/G033.webp", reason: "适合冬季通勤、上课或户外活动时容易手冷的人，便携暖手宝能提供即时的暖手体验。", caution: "核对电池容量、温度档位、过热保护和充电方式，并查看产品安全信息；使用时避免长时间贴肤或覆盖充电，不要购买来源不明的电池产品。" }, G034: { imagePath: "assets/images/G034.webp", reason: "适合平时会使用护手霜、喜欢尝试不同香味的人；礼盒形式便于分装携带，也适合作为节日或感谢礼物。", caution: "护肤品存在个人偏好和成分差异，先确认香味接受度、成分、保质期和规格；对方有明确过敏史或敏感肌时，不要盲目选择香味浓的组合。" }, G035: { imagePath: "assets/images/G035.webp", reason: "适合愿意一起看展、听音乐会或看话剧的人；共同参与一场活动，能留下比普通物品更具体的回忆。", caution: "购买前确认具体场次、日期、城市、座位和入场规则，并核实退改及转赠政策；不要在无法确认对方时间时直接购买不可退票。" }, G036: { imagePath: "assets/images/G036.webp", reason: "适合喜欢星空、氛围布置或卧室装饰的人，可以把普通房间变成更有主题感的休息空间。", caution: "核对投影清晰度、亮度、旋转方式、噪声和供电方式；墙面或天花板颜色、房间亮度会影响效果，不能只依赖商品宣传图。" }, G037: { imagePath: "assets/images/G037.webp", reason: "适合喜欢香氛、柔和烛光和居家仪式感的人，适合小空间氛围布置或作为搭配礼物。", caution: "确认香味是否合适、蜡材和燃烧时长，并注意通风及明火安全；有宠物、幼儿或对香味敏感的人需谨慎，点燃后不可无人看管。" }, G038: { imagePath: "assets/images/G038.webp", reason: "适合喜欢植物、愿意照料绿植的人，小型盆栽能为书桌或办公空间增加自然感。", caution: "先确认摆放位置的光照、通风和养护条件，并核对植物品种及对宠物是否安全；如果对方经常出差或不方便照料，可能不适合送活体植物。" }, G039: { imagePath: "assets/images/G039.webp", reason: "适合平时喝咖啡、希望在家快速制作咖啡的人，胶囊式操作相对简单，也能增加日常生活的仪式感。", caution: "购买前核对机器适配的胶囊规格、胶囊单价和持续耗材成本，并确认清洁方式、台面空间和电源条件；不同品牌胶囊未必通用。" }, G040: { imagePath: "assets/images/G040.webp", reason: "适合长时间伏案学习或办公、且有腰靠使用需求的人；属于能融入日常座椅的实用型礼物。", caution: "先确认椅背尺寸、腰靠形状、固定方式和软硬度是否适配；支撑感因人而异，不应宣传为治疗腰背疾病的产品。" }, G041: { imagePath: "assets/images/G041.webp", reason: "适合上课、工作或出行时习惯带热饮的人；选择对方喜欢的颜色和容量，能让日常使用更有心意。", caution: "核对容量、密封性、保温时长、杯口和清洗方式；与运动水杯不同，重点应放在日常携带和饮用习惯，避免买到对方已有的相似款。" }, G042: { imagePath: "assets/images/G042.webp", reason: "如果收礼人养猫，猫爬架能为猫咪提供攀爬、休息和玩耍空间，也能丰富宠物的居家环境。", caution: "只适合确实养猫且家中有摆放空间的人；确认猫咪体型、产品尺寸、底座稳定性、承重和安装方式，并检查材料是否容易清洁。" }, G043: { imagePath: "assets/images/G043.webp", reason: "适合有饮茶习惯、愿意尝试不同产地风味的家人或长辈；选择家乡或当地特色茶叶，也能带出地域和文化意义。", caution: "先了解对方喜欢的茶类、浓淡和饮用习惯，并核对产地、等级、净含量、生产日期和储存方式；没有饮茶习惯的人未必会常用。" }, G044: { imagePath: "assets/images/G044.webp", reason: "礼盒形式比较正式，适合在节日或探望时表达心意；如果对方本来就喜欢相关食品，可以作为食品类礼物考虑。", caution: "核对配料表、实际成分、净含量、保质期、储存条件和正规来源，并留意过敏原及糖分；不要将燕窝宣传为具有确定的治疗、养颜或滋补功效。" }, G045: { imagePath: "assets/images/G045.webp", reason: "适合明确喜欢巧克力和酒香风味的成年人，口味比普通巧克力更有辨识度，适合生日或纪念日等场合。", caution: "先核对是否含酒精及具体含量、配料和过敏原；不适合未成年人、孕期人群或主动避免酒精的人，也要确认对方是否喜欢酒心口味。" }, G046: { imagePath: "assets/images/G046.webp", reason: "固定面额礼品卡让收礼人自行选择饮品，适合经常购买咖啡、且使用门店或平台覆盖范围合适的人。", caution: "确认卡券面额、实际售价、有效期、适用门店、兑换方式和是否可叠加优惠；对方不喝咖啡或所在地区无法使用时，不建议选择。" }, G047: { imagePath: "assets/images/G047.webp", reason: "适合喜欢抹茶风味、愿意尝试不同零食的人；组合装能一次体验多种口味，也方便分享。", caution: "先确认对方是否喜欢抹茶，并查看实际商品清单、配料、糖分、咖啡因及过敏原；组合内容和数量可能因商家而不同，注意保质期。" }, G048: { imagePath: "assets/images/G048.webp", reason: "适合愿意拍照、希望和朋友或伴侣留下共同纪念的人；造型、拍摄和精修通常能形成一套完整体验。", caution: "先确认拍摄城市、门店、预约时间、服装造型、精修张数、底片交付和额外收费；如果对方不喜欢面对镜头或时间难协调，不宜勉强安排。" }, G049: { imagePath: "assets/images/G049.webp", reason: "适合喜欢手作、陶艺或希望一起体验新活动的人；从制作到烧制成品的过程具有参与感，完成后还能留下亲手制作的作品。", caution: "核对门店地址、预约规则、体验时长、材料费用、烧制周期及成品领取或邮寄方式；衣物可能沾染泥料，需确认是否包含额外服务费。" }, G050: { imagePath: "assets/images/G050.webp", reason: "可以把照片和文字整理成一本实体相册，适合记录旅行、毕业、生日或共同经历，纪念意义比较明确。", caution: "定制前确认照片分辨率、排版校样、页数、纸张、成品尺寸和制作周期；注意照片中他人的隐私授权，参考价格会随款式和页数变化。" }, G051: { imagePath: "assets/images/G051.webp", reason: "适合喜欢绘画或想尝试艺术体验的人；画室提供画材和指导，零基础也能完成作品，成品可以留作纪念。", caution: "先确认课程地点、时长、是否需要预约，以及画材、装框和成品带走是否包含在价格内；不同课程主题和教学方式差异较大。" }, G052: { imagePath: "assets/images/G052.webp", reason: "适合喜欢银饰、手作或纪念日定制的人，可以亲自参与敲打、打磨和刻字，成品具有个人参与感。", caution: "确认体验价格是否包含银料、工费、刻字和成品重量，并核对金属材质及成色说明；对金属敏感的人应先确认具体合金成分。" }, G053: { imagePath: "assets/images/G053.webp", reason: "适合喜欢香氛和手作体验的人，可以自行选择香调、装饰和外观，制作过程本身也适合作为共同活动。", caution: "确认课程时长、门店、材料是否全包、成品凝固或领取时间；香味选择需考虑对方偏好和敏感情况，避免只按宣传图片判断成品大小。" }, G054: { imagePath: "assets/images/G054.webp", reason: "把语音、歌单、照片和寄语组合成专属纪念物，适合重视共同回忆、喜欢音乐或声音纪念的朋友和伴侣。", caution: "先确认成品是真正可播放的唱片还是装饰品、播放设备是否另需购买、音频时长和音质限制；录入他人声音或音乐前应取得同意，并留足制作时间。" }, G055: { imagePath: "assets/images/G055.webp", reason: "适合喜欢密室、剧本杀或沉浸式互动的朋友，可以一起完成任务和体验剧情，适合生日或聚会。", caution: "确认具体门店、主题内容、恐怖程度、难度、年龄要求、有效期和预约规则；部分项目有最低人数要求，双人券不代表所有场次都能两人参加。" }, G056: { imagePath: "assets/images/G056.webp", reason: "将干花、压花和照片结合，兼具装饰与纪念意义，适合喜欢植物、文艺风格或个性化家居摆设的人。", caution: "确认相框尺寸、花材是否天然、照片排版、定制范围和包装运输方式；天然花材的颜色和形态可能存在差异，长期日晒也可能影响观感。" }, G057: { imagePath: "assets/images/G057.webp", reason: "适合喜欢烘焙、甜品或希望一起动手的人；亲手制作蛋糕或曲奇，完成后还能分享成品。", caution: "先确认门店、预约时间、体验时长、成品尺寸、包装和是否有额外费用；提前询问食材及过敏原，不适合无法到店或不方便食用甜品的人。" }, G058: { imagePath: "assets/images/G058.webp", reason: "把诗句和日历结合，适合喜欢文学、文创或日常小仪式的人；每天翻阅都能获得一点轻量的陪伴感。", caution: "确认日历对应年份、起始月份、尺寸、语言和诗歌风格；日历具有明显时效性，避免购买即将过期或年份不匹配的版本。" }, G059: { imagePath: "assets/images/G059.webp", reason: "适合喜欢毛绒潮玩、角色收藏或互动玩具的人，外观和互动设定能增加日常陪伴感。", caution: "盲盒款式通常具有随机性，可能重复；购买前确认具体系列、手机互动所需App及设备兼容性、供电方式和安全信息，不要为了追隐藏款超出预算。" } } };
    }
  });

  // js/routes.js
  function url(page, params2 = {}) {
    if (!Object.hasOwn(pages, page)) throw new Error("未知页面");
    let q = new URLSearchParams();
    for (let [k, v] of Object.entries(params2)) for (let x of Array.isArray(v) ? v : [v]) x != null && x !== "" && q.append(k, String(x));
    return pages[page] + (q.size ? "?" + q : "");
  }
  function safeReturn(value, fallback = "browse.html") {
    return typeof value != "string" || !Object.values(pages).includes(value.split("?")[0]) || value.includes("#") ? fallback : value;
  }
  var pages, params, init_routes = __esm({
    "js/routes.js"() {
      init_define_GIFT_DATA();
      pages = Object.freeze({ home: "index.html", browse: "browse.html", detail: "detail.html", search: "search.html", feedback: "feedback.html", inspiration: "inspiration.html", submit: "submit.html", wishlist: "wishlist.html", compare: "compare.html" });
      params = () => new URLSearchParams(location.search);
    }
  });

  // js/common.js
  function showToast(message) {
    document.querySelector(".toast")?.remove();
    let el = document.createElement("div");
    el.className = "toast", el.role = "status", el.textContent = message, document.body.append(el), setTimeout(() => el.remove(), 2600);
  }
  function initShell() {
    let active = document.body.dataset.nav, page = document.body.dataset.page, header = $("#site-header");
    header.className = "site-header", header.innerHTML = '<div class="container header-inner"><a class="brand" href="index.html" aria-label="礼想集首页"><span class="brand-mark" aria-hidden="true"><svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></span><span class="brand-word">礼想集<small>GIFT COLLECTION</small></span></a><nav class="nav" aria-label="全站导航">' + navItems.map(([p, t, icon]) => '<a href="' + url(p) + '" ' + (p === active ? 'class="active" aria-current="' + (p === page ? "page" : "location") + '"' : "") + ">" + icon + "<span>" + t + "</span></a>").join("") + "</nav></div>";
    let footer = $("#site-footer");
    footer.className = "site-footer", footer.innerHTML = '<div class="container footer-inner"><span><strong>礼想集</strong> · 发现灵感，分享送礼想法 · © 2026 礼想集</span><a href="#top">返回顶部 ↑</a></div>';
  }
  function priceRange(g) {
    let { price_min: low, price_max: high } = g;
    return !Number.isFinite(low) || !Number.isFinite(high) ? g.price_note || "暂无参考价格" : (low === high ? String(low) : low + "–" + high) + " 元";
  }
  function renderGiftCard(g, { returnTo, budgetNote = "", matchNote: matchNote2 = "" } = {}) {
    let href = esc(url("detail", { id: g.id, from: returnTo })), pic = typeof g.imagePath == "string" && /^assets\/images\/[\w.-]+$/.test(g.imagePath) ? '<img src="' + esc(g.imagePath) + '" alt="' + esc(g.name) + '" loading="lazy" decoding="async">' : "<span>暂无图片</span>", tags = [...g.tags ?? []];
    return tags.includes("实用") && (tags.splice(tags.indexOf("实用"), 1), tags.unshift("实用")), '<article class="gift-card"><a class="gift-image" href="' + href + '">' + pic + '</a><div class="gift-body"><h3><a href="' + href + '">' + esc(g.name) + '</a></h3><div class="price">' + esc(priceRange(g)) + (budgetNote ? '<small class="budget-note">' + esc(budgetNote) + "</small>" : "") + '</div><div class="tags">' + tags.slice(0, 4).map((t) => '<span class="' + (t === "实用" ? "tag tag-practical" : "tag") + '">' + esc(t) + "</span>").join("") + "</div><p>" + esc(g.reason || g.description) + "</p>" + (matchNote2 ? '<div class="gift-match-note"><strong>符合条件</strong><span>' + esc(matchNote2) + "</span></div>" : "") + '<div class="gift-card-actions"><a class="btn btn-secondary" href="' + href + '">查看详情</a><button type="button" class="btn btn-primary" data-add-gift="' + esc(g.id) + '">加入候选</button></div></div></article>';
  }
  var $, esc, navItems, init_common = __esm({
    "js/common.js"() {
      init_define_GIFT_DATA();
      init_routes();
      $ = (s, base = document) => base.querySelector(s), esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
      navItems = [["home", "首页", '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></svg>'], ["browse", "挑礼物", '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg>'], ["inspiration", "投稿灵感", '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0l-1 1H9z"/></svg>'], ["wishlist", "候选清单", '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/><path d="M9 9h6M9 12h6"/></svg>']];
    }
  });

  // js/data.js
  function all() {
    return cache ?? (cache = Promise.all([load("gifts"), load("taxonomy"), load("gift-extra")]).catch((e) => {
      throw cache = void 0, e;
    }));
  }
  async function getGifts() {
    let [g, , x] = await all();
    return structuredClone(g.map((item) => ({ ...item, imagePath: x[item.id]?.imagePath ?? null, reason: x[item.id]?.reason ?? null, caution: x[item.id]?.caution ?? null })));
  }
  async function getTaxonomy() {
    let [, t] = await all();
    return structuredClone(t);
  }
  async function getGiftById(id) {
    return (await getGifts()).find((g) => g.id === id) ?? null;
  }
  async function getGiftView(id) {
    return getGiftById(id);
  }
  function budgetMatches(g, min, max = null) {
    return typeof g.price_min == "number" && typeof g.price_max == "number" && g.price_max >= min && (max === null || g.price_min < max);
  }
  var load, cache, init_data = __esm({
    "js/data.js"() {
      init_define_GIFT_DATA();
      load = typeof define_GIFT_DATA_default < "u" ? (name2) => Promise.resolve(define_GIFT_DATA_default[name2]) : (name2) => fetch(new URL("../data/" + name2 + ".json", localScriptUrl), { cache: "no-store" }).then((r) => {
        if (!r.ok) throw new Error("数据加载失败：" + name2);
        return r.json();
      });
    }
  });

  // js/storage.js
  function read(key, fallback) {
    let raw = localStorage.getItem(prefix + key);
    if (raw === null) return structuredClone(fallback);
    try {
      return JSON.parse(raw);
    } catch {
      throw new Error("本地数据格式异常");
    }
  }
  function write(key, value) {
    return localStorage.setItem(prefix + key, JSON.stringify(value)), value;
  }
  function newId(prefix2) {
    return prefix2 + "-" + (globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + "-" + Math.random().toString(36).slice(2));
  }
  var prefix, init_storage = __esm({
    "js/storage.js"() {
      init_define_GIFT_DATA();
      prefix = "lixiangji:v1:";
    }
  });

  // js/wishlist.js
  function getLists() {
    return read("lists", []);
  }
  function getList(id) {
    return getLists().find((x) => x.id === id) ?? null;
  }
  function save(list) {
    return write("lists", getLists().map((x) => x.id === list.id ? list : x)), list;
  }
  function checkName(recipient, name2, id) {
    if (recipient = String(recipient ?? "").trim(), name2 = String(name2 ?? "").trim(), !recipient || !name2) throw new Error("请填写收礼人和清单名称。");
    if (getLists().some((x) => x.id !== id && x.recipient === recipient && x.name === name2)) throw new Error("同一收礼人下的清单名称不能重复。");
    return { recipient, name: name2 };
  }
  function createList(recipient, name2) {
    let list = { id: newId("L"), ...checkName(recipient, name2), giftIds: [], selectedIds: [] };
    return write("lists", [...getLists(), list]), list;
  }
  function renameList(id, name2, recipient) {
    let l = getList(id);
    if (!l) throw new Error("清单不存在");
    return save({ ...l, ...checkName(recipient ?? l.recipient, name2, id) });
  }
  async function addToWishlist(listId, giftId) {
    if (!await getGiftById(giftId)) return { ok: !1, code: "UNKNOWN_GIFT" };
    let l = getList(listId);
    return l ? l.giftIds.includes(giftId) ? { ok: !1, code: "DUPLICATE" } : (save({ ...l, giftIds: [...l.giftIds, giftId] }), { ok: !0, code: "OK" }) : { ok: !1, code: "UNKNOWN_LIST" };
  }
  function removeGift(listId, giftId) {
    let l = getList(listId);
    if (!l) throw new Error("清单不存在");
    return save({ ...l, giftIds: l.giftIds.filter((x) => x !== giftId), selectedIds: l.selectedIds.filter((x) => x !== giftId) });
  }
  function setSelected(listId, ids) {
    let l = getList(listId);
    if (!l) throw new Error("清单不存在");
    return save({ ...l, selectedIds: [...new Set(ids)].filter((x) => l.giftIds.includes(x)) });
  }
  function canCompare(listId) {
    let l = getList(listId);
    return !!l && l.selectedIds.length >= 2;
  }
  async function restoreGift(listId, giftId, index2, selected) {
    if (!await getGiftById(giftId)) return { ok: !1, code: "UNKNOWN_GIFT" };
    let l = getList(listId);
    if (!l) return { ok: !1, code: "UNKNOWN_LIST" };
    if (l.giftIds.includes(giftId)) return { ok: !1, code: "DUPLICATE" };
    let ids = [...l.giftIds];
    return ids.splice(Math.max(0, Math.min(index2, ids.length)), 0, giftId), save({ ...l, giftIds: ids, selectedIds: selected ? [...l.selectedIds, giftId] : l.selectedIds }), { ok: !0, code: "OK" };
  }
  var wishlistMessage, init_wishlist = __esm({
    "js/wishlist.js"() {
      init_define_GIFT_DATA();
      init_storage();
      init_data();
      wishlistMessage = (code) => ({ DUPLICATE: "这件礼物已在清单中。", UNKNOWN_LIST: "未找到该清单。", UNKNOWN_GIFT: "未找到该礼物。" })[code] ?? "操作未完成。";
    }
  });

  // js/interaction-ui.js
  async function getPostFacets() {
    let t = await getTaxonomy();
    return { recipient: t.recipient, occasion: t.occasion, tags: t.tags.filter((x) => !attributes.includes(x)), attributes };
  }
  function tagPicker(key, label, options) {
    return '<div class="ix-field"><span class="ix-label">' + esc(label) + '</span><details class="ix-select" data-picker="' + esc(key) + '"><summary>选择标签</summary><div class="ix-options">' + options.map((x) => '<label><input type="checkbox" name="' + esc(key) + '" value="' + esc(x) + '">' + esc(x) + "</label>").join("") + '</div></details><div class="ix-picker-preview" aria-live="polite"></div></div>';
  }
  function selectedTags(root) {
    return Object.fromEntries(facets.map(([k]) => [k, [...root.querySelectorAll('input[name="' + k + '"]:checked')].map((x) => x.value)]));
  }
  function updatePicker(el) {
    let values = [...el.querySelectorAll("input:checked")].map((x) => x.value);
    el.querySelector("summary").textContent = values.length ? "已选 " + values.length + " 项" : "选择标签", el.parentElement.querySelector(".ix-picker-preview").innerHTML = values.map((x) => "<span>" + esc(x) + "</span>").join("");
  }
  function tagsHtml(values) {
    return '<div class="ix-tags">' + [...new Set(values.filter(Boolean))].map((x) => "<span>" + esc(x) + "</span>").join("") + "</div>";
  }
  function listTitle(list) {
    if (!list) return "";
    let name2 = list.name.trim(), recipient = list.recipient.trim();
    return name2.startsWith(recipient + " · ") || name2.startsWith(recipient + "·") || name2 === recipient ? name2 : recipient + " · " + name2;
  }
  function giftTags(g) {
    return [...g.tags ?? [], ...g.custom === "是" ? ["可定制"] : g.custom === "部分款式" ? ["部分款式可定制"] : []];
  }
  function thumb(g) {
    let p = g?.imagePath;
    return '<div class="ix-thumb">' + (typeof p == "string" && /^assets\/images\/[\w.-]+$/.test(p) ? '<img src="' + esc(p) + '" alt="' + esc(g.name) + '" loading="lazy" decoding="async">' : "<span>暂无图片</span>") + "</div>";
  }
  function breadcrumb(items) {
    return '<nav class="ix-crumb" aria-label="当前位置"><a href="index.html">首页</a>' + items.map(([name2, href]) => '<span aria-hidden="true">/</span>' + (href ? '<a href="' + esc(href) + '">' + esc(name2) + "</a>" : '<span aria-current="page">' + esc(name2) + "</span>")).join("") + "</nav>";
  }
  function emptyState(title, desc, href, label) {
    return '<div class="ix-empty"><span class="ix-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></span><h3>' + esc(title) + '</h3><p class="ix-sub">' + esc(desc) + "</p>" + (href ? '<a class="btn btn-primary" href="' + esc(href) + '">' + esc(label) + "</a>" : "") + "</div>";
  }
  function dialog(title, body) {
    if (!document.querySelector("link[data-interaction-style]")) {
      let link = document.createElement("link");
      link.rel = "stylesheet", link.href = new URL("../css/interaction.css", localScriptUrl).href, link.dataset.interactionStyle = "1", document.head.append(link);
    }
    let d = document.createElement("dialog");
    return d.className = "ix-dialog", d.setAttribute("aria-label", title), d.innerHTML = '<div class="ix-stack"><div class="ix-dialog-heading"><h2>' + esc(title) + '</h2><button type="button" class="ix-dialog-close" data-close aria-label="关闭弹窗">×</button></div>' + body + "</div>", document.body.append(d), d.addEventListener("close", () => d.remove(), { once: !0 }), d.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => d.close()), d.showModal(), d;
  }
  function setError(el, message) {
    el.textContent = message ?? "";
    let input = el.closest(".ix-field")?.querySelector("input,textarea");
    input && (input.setAttribute("aria-invalid", String(!!message)), el.id && input.setAttribute("aria-describedby", el.id));
  }
  function formatDate(iso) {
    let d = new Date(iso);
    return Number.isNaN(d.valueOf()) ? "" : d.toLocaleDateString("zh-CN");
  }
  var facets, attributes, priceLabel, init_interaction_ui = __esm({
    "js/interaction-ui.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      facets = [["recipient", "收礼对象"], ["occasion", "适用场合"], ["tags", "兴趣爱好"], ["attributes", "通用属性"]], attributes = ["实用", "定制", "便携", "创意", "纪念", "氛围感"];
      priceLabel = priceRange;
    }
  });

  // js/wishlist-modal.js
  function editListDialog({ list = null, onSave } = {}) {
    let d = dialog(list ? "重命名清单" : "新建收礼人清单", '<form class="ix-stack" novalidate><div class="ix-field"><label>收礼人 *</label><input class="input" name="recipient" aria-label="收礼人" required value="' + esc(list?.recipient ?? "") + '"></div><div class="ix-field"><label>清单名称 *</label><input class="input" name="name" aria-label="清单名称" required value="' + esc(list?.name ?? "") + '"></div><p class="ix-sub">同一收礼人下的清单名称不能重复。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button class="btn btn-primary" type="submit">保存清单</button></div></form>'), f = $("form", d), error = $(".ix-error", d), b = $('button[type="submit"]', f);
    return f.onsubmit = async (e) => {
      if (e.preventDefault(), !b.disabled) {
        b.disabled = !0;
        try {
          let v = new FormData(f), l = list ? renameList(list.id, v.get("name"), v.get("recipient")) : createList(v.get("recipient"), v.get("name"));
          d.close(), await onSave?.(l);
        } catch (e2) {
          d.open ? setError(error, e2.message) : showToast(e2.message);
        } finally {
          b.disabled = !1;
        }
      }
    }, d;
  }
  async function openWishlistModal(id) {
    let gift = await getGiftView(id);
    if (!gift) {
      showToast("礼物不存在");
      return;
    }
    document.querySelector("#wishlist-modal")?.close();
    let d = dialog("加入候选", '<div class="ix-gift-context">' + thumb(gift) + "<div><h3>" + esc(gift.name) + '</h3><p class="ix-sub">' + esc(priceLabel(gift)) + '</p></div></div><p class="ix-sub">请选择收礼人清单；已收藏的礼物仍可加入其他收礼人的清单。</p><form class="ix-stack"><div class="ix-stack" id="ix-list-options"></div><button type="button" class="btn btn-secondary" id="ix-new-list">＋ 新建收礼人清单</button><p class="ix-sub">收藏数量不限，同一礼物只需保存一次；选择至少2件即可对比。</p><p class="ix-error" role="alert"></p><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>取消</button><button type="submit" class="btn btn-primary" id="ix-confirm">确认加入</button></div></form>');
    d.id = "wishlist-modal";
    let f = $("form", d), confirm = $("#ix-confirm", d), error = $(".ix-error", d), first = !0;
    $("#ix-list-options", d).innerHTML = getLists().map((l) => {
      let duplicate = l.giftIds.includes(id), checked = !duplicate && first;
      return checked && (first = !1), '<label class="ix-list-option"><input type="radio" name="list" value="' + esc(l.id) + '" ' + (duplicate ? "disabled" : checked ? "checked" : "") + "><span><strong>" + esc(listTitle(l)) + '</strong><br><span class="ix-sub">' + l.giftIds.length + " 件 · " + (duplicate ? "已在清单中" : "加入后 " + (l.giftIds.length + 1) + " 件") + "</span></span></label>";
    }).join("") || '<p class="ix-sub">尚无清单，请先新建。</p>', confirm.disabled = !f.querySelector('input[name="list"]:checked'), f.onchange = () => {
      confirm.disabled = !f.querySelector('input[name="list"]:checked'), setError(error, "");
    };
    async function join(listId) {
      let r = await addToWishlist(listId, id);
      if (!r.ok) {
        setError(error, wishlistMessage(r.code));
        return;
      }
      d.close(), refreshWishlistButtons();
      let l = getLists().find((x) => x.id === listId);
      dialog("已加入候选清单", '<div class="ix-gift-context">' + thumb(gift) + "<div><h3>" + esc(gift.name) + '</h3><p class="ix-sub">已保存至 ' + esc(listTitle(l)) + '</p></div></div><div class="ix-actions"><button type="button" class="btn btn-secondary" data-close>继续挑选</button><a class="btn btn-primary" href="' + esc(url("wishlist", { list: listId, added: id })) + '">查看清单</a></div>');
    }
    f.onsubmit = async (e) => {
      e.preventDefault();
      let listId = new FormData(f).get("list");
      if (!(!listId || confirm.disabled)) {
        confirm.disabled = !0;
        try {
          await join(listId);
        } catch (e2) {
          setError(error, e2.message);
        } finally {
          confirm.disabled = !1;
        }
      }
    }, $("#ix-new-list", d).onclick = () => editListDialog({ onSave: async (l) => {
      await join(l.id);
    } });
  }
  function refreshWishlistButtons() {
    let lists2;
    try {
      lists2 = getLists();
    } catch (e) {
      console.warn(e);
      return;
    }
    let ids = new Set(lists2.flatMap((l) => l.giftIds));
    document.querySelectorAll("[data-add-gift]").forEach((b) => {
      b.dataset.originalLabel || (b.dataset.originalLabel = b.textContent.trim());
      let saved = ids.has(b.dataset.addGift), label = saved ? "已加入候选" : b.dataset.originalLabel;
      b.textContent.trim() !== label && (b.textContent = label), b.classList.toggle("is-saved-gift", saved), b.title = saved ? "已收藏；点击可加入其他清单" : "加入候选清单", b.setAttribute("aria-label", saved ? "已加入候选，可加入其他清单" : b.dataset.originalLabel);
    });
  }
  function bindWishlistButtons() {
    document.addEventListener("click", (e) => {
      let b = e.target.closest("[data-add-gift]");
      b && !b.disabled && (b.disabled = !0, b.setAttribute("aria-busy", "true"), openWishlistModal(b.dataset.addGift).catch((e2) => showToast(e2.message)).finally(() => {
        b.disabled = !1, b.removeAttribute("aria-busy");
      }));
    });
    let root = document.querySelector("#page-content");
    root && "MutationObserver" in window && new MutationObserver(refreshWishlistButtons).observe(root, { childList: !0, subtree: !0 }), window.addEventListener("pageshow", refreshWishlistButtons), window.addEventListener("storage", refreshWishlistButtons), refreshWishlistButtons();
  }
  var init_wishlist_modal = __esm({
    "js/wishlist-modal.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_wishlist();
      init_routes();
      init_interaction_ui();
    }
  });

  // js/recent.js
  function getRecentIds() {
    try {
      let ids = read("recent-gifts", []);
      return Array.isArray(ids) ? [...new Set(ids.filter((x) => typeof x == "string" && /^G\d{3}$/.test(x)))].slice(0, 4) : [];
    } catch {
      return [];
    }
  }
  function rememberGift(id) {
    if (!(typeof id != "string" || !/^G\d{3}$/.test(id)))
      try {
        write("recent-gifts", [id, ...getRecentIds().filter((x) => x !== id)].slice(0, 4));
      } catch (e) {
        console.warn("浏览记录未保存", e);
      }
  }
  function clearRecent() {
    try {
      return write("recent-gifts", []), !0;
    } catch {
      return !1;
    }
  }
  var init_recent = __esm({
    "js/recent.js"() {
      init_define_GIFT_DATA();
      init_storage();
    }
  });

  // js/search-terms.js
  function expansions(word) {
    return [...new Set((index.get(normalizeSearch(word)) ?? []).map((r) => r.term))];
  }
  function fieldValues(g, field) {
    return field === "name" ? [g.name] : field === "category" ? [g.parent, g.path] : g[field] ?? [];
  }
  function termMatch(g, word, hay) {
    return hay.includes(word) ? !0 : (index.get(word) ?? []).some((r) => {
      let values = fieldValues(g, r.field).map(normalizeSearch);
      return [r.term, ...r.variants].map(normalizeSearch).some((t) => values.some((v) => r.field === "name" || r.field === "category" ? v.includes(t) : v === t));
    });
  }
  function keywordMatches(g, query) {
    let hay = normalizeSearch([g.name, g.description, g.reason, g.parent, g.path, ...g.recipient ?? [], ...g.occasion ?? [], ...g.tags ?? [], g.custom === "是" ? "可定制" : ""].filter(Boolean).join(" "));
    return normalizeSearch(query).split(/\s+/).filter(Boolean).every((w) => {
      if (termMatch(g, w, hay)) return !0;
      let short = w.endsWith("礼物") ? w.slice(0, -2) : "";
      return !!(short && (index.has(short) || [...g.recipient ?? [], ...g.occasion ?? [], ...g.tags ?? []].map(normalizeSearch).includes(short)) && termMatch(g, short, hay));
    });
  }
  function searchSuggestions(query, gifts, t) {
    let key = normalizeSearch(query);
    if (!key) return [];
    let terms = [...t.recipient, ...t.occasion, ...t.tags, ...t.categories.map((c) => c.name), ...vocabulary.flatMap((r) => [r.term, ...r.variants])], names = gifts.filter((g) => normalizeSearch(g.name).includes(key) || keywordMatches(g, key)).sort((a, b) => +!normalizeSearch(a.name).includes(key) - +!normalizeSearch(b.name).includes(key)).slice(0, 4).map((g) => ({ value: g.name, type: "礼物" })), options = [...new Set(terms.filter((x) => normalizeSearch(x).includes(key) || expansions(key).includes(x)))].filter((x) => !names.some((n) => n.value === x)).slice(0, 4).map((value) => ({ value, type: "关键词" }));
    return [...names, ...options];
  }
  var vocabulary, normalizeSearch, index, init_search_terms = __esm({
    "js/search-terms.js"() {
      init_define_GIFT_DATA();
      vocabulary = [
        {
          field: "category",
          term: "实物礼物",
          variants: [
            "实体礼物"
          ]
        },
        {
          field: "category",
          term: "数字权益",
          variants: [
            "数字类礼物",
            "虚拟权益"
          ]
        },
        {
          field: "category",
          term: "体验服务",
          variants: [
            "体验类礼物",
            "体验型礼物"
          ]
        },
        {
          field: "category",
          term: "数码科技",
          variants: [
            "数码产品",
            "科技数码类礼物"
          ]
        },
        {
          field: "category",
          term: "家居个护",
          variants: [
            "家居用品",
            "个人护理"
          ]
        },
        {
          field: "category",
          term: "文创娱乐",
          variants: [
            "文创",
            "休闲娱乐"
          ]
        },
        {
          field: "category",
          term: "运动户外",
          variants: [
            "运动",
            "户外用品"
          ]
        },
        {
          field: "category",
          term: "美食饮品",
          variants: [
            "食品",
            "饮料"
          ]
        },
        {
          field: "category",
          term: "影音游戏",
          variants: [
            "影音娱乐",
            "游戏"
          ]
        },
        {
          field: "category",
          term: "消费礼卡",
          variants: [
            "消费礼品卡"
          ]
        },
        {
          field: "category",
          term: "展演写真",
          variants: [
            "展览演出",
            "写真"
          ]
        },
        {
          field: "category",
          term: "手作烘焙",
          variants: [
            "手工制作",
            "烘焙"
          ]
        },
        {
          field: "category",
          term: "聚会娱乐",
          variants: [
            "聚会",
            "娱乐活动"
          ]
        },
        {
          field: "recipient",
          term: "朋友",
          variants: [
            "好友"
          ]
        },
        {
          field: "recipient",
          term: "恋人/伴侣",
          variants: [
            "恋人",
            "情侣",
            "对象",
            "另一半",
            "爱人"
          ]
        },
        {
          field: "recipient",
          term: "家人/亲戚",
          variants: [
            "亲属"
          ]
        },
        {
          field: "recipient",
          term: "老师/长辈",
          variants: [
            "师长"
          ]
        },
        {
          field: "recipient",
          term: "室友",
          variants: [
            "舍友"
          ]
        },
        {
          field: "occasion",
          term: "乔迁",
          variants: [
            "搬新家",
            "乔迁新居"
          ]
        },
        {
          field: "occasion",
          term: "健身入门",
          variants: [
            "刚开始健身",
            "健身新手"
          ]
        },
        {
          field: "occasion",
          term: "入职",
          variants: [
            "新入职",
            "刚入职"
          ]
        },
        {
          field: "occasion",
          term: "冬季",
          variants: [
            "冬天"
          ]
        },
        {
          field: "occasion",
          term: "开学",
          variants: [
            "开学季",
            "新学期开学"
          ]
        },
        {
          field: "occasion",
          term: "感谢",
          variants: [
            "答谢",
            "表达谢意"
          ]
        },
        {
          field: "occasion",
          term: "成人礼",
          variants: [
            "成年礼"
          ]
        },
        {
          field: "occasion",
          term: "探望",
          variants: [
            "看望",
            "探访"
          ]
        },
        {
          field: "occasion",
          term: "旅行",
          variants: [
            "旅游",
            "出游"
          ]
        },
        {
          field: "occasion",
          term: "日常赠礼",
          variants: [
            "日常礼物",
            "日常惊喜",
            "平时送礼"
          ]
        },
        {
          field: "occasion",
          term: "毕业",
          variants: [
            "毕业季",
            "毕业典礼"
          ]
        },
        {
          field: "occasion",
          term: "生日",
          variants: [
            "过生日",
            "生日庆祝"
          ]
        },
        {
          field: "occasion",
          term: "离别",
          variants: [
            "送别",
            "告别"
          ]
        },
        {
          field: "occasion",
          term: "约会",
          variants: [
            "约会见面"
          ]
        },
        {
          field: "occasion",
          term: "纪念日",
          variants: [
            "纪念日庆祝"
          ]
        },
        {
          field: "occasion",
          term: "聚会",
          variants: [
            "聚餐聚会",
            "相聚"
          ]
        },
        {
          field: "occasion",
          term: "节日",
          variants: [
            "过节",
            "节庆"
          ]
        },
        {
          field: "tags",
          term: "DIY",
          variants: [
            "自己动手做",
            "自己动手制作"
          ]
        },
        {
          field: "tags",
          term: "IP周边",
          variants: [
            "IP衍生品",
            "角色周边"
          ]
        },
        {
          field: "tags",
          term: "个人护理",
          variants: [
            "个护",
            "日常个护"
          ]
        },
        {
          field: "tags",
          term: "人体工学",
          variants: [
            "人机工学"
          ]
        },
        {
          field: "tags",
          term: "传统文化",
          variants: [
            "中华传统文化",
            "中国传统文化"
          ]
        },
        {
          field: "tags",
          term: "体验活动",
          variants: [
            "体验"
          ]
        },
        {
          field: "tags",
          term: "便携",
          variants: [
            "方便携带",
            "易携带"
          ]
        },
        {
          field: "tags",
          term: "保暖",
          variants: [
            "御寒",
            "防寒"
          ]
        },
        {
          field: "tags",
          term: "健身",
          variants: [
            "健身锻炼",
            "锻炼身体"
          ]
        },
        {
          field: "tags",
          term: "养猫",
          variants: [
            "养猫咪"
          ]
        },
        {
          field: "tags",
          term: "养生",
          variants: [
            "健康养生"
          ]
        },
        {
          field: "tags",
          term: "写真",
          variants: [
            "写真拍摄"
          ]
        },
        {
          field: "tags",
          term: "出行",
          variants: [
            "外出"
          ]
        },
        {
          field: "tags",
          term: "创意",
          variants: [
            "有创意",
            "有新意"
          ]
        },
        {
          field: "tags",
          term: "刻字定制",
          variants: [
            "刻字",
            "定制刻字"
          ]
        },
        {
          field: "tags",
          term: "剧本杀",
          variants: [
            "剧本杀游戏"
          ]
        },
        {
          field: "tags",
          term: "办公",
          variants: [
            "办公生活"
          ]
        },
        {
          field: "tags",
          term: "动漫",
          variants: [
            "动画与漫画"
          ]
        },
        {
          field: "tags",
          term: "卡通",
          variants: [
            "卡通风格"
          ]
        },
        {
          field: "tags",
          term: "压花",
          variants: [
            "压花制作"
          ]
        },
        {
          field: "tags",
          term: "咖啡",
          variants: [
            "喝咖啡"
          ]
        },
        {
          field: "tags",
          term: "品牌周边",
          variants: [
            "品牌衍生品"
          ]
        },
        {
          field: "tags",
          term: "品茶",
          variants: [
            "喝茶",
            "品茗"
          ]
        },
        {
          field: "tags",
          term: "唱片",
          variants: [
            "音乐唱片"
          ]
        },
        {
          field: "tags",
          term: "园艺",
          variants: [
            "养花种草",
            "花草种植"
          ]
        },
        {
          field: "tags",
          term: "声音纪念",
          variants: [
            "录音留念",
            "语音纪念"
          ]
        },
        {
          field: "tags",
          term: "学习",
          variants: [
            "读书学习"
          ]
        },
        {
          field: "tags",
          term: "定制",
          variants: [
            "个性化定制",
            "专属定制"
          ]
        },
        {
          field: "tags",
          term: "定制相框",
          variants: [
            "个性化相框",
            "定做相框"
          ]
        },
        {
          field: "tags",
          term: "实用",
          variants: [
            "实用性强"
          ]
        },
        {
          field: "tags",
          term: "宠物",
          variants: [
            "宠物爱好"
          ]
        },
        {
          field: "tags",
          term: "密室逃脱",
          variants: [
            "密室",
            "密室游戏"
          ]
        },
        {
          field: "tags",
          term: "居家生活",
          variants: [
            "居家",
            "家居生活"
          ]
        },
        {
          field: "tags",
          term: "居家运动",
          variants: [
            "在家锻炼",
            "居家健身"
          ]
        },
        {
          field: "tags",
          term: "巧克力",
          variants: [
            "巧克力食品"
          ]
        },
        {
          field: "tags",
          term: "干花",
          variants: [
            "干燥花",
            "干燥花材"
          ]
        },
        {
          field: "tags",
          term: "影视",
          variants: [
            "电影电视",
            "影视作品"
          ]
        },
        {
          field: "tags",
          term: "徒步",
          variants: [
            "徒步旅行"
          ]
        },
        {
          field: "tags",
          term: "户外活动",
          variants: [
            "户外",
            "户外休闲"
          ]
        },
        {
          field: "tags",
          term: "手作",
          variants: [
            "手工",
            "手工制作"
          ]
        },
        {
          field: "tags",
          term: "手作体验",
          variants: [
            "手工体验",
            "手工制作体验"
          ]
        },
        {
          field: "tags",
          term: "手游",
          variants: [
            "手机游戏",
            "移动游戏"
          ]
        },
        {
          field: "tags",
          term: "手账",
          variants: [
            "手帐"
          ]
        },
        {
          field: "tags",
          term: "打银",
          variants: [
            "手工打银",
            "打银饰"
          ]
        },
        {
          field: "tags",
          term: "护眼",
          variants: [
            "眼部保护",
            "用眼保护"
          ]
        },
        {
          field: "tags",
          term: "护肤",
          variants: [
            "皮肤护理"
          ]
        },
        {
          field: "tags",
          term: "拼装",
          variants: [
            "拼搭",
            "动手拼装"
          ]
        },
        {
          field: "tags",
          term: "摄影",
          variants: [
            "拍照",
            "摄影爱好"
          ]
        },
        {
          field: "tags",
          term: "收藏",
          variants: [
            "收藏爱好"
          ]
        },
        {
          field: "tags",
          term: "效率",
          variants: [
            "提高效率",
            "提升效率"
          ]
        },
        {
          field: "tags",
          term: "数字礼物",
          variants: [
            "数字礼品",
            "虚拟礼品"
          ]
        },
        {
          field: "tags",
          term: "数码",
          variants: [
            "数码产品"
          ]
        },
        {
          field: "tags",
          term: "文创",
          variants: [
            "文创产品",
            "文化创意产品"
          ]
        },
        {
          field: "tags",
          term: "文学",
          variants: [
            "文学作品"
          ]
        },
        {
          field: "tags",
          term: "旅行",
          variants: [
            "旅游",
            "出游"
          ]
        },
        {
          field: "tags",
          term: "日历",
          variants: [
            "台历日历"
          ]
        },
        {
          field: "tags",
          term: "日常陪伴",
          variants: [
            "日常相伴",
            "陪伴"
          ]
        },
        {
          field: "tags",
          term: "星空",
          variants: [
            "星空主题"
          ]
        },
        {
          field: "tags",
          term: "智能家居",
          variants: [
            "智慧家居"
          ]
        },
        {
          field: "tags",
          term: "智能设备",
          variants: [
            "智能电子设备"
          ]
        },
        {
          field: "tags",
          term: "杯子",
          variants: [
            "杯具"
          ]
        },
        {
          field: "tags",
          term: "桌面布置",
          variants: [
            "桌搭",
            "桌面搭配"
          ]
        },
        {
          field: "tags",
          term: "桌游",
          variants: [
            "桌面游戏",
            "桌上游戏"
          ]
        },
        {
          field: "tags",
          term: "植物",
          variants: [
            "花草植物"
          ]
        },
        {
          field: "tags",
          term: "毛绒玩具",
          variants: [
            "毛绒公仔",
            "毛绒玩偶"
          ]
        },
        {
          field: "tags",
          term: "氛围布置",
          variants: [
            "氛围营造",
            "场景布置"
          ]
        },
        {
          field: "tags",
          term: "氛围感",
          variants: [
            "氛围"
          ]
        },
        {
          field: "tags",
          term: "清洁",
          variants: [
            "日常清洁"
          ]
        },
        {
          field: "tags",
          term: "游戏皮肤",
          variants: [
            "游戏角色皮肤",
            "角色皮肤"
          ]
        },
        {
          field: "tags",
          term: "游泳",
          variants: [
            "游泳运动"
          ]
        },
        {
          field: "tags",
          term: "滋补食品",
          variants: [
            "滋补类食品"
          ]
        },
        {
          field: "tags",
          term: "演出",
          variants: [
            "现场演出",
            "文艺演出"
          ]
        },
        {
          field: "tags",
          term: "烘焙",
          variants: [
            "做烘焙",
            "烘焙制作"
          ]
        },
        {
          field: "tags",
          term: "照片定制",
          variants: [
            "定制照片制品"
          ]
        },
        {
          field: "tags",
          term: "王者荣耀",
          variants: [
            "王者荣耀游戏"
          ]
        },
        {
          field: "tags",
          term: "玩偶",
          variants: [
            "公仔"
          ]
        },
        {
          field: "tags",
          term: "瑜伽",
          variants: [
            "瑜伽练习"
          ]
        },
        {
          field: "tags",
          term: "甜品",
          variants: [
            "甜点",
            "甜食"
          ]
        },
        {
          field: "tags",
          term: "相册",
          variants: [
            "照片相册",
            "相簿"
          ]
        },
        {
          field: "tags",
          term: "社交",
          variants: [
            "社交活动",
            "人际交往"
          ]
        },
        {
          field: "tags",
          term: "积木",
          variants: [
            "积木玩具"
          ]
        },
        {
          field: "tags",
          term: "穿搭",
          variants: [
            "服装搭配",
            "衣着搭配"
          ]
        },
        {
          field: "tags",
          term: "纪念",
          variants: [
            "留念",
            "纪念意义"
          ]
        },
        {
          field: "tags",
          term: "线下体验",
          variants: [
            "到店体验",
            "现场体验"
          ]
        },
        {
          field: "tags",
          term: "线下娱乐",
          variants: [
            "线下娱乐活动",
            "现场娱乐"
          ]
        },
        {
          field: "tags",
          term: "绘画",
          variants: [
            "画画",
            "绘画创作"
          ]
        },
        {
          field: "tags",
          term: "美食体验",
          variants: [
            "美食体验活动"
          ]
        },
        {
          field: "tags",
          term: "聚会",
          variants: [
            "聚会活动",
            "相聚"
          ]
        },
        {
          field: "tags",
          term: "艺术",
          variants: [
            "艺术活动"
          ]
        },
        {
          field: "tags",
          term: "茶文化",
          variants: [
            "饮茶文化"
          ]
        },
        {
          field: "tags",
          term: "蓝牙",
          variants: [
            "蓝牙技术"
          ]
        },
        {
          field: "tags",
          term: "解压",
          variants: [
            "减压",
            "缓解压力"
          ]
        },
        {
          field: "tags",
          term: "语言学习",
          variants: [
            "学语言",
            "外语学习"
          ]
        },
        {
          field: "tags",
          term: "跑步",
          variants: [
            "跑步运动"
          ]
        },
        {
          field: "tags",
          term: "运动",
          variants: [
            "体育运动",
            "体育锻炼"
          ]
        },
        {
          field: "tags",
          term: "追剧",
          variants: [
            "看剧",
            "追电视剧"
          ]
        },
        {
          field: "tags",
          term: "通勤",
          variants: [
            "上下班通勤",
            "日常通勤"
          ]
        },
        {
          field: "tags",
          term: "野餐",
          variants: [
            "户外野餐"
          ]
        },
        {
          field: "tags",
          term: "银饰",
          variants: [
            "银首饰",
            "银饰品"
          ]
        },
        {
          field: "tags",
          term: "阅读",
          variants: [
            "读书",
            "看书"
          ]
        },
        {
          field: "tags",
          term: "陶艺",
          variants: [
            "陶瓷手作",
            "陶艺制作"
          ]
        },
        {
          field: "tags",
          term: "零食",
          variants: [
            "休闲零食",
            "小零嘴"
          ]
        },
        {
          field: "tags",
          term: "露营",
          variants: [
            "野外露营"
          ]
        },
        {
          field: "tags",
          term: "音乐",
          variants: [
            "听音乐",
            "音乐欣赏"
          ]
        },
        {
          field: "tags",
          term: "音频",
          variants: [
            "音频内容"
          ]
        },
        {
          field: "tags",
          term: "饮品",
          variants: [
            "饮料"
          ]
        },
        {
          field: "name",
          term: "挂饰",
          variants: [
            "装饰挂件",
            "挂件"
          ]
        },
        {
          field: "name",
          term: "蓝牙音箱",
          variants: [
            "蓝牙音响"
          ]
        },
        {
          field: "name",
          term: "拍立得",
          variants: [
            "即时成像相机",
            "即拍即得相机"
          ]
        },
        {
          field: "name",
          term: "毛绒玩偶",
          variants: [
            "毛绒玩具",
            "毛绒公仔"
          ]
        },
        {
          field: "name",
          term: "手工礼物",
          variants: [
            "手作礼物"
          ]
        },
        {
          field: "name",
          term: "枕头",
          variants: [
            "睡枕"
          ]
        },
        {
          field: "name",
          term: "按摩仪",
          variants: [
            "按摩器"
          ]
        },
        {
          field: "name",
          term: "办公椅",
          variants: [
            "办公座椅"
          ]
        },
        {
          field: "name",
          term: "杯子",
          variants: [
            "杯具"
          ]
        },
        {
          field: "name",
          term: "保温杯",
          variants: [
            "保温水杯"
          ]
        },
        {
          field: "name",
          term: "香薰",
          variants: [
            "室内香薰"
          ]
        },
        {
          field: "name",
          term: "视频会员",
          variants: [
            "视频网站会员",
            "视频平台会员"
          ]
        },
        {
          field: "name",
          term: "运动手表",
          variants: [
            "运动腕表"
          ]
        },
        {
          field: "name",
          term: "游戏皮肤",
          variants: [
            "游戏角色皮肤"
          ]
        },
        {
          field: "name",
          term: "充电宝",
          variants: [
            "移动电源"
          ]
        },
        {
          field: "name",
          term: "氛围灯",
          variants: [
            "气氛灯"
          ]
        },
        {
          field: "name",
          term: "夜灯",
          variants: [
            "小夜灯"
          ]
        },
        {
          field: "name",
          term: "照片打印机",
          variants: [
            "相片打印机"
          ]
        },
        {
          field: "name",
          term: "蓝牙耳机",
          variants: [
            "蓝牙无线耳机"
          ]
        },
        {
          field: "name",
          term: "桌面充电站",
          variants: [
            "桌面充电座"
          ]
        },
        {
          field: "name",
          term: "徒步背包",
          variants: [
            "徒步双肩包"
          ]
        },
        {
          field: "name",
          term: "运动弹力带",
          variants: [
            "健身弹力带",
            "阻力带"
          ]
        },
        {
          field: "name",
          term: "野餐垫",
          variants: [
            "野餐毯"
          ]
        },
        {
          field: "name",
          term: "露营灯",
          variants: [
            "户外露营灯"
          ]
        },
        {
          field: "name",
          term: "运动毛巾",
          variants: [
            "健身毛巾"
          ]
        },
        {
          field: "name",
          term: "电子阅读器",
          variants: [
            "电纸书",
            "电子书阅读器"
          ]
        },
        {
          field: "name",
          term: "台灯",
          variants: [
            "桌灯"
          ]
        },
        {
          field: "name",
          term: "积木",
          variants: [
            "拼搭积木",
            "积木玩具"
          ]
        },
        {
          field: "name",
          term: "桌游",
          variants: [
            "桌面游戏",
            "桌上游戏"
          ]
        },
        {
          field: "name",
          term: "文创",
          variants: [
            "文创产品",
            "文化创意产品"
          ]
        },
        {
          field: "name",
          term: "书籍",
          variants: [
            "图书"
          ]
        },
        {
          field: "name",
          term: "围巾",
          variants: [
            "围脖"
          ]
        },
        {
          field: "name",
          term: "暖手宝",
          variants: [
            "暖手器"
          ]
        },
        {
          field: "name",
          term: "护手霜",
          variants: [
            "护手乳",
            "润手霜"
          ]
        },
        {
          field: "name",
          term: "门票",
          variants: [
            "入场券"
          ]
        },
        {
          field: "name",
          term: "腰靠",
          variants: [
            "腰枕",
            "腰部靠垫"
          ]
        },
        {
          field: "name",
          term: "猫爬架",
          variants: [
            "猫咪爬架"
          ]
        },
        {
          field: "name",
          term: "礼品卡",
          variants: [
            "礼卡"
          ]
        },
        {
          field: "name",
          term: "抹茶零食",
          variants: [
            "抹茶味零食"
          ]
        },
        {
          field: "name",
          term: "写真拍摄",
          variants: [
            "写真",
            "写真摄影"
          ]
        },
        {
          field: "name",
          term: "手作体验",
          variants: [
            "手工体验",
            "DIY"
          ]
        },
        {
          field: "name",
          term: "照片书",
          variants: [
            "相片书",
            "照片画册"
          ]
        },
        {
          field: "name",
          term: "绘画体验",
          variants: [
            "绘画课",
            "绘画体验课"
          ]
        },
        {
          field: "name",
          term: "密室逃脱",
          variants: [
            "密室游戏"
          ]
        },
        {
          field: "name",
          term: "剧本杀",
          variants: [
            "剧本推理游戏"
          ]
        },
        {
          field: "name",
          term: "相框",
          variants: [
            "照片框"
          ]
        },
        {
          field: "name",
          term: "烘焙体验",
          variants: [
            "烘焙课",
            "烘焙体验课"
          ]
        },
        {
          field: "name",
          term: "日历",
          variants: [
            "年月历"
          ]
        },
        {
          field: "name",
          term: "盲盒",
          variants: [
            "惊喜盲盒",
            "潮玩盲盒"
          ]
        }
      ], normalizeSearch = (s) => String(s ?? "").normalize("NFKC").toLowerCase().trim(), index = /* @__PURE__ */ new Map();
      for (let row of vocabulary) for (let word of [row.term, ...row.variants]) {
        let k = normalizeSearch(word);
        index.has(k) || index.set(k, []), index.get(k).push(row);
      }
    }
  });

  // js/discovery.js
  function readQuery(p, t) {
    let allowed = { recipient: t.recipient, occasion: t.occasion, tags: t.tags, budget: t.budgets.map((b) => b.id), category: t.categories.map((c) => c.code) }, q = { q: (p.get("q") ?? "").trim(), sort: ["price", "practicality"].includes(p.get("sort")) ? p.get("sort") : "" };
    for (let k of ["recipient", "occasion", "tags"]) q[k] = [...new Set(p.getAll(k).filter((v) => allowed[k].includes(v)))];
    for (let k of ["budget", "category"]) q[k] = allowed[k].includes(p.get(k)) ? p.get(k) : "";
    return q;
  }
  function filterGifts(gifts, q, t) {
    let b = t.budgets.find((x) => x.id === q.budget);
    return gifts.filter((g) => keywordMatches(g, q.q) && (!q.category || g.code === q.category) && ["recipient", "occasion", "tags"].every((k) => !q[k]?.length || q[k].some((v) => (g[k] ?? []).includes(v))) && (!b || budgetMatches(g, b.min, b.max)));
  }
  function sortGifts(gifts, sort) {
    let price = (g) => typeof g.price_min == "number" && Number.isFinite(g.price_min) ? g.price_min : 1 / 0, practical = (g) => (g.tags ?? []).includes("实用") ? 1 : 0;
    return [...gifts].sort((a, b) => sort === "price" ? price(a) - price(b) || 0 : sort === "practicality" ? practical(b) - practical(a) : 0);
  }
  function partialBudget(g, b) {
    return !!b && budgetMatches(g, b.min, b.max) && (g.price_min < b.min || b.max !== null && g.price_max >= b.max);
  }
  function relatedGifts(g, all2) {
    return all2.filter((x) => x.id !== g.id).map((x) => ({ x, score: (x.code === g.code ? 3 : 0) + (x.tags ?? []).filter((v) => (g.tags ?? []).includes(v)).length })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 2).map((x) => x.x);
  }
  function filterPanel(t, q, { category = !1, selectedMarkup = "" } = {}) {
    let opts = { recipient: t.recipient.map((v) => [v, v]), occasion: t.occasion.map((v) => [v, v]), tags: t.tags.map((v) => [v, v]), budget: t.budgets.map((v) => [v.id, budgetLabel(v)]), category: t.categories.map((v) => [v.code, v.name]) };
    return '<aside class="discover-side" data-block="1.0-C02"><div class="discover-side-heading"><h2>筛选条件</h2><a href="' + (category ? "search.html" : "browse.html") + '" class="discover-clear">清除筛选</a></div>' + selectedMarkup + groups.filter(([k]) => category || k !== "category").map(([k, label]) => {
      let single = k === "budget" || k === "category", values = single ? [q[k]] : q[k], active = values.filter(Boolean).length;
      return '<details class="discover-filter" ' + (k === "recipient" || active ? "open" : "") + "><summary>" + esc(label) + "<span>" + (active ? "已选 " + active : "") + '</span></summary><div class="discover-options">' + (single ? '<label><input type="radio" name="' + k + '" value="" ' + (q[k] ? "" : "checked") + ">不限</label>" : "") + opts[k].map(([v, l]) => '<label><input type="' + (single ? "radio" : "checkbox") + '" name="' + k + '" value="' + esc(v) + '" ' + (values.includes(v) ? "checked" : "") + ">" + esc(l) + "</label>").join("") + "</div></details>";
    }).join("") + '<p class="discover-match" aria-live="polite"></p><button type="submit" class="btn btn-primary discover-apply">查看匹配礼物</button></aside>';
  }
  function formQuery(form, t) {
    return readQuery(new URLSearchParams(new FormData(form)), t);
  }
  function chips(t, q) {
    let label = (k, v) => k === "budget" ? budgetLabel(t.budgets.find((b) => b.id === v)) : k === "category" ? t.categories.find((c) => c.code === v)?.name : v;
    return [...q.q ? [["q", q.q]] : [], ...groups.flatMap(([k]) => (Array.isArray(q[k]) ? q[k] : [q[k]]).filter(Boolean).map((v) => [k, v]))].map(([k, v]) => {
      let next = { ...q, [k]: Array.isArray(q[k]) ? q[k].filter((x) => x !== v) : "" };
      return '<a class="discover-chip" href="' + esc(url("search", next)) + '" aria-label="移除 ' + esc(label(k, v)) + '">' + esc(label(k, v)) + ' <span aria-hidden="true">×</span></a>';
    }).join("");
  }
  function searchBox(q = "", id = "gift-query") {
    return '<div class="discover-search"><label class="discover-visually-hidden" for="' + id + '">搜索礼物</label><span aria-hidden="true" class="discover-search-icon">⌕</span><input class="input" id="' + id + '" name="q" value="' + esc(q) + '" placeholder="输入礼物名称、标签或关键词"><button class="btn btn-primary" type="submit">搜索</button></div>';
  }
  function updateFilterCounts(form, count) {
    form.querySelectorAll(".discover-filter").forEach((d) => {
      let n = [...d.querySelectorAll("input:checked")].filter((x) => x.value !== "").length;
      d.querySelector("summary span").textContent = n ? "已选 " + n : "";
    });
    let note = form.querySelector(".discover-match");
    note && (note.textContent = "当前匹配 " + count + " 件礼物");
  }
  var budgetLabel, groups, init_discovery = __esm({
    "js/discovery.js"() {
      init_define_GIFT_DATA();
      init_data();
      init_common();
      init_routes();
      init_search_terms();
      budgetLabel = (b) => b.max === null ? "500元及以上" : b.min === 0 ? "50元以下" : b.min + "–" + b.max + "元", groups = [["recipient", "收礼对象"], ["occasion", "适用场合"], ["budget", "预算区间"], ["tags", "兴趣标签"], ["category", "礼物分类"]];
    }
  });

  // js/pages/browse.js
  var browse_exports = {};
  __export(browse_exports, {
    init: () => init
  });
  async function init() {
    let [g, t] = await Promise.all([getGifts(), getTaxonomy()]), q = readQuery(params(), t), root = $("#page-content"), parents = ["实物礼物", "数字权益", "体验服务"];
    root.innerHTML = '<div class="discover-page-heading"><p class="discover-kicker">DISCOVER BY CATEGORY</p><h1>挑礼物</h1><p>按对象、场合、预算与兴趣，逐步缩小选择范围。</p></div><form id="discovery-form" class="discover-layout">' + filterPanel(t, q) + '<div class="discover-main"><section data-block="1.0-C03" class="discover-panel"><h2>关键词搜索</h2>' + searchBox(q.q) + '</section><section data-block="1.0-C01" class="discover-panel"><div class="discover-section-head"><h2>分类浏览</h2><a class="discover-text-link" href="search.html">查看全部 ' + g.length + " 件 →</a></div>" + parents.map((parent, i) => '<section class="discover-category-group"><h3><span>0' + (i + 1) + "</span> " + parent + '</h3><div class="discover-category-grid">' + t.categories.filter((c) => c.parent === parent).map((c) => {
      let items = g.filter((x) => x.code === c.code), cover = items.find((x) => x.imagePath);
      return '<button class="discover-category" type="button" data-category="' + esc(c.code) + '"><div class="discover-category-image">' + (cover ? '<img src="' + esc(cover.imagePath) + '" alt="" loading="lazy" decoding="async">' : "") + "</div><div><strong>" + esc(c.name) + "</strong><span>" + items.length + ' 件礼物</span></div><span aria-hidden="true">↗</span></button>';
    }).join("") + "</div></section>").join("") + "</section></div></form>";
    let form = $("#discovery-form"), preview = () => updateFilterCounts(form, filterGifts(g, formQuery(form, t), t).length);
    form.addEventListener("change", preview), form.addEventListener("input", (e) => {
      e.target.name === "q" && preview();
    }), preview(), form.onsubmit = (e) => {
      e.preventDefault(), location.href = url("search", formQuery(form, t));
    }, form.onclick = (e) => {
      let b = e.target.closest("[data-category]");
      b && (location.href = url("search", { ...formQuery(form, t), category: b.dataset.category }));
    };
  }
  var init_browse = __esm({
    "js/pages/browse.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_routes();
      init_discovery();
    }
  });

  // js/pages/compare.js
  var compare_exports = {};
  __export(compare_exports, {
    init: () => init2
  });
  async function init2() {
    let p = params(), id = p.get("list"), l = getList(id), root = $("#page-content"), back = url("wishlist", { list: id, pending: p.get("pending"), q: p.get("q"), order: p.get("order") }), current = url("compare", { list: id, pending: p.get("pending"), q: p.get("q"), order: p.get("order") });
    root.className = "ix-page";
    let heading = breadcrumb([["候选清单", "wishlist.html"], ...l ? [[listTitle(l), back]] : [], ["候选对比"]]);
    if (!canCompare(id)) {
      root.innerHTML = heading + '<section class="ix-panel">' + emptyState("请至少选择2件礼物", "返回清单调整勾选，候选记录会保留。", back, "返回候选清单") + "</section>";
      return;
    }
    let gifts = await Promise.all(l.giftIds.filter((x) => l.selectedIds.includes(x)).map(getGiftView));
    if (gifts.some((g) => !g)) {
      root.innerHTML = heading + '<section class="ix-panel">' + emptyState("有礼物记录缺失", "请返回清单检查记录。", back, "返回候选清单") + "</section>";
      return;
    }
    let rows = [["参考价格", (g) => priceLabel(g)], ["适用对象", (g) => g.recipient?.join("、")], ["适用场合", (g) => g.occasion?.join("、")], ["兴趣与属性", (g) => giftTags(g).join(" / ")], ["推荐理由", (g) => g.reason], ["避雷提醒", (g) => g.caution]];
    root.innerHTML = heading + '<div><div class="ix-kicker">Compare</div><h1 class="ix-title">候选对比</h1><p class="ix-sub">' + esc(listTitle(l)) + " · 正在比较 " + gifts.length + ' 件礼物</p></div><section class="ix-panel ix-stack"><div class="ix-heading"><h2 class="ix-section-title">并排比较</h2><p class="ix-sub" id="compare-scroll-hint" hidden>左右滚动可查看全部礼物 ↔</p></div><div class="table-wrap ix-table-scroll" tabindex="0" role="region" aria-label="礼物对比表，可横向滚动"><table class="ix-table" style="--ix-count:' + gifts.length + '"><colgroup><col class="ix-project-col">' + gifts.map(() => "<col>").join("") + '</colgroup><thead><tr class="ix-compare-photos"><th class="ix-project-head" scope="col" rowspan="2">对比项目</th>' + gifts.map((g) => "<td>" + thumb(g) + "</td>").join("") + '</tr><tr class="ix-compare-names">' + gifts.map((g) => '<th scope="col"><a href="' + esc(url("detail", { id: g.id, from: current })) + '">' + esc(g.name) + '</a><a class="ix-compare-detail" href="' + esc(url("detail", { id: g.id, from: current })) + '">查看详情</a><button type="button" class="btn-text ix-remove-comparison" data-remove-comparison="' + esc(g.id) + '" ' + (gifts.length <= 2 ? 'disabled title="至少保留2件对比"' : "") + ">取消对比</button></th>").join("") + "</tr></thead><tbody>" + rows.map(([name2, get]) => '<tr><th scope="row">' + name2 + "</th>" + gifts.map((g) => "<td" + (get(g) ? "" : ' class="ix-missing"') + ">" + esc(get(g) || "暂无已确认内容") + "</td>").join("") + "</tr>").join("") + '</tbody></table></div></section><section class="ix-panel ix-heading"><a class="btn btn-secondary" href="' + esc(back) + '">返回候选清单</a><p class="ix-sub">取消对比不会移除收藏；至少保留2件。返回清单可继续添加。</p></section>';
    let wrap = root.querySelector(".ix-table-scroll"), hint = $("#compare-scroll-hint"), measure = () => {
      hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1;
    };
    measure(), "ResizeObserver" in window && new ResizeObserver(measure).observe(wrap), root.onclick = (e) => {
      let b = e.target.closest("[data-remove-comparison]");
      if (!b || b.disabled) return;
      let current2 = getList(id);
      current2?.selectedIds.length <= 2 || (setSelected(id, current2.selectedIds.filter((x) => x !== b.dataset.removeComparison)), location.reload());
    };
  }
  var init_compare = __esm({
    "js/pages/compare.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_wishlist();
      init_data();
      init_routes();
      init_interaction_ui();
    }
  });

  // js/feedback.js
  function getFeedbacks(giftId) {
    return read("feedbacks", []).filter((x) => x.giftId === giftId);
  }
  function getFeedbackSummary(giftId) {
    let rows = getFeedbacks(giftId);
    return rows.length ? { count: rows.length, ...Object.fromEntries(scoreKeys.map((k) => [k, rows.reduce((s, x) => s + x.scores[k], 0) / rows.length])) } : null;
  }
  async function submitFeedback({ giftId, scores, text = "", publicConsent }) {
    if (!await getGiftById(giftId)) throw new Error("礼物不存在");
    if (!scoreKeys.every((k) => Number.isInteger(scores?.[k]) && scores[k] >= 1 && scores[k] <= 5)) throw new Error("三项评分须为1–5的整数");
    if (typeof text != "string" || [...text].length > 300) throw new Error("反馈文字最多300字");
    if (publicConsent !== !0) throw new Error("请确认公开");
    let row = { id: newId("F"), giftId, scores: Object.fromEntries(scoreKeys.map((k) => [k, scores[k]])), text: text.trim(), publicConsent: !0, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
    return write("feedbacks", [...read("feedbacks", []), row]), row;
  }
  var scoreKeys, init_feedback = __esm({
    "js/feedback.js"() {
      init_define_GIFT_DATA();
      init_storage();
      init_data();
      scoreKeys = ["practicality", "thoughtfulness", "value"];
    }
  });

  // js/pages/detail.js
  var detail_exports = {};
  __export(detail_exports, {
    init: () => init3
  });
  function priceDetails(g) {
    let note = g.price_note || "", lines = [];
    return g.id === "G050" ? lines = ["示例款 129 元"] : note.includes("；") ? lines = note.split("；") : note.includes("（") && (lines = [note.slice(note.indexOf("（") + 1).replace(/）$/, "")]), lines.map((line) => '<span class="detail-price-option">' + esc(line) + "</span>").join("");
  }
  async function init3() {
    let p = params(), g = await getGiftView(p.get("id")), root = $("#page-content"), back = safeReturn(p.get("from"), "browse.html");
    if (!g) {
      root.innerHTML = '<section class="discover-panel discover-empty"><h1>未找到礼物</h1><a class="btn btn-primary" href="browse.html">返回挑礼物</a></section>';
      return;
    }
    let [all2, t] = await Promise.all([getGifts(), getTaxonomy()]), related = relatedGifts(g, all2), s = getFeedbackSummary(g.id), backName = { "search.html": "搜索与筛选结果", "wishlist.html": "候选清单", "compare.html": "候选对比", "index.html": "首页", "inspiration.html": "投稿灵感", "browse.html": "挑礼物" }[back.split("?")[0]] ?? "挑礼物", backLabel = backName === "搜索与筛选结果" ? "返回搜索结果" : "返回" + backName, tagLink = (field, value, label = value) => '<a class="tag detail-filter-link" href="' + esc(url("search", { [field]: value })) + '">' + esc(label) + "</a>", tags = giftTags(g).map((x) => t.tags.includes(x) ? tagLink("tags", x) : '<span class="tag">' + esc(x) + "</span>").join(""), facetLinks = (field, values) => values?.length ? values.map((x) => t[field].includes(x) ? tagLink(field, x) : '<span class="tag">' + esc(x) + "</span>").join("") : "暂无", category = t.categories.find((x) => x.code === g.code), categoryLink = category ? '<a class="detail-category-link" href="' + esc(url("search", { category: g.code })) + '">' + esc(category.parent + " / " + category.name) + "</a>" : esc(g.path), rows = getFeedbacks(g.id).slice().reverse(), labels2 = [["实用性", "practicality"], ["心意表达", "thoughtfulness"], ["性价比", "value"]], feedbackLink = (mode) => esc(url("feedback", { id: g.id, from: back, mode })), feedbackMarkup = '<section class="discover-panel detail-feedback" data-block="1.1-C04"><div class="detail-feedback-heading"><h2>收礼反馈</h2><span>' + rows.length + ' 条反馈</span></div><div class="discover-rating-summary">' + labels2.map(([label, key]) => "<div><span>" + label + "</span><strong>" + (s ? s[key].toFixed(1) + " / 5" : "暂无评分") + "</strong></div>").join("") + '</div><div class="detail-feedback-list">' + (rows.length ? rows.slice(0, 2).map((r) => '<article class="detail-feedback-record"><div class="detail-feedback-meta"><strong>收礼体验</strong><time>' + esc(formatDate(r.createdAt)) + '</time></div><p class="detail-feedback-scores">' + labels2.map(([label, key]) => label + " " + esc(r.scores[key]) + "/5").join(" · ") + '</p><p class="detail-feedback-text">' + esc(r.text || "未填写体验描述") + "</p></article>").join("") : '<p class="detail-feedback-empty">暂无收礼体验分享。</p>') + '</div><div class="detail-feedback-links">' + (rows.length > 2 ? '<a href="' + feedbackLink("view") + '">查看全部反馈 →</a>' : "") + '<a href="' + feedbackLink("write") + '">分享体验 →</a></div></section>';
    root.innerHTML = '<nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / ' + (backName === "首页" ? "礼物推荐" : '<a href="' + esc(back) + '">' + esc(backName) + "</a>") + ' / <span aria-current="page">礼物详情</span></nav><a class="discover-text-link discover-back" href="' + esc(back) + '">← ' + backLabel + '</a><div class="discover-detail"><div class="discover-main"><section data-block="1.1-C01" class="discover-product"><div class="discover-product-image">' + (g.imagePath ? '<img src="' + esc(g.imagePath) + '" alt="' + esc(g.name) + '" decoding="async">' : "<span>暂无图片</span>") + '</div><div><p class="discover-kicker">' + categoryLink + "</p><h1>" + esc(g.name) + "</h1><p>" + esc(g.description) + "</p></div></section>" + feedbackMarkup + '</div><div class="discover-main"><section class="discover-panel discover-detail-info" data-block="1.1-C02"><p class="discover-kicker">GIFT DETAILS</p><h2>' + esc(g.name) + '</h2><p class="discover-detail-price">' + esc(priceLabel(g)) + "</p>" + priceDetails(g) + '<p class="detail-price-hint">价格仅供参考</p><dl><dt>适合对象</dt><dd class="tags">' + facetLinks("recipient", g.recipient) + '</dd><dt>适用场合</dt><dd class="tags">' + facetLinks("occasion", g.occasion) + '</dd><dt>兴趣与属性</dt><dd class="tags">' + tags + '</dd></dl></section><section class="discover-panel discover-detail-info" data-block="1.1-C03"><h2>推荐理由与避雷提醒</h2><h3>推荐理由</h3><p>' + esc(g.reason || "暂无已确认的推荐理由。") + "</p><h3>避雷提醒</h3><p>" + esc(g.caution || "暂无已确认的注意事项。") + '</p></section><section class="discover-panel discover-action" data-block="1.1-C05"><div><h2>加入候选清单</h2><p>按收礼人收藏，数量不限；选择至少2件即可对比。</p></div><button class="btn btn-primary" data-add-gift="' + esc(g.id) + '">＋ 加入候选清单</button></section><section class="discover-panel discover-detail-related" data-block="1.1-C06"><div class="discover-section-head"><div><p class="discover-kicker">YOU MAY ALSO LIKE</p><h2>相关推荐</h2></div></div><div class="grid discover-related">' + related.map((x) => renderGiftCard(x, { returnTo: back })).join("") + "</div></section></div></div>";
  }
  var init_detail = __esm({
    "js/pages/detail.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_feedback();
      init_routes();
      init_discovery();
      init_interaction_ui();
    }
  });

  // js/pages/feedback.js
  var feedback_exports = {};
  __export(feedback_exports, {
    init: () => init4
  });
  async function init4() {
    let p = params(), id = p.get("id"), g = await getGiftView(id), root = $("#page-content");
    if (root.className = "ix-page", !g) {
      root.innerHTML = '<section class="ix-panel"><h2>未找到礼物</h2><a class="btn btn-secondary" href="browse.html">返回挑礼物</a></section>';
      return;
    }
    let origin = safeReturn(p.get("from")), back = url("detail", { id, from: origin }), mode = p.get("mode"), originName = { "search.html": "搜索结果", "wishlist.html": "候选清单", "compare.html": "候选对比", "index.html": "首页", "inspiration.html": "投稿灵感", "browse.html": "挑礼物" }[origin.split("?")[0]] ?? "挑礼物";
    function crumbs(success2 = !1) {
      return breadcrumb([[originName, origin], ["礼物详情", back], ["收礼反馈与经验分享", success2 ? url("feedback", { id, from: safeReturn(p.get("from")) }) : null], ...success2 ? [["发布成功"]] : []]);
    }
    function render() {
      let rows = getFeedbacks(id).slice().reverse(), s = getFeedbackSummary(id);
      root.innerHTML = crumbs() + '<div class="ix-heading"><div><div class="ix-kicker">Experience</div><h1 class="ix-title">收礼反馈与经验分享</h1></div><div class="ix-actions"><a class="btn btn-secondary" href="' + esc(back) + '">返回礼物详情</a><a class="btn-text" href="' + esc(origin) + '">返回' + esc(originName) + '</a></div></div><section class="ix-panel ix-gift-context">' + thumb(g) + '<div><p class="ix-kicker">当前礼物</p><h2 class="ix-section-title">' + esc(g.name) + '</h2><p class="ix-sub">' + esc(priceLabel(g)) + '</p></div></section><div class="ix-feedback-layout"><section class="ix-panel ix-stack ix-feedback-summary-panel" id="feedback-summary" tabindex="-1"><h2 class="ix-section-title">收礼体验</h2><p class="ix-sub">' + (s ? "已有 " + s.count + " 条反馈" : "暂无反馈，期待第一条真实分享。") + "</p><div>" + scoreKeys.map((k, i) => '<div class="ix-rating-summary"><span>' + labels[i] + "</span><strong>" + esc(s ? s[k].toFixed(1) + " / 5" : "暂无评分") + "</strong>" + (s ? '<div class="ix-rating-track" aria-hidden="true"><span style="width:' + Math.min(100, s[k] / 5 * 100) + '%"></span></div>' : "") + "</div>").join("") + "</div><div>" + (rows.length ? rows.map((r) => '<article class="ix-feedback-item"><div class="ix-heading"><strong>我的反馈</strong><span class="ix-sub">' + esc(formatDate(r.createdAt)) + '</span></div><div class="ix-record-scores">' + scoreKeys.map((k, i) => "<span>" + labels[i] + " <strong>" + esc(r.scores[k]) + "/5</strong></span>").join("") + "</div><p>" + esc(r.text || "未填写体验描述") + "</p></article>").join("") : '<div class="ix-empty"><span class="ix-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11.5z"/><path d="M9 11h6"/></svg></span><p>还没有人分享体验。<br>愿意的话，写下你的第一条反馈。</p></div>') + '</div></section><section class="ix-panel ix-stack ix-feedback-form-panel" id="feedback-write" tabindex="-1"><h2 class="ix-section-title">分享一次送礼或收礼体验</h2><form id="feedback-form" class="ix-stack" novalidate>' + scoreKeys.map((k, i) => '<div class="ix-rating-row"><span class="ix-label" id="label-' + k + '">' + labels[i] + ' *</span><div class="ix-ratings" role="radiogroup" aria-labelledby="label-' + k + '">' + [1, 2, 3, 4, 5].map((n) => '<label><input type="radio" name="' + k + '" value="' + n + '" aria-label="' + n + "分，" + ratingWords[n] + '"><span aria-hidden="true"><span class="ix-rating-star"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 2.5 2.9 6 6.7 1-4.8 4.7 1.1 6.6-5.9-3.1-5.9 3.1 1.1-6.6-4.8-4.7 6.7-1z"/></svg></span><span class="ix-rating-number">' + n + "</span></span></label>").join("") + '</div><span class="ix-rating-value" id="value-' + k + '" aria-live="polite">请选择评分</span></div><p class="ix-error" id="err-' + k + '" role="alert"></p>').join("") + '<div class="ix-field"><label for="experience">体验描述（选填，最多300字）</label><textarea id="experience" class="input" name="text" placeholder="可以写使用体验、适合的人，以及需要注意的地方。"></textarea><p class="ix-sub" id="char-count">0 / 300</p><p class="ix-error" id="err-text" role="alert"></p></div><label class="ix-checkbox"><input class="ix-check" type="checkbox" name="consent">我愿意公开以上反馈（不填写个人敏感信息）</label><p class="ix-error" id="err-consent" role="alert"></p><p class="ix-sub">请完成三项评分，并勾选公开确认后提交。静态演示中，反馈仅保存于当前浏览器。</p><p class="ix-error" id="err-submit" role="alert"></p><div class="ix-actions"><a class="btn btn-secondary" href="' + esc(back) + '">取消</a><button class="btn btn-primary" type="submit">发布反馈</button></div></form></section></div>';
      let f = $("#feedback-form"), area = $("#experience"), b = $('button[type="submit"]', f);
      function paintRating(group, n) {
        group.querySelectorAll("label").forEach((label, i) => label.classList.toggle("ix-star-filled", i < n));
      }
      f.querySelectorAll(".ix-ratings").forEach((group) => {
        let selected = () => Number(group.querySelector("input:checked")?.value ?? 0);
        paintRating(group, selected()), group.addEventListener("pointerover", (e) => {
          if (e.pointerType === "touch") return;
          let label = e.target.closest("label");
          label && group.contains(label) && paintRating(group, Number(label.querySelector("input").value));
        }), group.addEventListener("pointerleave", () => paintRating(group, selected()));
      }), area.oninput = () => {
        let n = [...area.value].length;
        $("#char-count").textContent = n + " / 300", $("#char-count").classList.toggle("over", n > 300), setError($("#err-text"), n > 300 ? "最多300字。" : "");
      }, f.onchange = (e) => {
        let k = e.target.name;
        scoreKeys.includes(k) ? (paintRating(e.target.closest(".ix-ratings"), Number(e.target.value)), setError($("#err-" + k), ""), $("#value-" + k).textContent = "已选 " + e.target.value + " / 5 分 · " + ratingWords[Number(e.target.value)]) : k === "consent" && setError($("#err-" + k), "");
      }, f.onsubmit = async (e) => {
        if (e.preventDefault(), b.disabled) return;
        let v = new FormData(f), scores = Object.fromEntries(scoreKeys.map((k) => [k, Number(v.get(k))])), valid = !0;
        scoreKeys.forEach((k, i) => {
          let ok = Number.isInteger(scores[k]) && scores[k] >= 1 && scores[k] <= 5;
          setError($("#err-" + k), ok ? "" : "请选择" + labels[i] + "评分。"), valid = valid && ok;
        });
        let text = v.get("text"), consent = v.has("consent"), textOk = [...text].length <= 300;
        if (setError($("#err-text"), textOk ? "" : "最多300字。"), setError($("#err-consent"), consent ? "" : "请勾选公开确认。"), !valid || !textOk || !consent) {
          let first = scoreKeys.find((k) => !(scores[k] >= 1 && scores[k] <= 5 && Number.isInteger(scores[k])));
          first ? f.querySelector('input[name="' + first + '"]').focus() : textOk ? f.querySelector('input[name="consent"]').focus() : area.focus();
          return;
        }
        b.disabled = !0, b.textContent = "正在发布…", setError($("#err-submit"), "");
        try {
          success(await submitFeedback({ giftId: id, scores, text, publicConsent: consent }));
        } catch (e2) {
          setError($("#err-submit"), e2.message);
        } finally {
          b.disabled = !1, b.textContent = "发布反馈";
        }
      };
    }
    function success(row) {
      root.innerHTML = crumbs(!0) + '<section class="ix-panel ix-stack ix-success"><span class="ix-success-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12 4 4L19 6"/></svg></span><h1 class="ix-title" tabindex="-1">反馈已发布</h1><p>感谢你分享“' + esc(g.name) + '”的收礼体验。这条反馈已关联当前礼物，可以返回查看。</p><div class="ix-status"><div><strong>已提交</strong><p>' + scoreKeys.map((k, i) => labels[i] + " " + row.scores[k] + " / 5").join(" · ") + '</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">' + esc(row.text || "未填写体验描述") + '</p></div></div><div class="ix-actions"><button class="btn btn-secondary" id="back-feedback">返回反馈页</button><a class="btn btn-primary" href="' + esc(back) + '">返回礼物详情</a></div></section>', $("#back-feedback").onclick = () => {
        render(), window.scrollTo(0, 0);
      }, window.scrollTo(0, 0), root.querySelector("h1")?.focus({ preventScroll: !0 });
    }
    if (render(), mode === "write" || mode === "view") {
      let target = $(mode === "write" ? "#feedback-write" : "#feedback-summary");
      target?.focus({ preventScroll: !0 }), target?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
  var labels, ratingWords, init_feedback2 = __esm({
    "js/pages/feedback.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_feedback();
      init_routes();
      init_interaction_ui();
      labels = ["实用性", "心意表达", "性价比"], ratingWords = ["", "很低", "较低", "一般", "较高", "很高"];
    }
  });

  // js/pages/home.js
  var home_exports = {};
  __export(home_exports, {
    init: () => init5
  });
  function quickRow([key, label, values], t, index2) {
    let [icon, description] = quickDecor[key];
    return '<section class="quick-row quick-' + key + '"><div class="quick-heading"><span class="quick-symbol">' + icon + '</span><div><span class="quick-index">0' + (index2 + 1) + " / " + description + "</span><h3>" + esc(label) + '</h3></div></div><div class="discover-quick-tags">' + values.filter((x) => t[key].includes(x)).map((v) => '<a href="' + esc(url("search", { [key]: v })) + '"><span>' + esc(v) + '</span><span class="quick-arrow" aria-hidden="true">↗</span></a>').join("") + "</div></section>";
  }
  async function init5() {
    let [g, t] = await Promise.all([getGifts(), getTaxonomy()]), quick = [["recipient", "按送礼对象", ["朋友", "同学", "恋人/伴侣", "家人/亲戚", "老师/长辈", "同事", "室友"]], ["occasion", "按送礼场合", ["生日", "纪念日", "节日", "毕业", "乔迁", "感谢"]], ["tags", "按 TA 的兴趣", ["摄影", "咖啡", "阅读", "音乐", "运动", "旅行", "手作", "宠物", "美食体验", "手游", "护肤", "数码"]]], recent = getRecentIds().map((id) => g.find((x) => x.id === id)).filter(Boolean), featured = ["G050", "G054", "G056", "G052"].map((id) => g.find((x) => x.id === id)).filter(Boolean), photos = ["G003", "G028", "G048"].map((id) => g.find((x) => x.id === id)).filter((x) => x?.imagePath);
    $("#page-content").innerHTML = `
      <section class="gift-cover" data-block="0.0-C03">
        <div class="cover-copy">
          <p class="cover-label">礼想集 &nbsp; / &nbsp; 送礼灵感指南</p>
          <h1>为 TA 挑一份<br><em>刚刚好的礼物</em></h1>
          <p>从对方的喜好出发，按场合和预算慢慢挑。</p>
          <form action="search.html">${searchBox()}</form>
          <div class="cover-links">
            <a href="browse.html">开始挑礼物 <span aria-hidden="true">→</span></a>
            <a href="inspiration.html">逛逛灵感 <span aria-hidden="true">→</span></a>
            <a href="wishlist.html">候选清单 <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="keepsakes" aria-hidden="true">
          ${photos.map((x) => `<div><img src="${esc(x.imagePath)}" alt="" decoding="async"></div>`).join("")}
          <svg viewBox="0 0 500 340" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
            <path d="M23 78Q4 54 1 57M42 63L36 33M63 55L70 39M458 120q42-9 38 12t-29 6q-10-17 23-15"/>
            <path d="M273 67C190 9 204 100 273 67C339 9 350 95 273 67Q252 86 251 104M273 67Q282 93 307 100" stroke-width="5"/>
            <path d="M78 289C34 234 8 304 92 326C130 244 78 257 78 289Z"/>
          </svg>
        </div>
      </section>
      <section class="discover-section" data-block="0.0-C01">
        <div class="discover-section-head"><h2>快捷筛选</h2><p>选一个条件，查看匹配的礼物</p></div>
        <div class="discover-quick">${quick.map((row, i) => quickRow(row, t, i)).join("")}</div>
        <div class="home-budget">
          <h3>按预算挑选</h3>
          <div class="home-budget-options">
            ${t.budgets.map((budget) => `
              <a href="${esc(url("search", { budget: budget.id }))}">
                ${esc(budgetLabel(budget))}
              </a>
            `).join("")}
          </div>
        </div>
      </section>
      <section class="section discover-section" data-block="0.0-C02">
        <div class="discover-section-head"><h2>小众灵感推荐</h2><a class="discover-text-link" href="browse.html">浏览全部分类 →</a></div>
        <div class="grid">${featured.map((x) => renderGiftCard(x, { returnTo: "index.html" })).join("")}</div>
        ${recent.length ? '<div class="recent-gifts" id="recent-gifts"><div class="discover-section-head"><h2>最近浏览</h2><button type="button" class="btn-text" id="clear-recent">清除记录</button></div><div class="grid">' + recent.map((x) => renderGiftCard(x, { returnTo: "index.html" })).join("") + "</div></div>" : ""}
      </section>`, $("#clear-recent")?.addEventListener("click", () => {
      clearRecent() && $("#recent-gifts")?.remove();
    });
  }
  var quickDecor, init_home = __esm({
    "js/pages/home.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_routes();
      init_discovery();
      init_recent();
      quickDecor = { recipient: ['<svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6M21 20v-2a6 6 0 0 0-4-5.6"/></svg>', "为谁挑选"], occasion: ['<svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 15h2M14 15h2"/></svg>', "为什么时刻"], tags: ['<svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2 14.6 9.4 22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"/></svg>', "从喜好出发"] };
    }
  });

  // js/posts.js
  function getLocalUser() {
    let id = read("user", null);
    return id || (id = newId("U"), write("user", id)), id;
  }
  function getPosts({ mine = !1 } = {}) {
    let all2 = read("posts", []);
    return mine ? all2.filter((x) => x.authorId === getLocalUser()) : all2;
  }
  function submitPost({ name: name2, author, reason, price = "", imageData = "", recipient = [], occasion = [], tags = [], attributes: attributes2 = [] }) {
    if (![name2, author, reason].every((x) => typeof x == "string" && x.trim())) throw new Error("名称、署名、推荐理由必填");
    if (imageData && (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(imageData) || imageData.length > 7e5)) throw new Error("图片格式或大小不合适");
    if (![recipient, occasion, tags, attributes2].every((a) => Array.isArray(a) && a.every((x) => typeof x == "string"))) throw new Error("标签须为字符串数组");
    let row = { id: newId("P"), authorId: getLocalUser(), name: name2.trim(), author: author.trim(), reason: reason.trim(), price: String(price), imageData, recipient, occasion, tags, attributes: attributes2, createdAt: (/* @__PURE__ */ new Date()).toISOString(), likedBy: [] };
    return write("posts", [...getPosts(), row]), row;
  }
  function toggleLike(id) {
    let all2 = getPosts(), p = all2.find((x) => x.id === id);
    if (!p) throw new Error("投稿不存在");
    let u = getLocalUser();
    return p.likedBy = p.likedBy.includes(u) ? p.likedBy.filter((x) => x !== u) : [...p.likedBy, u], write("posts", all2), { liked: p.likedBy.includes(u), count: p.likedBy.length };
  }
  var init_posts = __esm({
    "js/posts.js"() {
      init_define_GIFT_DATA();
      init_storage();
    }
  });

  // js/post-query.js
  function hotScore(post, now = Date.now()) {
    let age = Math.max(0, (now - Date.parse(post.createdAt)) / 864e5);
    return (1 + post.likedBy.length) / (1 + (Number.isFinite(age) ? age : 0));
  }
  function filterPosts(posts2, filters, sort = "hot", now = Date.now()) {
    return posts2.filter((p) => Object.entries(filters).every(([k, v]) => !v.length || v.some((x) => (p[k] ?? []).includes(x)))).sort((a, b) => (sort === "hot" ? hotScore(b, now) - hotScore(a, now) : 0) || b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id));
  }
  function postTopics(post) {
    return [...new Set(topicKeys.flatMap((k) => Array.isArray(post[k]) ? post[k] : []).filter((x) => typeof x == "string" && x.trim()))];
  }
  function filterTopicPosts(posts2, topic = "", sort = "hot", now = Date.now()) {
    return filterPosts(topic ? posts2.filter((p) => postTopics(p).includes(topic)) : posts2, {}, sort, now);
  }
  function linkedGift(post, gifts) {
    let key = canonicalName(post?.name);
    if (!key) return null;
    let matches = gifts.filter((g) => canonicalName(g.name) === key);
    return matches.length === 1 ? matches[0] : null;
  }
  var topicKeys, MAIN_TOPICS, canonicalName, init_post_query = __esm({
    "js/post-query.js"() {
      init_define_GIFT_DATA();
      topicKeys = ["recipient", "occasion", "tags", "attributes"], MAIN_TOPICS = Object.freeze(["生日", "节日", "实用", "创意", "纪念", "手作"]);
      canonicalName = (s) => String(s ?? "").normalize("NFKC").replace(/\s+/g, "").toLowerCase();
    }
  });

  // js/pages/inspiration.js
  var inspiration_exports = {};
  __export(inspiration_exports, {
    init: () => init6
  });
  async function init6() {
    let p = params(), root = $("#page-content"), gifts = [];
    try {
      gifts = await getGifts();
    } catch (e) {
      console.warn("礼物库暂不可用", e);
    }
    let mine = p.get("tab") === "mine", sort = p.get("sort") === "latest" ? "latest" : "hot", topic = p.get("topic") ?? "", limit = Math.min(1e4, Math.max(4, Number.parseInt(p.get("limit"), 10) || 4));
    root.className = "ix-page", root.innerHTML = breadcrumb([["投稿灵感"]]) + '<div class="ix-inspiration-wall ix-stack"><section class="ix-hero ix-inspiration-hero"><div class="ix-hero-art" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H8a3 3 0 1 1 3-3zM12 8h4a3 3 0 1 0-3-3z"/></svg></div><div class="ix-kicker">Share an idea</div><h1 class="ix-title">分享你的礼物灵感</h1><p>发现有趣的礼物，分享值得推荐的送礼点子。</p><a class="btn btn-primary" href="submit.html">我要投稿</a></section>' + (p.get("posted") === "1" ? '<div class="ix-status" role="status">投稿成功，感谢分享。可在“我的投稿”查看记录。</div>' : "") + '<section class="ix-panel ix-stack ix-inspiration-feed"><div class="ix-inspiration-toolbar"><div class="ix-inspiration-tabs" role="group" aria-label="投稿范围"><button type="button" id="public-tab">大家的投稿</button><button type="button" id="mine-tab">我的投稿</button></div><div class="ix-sort" aria-label="投稿排序"><button type="button" data-sort="hot">热度</button><button type="button" data-sort="latest">最新</button></div></div><div id="post-topics" class="ix-inspiration-topics" aria-label="灵感标签"></div><div class="ix-inspiration-meta"><p id="wall-count" class="ix-sub" aria-live="polite"></p></div><div class="ix-post-grid" id="post-list"></div><div class="ix-actions"><button type="button" class="btn btn-secondary" id="more-posts" hidden>查看更多</button></div></section></div>';
    let list = $("#post-list"), more = $("#more-posts"), topicsEl = $("#post-topics"), uid = getLocalUser();
    function currentUrl() {
      return url("inspiration", { tab: mine ? "mine" : null, sort: sort === "latest" ? sort : null, topic, limit: limit > 4 ? limit : null });
    }
    function sync() {
      history.replaceState(null, "", currentUrl());
    }
    function topicButton(t) {
      return '<button type="button" class="ix-topic-chip" data-topic="' + esc(t) + '" aria-pressed="' + String(t === topic) + '">' + esc(t || "全部") + "</button>";
    }
    function update({ animate = !1 } = {}) {
      let all2 = getPosts({ mine });
      topic && !MAIN_TOPICS.includes(topic) && (topic = "", sync()), topicsEl.innerHTML = '<div class="ix-topic-row">' + ["", ...MAIN_TOPICS].map(topicButton).join("") + "</div>";
      let posts2 = filterTopicPosts(all2, topic, sort);
      $("#wall-count").textContent = (topic ? "#" + topic + " · " : "") + posts2.length + " 条灵感";
      for (let [sel, on] of [["#public-tab", !mine], ["#mine-tab", mine]]) {
        let b = $(sel);
        b.classList.toggle("active", on), b.setAttribute("aria-pressed", on);
      }
      root.querySelectorAll("[data-sort]").forEach((b) => {
        let on = b.dataset.sort === sort;
        b.classList.toggle("active", on), b.setAttribute("aria-pressed", on);
      }), list.innerHTML = posts2.length ? posts2.slice(0, limit).map((post) => {
        let pic = post.editorial === !0 && /^assets\/images\/G\d{3}\.webp$/.test(post.imagePath ?? "") ? '<img src="' + esc(post.imagePath) + '" alt="' + esc(post.name) + '" loading="lazy" decoding="async">' : /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(post.imageData ?? "") ? '<img src="' + esc(post.imageData) + '" alt="' + esc(post.name) + '" loading="lazy" decoding="async">' : '<span class="ix-photo-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/></svg><small>暂无图片</small></span>', liked = post.likedBy.includes(uid), reason = post.reason ?? "", related = linkedGift(post, gifts), detail = related ? esc(url("detail", { id: related.id, from: currentUrl() })) : "", tagLinks = postTopics(post).map((t) => '<span class="ix-post-tag">#' + esc(t) + "</span>").join("");
        return '<article class="ix-post"><div class="ix-post-photo">' + (related ? '<a class="ix-post-image-link" href="' + detail + '" aria-label="查看' + esc(related.name) + '详情">' + pic + "</a>" : pic) + '</div><div class="ix-post-body"><div class="ix-post-byline">' + (post.editorial ? '<span class="ix-editorial-label">编辑精选</span>' : "") + "<span>" + esc(post.author) + " · " + esc(formatDate(post.createdAt)) + "</span></div><h3>" + esc(post.name) + '</h3><strong class="ix-post-price">' + esc(post.price || "未填写参考价格") + '</strong><div class="ix-post-topic-links">' + tagLinks + '</div><p class="ix-post-reason">' + esc(reason.length > 150 ? reason.slice(0, 150) + "…" : reason) + "</p>" + (reason.length > 150 ? '<details class="ix-post-expand"><summary>查看完整推荐理由</summary><p>' + esc(reason) + "</p></details>" : "") + '</div><div class="ix-post-foot">' + (related ? '<a class="ix-related-link" href="' + detail + '">详细信息 <span aria-hidden="true">→</span></a>' : '<span class="ix-sub">灵感分享</span>') + '<button type="button" class="btn btn-secondary ix-like" data-like="' + esc(post.id) + '" aria-pressed="' + liked + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.8 8.5c0 4.3-8.8 10-8.8 10S3.2 12.8 3.2 8.5a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8z"/></svg><span>' + (liked ? "已点赞" : "点赞") + " " + post.likedBy.length + "</span></button></div></article>";
      }).join("") : '<div class="ix-full">' + emptyState(mine ? "还没有符合条件的个人投稿" : "暂无符合条件的投稿", "试试切换到全部灵感，或分享一件值得推荐的礼物。", "submit.html", "我要投稿") + "</div>", more.hidden = posts2.length <= limit, animate && list.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches && list.animate([{ opacity: 0.55, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: "ease-out" });
    }
    function switchTab(value) {
      mine = value, topic = "", limit = 4, sync(), update({ animate: !0 });
    }
    $("#public-tab").onclick = () => switchTab(!1), $("#mine-tab").onclick = () => switchTab(!0), root.addEventListener("click", (e) => {
      let b = e.target.closest("[data-topic]");
      if (!b) return;
      topic = b.dataset.topic, limit = 4, sync(), update({ animate: !0 }), [...topicsEl.querySelectorAll("[data-topic]")].find((x) => x.dataset.topic === topic)?.focus({ preventScroll: !0 });
    }), root.querySelectorAll("[data-sort]").forEach((b) => b.onclick = () => {
      sort = b.dataset.sort, limit = 4, sync(), update({ animate: !0 });
    }), more.onclick = () => {
      limit += 4, sync(), update();
    }, list.onclick = (e) => {
      let b = e.target.closest("[data-like]");
      if (b) try {
        let id = b.dataset.like;
        toggleLike(id), update();
        let next = [...list.querySelectorAll("[data-like]")].find((x) => x.dataset.like === id);
        next && (next.focus({ preventScroll: !0 }), next.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches && next.animate([{ transform: "scale(.96)" }, { transform: "scale(1.06)" }, { transform: "none" }], { duration: 220 }));
      } catch (e2) {
        showToast(e2.message);
      }
    }, p.has("posted") && sync(), update();
  }
  var init_inspiration = __esm({
    "js/pages/inspiration.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_posts();
      init_routes();
      init_interaction_ui();
      init_data();
      init_post_query();
    }
  });

  // js/pages/search.js
  var search_exports = {};
  __export(search_exports, {
    init: () => init7
  });
  function matchNote(g, q, t, b) {
    let values = ["recipient", "occasion", "tags"].flatMap((k) => (q[k] ?? []).filter((x) => (g[k] ?? []).includes(x)));
    return q.category && values.push(t.categories.find((x) => x.code === q.category)?.name ?? ""), b && values.push(budgetLabel(b)), q.q && values.push("关键词：" + q.q), [...new Set(values.filter(Boolean))].join(" · ");
  }
  function sortMarkup(value) {
    let title = sortOptions.find(([v]) => v === value)?.[1] ?? sortOptions[0][1];
    return '<div class="search-sort" data-block="1.2-C02"><span id="sort-label">排序</span><details class="search-sort-menu"><summary aria-labelledby="sort-label sort-current"><span id="sort-current">' + esc(title) + '</span><span class="search-sort-arrow" aria-hidden="true"></span></summary><div class="search-sort-options" role="group" aria-labelledby="sort-label">' + sortOptions.map(([v, l]) => '<button type="button" data-sort-value="' + esc(v) + '" aria-pressed="' + (v === value) + '"><span>' + esc(l) + '</span><span class="sort-check" aria-hidden="true">✓</span></button>').join("") + '</div></details><input type="hidden" name="sort" value="' + esc(value) + '"></div>';
  }
  async function init7() {
    let [all2, t] = await Promise.all([getGifts(), getTaxonomy()]), initial = readQuery(params(), t), root = $("#page-content");
    root.innerHTML = '<div class="discover-page-heading"><nav class="discover-crumb" aria-label="当前位置"><a href="index.html">首页</a> / <a href="browse.html">挑礼物</a> / <span aria-current="page">搜索与筛选结果</span></nav><p class="discover-kicker">YOUR SEARCH</p><h1>搜索与筛选结果</h1></div><form class="discover-layout search-layout" id="discovery-form"><section class="discover-panel search-query-panel"><h2>搜索礼物</h2>' + searchBox(initial.q) + "</section>" + filterPanel(t, initial, { category: !0 }) + '<div class="discover-main search-results-main"><section class="search-results-section" data-block="1.2-C01"><div class="discover-result-head"><div><h2 aria-live="polite">匹配礼物 <span id="match-count">0</span> 件</h2><p>根据当前关键词与筛选条件展示</p></div>' + sortMarkup(initial.sort) + '</div><div class="discover-selected search-selected" id="selected-conditions"></div><p class="discover-sort-note" id="sort-note" hidden></p><p class="discover-sort-note" id="vocab-note" hidden></p><div id="result-cards"></div></section></div></form>';
    let form = $("#discovery-form"), results = $("#result-cards");
    function render(q, { record = !1, animate = !1 } = {}) {
      let matched = filterGifts(all2, q, t), sorted = sortGifts(matched, q.sort), selected = chips(t, q), b = t.budgets.find((x) => x.id === q.budget), back = url("search", q);
      record && back !== location.pathname.split("/").pop() + location.search && history.pushState(null, "", back), $("#selected-conditions").innerHTML = "<strong>已选条件</strong><div>" + (selected || '<span class="muted">全部礼物 · 暂无筛选条件</span>') + "</div>" + (selected ? '<a class="discover-text-link search-clear-all" href="search.html">清除全部</a>' : ""), $("#match-count").textContent = matched.length;
      let terms = [...new Set(q.q.split(/\s+/).flatMap(expansions))].filter((x) => x.toLowerCase() !== q.q.toLowerCase()), vocab = $("#vocab-note");
      vocab.hidden = !terms.length, vocab.textContent = terms.length ? "已同时匹配词表中的相关优选术语：" + terms.join("、") : "";
      let relaxed = [["仅搜索关键词", { q: q.q, sort: q.sort }], ["取消关键词", { ...q, q: "" }], ["不限预算", { ...q, budget: "" }], ["查看全部礼物", {}]].filter(([label, next]) => url("search", next) !== back && filterGifts(all2, next, t).length > 0), suggested = searchSuggestions(q.q, all2, t).filter((x) => x.value !== q.q && filterGifts(all2, { q: x.value }, t).length > 0).slice(0, 4), alternatives = '<div class="search-alternatives">' + relaxed.map(([label, next]) => '<a class="btn btn-secondary" href="' + esc(url("search", next)) + '">' + label + "</a>").join("") + suggested.map((x) => '<a class="btn btn-secondary" href="' + esc(url("search", { q: x.value })) + '">' + esc(x.value) + "</a>").join("") + "</div>", note = $("#sort-note");
      note.hidden = q.sort !== "practicality", note.textContent = q.sort === "practicality" ? "已将标注“实用”的礼物优先展示；其他礼物按原有顺序排列。" : "", results.innerHTML = sorted.length ? '<div class="grid discover-results">' + sorted.map((g) => renderGiftCard(g, { returnTo: back, budgetNote: partialBudget(g, b) ? "部分款式符合预算" : "", matchNote: matchNote(g, q, t, b) })).join("") + "</div>" : '<section class="discover-panel discover-empty"><span aria-hidden="true">⌕</span><h2>没有符合当前条件的礼物</h2><p>可以减少筛选条件、放宽预算区间，或先回首页看看灵感推荐。</p>' + alternatives + '<div><a class="discover-text-link" href="index.html">返回首页寻找灵感</a></div></section>', updateFilterCounts(form, matched.length), animate && results.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches && results.animate([{ opacity: 0.65, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "ease-out" });
    }
    function apply() {
      render(formQuery(form, t), { record: !0, animate: !0 });
    }
    let sortMenu = form.querySelector(".search-sort-menu"), sortTrigger = sortMenu.querySelector("summary"), sortInput = form.elements.namedItem("sort");
    sortMenu.addEventListener("click", (e) => {
      let option = e.target.closest("button[data-sort-value]");
      if (!option) return;
      let value = option.dataset.sortValue;
      sortOptions.some(([v]) => v === value) && (sortInput.value = value, $("#sort-current").textContent = sortOptions.find(([v]) => v === value)[1], sortMenu.querySelectorAll("button[data-sort-value]").forEach((b) => b.setAttribute("aria-pressed", String(b === option))), sortMenu.open = !1, sortTrigger.focus(), apply());
    }), document.addEventListener("click", (e) => {
      sortMenu.open && !sortMenu.contains(e.target) && (sortMenu.open = !1);
    }), sortMenu.addEventListener("keydown", (e) => {
      e.key === "Escape" && sortMenu.open && (e.preventDefault(), sortMenu.open = !1, sortTrigger.focus());
    }), sortMenu.addEventListener("focusout", (e) => {
      e.relatedTarget && !sortMenu.contains(e.relatedTarget) && (sortMenu.open = !1);
    }), form.onsubmit = (e) => {
      e.preventDefault(), apply();
    }, form.onchange = (e) => {
      (e.target.name === "sort" || e.target.closest(".discover-filter")) && apply();
    }, window.onpopstate = () => {
      location.reload();
    }, render(initial);
  }
  var sortOptions, init_search = __esm({
    "js/pages/search.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_data();
      init_routes();
      init_discovery();
      init_search_terms();
      sortOptions = [["", "默认顺序"], ["price", "价格下限从低到高"], ["practicality", "实用标签优先"]];
    }
  });

  // js/pages/submit.js
  var submit_exports = {};
  __export(submit_exports, {
    init: () => init8
  });
  async function init8() {
    let vocab = await getPostFacets(), root = $("#page-content"), imageData = "", imageError = "", reading = !1, version = 0;
    root.className = "ix-page", root.innerHTML = breadcrumb([["投稿灵感", "inspiration.html"], ["投稿表单"]]) + '<div class="ix-layout"><aside class="ix-side"><h2 class="ix-section-title">表单区块</h2><nav class="ix-nav ix-form-nav" aria-label="表单区块"><a class="ix-nav-item" href="#basic"><span class="ix-nav-step">01</span><span>基本信息与图片</span></a><a class="ix-nav-item" href="#labels"><span class="ix-nav-step">02</span><span>选择分类标签</span></a><a class="ix-nav-item" href="#submit-actions"><span class="ix-nav-step">03</span><span>检查并提交</span></a></nav><hr class="ix-divider"><a class="btn btn-secondary" href="inspiration.html">返回投稿灵感</a></aside><div class="ix-stack"><div><div class="ix-kicker">Your inspiration</div><h1 class="ix-title">分享一个礼物点子</h1><p class="ix-sub">填写基本信息，再选择适合的分类标签。</p></div><form id="post-form" class="ix-stack" novalidate><section class="ix-panel ix-stack ix-form-section" id="basic"><h2 class="ix-section-title"><span class="ix-step">01</span>基本信息填写（含图片）</h2><div class="ix-form-grid"><div class="ix-field"><label for="gift-name">礼物名称 *</label><input class="input" id="gift-name" name="name" required><p class="ix-error" id="err-name" role="alert"></p></div><div class="ix-field"><label for="post-author">投稿署名 *</label><input class="input" id="post-author" name="author" required><p class="ix-error" id="err-author" role="alert"></p></div><div class="ix-field"><label for="post-price">参考价格（选填）</label><input class="input" id="post-price" name="price" placeholder="例如：100–200元"></div><div class="ix-field"><label for="post-image">上传礼物图片（选填）</label><div class="ix-upload"><div class="ix-upload-heading"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/></svg><span>选择礼物图片</span></div><input type="file" id="post-image" accept="image/png,image/jpeg,image/webp"><p class="ix-sub">PNG、JPEG、WebP，最大500KB。选择后可预览或移除图片。</p><p class="ix-upload-state" id="upload-state" aria-live="polite"></p><div class="ix-preview" id="image-preview"></div><button class="btn-text" type="button" id="remove-image" hidden>移除图片</button></div><p class="ix-error" id="err-image" role="alert"></p></div><div class="ix-field ix-full"><label for="post-reason">推荐理由 *</label><textarea class="input" id="post-reason" name="reason" required placeholder="为什么值得推荐？适合怎样的人？"></textarea><p class="ix-error" id="err-reason" role="alert"></p></div></div></section><section class="ix-panel ix-stack ix-form-section" id="labels"><h2 class="ix-section-title"><span class="ix-step">02</span>分类标签选择</h2><div class="ix-label-grid">' + facets.map(([k, label]) => tagPicker(k, label, vocab[k])).join("") + '</div><p class="ix-sub">标签选填，与灵感墙的筛选词保持一致。</p></section><section class="ix-panel ix-stack ix-form-section" id="submit-actions"><h2 class="ix-section-title"><span class="ix-step">03</span>提交操作</h2><div class="ix-progress-wrap"><p class="ix-sub" id="post-progress" aria-live="polite">必填项完成 0 / 3</p><div class="ix-form-meter" aria-hidden="true"><i></i><i></i><i></i></div></div><p class="ix-sub">请检查必填项。投稿仅保存在当前浏览器。</p><p class="ix-error" id="err-submit" role="alert"></p><div class="ix-actions"><a class="btn btn-secondary" href="inspiration.html">取消</a><button class="btn btn-primary" type="submit">提交灵感</button></div></section></form></div></div>';
    let f = $("#post-form"), file = $("#post-image"), preview = $("#image-preview"), remove = $("#remove-image"), b = $('button[type="submit"]', f), uploadState = $("#upload-state"), sectionLinks = [...root.querySelectorAll('.ix-nav a[href^="#"]')], markSection = (id) => sectionLinks.forEach((a) => {
      let on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on), on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
    });
    if (markSection("basic"), sectionLinks.forEach((a) => a.addEventListener("click", () => markSection(a.hash.slice(1)))), "IntersectionObserver" in window) {
      let observer = new IntersectionObserver((entries) => {
        let visible = entries.filter((e) => e.isIntersecting).sort((a, b2) => a.boundingClientRect.top - b2.boundingClientRect.top);
        visible.length && markSection(visible[0].target.id);
      }, { rootMargin: "-12% 0px -55% 0px" });
      ["basic", "labels", "submit-actions"].forEach((id) => observer.observe(document.getElementById(id)));
    }
    let progress = () => {
      let n = ["name", "author", "reason"].filter((k) => f.elements.namedItem(k).value.trim()).length;
      $("#post-progress").textContent = "必填项完成 " + n + " / 3", f.querySelectorAll(".ix-form-meter i").forEach((el, i) => el.classList.toggle("filled", i < n));
    };
    progress(), remove.onclick = () => {
      uploadState.textContent = "图片已移除", version++, imageData = "", imageError = "", reading = !1, file.value = "", preview.innerHTML = "", remove.hidden = !0, b.disabled = !1, setError($("#err-image"), "");
    }, file.onchange = async () => {
      let token = ++version, img = file.files[0];
      if (imageData = "", imageError = "", preview.innerHTML = "", remove.hidden = !img, setError($("#err-image"), ""), reading = !!img, b.disabled = reading, uploadState.textContent = img ? "正在读取图片…" : "", !!img)
        try {
          if (!["image/png", "image/jpeg", "image/webp"].includes(img.type)) throw new Error("请选择 PNG、JPEG 或 WebP 图片。");
          if (img.size > 500 * 1024) throw new Error("图片不能超过500KB。");
          let value = await readImage(img);
          if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) throw new Error("图片格式不正确。");
          let decoded = new Image();
          if (decoded.src = value, await decoded.decode(), token !== version) return;
          imageData = value, uploadState.textContent = "图片已就绪 · " + Math.ceil(img.size / 1024) + " KB", preview.innerHTML = '<img src="' + esc(value) + '" alt="投稿图片预览">';
        } catch (e) {
          token === version && (uploadState.textContent = "图片读取未完成", imageError = "图片无效：" + e.message, setError($("#err-image"), imageError));
        } finally {
          token === version && (reading = !1, b.disabled = !1);
        }
    }, f.onchange = (e) => {
      let d = e.target.closest("[data-picker]");
      d && updatePicker(d);
    }, f.oninput = (e) => {
      ["name", "author", "reason"].includes(e.target.name) && (setError($("#err-" + e.target.name), ""), progress());
    }, f.onsubmit = (e) => {
      if (e.preventDefault(), reading || b.disabled) return;
      let v = new FormData(f), valid = !0;
      for (let [k, label] of [["name", "礼物名称"], ["author", "投稿署名"], ["reason", "推荐理由"]]) {
        let ok = !!String(v.get(k) ?? "").trim();
        setError($("#err-" + k), ok ? "" : "请填写" + label + "。"), valid = valid && ok;
      }
      if (imageError && (setError($("#err-image"), imageError), valid = !1), !valid) {
        let err = f.querySelector(".ix-error:not(:empty)"), input = err?.closest(".ix-field")?.querySelector("input,textarea");
        input ? input.focus() : err?.scrollIntoView({ block: "center" });
        return;
      }
      b.disabled = !0, b.textContent = "正在提交…", setError($("#err-submit"), "");
      try {
        submitPost({ name: v.get("name"), author: v.get("author"), reason: v.get("reason"), price: v.get("price"), imageData, ...selectedTags(f) }), location.href = url("inspiration", { posted: 1 });
      } catch (e2) {
        setError($("#err-submit"), e2.message), b.disabled = !1, b.textContent = "提交灵感";
      }
    };
  }
  var readImage, init_submit = __esm({
    "js/pages/submit.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_posts();
      init_routes();
      init_interaction_ui();
      readImage = (file) => new Promise((resolve, reject) => {
        let r = new FileReader();
        r.onload = () => resolve(r.result), r.onerror = () => reject(new Error("图片读取失败。")), r.readAsDataURL(file);
      });
    }
  });

  // js/pages/wishlist.js
  var wishlist_exports = {};
  __export(wishlist_exports, {
    init: () => init9
  });
  async function init9() {
    let p = params(), root = $("#page-content"), id = getList(p.get("list"))?.id ?? getLists()[0]?.id ?? null, pending = p.get("pending"), undo = null, notice = p.get("added") ? "已加入候选清单。" : "", busy = !1, query = p.get("q") ?? "", order = ["price-asc", "price-desc", "name"].includes(p.get("order")) ? p.get("order") : "";
    pending && !await getGiftView(pending) && (pending = null, notice = "未找到待加入礼物。");
    function currentUrl() {
      return url("wishlist", { list: id, pending, q: query, order });
    }
    function sync() {
      history.replaceState(null, "", currentUrl());
    }
    function applyView() {
      let rows = $("#wishlist-rows");
      if (!rows) return;
      let words = query.normalize("NFKC").toLowerCase().trim().split(/\s+/).filter(Boolean), items = [...rows.querySelectorAll("[data-gift-row]")];
      items.sort((a, b) => {
        let ap = a.dataset.price === "" ? 1 / 0 : Number(a.dataset.price), bp = b.dataset.price === "" ? 1 / 0 : Number(b.dataset.price);
        return order === "price-asc" || order === "price-desc" ? ap === 1 / 0 || bp === 1 / 0 ? ap === bp ? Number(a.dataset.index) - Number(b.dataset.index) : ap === 1 / 0 ? 1 : -1 : (order === "price-asc" ? ap - bp : bp - ap) || Number(a.dataset.index) - Number(b.dataset.index) : order === "name" && a.dataset.name.localeCompare(b.dataset.name, "zh-CN") || Number(a.dataset.index) - Number(b.dataset.index);
      });
      let visible = 0;
      for (let row of items)
        row.hidden = !words.every((w) => row.dataset.search.includes(w)), row.hidden || visible++, rows.append(row), row.querySelectorAll("a[data-detail-link]").forEach((a) => a.href = url("detail", { id: row.dataset.giftRow, from: currentUrl() })), row.querySelectorAll("a[data-feedback-link]").forEach((a) => a.href = url("feedback", { id: row.dataset.giftRow, from: currentUrl(), mode: "write" }));
      $("#wishlist-visible").textContent = visible + " / " + items.length + " 件", $("#wishlist-no-match").hidden = visible !== 0 || items.length === 0;
    }
    function compareHint(n) {
      return n >= 2 ? "可开始对比，或继续选择更多礼物。" : n === 1 ? "请再选择1件礼物，即可开始对比。" : "至少勾选2件礼物即可对比，数量不限。";
    }
    async function render() {
      let lists2 = getLists(), l = getList(id), gs = l ? await Promise.all(l.giftIds.map(getGiftView)) : [], count = l?.giftIds.length ?? 0, n = l?.selectedIds.length ?? 0, duplicate = l?.giftIds.includes(pending), pg = pending ? await getGiftView(pending) : null;
      root.className = "ix-page", root.innerHTML = breadcrumb([["候选清单", l ? "wishlist.html" : null], ...l ? [[listTitle(l)]] : []]) + '<div><div class="ix-kicker">Wishlist</div><h1 class="ix-title">候选清单</h1><p class="ix-sub">按收礼人整理礼物，再挑选最合适的心意。</p></div><div class="ix-layout"><aside class="ix-side"><h2 class="ix-section-title">清单分组</h2><div class="ix-nav">' + lists2.map((x) => '<button class="ix-nav-item ' + (x.id === id ? "active" : "") + '" data-list="' + esc(x.id) + '" aria-pressed="' + (x.id === id) + '"><span><strong>' + esc(listTitle(x)) + "</strong></span><span>" + x.giftIds.length + " 件</span></button>").join("") + '</div><button class="btn btn-secondary" id="new-list">＋ 新建收礼人清单</button></aside><div class="ix-stack">' + (l ? '<section class="ix-panel ix-heading ix-collection-heading"><div class="ix-stack"><h2 class="ix-section-title">' + esc(listTitle(l)) + '</h2><p class="ix-sub">已收藏 ' + count + ' 件</p></div><button class="btn btn-secondary" id="rename-list">重命名</button></section>' : '<section class="ix-panel"><h2 class="ix-section-title">我的清单</h2><p class="ix-sub">先创建一份收礼人清单。</p></section>') + '<section class="ix-panel ix-stack ix-collection-items"><div class="ix-heading"><h2 class="ix-section-title">候选礼物</h2><div class="ix-wishlist-selection"><span class="ix-sub">' + count + " 件</span>" + (count ? '<button type="button" class="btn btn-secondary" id="select-all">全选当前结果</button><button type="button" class="btn btn-text" id="select-none">取消全选</button>' : "") + "</div></div>" + (gs.length ? '<div class="ix-wishlist-tools"><label>清单内搜索<input class="input" id="wishlist-query" placeholder="礼物名称、标签或关键词" value="' + esc(query) + '"></label><label>排序<select class="input" id="wishlist-order">' + [["", "收藏顺序"], ["price-asc", "价格下限从低到高"], ["price-desc", "价格下限从高到低"], ["name", "按名称"]].map(([k, t]) => '<option value="' + k + '" ' + (order === k ? "selected" : "") + ">" + t + "</option>").join("") + '</select></label><p class="ix-sub" id="wishlist-visible" aria-live="polite"></p></div><p class="ix-sub" id="wishlist-no-match" hidden>没有匹配的收藏，请调整关键词。</p><div id="wishlist-rows" class="ix-stack">' + gs.map((g, i) => {
        let gid = l.giftIds[i], detail = esc(url("detail", { id: gid, from: currentUrl() })), search = [g?.name, g?.description, ...g ? giftTags(g) : []].join(" ").normalize("NFKC").toLowerCase();
        return '<div class="ix-gift-row" data-gift-row="' + esc(gid) + '" data-index="' + i + '" data-price="' + esc(Number.isFinite(g?.price_min) ? g.price_min : "") + '" data-name="' + esc(g?.name ?? gid) + '" data-search="' + esc(search) + '"><input class="ix-check ix-collection-check" type="checkbox" data-select="' + esc(gid) + '" aria-label="选择' + esc(g?.name ?? gid) + '" ' + (l.selectedIds.includes(gid) ? "checked" : "") + ">" + (g ? '<a class="ix-wishlist-thumb-link" data-detail-link href="' + detail + '" aria-label="查看' + esc(g.name) + '详情">' + thumb(g) + "</a>" : thumb(g)) + '<div class="ix-gift-main"><a data-detail-link href="' + detail + '">' + esc(g?.name ?? "礼物记录缺失") + "</a>" + tagsHtml(g ? giftTags(g) : []) + '</div><div class="ix-gift-end"><strong class="ix-row-price">' + esc(g ? priceLabel(g) : "暂无参考价格") + '</strong><div class="ix-wishlist-row-actions">' + (g ? '<a class="btn btn-secondary ix-view-detail" data-detail-link href="' + detail + '">查看详情</a><a class="btn-text ix-share-experience" data-feedback-link href="' + esc(url("feedback", { id: gid, from: currentUrl(), mode: "write" })) + '">分享体验</a>' : "") + '<button type="button" class="btn-text" data-remove="' + esc(gid) + '">移除</button></div></div></div>';
      }).join("") + '</div><div class="ix-heading"><a class="btn btn-secondary" href="browse.html">＋ 继续挑礼物</a><p class="ix-sub">可随时移除或继续收藏，点击详情可查看和分享收礼体验。</p></div>' : emptyState(l ? "这份清单还没有礼物" : "还没有候选清单", l ? "先去挑选，再把喜欢的礼物加入这里。" : "新建清单后即可保存礼物。", l ? "browse.html" : null, "去挑礼物")) + (notice ? '<div class="ix-status" role="status"><span>' + esc(notice) + "</span>" + (undo ? '<button class="btn btn-secondary" id="undo-remove">撤销</button>' : "") + "</div>" : "") + (pg ? '<div class="ix-status"><div><strong>' + esc(duplicate ? "该礼物已在当前清单中" : "待加入：" + pg.name) + '</strong><p class="ix-sub">' + esc(duplicate ? "请选择其他清单，或取消本次添加。" : "确认后将礼物加入当前清单。") + '</p></div><div class="ix-actions"><button class="btn btn-secondary" id="other-list">选择其他清单</button><button class="btn btn-primary" id="confirm-pending" ' + (!l || duplicate ? "disabled" : "") + '>确认加入此清单</button><button class="btn-text" id="cancel-pending">取消</button></div></div>' : "") + '</section><section class="ix-panel ix-heading ix-compare-action" id="compare-bar"><div aria-live="polite"><h2 class="ix-section-title">已选 ' + n + ' 件</h2><p class="ix-sub">' + compareHint(n) + '</p></div><button class="btn btn-primary" id="compare" ' + (canCompare(id) ? "" : "disabled") + ">开始对比（" + n + "）</button></section></div></div>", applyView();
    }
    root.onclick = async (e) => {
      let b = e.target.closest("button");
      if (!(!b || b.disabled || busy)) {
        busy = !0;
        try {
          if (b.dataset.list)
            id = b.dataset.list, undo = null, notice = "", query = "", order = "", sync(), await render();
          else if (b.id === "new-list" || b.id === "rename-list") editListDialog({ list: b.id === "rename-list" ? getList(id) : null, onSave: async (l) => {
            id = l.id, notice = (b.id === "new-list" ? "已创建“" : "已重命名为“") + listTitle(l) + "”。", undo = null, sync(), await render();
          } });
          else if (b.id === "other-list") await openWishlistModal(pending);
          else if (b.id === "cancel-pending")
            pending = null, sync(), await render();
          else if (b.dataset.remove) {
            let l = getList(id), gid = b.dataset.remove, g = await getGiftView(gid);
            undo = { listId: id, gid, index: l.giftIds.indexOf(gid), selected: l.selectedIds.includes(gid), name: g?.name ?? gid }, removeGift(id, gid), notice = "已移除“" + undo.name + "”。", await render();
          } else if (b.id === "undo-remove" && undo) {
            let r = await restoreGift(undo.listId, undo.gid, undo.index, undo.selected);
            r.ok ? (notice = "已恢复“" + undo.name + "”。", undo = null) : notice = wishlistMessage(r.code), await render();
          } else if (b.id === "confirm-pending") {
            let r = await addToWishlist(id, pending);
            r.ok ? (pending = null, undo = null, notice = "已加入候选清单。", sync()) : notice = wishlistMessage(r.code), await render();
          } else b.id === "select-all" || b.id === "select-none" ? (setSelected(id, b.id === "select-all" ? [...getList(id).selectedIds, ...[...root.querySelectorAll("[data-gift-row]:not([hidden])")].map((x) => x.dataset.giftRow)] : []), await render()) : b.id === "compare" && canCompare(id) && (location.href = url("compare", { list: id, pending, q: query, order }));
        } catch (e2) {
          showToast(e2.message);
        } finally {
          busy = !1;
        }
      }
    }, root.oninput = (e) => {
      e.target.id === "wishlist-query" && (query = e.target.value, sync(), applyView());
    }, root.onchange = (e) => {
      if (e.target.id === "wishlist-order") {
        order = e.target.value, sync(), applyView();
        return;
      }
      if (e.target.matches("[data-select]"))
        try {
          let l = setSelected(id, [...root.querySelectorAll("[data-select]:checked")].map((x) => x.dataset.select)), n = l.selectedIds.length, b = $("#compare");
          b.disabled = !canCompare(id), b.textContent = "开始对比（" + n + "）", $("#compare-bar h2").textContent = "已选 " + n + " 件", $("#compare-bar p").textContent = compareHint(n);
        } catch (e2) {
          showToast(e2.message);
        }
    }, sync(), await render();
  }
  var init_wishlist2 = __esm({
    "js/pages/wishlist.js"() {
      init_define_GIFT_DATA();
      init_common();
      init_wishlist();
      init_wishlist_modal();
      init_data();
      init_routes();
      init_interaction_ui();
    }
  });

  // js/app.js
  init_define_GIFT_DATA();
  init_common();
  init_wishlist_modal();

  // js/starter-data.js
  init_define_GIFT_DATA();
  init_storage();
  var posts = [
    {
      id: "EDITOR-P1",
      authorId: "EDITOR",
      author: "礼想集编辑",
      name: "陶艺DIY手作体验",
      reason: "周末一起做陶艺，适合想送朋友一次共同体验的人。可以一起挑选杯子或小碗的造型，完成后还能留下亲手制作的纪念品。提前确认烧制和取件时间。",
      price: "100–300元",
      imagePath: "assets/images/G049.webp",
      imageData: "",
      recipient: [
        "朋友",
        "同学",
        "恋人/伴侣"
      ],
      occasion: [
        "生日",
        "节日",
        "约会"
      ],
      tags: [
        "陶艺",
        "手作",
        "DIY",
        "线下体验"
      ],
      attributes: [],
      editorial: !0,
      createdAt: "2026-12-13T12:00:00+08:00",
      likedBy: []
    },
    {
      id: "EDITOR-P2",
      authorId: "EDITOR",
      author: "礼想集编辑",
      name: "定制照片书（纪念相册）",
      reason: "将旅行、毕业或日常合照整理成一本照片书，搭配简短寄语，适合生日或纪念日。制作前记得检查照片清晰度，并预留制作时间。",
      price: "10–250元",
      imagePath: "assets/images/G050.webp",
      imageData: "",
      recipient: [
        "朋友",
        "同学",
        "恋人/伴侣"
      ],
      occasion: [
        "毕业",
        "生日",
        "纪念日"
      ],
      tags: [
        "照片定制",
        "相册",
        "文创"
      ],
      attributes: [
        "纪念"
      ],
      editorial: !0,
      createdAt: "2026-12-13T12:00:00+08:00",
      likedBy: []
    },
    {
      id: "EDITOR-P3",
      authorId: "EDITOR",
      author: "礼想集编辑",
      name: "香薰蜡烛",
      reason: "香薰蜡烛适合喜欢布置房间的人，能为日常休息增添氛围，预算也比较容易控制。挑选前可以先了解对方喜欢的香型。",
      price: "30–50元",
      imagePath: "assets/images/G037.webp",
      imageData: "",
      recipient: [
        "恋人/伴侣",
        "朋友",
        "同学",
        "同事"
      ],
      occasion: [
        "生日",
        "节日"
      ],
      tags: [
        "香氛",
        "居家生活"
      ],
      attributes: [],
      editorial: !0,
      createdAt: "2026-12-13T12:00:00+08:00",
      likedBy: []
    },
    {
      id: "EDITOR-P4",
      authorId: "EDITOR",
      author: "礼想集编辑",
      name: "不锈钢保温运动水杯",
      reason: "保温运动水杯适合健身、跑步和通勤，日常使用频率较高。挑选时注意容量、密封性和清洗是否方便。",
      price: "50–200元",
      imagePath: "assets/images/G019.webp",
      imageData: "",
      recipient: [
        "朋友",
        "同学",
        "家人/亲戚"
      ],
      occasion: [
        "生日",
        "开学",
        "节日"
      ],
      tags: [
        "健身",
        "户外活动"
      ],
      attributes: [
        "实用"
      ],
      editorial: !0,
      createdAt: "2026-12-13T12:00:00+08:00",
      likedBy: []
    }
  ], lists = [
    {
      id: "START-L1",
      recipient: "朋友",
      name: "生日礼物",
      giftIds: [
        "G050",
        "G049",
        "G029"
      ],
      selectedIds: [
        "G050",
        "G049"
      ]
    },
    {
      id: "START-L2",
      recipient: "家人",
      name: "日常关怀",
      giftIds: [
        "G041",
        "G034"
      ],
      selectedIds: []
    }
  ];
  function initStarterData() {
    if (read("starter-seeded-v1", !1)) return;
    let existingPosts = read("posts", []), existingLists = read("lists", []);
    write("posts", [...existingPosts, ...posts.filter((p) => !existingPosts.some((x) => x.id === p.id))]), existingLists.length || write("lists", lists), write("starter-seeded-v1", !0);
  }

  // js/app.js
  init_recent();
  init_data();

  // js/search-assist.js
  init_define_GIFT_DATA();
  init_common();
  init_search_terms();
  var KEY = "lixiangji:search-history:v1";
  function recentSearches() {
    try {
      let a = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(a) ? a.filter((x) => typeof x == "string").slice(0, 6) : [];
    } catch {
      return [];
    }
  }
  function recordSearch(q) {
    if (q = String(q ?? "").trim(), !!q)
      try {
        localStorage.setItem(KEY, JSON.stringify([q, ...recentSearches().filter((x) => x !== q)].slice(0, 6)));
      } catch {
      }
  }
  function bindSearchAssist(gifts, t) {
    let input = document.querySelector(".discover-search input[name=q]");
    if (!input) return;
    let host = input.closest(".discover-search"), form = input.form, wrap = document.createElement("div");
    wrap.className = "search-assist-wrap", host.after(wrap);
    let panel = document.createElement("div");
    panel.className = "search-assist", panel.hidden = !0, wrap.append(panel), input.autocomplete = "off", input.setAttribute("aria-controls", "search-assist-list"), input.setAttribute("aria-expanded", "false"), panel.id = "search-assist-list";
    let close = () => {
      panel.hidden = !0, input.setAttribute("aria-expanded", "false");
    };
    function render() {
      let q = input.value.trim(), suggestions = q ? searchSuggestions(q, gifts, t) : [], recent = recentSearches(), buttons = (a) => a.map((x) => '<button type="button" data-query="' + esc(x.value) + '"><span>' + esc(x.value) + "</span>" + (x.type ? "<small>" + esc(x.type) + "</small>" : "") + "</button>").join("");
      panel.innerHTML = q ? suggestions.length ? "<p>搜索建议</p>" + buttons(suggestions) : "<p>暂无联想词，可直接搜索。</p>" : (recent.length ? '<div class="search-assist-head"><p>最近搜索</p><button type="button" data-clear-history>清除</button></div>' + buttons(recent.map((value) => ({ value }))) : "") + "<p>快捷搜索</p>" + buttons(["生日", "摄影", "手作", "实用"].map((value) => ({ value }))), panel.hidden = !1, input.setAttribute("aria-expanded", "true");
    }
    input.addEventListener("focus", render), input.addEventListener("input", render), input.addEventListener("keydown", (e) => {
      e.key === "Escape" && close(), e.key === "ArrowDown" && !panel.hidden && (e.preventDefault(), panel.querySelector("[data-query]")?.focus());
    }), panel.addEventListener("keydown", (e) => {
      let buttons = [...panel.querySelectorAll("[data-query]")], i = buttons.indexOf(document.activeElement);
      e.key === "Escape" && (input.focus(), close()), buttons.length && ["ArrowDown", "ArrowUp"].includes(e.key) && (e.preventDefault(), buttons[(i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length]?.focus());
    }), panel.addEventListener("click", (e) => {
      let b = e.target.closest("[data-query]");
      if (b)
        input.value = b.dataset.query, close(), recordSearch(input.value), form.requestSubmit();
      else if (e.target.closest("[data-clear-history]")) {
        try {
          localStorage.removeItem(KEY);
        } catch {
        }
        render();
      }
    }), form.addEventListener("submit", () => {
      recordSearch(input.value), close();
    }), document.addEventListener("pointerdown", (e) => {
      !host.contains(e.target) && !panel.contains(e.target) && close();
    }), document.addEventListener("focusin", (e) => {
      !host.contains(e.target) && !panel.contains(e.target) && close();
    }), document.body.dataset.page === "search" && recordSearch(input.value);
  }

  // js/navigation-state.js
  init_define_GIFT_DATA();
  var KEY2 = "lixiangji:navigation:v1", browsePages = /* @__PURE__ */ new Set(["index.html", "browse.html", "search.html", "wishlist.html", "compare.html", "inspiration.html"]), pathName = (u) => u.pathname.split("/").pop() || "index.html", keyOf = (u) => u.pathname + u.search;
  function read2() {
    try {
      let v = JSON.parse(sessionStorage.getItem(KEY2) || "{}");
      return v && typeof v == "object" ? v : {};
    } catch {
      return {};
    }
  }
  function save2() {
    let u = new URL(location.href);
    if (browsePages.has(pathName(u)))
      try {
        let state = read2();
        state[keyOf(u)] = { y: window.scrollY, x: document.querySelector(".ix-table-scroll")?.scrollLeft ?? 0, at: Date.now() }, sessionStorage.setItem(KEY2, JSON.stringify(Object.fromEntries(Object.entries(state).sort((a, b) => b[1].at - a[1].at).slice(0, 30))));
      } catch {
      }
  }
  function bindNavigationState() {
    document.addEventListener("click", (e) => {
      let a = e.target.closest("a[href]");
      if (!(!a || a.target === "_blank"))
        try {
          let u = new URL(a.href, location.href);
          u.origin === location.origin && ["detail.html", "feedback.html", "compare.html"].includes(pathName(u)) && save2();
        } catch {
        }
    }, !0), window.addEventListener("pagehide", save2);
  }
  function restoreNavigationState() {
    try {
      let u = new URL(location.href);
      if (!browsePages.has(pathName(u)) || !document.referrer) return;
      let origin = new URL(document.referrer);
      if (origin.origin !== u.origin || !["detail.html", "feedback.html", "compare.html"].includes(pathName(origin))) return;
      let pos = read2()[keyOf(u)];
      if (!pos || !Number.isFinite(pos.y)) return;
      requestAnimationFrame(() => {
        window.scrollTo({ top: pos.y, behavior: "instant" });
        let table = document.querySelector(".ix-table-scroll");
        table && Number.isFinite(pos.x) && (table.scrollLeft = pos.x);
      });
    } catch {
    }
  }

  // import("./pages/**/*.js") in js/app.js
  var globImport_pages_js = __glob({
    "./pages/browse.js": () => Promise.resolve().then(() => (init_browse(), browse_exports)),
    "./pages/compare.js": () => Promise.resolve().then(() => (init_compare(), compare_exports)),
    "./pages/detail.js": () => Promise.resolve().then(() => (init_detail(), detail_exports)),
    "./pages/feedback.js": () => Promise.resolve().then(() => (init_feedback2(), feedback_exports)),
    "./pages/home.js": () => Promise.resolve().then(() => (init_home(), home_exports)),
    "./pages/inspiration.js": () => Promise.resolve().then(() => (init_inspiration(), inspiration_exports)),
    "./pages/search.js": () => Promise.resolve().then(() => (init_search(), search_exports)),
    "./pages/submit.js": () => Promise.resolve().then(() => (init_submit(), submit_exports)),
    "./pages/wishlist.js": () => Promise.resolve().then(() => (init_wishlist2(), wishlist_exports))
  });

  // js/app.js
  try {
    initStarterData();
  } catch (e) {
    console.warn("初始内容加载失败", e);
  }
  initShell();
  bindWishlistButtons();
  bindNavigationState();
  var name = document.body.dataset.page;
  async function openPage() {
    if (await (await globImport_pages_js(`./pages/${name}.js`)).init(), ["home", "browse", "search"].includes(name)) {
      let [gifts, taxonomy] = await Promise.all([getGifts(), getTaxonomy()]);
      bindSearchAssist(gifts, taxonomy);
    }
    name === "detail" && document.querySelector(".discover-product") && rememberGift(new URLSearchParams(location.search).get("id")), restoreNavigationState();
  }
  openPage().catch((error) => {
    console.error(error), showToast(error.message);
  });
})();
