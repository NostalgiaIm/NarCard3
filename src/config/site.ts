/* ============================================================
   站点级配置
   这些是页面上所有「真实按钮」的目标地址。
   改这里一处，顶部轨道、文章工具栏、页脚会一起生效。
   ============================================================ */

export const site = {
  name: 'NarCard3',
  shortName: 'NarCard3',
  tagline: 'Where shadows write and silence speaks',
  description: 'A reusable gothic Astro journal template for essays, notes, and long-form reading.',
  // 右侧轨道与页脚使用；留空则对应按钮自动隐藏，不会出现点了没反应的假按钮。
  github: 'https://github.com/',
  email: 'your@email.com',
  rss: '/rss.xml',
  // 文章页「复制链接」使用的站点根地址；部署后改这里即可。
  url: 'https://example.com',
};

export type SiteConfig = typeof site;
