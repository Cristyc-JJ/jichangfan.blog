export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SITE = {
  domain: 'jichangfan.blog',
  url: 'https://jichangfan.blog',
  name: '机场翻',
  enName: 'JICHANGFAN',
  slogan: '发现好机场，选择更简单。',
  description: '机场翻（jichangfan.blog）是专注于机场推荐、机场排行榜、品牌深度评测、套餐价格对比、选购指南与网络技术知识库的中文内容门户。',
  language: 'zh-CN',
  /** 生产站已正式开放 Google 与 Bing 抓取索引（404 等低价值页仍单独设置 noindex） */
  isDevNoIndex: false,
  email: 'contact@jichangfan.blog',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommend/' },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '综合推荐榜', href: '/rankings/', desc: '套餐结构、线路架构与协议兼容性综合参考' },
      { label: '性价比排行榜', href: '/rankings/value/', desc: '关注月付/年付单位流量成本与 1x 倍率透明度' },
      { label: '稳定性排行榜', href: '/rankings/stability/', desc: '关注全线 IPLC/IEPL 与多入口冗余架构' },
      { label: '晚高峰排行榜', href: '/rankings/peak-hours/', desc: '关注晚间高并发时段抗拥堵专线表现' },
      { label: '低价机场榜', href: '/rankings/budget/', desc: '15 元档入门门槛与高折扣实用方案' },
      { label: '大流量机场榜', href: '/rankings/high-traffic/', desc: '300GB–1.2TB 大流量及 600GB 不限时方案' },
      { label: 'IPLC/IEPL 专线榜', href: '/rankings/dedicated/', desc: '聚焦全线 IPLC 物理专线与 IEPL 企业级专线' },
      { label: '新手推荐榜', href: '/rankings/beginner/', desc: '订阅通用、客户端兼容友好、配置简单' },
    ],
  },
  { label: '品牌评测', href: '/brands/' },
  {
    label: '套餐价格',
    href: '/compare/',
    children: [
      { label: '全站五周期套餐中心', href: '/compare/', desc: '按月付、季付、半年付、年付、一次性独立对照' },
      { label: '按预算选择', href: '/budget/', desc: '15 元入门、20-35 元主流、大流量与高端专线分档' },
      { label: '套餐类型专题', href: '/packages/', desc: '月付、年付、一次性不限时计费逻辑拆解' },
    ],
  },
  {
    label: '选购指南',
    href: '/guides/',
    children: [
      { label: '机场选购指南', href: '/guides/', desc: '新手选型、月付 vs 年付、流量倍率与避坑' },
      { label: '评测与数据方法', href: '/methodology/', desc: '公开资料整理规范与事实标准说明' },
      { label: '常见问题 FAQ', href: '/faq/', desc: '购买前、订阅导入与日常使用高频疑问' },
    ],
  },
  {
    label: '网络知识库',
    href: '/knowledge/',
    children: [
      { label: '网络原理与协议', href: '/knowledge/', desc: 'IPLC vs IEPL、BGP 中转、VLESS/Hysteria2 科普' },
      { label: '客户端教程', href: '/clients/', desc: 'Clash Verge Rev、Mihomo、Shadowrocket、sing-box' },
      { label: '使用教程', href: '/tutorials/', desc: '订阅导入、TUN 模式、规则配置与 DNS' },
      { label: '故障排查', href: '/troubleshooting/', desc: '订阅失败、节点超时与连接异常排查' },
    ],
  },
];

export const RANKING_CATEGORIES = [
  { slug: '', title: '综合推荐榜', shortTitle: '综合推荐榜', href: '/rankings/', desc: '综合核心推荐顺位、线路配置、套餐梯度与协议兼容性。' },
  { slug: 'value', title: '性价比排行榜', shortTitle: '性价比榜', href: '/rankings/value/', desc: '聚焦单位流量成本、1x 倍率透明度与优惠折扣力度。' },
  { slug: 'stability', title: '稳定性排行榜', shortTitle: '稳定性榜', href: '/rankings/stability/', desc: '聚焦全线 IPLC/IEPL、双入口冗余与长期服务连续性。' },
  { slug: 'peak-hours', title: '晚高峰排行榜', shortTitle: '晚高峰榜', href: '/rankings/peak-hours/', desc: '聚焦晚间 20:00-23:00 高并发时段低丢包专线架构。' },
  { slug: 'budget', title: '低价机场排行榜', shortTitle: '低价榜', href: '/rankings/budget/', desc: '15 元档低门槛入门月付及限时年付轻量化方案。' },
  { slug: 'high-traffic', title: '大流量机场排行榜', shortTitle: '大流量榜', href: '/rankings/high-traffic/', desc: '300GB–1.2TB 大流量月付及 600GB 不限时大容量方案。' },
  { slug: 'dedicated', title: 'IPLC/IEPL 专线排行榜', shortTitle: '专线榜', href: '/rankings/dedicated/', desc: '专为重视专线传输品质、低抖动办公与流媒体用户整理。' },
  { slug: 'beginner', title: '新手机场推荐榜', shortTitle: '新手榜', href: '/rankings/beginner/', desc: '支持标准通用/Clash 订阅、低试错成本且配置简单。' },
] as const;

export const BILLING_CYCLE_ORDER = ['monthly', 'quarterly', 'half-yearly', 'yearly', 'one-time'] as const;
export type BillingCycle = (typeof BILLING_CYCLE_ORDER)[number];

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付',
  quarterly: '季付',
  'half-yearly': '半年付',
  yearly: '年付',
  'one-time': '一次性',
};

export const FOOTER_LEGAL_LINKS = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
];
