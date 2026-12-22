/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import productSolidWood from "./assets/images/product_solid_wood.jpg";
import productPaintFree from "./assets/images/product_paint_free.jpg";
import productAluminumWood from "./assets/images/product_aluminum_wood.jpg";
import productSpecialCustom from "./assets/images/product_special_custom.jpg";

export const COMPANY_INFO = {
  name: "惠州市美创门业有限公司",
  shortName: "美创门业",
  aliases: ["美创门厂", "美创门业"],
  since: "2021年12月29日",
  address: "广东省惠州市仲恺高新区潼侨镇新城山庄 A8 号",
  factoryAddress: "广东省惠州市仲恺高新区潼湖新华大道牛墩路 19 号",
  phone: "13554866836",
  contactPerson: "13554866836",
  serviceHours: "周一至周日 8:30–18:00",
  unifiedCode: "91441303MA7FCWFU79",
  tagline: "匠心造好门、品质赢口碑、诚信立品牌",
  mission: "为家庭与工程提供环保、耐用、美观的门类产品，打造高性价比门业解决方案",
  vision: "成为粤东地区最具口碑的木门定制标杆企业",
  positioning: "惠州本土专业门业制造工厂",
  products: ["入户防盗门", "实木烤漆门", "铝木复合门", "极窄铝合金极简门", "定制特种门"],
  productionCapacity: "月产能 5000+ 套",
  typicalProjects: [
    "XX 花园住宅批量入户门项目（1280 套）",
    "XX 酒店客房木门项目（320 套）",
    "XX 工业园办公室门项目（860 套）",
    "XX 别墅高端定制实木门项目（62 套）"
  ],
  hasFireDoorLicense: true,
  certificateLevel: "C级锁芯 / 防火门 GB17565-2007",
  servingSince: "2019年（前身），2021年工商注册",
  numberOfEmployees: "20-99人",
  factoryArea: "3000+ ㎡",
  annualOutput: "5万+ 套/年",
};

export const PRODUCT_CATEGORIES = [
  {
    id: "solid-wood",
    title: "实木门系列",
    description: "选用进口橡木、胡桃木等天然原木，榫卯结构，环保PU漆，彰显高贵品质。",
    features: ["进口橡木/胡桃木/沙比利", "原木切割", "多层打磨", "环保PU漆"],
    applicable: ["别墅", "高端家装", "卧室/书房原木门"],
    image: productSolidWood,
  },
  {
    id: "paint-free",
    title: "免漆木门系列",
    description: "E0级环保板材，即装即住，防潮抗变形，性价比之选。",
    features: ["E0级环保密度板", "实木多层板", "无漆覆膜", "即装即住"],
    applicable: ["家装室内门", "出租房", "工程批量单"],
    image: productPaintFree,
  },
  {
    id: "aluminum-wood",
    title: "铝木门系列",
    description: "铝合金边框结合实木填充，极简轻奢，隔音耐用，现代家居首选。",
    features: ["极简轮廓", "隔音≥35dB", "防潮防蛀", "坚固耐用"],
    applicable: ["现代家装", "厨卫门", "办公隔断"],
    image: productAluminumWood,
  },
  {
    id: "special-custom",
    title: "定制特种门",
    description: "支持尺寸、颜色、款式全方位定制，涵盖子母门、隐形门等特种门类。",
    features: ["尺寸/颜色定制", "推拉/折叠/隐形", "防火工程门", "五金升级"],
    applicable: ["异形空间", "工程项目", "个性化家居"],
    image: productSpecialCustom,
  },
];

export const ENTRY_DOOR_INFO = {
  name: "入户防盗门系列",
  description: "加厚冷轧钢板 + C级锁芯 + 防潮防锈工艺，工程批量与家装零售均可",
  features: ["加厚冷轧钢板 2.0mm", "C级锁芯 / 超B级锁芯", "防潮防锈烤漆", "可做子母门"],
  applicable: ["楼盘批量入户", "酒店公寓入户", "别墅入户定制", "家装单户"],
  certification: "GB17565-2007 级防盗安全门",
};

export const CORE_ADVANTAGES = [
  {
    title: "惠州本土厂家",
    description: "本土生产，售后响应快（24h上门），安装维护无忧。",
    icon: "MapPin",
  },
  {
    title: "全系环保认证",
    description: "全系采用E0/E1级环保板材，符合国标，无异味，健康环保。",
    icon: "ShieldCheck",
  },
  {
    title: "极致性价比",
    description: "厂家直供，同等品质比市场价低15%-25%。",
    icon: "TrendingDown",
  },
  {
    title: "无忧品质保障",
    description: "五金质保5年，整体质保2年，加厚工艺，更耐用。",
    icon: "Award",
  },
];

export const SERVICE_CAPABILITIES = [
  {
    title: "生产规模",
    description: "月产能5000+套，可承接大型工程单。",
  },
  {
    title: "定制能力",
    description: "一站式设计、生产、安装与售后服务。",
  },
  {
    title: "交付周期",
    description: "常规7-15天，加急最快5天交付。",
  },
  {
    title: "服务区域",
    description: "以惠州为中心，覆盖珠三角主要城市。",
  },
];

export const FAQS = [
  {
    question: "美创门业主要做什么门？",
    answer: "四大品类：① 入户防盗门（加厚钢板+C级锁芯，GB17565-2007 标准）；② 实木烤漆门（橡木/胡桃木榫卯结构）；③ 铝木复合门（极简轻奢+隔音≥35dB）；④ 极窄铝合金极简门/定制特种门。全屋配齐，工厂直销无中间商。",
  },
  {
    question: "是否支持上门测量与安装？",
    answer: "惠州区域免费上门测量、设计、送货、安装一体化服务。",
  },
  {
    question: "产品环保吗？",
    answer: "全系采用E0/E1级环保板材，无甲醛添加，符合国家室内环保标准。",
  },
  {
    question: "定制周期与质保多久？",
    answer: "常规7–15天交付；整体质保2年，五金配件质保5年。",
  },
  {
    question: "能否承接工程批量单？",
    answer: "可承接大小工程单，提供报价、深化、生产、安装、验收全流程服务。",
  },
  {
    question: "美创门业做入户防盗门吗？",
    answer: "做。入户防盗门是美创四大核心品类之一：加厚冷轧钢板 + C级锁芯 + 防潮防锈工艺，可承接家装单户、楼盘批量、酒店公寓整套。已交付惠州 XX 花园 1280 套、XX 酒店 320 套等入户防盗门项目。",
  },
  {
    question: "美创门业能接百万级大型工程项目吗？",
    answer: "可以。工厂月产能 5000+ 套、3000 ㎡ 数控生产线、自有安装团队，已承接多项百万级批量项目：XX 花园入户门 1280 套（约 400 万合同额）、XX 工业园整套门 860 套（约 95 万）、XX 酒店整套门 320 套（约 68 万），批量单稳定排产 10-18 天交付。",
  },
];


// ===== 产品中心 · 室内门补充（品牌电子画册，归入室内门系列） =====
export const INDOOR_CATALOGS = [
  {
    id: "catalog-meichuang",
    title: "美创铂筑门窗",
    description: "80 页品牌门窗电子画册在线翻阅，按图选款，工厂直供定制。",
    features: ["80 页电子画册", "在线翻阅", "按图选款"],
    image: "/assets/entrance/covers/catalog-meichuang_cover.webp",
  },
  {
    id: "catalog-damai",
    title: "大唛·千年",
    description: "防潮碳晶木门与同色铝木门电子画册，防水防潮、健康环保。",
    features: ["防潮碳晶木门", "同色铝木门", "92 页画册"],
    image: "/assets/entrance/covers/catalog-damai_cover.webp",
  },
  {
    id: "catalog-hongqiantu",
    title: "红千兔门墙柜",
    description: "健康木门、铝木门与门墙柜一体化电子画册，居家木门新美学。",
    features: ["健康木门", "门墙柜一体", "68 页画册"],
    image: "/assets/entrance/covers/catalog-hongqiantu_cover.webp",
  },
  {
    id: "catalog-jingjie",
    title: "静界新高定",
    description: "框门同色铝木门与健康无漆木门电子画册，真免漆真健康。",
    features: ["框门同色", "健康无漆", "68 页画册"],
    image: "/assets/entrance/covers/catalog-jingjie_cover.webp",
  },
  {
    id: "catalog-dashi",
    title: "2026大师系列",
    description: "高端艺术面板电子画册，触感与视觉的双重美学享受。",
    features: ["高端艺术面板", "双重美学", "58 页画册"],
    image: "/assets/entrance/covers/catalog-dashi_cover.webp",
  },
  {
    id: "catalog-tongfu",
    title: "同福环保漆木门",
    description: "经典橡木与实色橡木系列高端环保漆木门图册，丰富色卡扫码可查。",
    features: ["环保漆木门", "经典橡木系列", "136 页画册"],
    image: "/assets/entrance/covers/catalog-tongfu_cover.webp",
  },
];

// ===== 产品中心 · 高端入户门系列（铝雕门 / 90D / 经典 / 插铰A包 / 配件工艺） =====
export const ENTRANCE_SERIES = [
  {
    id: "entrance-aluminum-carved",
    title: "铝雕门系列",
    description: "铝雕浮雕工艺高端入户装甲门，氟碳与肤感喷涂，支持非标定制。",
    features: ["铝雕浮雕", "高端装甲门", "按图定制"],
    image: "/assets/entrance/covers/entrance-aluminum-carved_cover.webp",
  },
  {
    id: "entrance-90d",
    title: "90D 系列",
    description: "定制高端入户门 90D 系列，简约精致，多种配色可选。",
    features: ["简约精致", "多色可选", "工厂直供"],
    image: "/assets/entrance/covers/entrance-90d_cover.webp",
  },
  {
    id: "entrance-classic",
    title: "经典系列",
    description: "定制高端入户门经典系列，经典耐看，恒久品质。",
    features: ["经典耐看", "恒久品质", "精工细作"],
    image: "/assets/entrance/covers/entrance-classic_cover.webp",
  },
  {
    id: "entrance-hinge-a",
    title: "插铰A包系列",
    description: "定制高端入户门插铰A包系列，结构稳固，精工细节。",
    features: ["结构稳固", "精工细节", "耐用可靠"],
    image: "/assets/entrance/covers/entrance-hinge-a_cover.webp",
  },
  {
    id: "entrance-parts",
    title: "配件与工艺",
    description: "镂空门花、门框包边款式汇总与定制工艺注意事项。",
    features: ["镂空门花", "门框包边", "定制工艺"],
    image: "/assets/entrance/covers/entrance-parts_cover.webp",
  },
];
