import type { BillingCycle } from '../config/site';

export interface PricePlan {
  planName: string;
  price: number;
  discountedPrice?: number;
  currency: 'CNY';
  traffic: string;
  billingCycle: BillingCycle;
  trafficMultiplier: '1x';
  deviceLimit: string;
  note?: string;
}

export type RecommendationLevel = 'core' | 'database';

export interface AirportBrand {
  id: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  tagline: string;
  description: string;
  officialUrl: string;
  registerUrl: string;
  /** 可选：配置多个跳转链接时，通过 /go/[slug]/ 页面随机分流跳转 */
  registerUrls?: string[];
  recommendationLevel: RecommendationLevel;
  /** 1-3 为核心推荐顺序；4-12 仅作为品牌库收录序号，不代表评价排名 */
  recommendationOrder: number;
  recommendationBadge: string;
  /** 统一倍率：全站 12 家机场均为 1x */
  multiplier: 1;
  trafficMultiplier: '1x';
  /** 首页与总览专用：最低月付价格（不混入年付折算或一次性价格） */
  lowestMonthlyPrice: number;
  lowestMonthlyTraffic: string;
  /** 简明线路名称（用于总览表等紧凑展示） */
  shortRoute: string;
  plans: PricePlan[];
  startingMonthlyPrice: number;
  discountedMonthlyPrice?: number;
  representativeTraffic: string;
  nodeCount: string;
  nodeRegions: string[];
  routeType: string;
  protocols: string[];
  deviceLimit: string;
  promoCode: string;
  promoNote: string;
  trialPolicy: string;
  refundPolicy: string;
  clientCompatibility: string[];
  aiSupport: string;
  streamingSupport: string;
  highlights: string[];
  advantages: string[];
  limitations: string[];
  suitableFor: string[];
  reviewContent: string;
  updatedAt: string;
}

export const AIRPORTS: AirportBrand[] = [
  {
    id: 'JC-01',
    name: '边缘节点',
    englishName: 'EdgeNova',
    slug: 'edge-node',
    logo: '/images/brands/edgenova.webp',
    tagline: '全线 IPLC 专线 · 1x 倍率 · 不限设备数',
    description:
      '定位高端全线 IPLC 专线架构，覆盖 200+ 全球节点，全节点 1x 倍率透明计费且不限同时在线设备数。标准月付 ¥22/月（使用优惠码 xk808 折后 ¥17.6/月起）含 120GB 流量，兼顾晚高峰稳定性、AI 工具办公与 4K 流媒体需求。',
    officialUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrl: '/go/edge-node/',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    recommendationLevel: 'core',
    recommendationOrder: 1,
    recommendationBadge: '第一主推 · 核心推荐',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 17.6,
    lowestMonthlyTraffic: '120GB/月',
    shortRoute: '全线 IPLC 专线',
    plans: [
      {
        planName: '极界·标准套餐',
        price: 22,
        discountedPrice: 17.6,
        currency: 'CNY',
        traffic: '120GB / 月',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '不限设备数',
        note: '使用优惠码 xk808 享 8 折，折后 ¥17.6/月',
      },
      {
        planName: '限时年付套餐',
        price: 89,
        currency: 'CNY',
        traffic: '以官网实时页为准',
        billingCycle: 'yearly',
        trafficMultiplier: '1x',
        deviceLimit: '不限设备数',
        note: '年付总价 ¥89/年',
      },
      {
        planName: '不限时流量套餐',
        price: 168,
        currency: 'CNY',
        traffic: '200GB（一次性不限时）',
        billingCycle: 'one-time',
        trafficMultiplier: '1x',
        deviceLimit: '不限设备数',
        note: '一次性购买不过期，无月度清零压力',
      },
    ],
    startingMonthlyPrice: 22,
    discountedMonthlyPrice: 17.6,
    representativeTraffic: '120GB/月',
    nodeCount: '200+ 全球节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    routeType: '全线 IPLC 专线',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    deviceLimit: '不限同时在线设备数（Win / Mac / iOS / Android）',
    promoCode: 'xk808',
    promoNote: '8 折优惠（折后 ¥17.6/月起）',
    trialPolicy: '暂无免费试用，建议先通过标准月付体验本地网络适配度',
    refundPolicy: '虚拟订阅服务暂无公开无条件退款承诺，可通过官网工单客服咨询',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持 ChatGPT 等主流 AI 服务（建议避开香港节点，优先新加坡/日本/美国节点）',
    streamingSupport: '支持解锁 Netflix、Disney+ 等主流 4K 流媒体',
    highlights: [
      '全线 IPLC 专线架构，200+ 节点统一 1x 倍率不虚耗流量',
      '不限同时在线设备数，多终端与家庭共享友好',
      '覆盖标准月付（120GB）、限时年付（¥89）与不限时（200GB）方案',
    ],
    advantages: [
      '全节点 1x 倍率计费透明，120GB 标称配额等于实际可用配额。',
      '覆盖月付、限时年付（¥89/年）与一次性 200GB（¥168）三种周期形态。',
      '不限同时在线设备数，电脑、手机、平板可同时接入。',
      '支持标准 Clash 与通用订阅格式，主流客户端开箱即用。',
    ],
    limitations: [
      '暂无免费试用，初次使用需购买标准月付或限时方案进行验证。',
      'AI 工具风控随地区动态变化，使用 ChatGPT 建议避开香港节点。',
    ],
    suitableFor: ['长期主力办公', '远程开发与 Git/Docker 拉取', 'AI 工具日常办公', '4K 流媒体与多设备共享'],
    reviewContent:
      '边缘节点（EdgeNova）作为机场翻第一主推核心品牌，核心优势在于全线 IPLC 专线与 1x 倍率结合。标准月付 ¥22/月（使用 xk808 优惠码折后 ¥17.6/月）包含 120GB 1x 流量，不限同时在线设备数；此外提供 ¥89/年的限时年付方案和 ¥168/200GB 的不限时流量包，为不同周期需求提供清晰选择。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-02',
    name: '极连云',
    englishName: 'JiLianYun',
    slug: 'jilianyun',
    logo: '/images/brands/jiliancloud.webp',
    tagline: '全 IPLC 专线 + BGP 中转 · 1x 倍率 · 多周期覆盖',
    description:
      '采用全 IPLC 专线结合多站 BGP 中转架构（最高 2.5Gbps 带宽），覆盖 150+ 节点且全节点 1x 倍率、不限客户端数量。月付 ¥18/月（100GB）起至 1TB/月，另提供限时年付体验与 600GB 不限时套餐。',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    recommendationLevel: 'core',
    recommendationOrder: 2,
    recommendationBadge: '第二推荐 · 核心品牌',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 18,
    lowestMonthlyTraffic: '100GB/月',
    shortRoute: '全 IPLC + BGP 中转',
    plans: [
      { planName: '极连云·基础套餐', price: 18, currency: 'CNY', traffic: '100GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·进阶套餐', price: 32, currency: 'CNY', traffic: '200GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·旗舰套餐', price: 61, currency: 'CNY', traffic: '500GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·尊享套餐', price: 122, currency: 'CNY', traffic: '1TB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·基础套餐（年付）', price: 172.8, currency: 'CNY', traffic: '100GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·进阶套餐（年付）', price: 307.2, currency: 'CNY', traffic: '200GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·旗舰套餐（年付）', price: 585.6, currency: 'CNY', traffic: '500GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '极连云·尊享套餐（年付）', price: 1171.2, currency: 'CNY', traffic: '1TB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '限时年付套餐体验', price: 96, currency: 'CNY', traffic: '60GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量', note: '独立年付体验方案' },
      { planName: '极连云·不限时套餐', price: 399, currency: 'CNY', traffic: '600GB（一次性不限时）', billingCycle: 'one-time', trafficMultiplier: '1x', deviceLimit: '不限客户端数量', note: '无限时长且不自动重置' },
    ],
    startingMonthlyPrice: 18,
    representativeTraffic: '100GB – 1TB/月',
    nodeCount: '150+ 全球节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    routeType: '全 IPLC 专线 + 多站 BGP 中转',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    deviceLimit: '不限同时使用客户端数量',
    promoCode: 'JLY888',
    promoNote: '专享优惠码，支持 1 年 8 折 / 2 年 7 折 / 3 年 6 折',
    trialPolicy: '暂无免费试用，建议先选 ¥18 基础月付验证本地网络表现',
    refundPolicy: '明确不接受退款服务（福建、新疆地区用户下单前建议谨慎评估）',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    aiSupport: '支持解锁 ChatGPT、TikTok 等主流服务',
    streamingSupport: '原生 IP 解锁各大主流流媒体平台',
    highlights: [
      '¥18/月（100GB）起覆盖至 1TB/月，档位梯度完整',
      '全 IPLC + 多站 BGP 中转，全节点 1x 倍率且不限设备',
      '独立提供 ¥96 限时年付体验与 ¥399/600GB 不限时套餐',
    ],
    advantages: [
      '月付从 100GB 到 1TB 跨度完整，兼顾轻量与重度流量需求。',
      '1x 倍率且不限同时使用客户端数量，原生 IP 流媒体与 AI 支持良好。',
      '提供 600GB 一次性不限时流量包，适合作为大容量备用线路。',
    ],
    limitations: [
      '官方明确不接受退款服务，购买长周期前务必先月付实测。',
      '福建、新疆等特殊网络环境地区需谨慎评估可用性。',
    ],
    suitableFor: ['日常办公与 4K 流媒体', '大流量 500GB–1TB 用户', '需要 600GB 不限时备用的用户'],
    reviewContent:
      '极连云（JiLianYun）作为第二推荐核心品牌，以“全 IPLC 专线 + 多站 BGP 中转”以及完整套餐梯度见长。基础套餐 ¥18/月即提供 100GB 1x 流量，进阶至尊享档最高可达 1TB/月；同时单独设立 ¥96/年体验套餐与 ¥399/600GB 不限时流量包。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-03',
    name: '光年梯',
    englishName: 'Lightyear',
    slug: 'guangnianti',
    logo: '/images/brands/lightyear.webp',
    tagline: '全程 IPLC 物理专线 · VLESS/Hysteria 2 · 1x 倍率',
    description:
      '主打全程 IPLC 物理专线（最高 2.5Gbps），原生支持 VLESS、Trojan 与 Hysteria 2 现代协议，全节点 1x 倍率且不限在线客户端数量。入门月付 ¥18/月（110GB）起，另提供 ¥89/年限时套餐及独享私人专线方案。',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    recommendationLevel: 'core',
    recommendationOrder: 3,
    recommendationBadge: '第三推荐 · 核心品牌',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 18,
    lowestMonthlyTraffic: '110GB/月',
    shortRoute: '全程 IPLC 物理专线',
    plans: [
      { planName: '光年梯 入门版', price: 18, currency: 'CNY', traffic: '110GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 晋级版', price: 34, currency: 'CNY', traffic: '220GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 专业版', price: 68, currency: 'CNY', traffic: '450GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 至尊版', price: 130, currency: 'CNY', traffic: '900GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '独享私人专线节点', price: 680, currency: 'CNY', traffic: '500GB / 月（独享）', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量', note: '独享私人专线高阶方案' },
      { planName: '光年梯 入门版（年付）', price: 172.8, currency: 'CNY', traffic: '110GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 晋级版（年付）', price: 326.4, currency: 'CNY', traffic: '220GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 专业版（年付）', price: 652.8, currency: 'CNY', traffic: '450GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '光年梯 至尊版（年付）', price: 1248, currency: 'CNY', traffic: '900GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量' },
      { planName: '年付限时套餐', price: 89, currency: 'CNY', traffic: '50GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限客户端数量', note: '按购买日每 30 天重置流量' },
    ],
    startingMonthlyPrice: 18,
    representativeTraffic: '110GB – 900GB/月',
    nodeCount: '120+ 全球节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    routeType: '全程 IPLC 物理专线 + 可选独享专线',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    deviceLimit: '不限同时在线客户端数量',
    promoCode: 'GNT80',
    promoNote: '8 折优惠，可叠加长周期折扣',
    trialPolicy: '暂无免费试用，建议先购买 ¥18 入门版月付体验',
    refundPolicy: '明确标注不提供退款服务',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    aiSupport: '支持解锁 ChatGPT、TikTok 等主流平台',
    streamingSupport: '原生 IP 解锁主流 4K 流媒体平台',
    highlights: [
      '同时支持 VLESS、Trojan 与 Hysteria 2 现代协议，适配 sing-box/Mihomo',
      '全程 IPLC 物理专线 + 1x 倍率，入门 ¥18/月含 110GB 流量',
      '提供 ¥89 年付限时方案与 ¥680/月独享私人专线选项',
    ],
    advantages: [
      '协议栈现代化（VLESS + Hysteria 2 + Trojan），抗丢包与客户端生态兼容度佳。',
      '¥18/月（110GB）与 ¥89/年（50GB/月）性价比突出，可叠加 GNT80 优惠码。',
      '支持升级至独享私人专线节点，满足企业或工作室高独享需求。',
    ],
    limitations: [
      '不提供一次性不限时流量包。',
      '明确不提供退款服务，请先月付验证后再考虑年付。',
    ],
    suitableFor: ['偏好 VLESS / Hysteria 2 的技术用户', 'sing-box / Mihomo 客户端用户', '企业/团队独享专线需求'],
    reviewContent:
      '光年梯（Lightyear）作为第三推荐核心品牌，将全程 IPLC 物理专线与 VLESS、Trojan、Hysteria 2 三大现代协议结合，对 Clash Verge Rev、Mihomo 及 sing-box 用户尤为友好。入门版 ¥18/月提供 110GB 1x 流量，配合 GNT80 优惠码与年付限时方案，兼顾极客协议需求与主力稳定性。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-04',
    name: '速界',
    englishName: 'SpeedWorld',
    slug: 'sujie',
    logo: '/images/brands/speedworld.webp',
    tagline: 'IEPL 企业级专线 · 游戏与主机低延迟 · 1x 倍率',
    description:
      '采用 IEPL 企业级专线架构，针对跨服联机游戏与低丢包场景优化，支持 Win/Mac/iOS/Android 及 PS/Xbox 主机加速且不限设备数。提供 150GB 至 1200GB 四档大流量套餐，统一 1x 倍率。',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    recommendationLevel: 'database',
    recommendationOrder: 4,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 25,
    lowestMonthlyTraffic: '150GB/月',
    shortRoute: 'IEPL 企业级专线',
    plans: [
      { planName: '极速版', price: 25, currency: 'CNY', traffic: '150GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数（含 PS/Xbox）' },
      { planName: '超速版', price: 50, currency: 'CNY', traffic: '300GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数（含 PS/Xbox）' },
      { planName: '光速版', price: 100, currency: 'CNY', traffic: '600GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数（含 PS/Xbox）' },
      { planName: '跃迁版', price: 200, currency: 'CNY', traffic: '1200GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数（含 PS/Xbox）' },
      { planName: '极速版（季付）', price: 71, currency: 'CNY', traffic: '150GB / 月', billingCycle: 'quarterly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '超速版（季付）', price: 142, currency: 'CNY', traffic: '300GB / 月', billingCycle: 'quarterly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '光速版（季付）', price: 285, currency: 'CNY', traffic: '600GB / 月', billingCycle: 'quarterly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '跃迁版（季付）', price: 570, currency: 'CNY', traffic: '1200GB / 月', billingCycle: 'quarterly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '极速版（半年付）', price: 135, currency: 'CNY', traffic: '150GB / 月', billingCycle: 'half-yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '超速版（半年付）', price: 270, currency: 'CNY', traffic: '300GB / 月', billingCycle: 'half-yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '光速版（半年付）', price: 540, currency: 'CNY', traffic: '600GB / 月', billingCycle: 'half-yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '极速版（年付）', price: 255, currency: 'CNY', traffic: '150GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '超速版（年付）', price: 510, currency: 'CNY', traffic: '300GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '光速版（年付）', price: 1020, currency: 'CNY', traffic: '600GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '跃迁版（年付）', price: 2040, currency: 'CNY', traffic: '1200GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
    ],
    startingMonthlyPrice: 25,
    representativeTraffic: '150GB – 1200GB/月',
    nodeCount: '160+ 亚太与欧美节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '欧洲主流地区'],
    routeType: 'IEPL 企业级专线',
    protocols: ['V2Ray', 'Trojan'],
    deviceLimit: '不限同时在线设备数（支持 Win / Mac / PS / Xbox）',
    promoCode: 'sujie888',
    promoNote: '专享优惠码（具体折扣比例以官网结算页为准）',
    trialPolicy: '暂无免费试用，建议先选极速版月付测试本地丢包率',
    refundPolicy: '无公开无条件退款承诺，支持官网工单系统咨询',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', '路由器 / 主机'],
    aiSupport: '支持主流地区节点访问 ChatGPT / Claude',
    streamingSupport: '支持 4K/8K 主流流媒体播放',
    highlights: [
      '月付、季付、半年付、年付四大周期全标价，最高 1200GB/月',
      'IEPL 企业级专线针对游戏低丢包与 PS/Xbox 主机场景优化',
      '统一 1x 倍率且不限同时在线设备数',
    ],
    advantages: [
      '四档套餐与月/季/半年/年付周期梯度非常完整，适合中重度流量用户。',
      '支持 PS/Xbox 等主机及路由器环境，游戏场景兼容性突出。',
    ],
    limitations: [
      '极速版 ¥25/月起步，高于轻量小包机场；暂未提供一次性不限时包。',
    ],
    suitableFor: ['跨服联机与主机玩家', '300GB–1200GB 大流量重度用户', '多端与路由器用户'],
    reviewContent:
      '速界（SpeedWorld）主打 IEPL 企业级专线与低丢包游戏/主机加速体验，支持 Windows、macOS、PS 与 Xbox 等全端接入。其极速版至跃迁版覆盖 150GB 至 1200GB 月度配额，统一 1x 倍率，月/季/半年/年付价格体系清晰透明。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-05',
    name: '快狸',
    englishName: 'KuaiLi',
    slug: 'kuaili',
    logo: '/images/brands/kuaili.webp',
    tagline: 'BGP 三网优化中转 + 专线备份 · ¥15 起 · 1x 倍率',
    description:
      '主打新手友好、一键订阅与高性价比，采用 BGP 三网优化中转搭配专线备份架构，覆盖 140+ 节点且统一 1x 倍率、不限设备数。月付提供 ¥15（50GB）至 ¥95（500GB）四档方案。',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    recommendationLevel: 'database',
    recommendationOrder: 5,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 15,
    lowestMonthlyTraffic: '50GB/月',
    shortRoute: 'BGP 中转 + 专线备份',
    plans: [
      { planName: '月猩小包', price: 15, currency: 'CNY', traffic: '50GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '小狸基础版', price: 22, currency: 'CNY', traffic: '100GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '灵狸标准版', price: 35, currency: 'CNY', traffic: '250GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
      { planName: '夜狸强化版', price: 95, currency: 'CNY', traffic: '500GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '不限设备数' },
    ],
    startingMonthlyPrice: 15,
    representativeTraffic: '50GB – 500GB/月',
    nodeCount: '140+ 节点',
    nodeRegions: ['美国', '日本', '新加坡', '香港等主流地区'],
    routeType: 'BGP 三网优化中转 + 专线备份',
    protocols: ['V2Ray', 'Shadowsocks'],
    deviceLimit: '不限同时在线设备数',
    promoCode: 'kl888',
    promoNote: '专享优惠码（具体折扣以官网结算页为准）',
    trialPolicy: '暂无免费试用，推荐 ¥15 月猩小包低门槛试错',
    refundPolicy: '无公开无条件退款条款，支持官网工单系统',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持美/日/新节点接入 ChatGPT 与 Claude',
    streamingSupport: '支持主流流媒体平台解锁',
    highlights: [
      '¥15/月起低门槛入门，250GB 标准版 ¥35/月性价比突出',
      'BGP 三网优化中转结合专线备份，1x 倍率且不限设备数',
      '支持标准一键订阅，新手配置门槛低',
    ],
    advantages: [
      '起步价仅 ¥15/月，档位划分直观，250GB/¥35 档对日常用户极具吸引力。',
      '不限同时在线设备数，多设备家庭成员共用方便。',
    ],
    limitations: [
      '非全线路纯物理专线，季付/年付实时价格需登录官网确认。',
    ],
    suitableFor: ['初次接触机场的新手', '15–35 元预算性价比用户', '日常网页与流媒体观看'],
    reviewContent:
      '快狸（KuaiLi）以低门槛月付和清晰的四档月付阶梯受到新手欢迎，采用 BGP 三网优化中转加专线备份架构，全节点 1x 倍率。月猩小包 ¥15/月（50GB）适合轻度试错，灵狸标准版 ¥35/月提供 250GB 流量且不限设备数。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-06',
    name: '可信云',
    englishName: 'Kosing Cloud',
    slug: 'kexinyun',
    logo: '/images/brands/kosing.webp',
    tagline: 'IEPL 专线 · VLESS/Trojan · 1x 倍率 · 隐私策略',
    description:
      '强调高强度加密传输、无日志隐私策略与匿名支付选项，采用 IEPL 专线架构与 VLESS/Trojan 协议，统一 1x 倍率。提供 ¥15/月小流量包（60GB）、¥96/年小流量年付及最高 600GB/月专业版。',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    recommendationLevel: 'database',
    recommendationOrder: 6,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 15,
    lowestMonthlyTraffic: '60GB/月',
    shortRoute: 'IEPL 专线',
    plans: [
      { planName: '月付小流量包', price: 15, currency: 'CNY', traffic: '60GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '全平台支持' },
      { planName: '基础版', price: 25, currency: 'CNY', traffic: '150GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '全平台支持' },
      { planName: '标准版', price: 50, currency: 'CNY', traffic: '300GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '全平台支持' },
      { planName: '专业版', price: 100, currency: 'CNY', traffic: '600GB / 月', billingCycle: 'monthly', trafficMultiplier: '1x', deviceLimit: '全平台支持' },
      { planName: '小流量包（年付）', price: 96, currency: 'CNY', traffic: '60GB / 月', billingCycle: 'yearly', trafficMultiplier: '1x', deviceLimit: '全平台支持' },
    ],
    startingMonthlyPrice: 15,
    representativeTraffic: '60GB – 600GB/月',
    nodeCount: '110+ 节点',
    nodeRegions: ['美国', '日本', '新加坡等主流地区'],
    routeType: 'IEPL 专线',
    protocols: ['VLESS', 'Trojan'],
    deviceLimit: '全平台支持（同时在线数以官网条款为准）',
    promoCode: 'kxy80',
    promoNote: '8 折优惠（结算前请核对适用套餐档位）',
    trialPolicy: '暂无免费试用，可先用 ¥15 月付小流量包测试',
    refundPolicy: '无公开无条件退款条款，强调无日志与隐私保护策略',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    aiSupport: '支持常见美/日/新节点访问 AI 服务',
    streamingSupport: '支持常见主流流媒体解锁',
    highlights: [
      '采用 VLESS / Trojan 协议结合 IEPL 专线，注重无日志与隐私加密',
      '¥15/月（60GB）与 ¥96/年小流量包入门门槛友好，统一 1x 倍率',
      '支持 8 折优惠码 kxy80，兼顾匿名支付需求',
    ],
    advantages: [
      '原生支持 VLESS 与 Trojan，加密传输与抗探测特性良好。',
      '小流量月付（¥15）与年付（¥96）门槛低，且支持向上升级至 600GB。',
    ],
    limitations: [
      '具体同时在线设备并发数需在官网套餐详情中核对。',
    ],
    suitableFor: ['重视隐私与无日志策略的用户', 'VLESS/Trojan 协议偏好者', '轻量年付或标准 IEPL 用户'],
    reviewContent:
      '可信云（Kosing Cloud）将隐私保护与 IEPL 专线结合，支持 VLESS 和 Trojan 协议并强调无日志政策与匿名支付，全节点 1x 倍率。套餐从 ¥15/月（60GB）起步，提供 ¥96/年小流量年付及最高 600GB/月的专业版。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-07',
    name: '云界线',
    englishName: 'YunJieXian',
    slug: 'yunjiexian',
    logo: '/images/brands/yunjiexian.webp',
    tagline: 'IEPL 基础专线 · 7 折 ¥15.4/月起 · 1x 倍率',
    description:
      '主打 IEPL 基础专线方案，原价 ¥22/月起，使用参考 7 折优惠码 yjx888 后最低 ¥15.4/月起。覆盖 120+ 节点，支持 Shadowsocks 与 Trojan 协议且全节点 1x 倍率，适合轻量日常访问或备用专线。',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    recommendationLevel: 'database',
    recommendationOrder: 7,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 15.4,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: 'IEPL 基础专线',
    plans: [
      {
        planName: 'IEPL 基础方案',
        price: 22,
        discountedPrice: 15.4,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '全平台支持',
        note: '使用优惠码 yjx888 享 7 折，折后 ¥15.4/月起',
      },
    ],
    startingMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    representativeTraffic: '官网实时档位',
    nodeCount: '120+ 节点',
    nodeRegions: ['美国', '日本', '新加坡等主流地区'],
    routeType: 'IEPL 基础专线',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '全平台通用客户端支持',
    promoCode: 'yjx888',
    promoNote: '7 折优惠（折后 ¥15.4/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持美/日/新节点访问 AI 工具',
    streamingSupport: '支持主流流媒体基础解锁',
    highlights: [
      '使用 7 折优惠码 yjx888 后 ¥15.4/月起，低成本体验 IEPL 专线',
      '覆盖 120+ 节点，统一 1x 倍率，兼容 Shadowsocks 与 Trojan',
    ],
    advantages: [
      '7 折优惠力度大，作为低成本备用 IEPL 线路门槛非常友好。',
      '标准 Clash 与通用订阅兼容性好。',
    ],
    limitations: [
      '具体月度流量配额与长周期档位需登录官网商店页实时确认。',
    ],
    suitableFor: ['寻找低成本备用 IEPL 专线的用户', '轻量日常网页与 AI 查询'],
    reviewContent:
      '云界线（YunJieXian）定位于高性价比 IEPL 基础专线，统一 1x 倍率，配合 7 折优惠码 yjx888 可将起步门槛降至 ¥15.4/月，适合轻度日常访问或作为主力之外的第二条备用专线。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-08',
    name: '大佬云',
    englishName: 'DaLaoYun',
    slug: 'dalaoyun',
    logo: '/images/brands/dalaoyun.webp',
    tagline: '多线 IEPL + 多地 BGP · 180+ 节点 · 1x 倍率',
    description:
      '采用多线 IEPL 专线结合多地 BGP 节点架构，覆盖 180+ 全球主流节点且统一 1x 倍率，支持多终端同时在线与家庭多端共享。月付原价 ¥23/月起，使用 7 折优惠码 dly88 后 ¥16.1/月起。',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    recommendationLevel: 'database',
    recommendationOrder: 8,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 16.1,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: '多线 IEPL + BGP',
    plans: [
      {
        planName: '多线 IEPL 起步档',
        price: 23,
        discountedPrice: 16.1,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '支持多终端同时在线（家庭多端共享）',
        note: '使用优惠码 dly88 享 7 折，折后 ¥16.1/月起',
      },
    ],
    startingMonthlyPrice: 23,
    discountedMonthlyPrice: 16.1,
    representativeTraffic: '官网实时档位',
    nodeCount: '180+ 全球节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国', '全球主流地区'],
    routeType: '多线 IEPL 专线 + 多地 BGP',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '支持多终端同时在线使用（家庭多端共享）',
    promoCode: 'dly88',
    promoNote: '7 折优惠（折后 ¥16.1/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiSupport: '适合 AI 工具与多终端并发访问',
    streamingSupport: '支持主流 4K 流媒体与家庭多端共享',
    highlights: [
      '180+ 全球节点广泛覆盖，多线 IEPL 与多地 BGP 架构协同',
      '统一 1x 倍率，支持家庭多端共享，折后 ¥16.1/月起',
    ],
    advantages: [
      '180+ 节点覆盖广，兼顾多终端并发与 4K 流媒体需求。',
      '配合 dly88 7 折优惠码后入门月费竞争力强。',
    ],
    limitations: [
      '各档位具体月流量配额需进入官网结算页查看。',
    ],
    suitableFor: ['家庭多设备共享用户', '需要广泛全球节点的 AI 与 4K 流媒体用户'],
    reviewContent:
      '大佬云（DaLaoYun）结合多线 IEPL 专线与多地 BGP 节点，具备 180+ 节点规模并支持多终端并发使用，统一 1x 倍率。使用优惠码 dly88 后 ¥16.1/月起，适合家庭多端共享和 AI/影音日常需求。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-09',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    slug: 'huanqiuti',
    logo: '/images/brands/huanqiuti.webp',
    tagline: 'BGP 中转 + IEPL 专线 · 7 折 ¥15.4/月起 · 1x 倍率',
    description:
      '采用 BGP 中转搭配 IEPL 专线，覆盖 100+ 亚太及欧美主流热门地区节点，统一 1x 倍率且配置导入简单。原价 ¥22/月起，使用 7 折优惠码 HQ66 后 ¥15.4/月起。',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    recommendationLevel: 'database',
    recommendationOrder: 9,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 15.4,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: 'BGP + IEPL 专线',
    plans: [
      {
        planName: 'BGP+IEPL 入门档',
        price: 22,
        discountedPrice: 15.4,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '全平台支持',
        note: '使用优惠码 HQ66 享 7 折，折后 ¥15.4/月起',
      },
    ],
    startingMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    representativeTraffic: '官网实时档位',
    nodeCount: '100+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国等热门地区'],
    routeType: 'BGP 中转 + IEPL 专线',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '全平台客户端支持',
    promoCode: 'HQ66',
    promoNote: '7 折优惠（折后 ¥15.4/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持轻办公与日常 AI 查询',
    streamingSupport: '支持日常高清视频播放',
    highlights: [
      '聚焦港/日/新/美主流地区，BGP 中转结合 IEPL 专线',
      '统一 1x 倍率，使用 HQ66 享 7 折 ¥15.4/月起',
    ],
    advantages: [
      '入门门槛低，主流热门节点齐全，适合新手快速配置。',
    ],
    limitations: [
      '100+ 节点规模中等，冷门小众国家覆盖较少；具体流量档位以官网为准。',
    ],
    suitableFor: ['首次尝试订阅的新手', '日常轻办公与海外资料查询'],
    reviewContent:
      '环球梯（HuanQiuTi）采用 BGP 中转与 IEPL 专线结合，统一 1x 倍率，重点覆盖港、日、新、美等常用地区，配合 HQ66 7 折优惠码 ¥15.4/月起，适合轻办公和常规日常浏览需求。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-10',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    slug: 'shandianshu',
    logo: '/images/brands/shandianshu.webp',
    tagline: 'IEPL 双入口冗余专线 · 7 折 ¥15.4/月起 · 1x 倍率',
    description:
      '采用 IEPL 双入口冗余架构以降低单点入口维护或波动带来的断连风险，覆盖 110+ 主流地区节点，统一 1x 倍率。原价 ¥22/月起，使用 7 折优惠码 sd88 后 ¥15.4/月起。',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    recommendationLevel: 'database',
    recommendationOrder: 10,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 15.4,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: 'IEPL 双入口专线',
    plans: [
      {
        planName: 'IEPL 双入口主线档',
        price: 22,
        discountedPrice: 15.4,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '全平台支持',
        note: '使用优惠码 sd88 享 7 折，折后 ¥15.4/月起',
      },
    ],
    startingMonthlyPrice: 22,
    discountedMonthlyPrice: 15.4,
    representativeTraffic: '官网实时档位',
    nodeCount: '110+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流地区'],
    routeType: 'IEPL 双入口专线',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '全平台客户端支持',
    promoCode: 'sd88',
    promoNote: '7 折优惠（折后 ¥15.4/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持日常办公与 AI 工具连接',
    streamingSupport: '支持 4K 高清流媒体稳定播放',
    highlights: [
      'IEPL 双入口冗余设计，提升单点波动时的连续可用性',
      '统一 1x 倍率，使用优惠码 sd88 享 7 折 ¥15.4/月起',
    ],
    advantages: [
      '双入口冗余架构适合看重办公连续性与 4K 视频稳定性的用户。',
    ],
    limitations: [
      '具体各档流量配额需在官网结算页确认。',
    ],
    suitableFor: ['注重入口冗余的稳定办公用户', '4K 流媒体日常观看'],
    reviewContent:
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余架构与统一 1x 倍率，在单入口出现维护波动时能保持更稳妥的切换保障，配合 7 折优惠码 sd88 折后 ¥15.4/月起，适合看重日常办公与高清影音连续性的用户。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-11',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    slug: 'liulianyun',
    logo: '/images/brands/liulianyun.webp',
    tagline: 'IPLC / IEPL 组合专线 · 120+ 均衡地区 · 1x 倍率',
    description:
      '采用 IPLC 与 IEPL 组合专线架构，覆盖 120+ 地区分布均衡的节点，统一 1x 倍率，适合高清流媒体播放与 AI 工具日常访问。原价 ¥24/月起，使用 7 折优惠码 ll88 后 ¥16.8/月起。',
    officialUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    recommendationLevel: 'database',
    recommendationOrder: 11,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 16.8,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: 'IPLC / IEPL 组合',
    plans: [
      {
        planName: 'IPLC/IEPL 组合档',
        price: 24,
        discountedPrice: 16.8,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '全平台支持',
        note: '使用优惠码 ll88 享 7 折，折后 ¥16.8/月起',
      },
    ],
    startingMonthlyPrice: 24,
    discountedMonthlyPrice: 16.8,
    representativeTraffic: '官网实时档位',
    nodeCount: '120+ 节点',
    nodeRegions: ['美国', '日本', '新加坡', '香港等均衡地区'],
    routeType: 'IPLC / IEPL 组合专线',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '全平台客户端支持',
    promoCode: 'll88',
    promoNote: '7 折优惠（折后 ¥16.8/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持美/日/新节点接入 AI 工具',
    streamingSupport: '地区分布均衡，适合高清流媒体播放',
    highlights: [
      'IPLC / IEPL 组合专线，120+ 节点地区分布均衡，统一 1x 倍率',
      '使用优惠码 ll88 享 7 折，折后 ¥16.8/月起',
    ],
    advantages: [
      '组合专线架构兼顾多地区覆盖，适合流媒体与跨区日常浏览。',
    ],
    limitations: [
      '注册入口为 HTTP 协议地址，注册时建议使用独立邮箱与随机高强度密码。',
    ],
    suitableFor: ['高清流媒体影音用户', '需要均衡地区节点覆盖的日常用户'],
    reviewContent:
      '榴莲云（LiuLianYun）采用 IPLC 与 IEPL 组合专线与统一 1x 倍率，在 120+ 节点上保持了均衡的地区分布，使用 ll88 优惠码折后 ¥16.8/月起。访问时需注意其官方入口为 HTTP 链接，建议配合独立密码注册。',
    updatedAt: '2026-12-08',
  },
  {
    id: 'JC-12',
    name: '神行加速',
    englishName: 'ShenXing',
    slug: 'shenxing',
    logo: '/images/brands/shenxing.webp',
    tagline: 'IEPL 智能选路专线 · 移动网络优化 · 1x 倍率',
    description:
      '采用 IEPL 智能选路专线架构，统一 1x 倍率，针对手机、平板在 4G/5G 蜂窝网络与 Wi-Fi 之间频繁切换的场景优化，覆盖 100+ 主流地区节点。原价 ¥23/月起，使用 7 折优惠码 sx0077 后 ¥16.1/月起。',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    recommendationLevel: 'database',
    recommendationOrder: 12,
    recommendationBadge: '品牌库收录',
    multiplier: 1,
    trafficMultiplier: '1x',
    lowestMonthlyPrice: 16.1,
    lowestMonthlyTraffic: '官网实时档位',
    shortRoute: 'IEPL 智能选路',
    plans: [
      {
        planName: 'IEPL 智能选路档',
        price: 23,
        discountedPrice: 16.1,
        currency: 'CNY',
        traffic: '官网实时档位',
        billingCycle: 'monthly',
        trafficMultiplier: '1x',
        deviceLimit: '手机、平板及桌面全平台支持',
        note: '使用优惠码 sx0077 享 7 折，折后 ¥16.1/月起',
      },
    ],
    startingMonthlyPrice: 23,
    discountedMonthlyPrice: 16.1,
    representativeTraffic: '官网实时档位',
    nodeCount: '100+ 节点',
    nodeRegions: ['香港', '日本', '新加坡', '美国等主流地区'],
    routeType: 'IEPL 智能选路专线',
    protocols: ['Shadowsocks', 'Trojan'],
    deviceLimit: '手机、平板与桌面全平台支持',
    promoCode: 'sx0077',
    promoNote: '7 折优惠（折后 ¥16.1/月起）',
    trialPolicy: '暂无免费试用，建议先按月付验证',
    refundPolicy: '无公开无条件退款条款，支持官网工单客服',
    clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持移动端与桌面端 AI 应用连接',
    streamingSupport: '支持移动端高清流媒体播放',
    highlights: [
      'IEPL 智能选路针对 4G/5G 蜂窝网络与 Wi-Fi 切换做衔接优化',
      '统一 1x 倍率，使用优惠码 sx0077 享 7 折 ¥16.1/月起',
    ],
    advantages: [
      '移动端与外出移动办公体验顺畅，主流热门地区节点覆盖完整。',
    ],
    limitations: [
      '100+ 节点规模中等，冷门小众国家覆盖有限；具体流量档位以官网为准。',
    ],
    suitableFor: ['手机与平板主力用户', '经常出差切换蜂窝与 Wi-Fi 网络的移动办公人群'],
    reviewContent:
      '神行加速（ShenXing）围绕移动端使用场景优化了 IEPL 智能选路策略，全节点统一 1x 倍率，减少在蜂窝移动网络与 Wi-Fi 之间切换时的连接卡顿。使用 sx0077 7 折优惠码 ¥16.1/月起，适合手机端与差旅办公人群。',
    updatedAt: '2026-12-08',
  },
];

export const CORE_RECOMMENDED_AIRPORTS = AIRPORTS.filter(
  (a) => a.recommendationLevel === 'core'
).sort((a, b) => a.recommendationOrder - b.recommendationOrder);

export const DATABASE_AIRPORTS = AIRPORTS.filter(
  (a) => a.recommendationLevel === 'database'
);

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}
