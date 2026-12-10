/* ============================================================
   站点级配置
   这些是页面上所有「真实按钮」的目标地址。
   改这里一处，顶部轨道、文章工具栏、页脚会一起生效。
   ============================================================ */

const publicSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim() || 'http://localhost:4321';

export const site = {
  name: 'NarCard3',
  shortName: 'NarCard3',
  tagline: 'Where shadows write and silence speaks',
  description: 'A reusable gothic Astro journal template for essays, notes, and long-form reading.',
  // 右侧轨道与页脚使用；留空则对应按钮自动隐藏，不会出现点了没反应的假按钮。
  github: 'https://github.com/NostalgiaIm/NarCard3',
  discussions: 'https://github.com/NostalgiaIm/NarCard3/discussions',
  email: '',
  qqGroup: import.meta.env.PUBLIC_QQ_GROUP?.trim() || '',
  qqGroupLink: import.meta.env.PUBLIC_QQ_GROUP_LINK?.trim() || '',
  rss: '/rss.xml',
  // 正式部署时通过 PUBLIC_SITE_URL 设置；本地构建不会再生成虚假的 example.com 链接。
  url: publicSiteUrl,
};

export type SiteConfig = typeof site;
