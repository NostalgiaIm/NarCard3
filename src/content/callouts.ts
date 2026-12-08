/* ============================================================
   Callout Atelier · 类型数据
   ------------------------------------------------------------
   这套数据只服务于 /callouts/ 的样式预览，暂时没有接进文章。
   之后接入 SPA / Markdown 时，同一份类型表可以复用。
   ============================================================ */

export type CalloutType = {
  key: string;
  /** 英文类型名，显示在标题左侧 */
  label: string;
  /** 中文小标题，模拟 Obsidian 的自定义 title */
  title: string;
  /** SVG 内部路径（24×24，stroke 由父级控制） */
  icon: string;
  /** Obsidian 里的别名，预览页会列出来 */
  aliases?: string[];
  /** 预览页的一句话说明 */
  note: string;
  /** 示例正文（受信任的本地 HTML） */
  body: string;
};

export const calloutTypes: CalloutType[] = [
  {
    key: 'note',
    label: 'Note',
    title: '阅读笔记',
    aliases: [],
    note: '最安静的默认类型，用来放正文旁边的补充。',
    icon: '<path d="M6 3.5h8.4L18 7.1v13.4H6z"/><path d="M14.4 3.5v3.6H18"/><path d="M9 11.2h6M9 14.4h5M9 17.6h3.6"/>',
    body:
      '<p>真正的重量不在字号，而在<strong>行距与留白</strong>。给一个句子留出呼吸的位置，它才会被读第二遍。</p>' +
      '<p>这条 callout 的职责不是提醒，而是让读者在段落之间<em>停一下</em>。</p>',
  },
  {
    key: 'abstract',
    label: 'Abstract',
    title: '三句话摘要',
    aliases: ['summary', 'tldr'],
    note: '长文的压缩版本；summary / tldr 会落到这里。',
    icon: '<path d="M5 5.2h14M5 9.2h14M5 13.2h9.5M5 17.2h7"/>',
    body:
      '<p>把长文压成三件事：<strong>问题、路径、结论</strong>。摘要不是节选，而是替读者先走一遍路。</p>' +
      '<p>这三句话应该能独立成立，不需要读者先看过正文。</p>',
  },
  {
    key: 'info',
    label: 'Info',
    title: '版本信息',
    aliases: [],
    note: '中性信息、环境说明、版本号。',
    icon: '<circle cx="12" cy="12" r="8.4"/><path d="M12 10.6V17"/><circle cx="12" cy="7.6" r=".85" fill="currentColor" stroke="none"/>',
    body:
      '<p>当前站点使用 <code>Astro 7.3.8</code> 构建；这套 callout 同时服务于 SPA 文章与独立 Markdown 页。</p>' +
      '<p>所有颜色都从 <code>--nc-accent</code> 派生，换类型只换一个变量。</p>',
  },
  {
    key: 'todo',
    label: 'Todo',
    title: '今日校订',
    aliases: [],
    note: '清单式提醒；复选框会跟随类型色。',
    icon: '<rect x="4.2" y="4.6" width="15.6" height="15" rx="2.4"/><path d="M8 12.2l2.4 2.4L16 8.8"/>',
    body:
      '<p>这一版只做样式，不动文章：</p>' +
      '<ul class="nc-tasks">' +
      '<li><label><input type="checkbox" checked /> 统一 13 种类型的色相与明度</label></li>' +
      '<li><label><input type="checkbox" checked /> 做出可折叠 / 嵌套 / 极简三种状态</label></li>' +
      '<li><label><input type="checkbox" /> 等你确认后再接进正文</label></li>' +
      '</ul>',
  },
  {
    key: 'tip',
    label: 'Tip',
    title: '快捷键',
    aliases: ['hint', 'important'],
    note: '技巧与效率；金色，最接近烛火。',
    icon: '<path d="M12 3.2c3.1 3.4 5.1 6 5.1 8.7a5.1 5.1 0 0 1-10.2 0c0-2.7 2-5.3 5.1-8.7Z"/><path d="M12 8.6c1.4 1.6 2.1 2.7 2.1 3.8a2.1 2.1 0 1 1-4.2 0c0-1.1.7-2.2 2.1-3.8Z"/>',
    body:
      '<p>在终端里按 <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd> 打开终端；在 Obsidian 里按 <kbd>Ctrl</kbd> + <kbd>E</kbd> 切换阅读视图。</p>' +
      '<p>快捷键写进 <code>&lt;kbd&gt;</code>，比加粗更像“按键”。</p>',
  },
  {
    key: 'success',
    label: 'Success',
    title: '构建通过',
    aliases: ['check', 'done'],
    note: '完成、通过、已核对。',
    icon: '<circle cx="12" cy="12" r="8.4"/><path d="M8 12.2l2.6 2.6L16.4 9"/>',
    body:
      '<p><strong>50 项验证全部通过。</strong> 没有未捕获异常，正文对比度保持在 7 以上。</p>' +
      '<p>成功提示不要用太亮的绿色；它应该像一盏刚点上的灯，而不是警报。</p>',
  },
  {
    key: 'question',
    label: 'Question',
    title: '为什么是 3px',
    aliases: ['help', 'faq'],
    note: '疑问、答疑、设计决策。',
    icon: '<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.55 2.55 0 1 1 3.5 2.35c-.85.38-1.1 1-1.1 2.05"/><circle cx="12" cy="17" r=".85" fill="currentColor" stroke="none"/>',
    body:
      '<p>为什么左侧是 <strong>3px</strong>，而不是 4px？</p>' +
      '<p>4px 会把视线拉向边框，3px 只够做一条安静的页边线。</p>',
  },
  {
    key: 'warning',
    label: 'Warning',
    title: '易错点',
    aliases: ['caution', 'attention'],
    note: '最容易出错的地方；暖橙，不刺眼。',
    icon: '<path d="M12 3.6L21 19.4H3Z"/><path d="M12 9.2v4.4"/><circle cx="12" cy="16.4" r=".85" fill="currentColor" stroke="none"/>',
    body:
      '<p><span class="nc-math" data-tex="\\frac{\\partial F_x}{\\partial x}"></span> 是 “<strong><span class="nc-math" data-tex="F_x"></span> 对 <span class="nc-math" data-tex="x"></span> 求偏导</strong>”。如果 <span class="nc-math" data-tex="F_x"></span> 里没有 <span class="nc-math" data-tex="x"></span>（比如 <span class="nc-math" data-tex="F_x = -y"></span>），那对 <span class="nc-math" data-tex="x"></span> 求偏导就是 <strong>0</strong>。</p>',
  },
  {
    key: 'failure',
    label: 'Failure',
    title: '渲染失败',
    aliases: ['fail', 'missing'],
    note: '失败、缺失、降级状态。',
    icon: '<circle cx="12" cy="12" r="8.4"/><path d="M8.7 8.7l6.6 6.6M15.3 8.7l-6.6 6.6"/>',
    body:
      '<p>公式 <code>\\oiint</code> 在当前字体下没有对应字形，渲染器退回源码卡片。修好语法后刷新即可恢复。</p>' +
      '<p>失败提示要说明<strong>下一步做什么</strong>，而不只是宣布失败。</p>',
  },
  {
    key: 'danger',
    label: 'Danger',
    title: '危险操作',
    aliases: ['error'],
    note: '不可逆、会删东西的操作；深红。',
    icon: '<path d="M12 3.6L21 19.4H3Z"/><path d="M8.7 16.2c0-3.3 6.6-3.3 6.6 0"/><circle cx="9.6" cy="14" r=".8" fill="currentColor" stroke="none"/><circle cx="14.4" cy="14" r=".8" fill="currentColor" stroke="none"/>',
    body:
      '<p><strong>不要</strong>在真实目录里执行 <code>rm -rf ./</code>。先 <code>pwd</code>，再 <code>ls</code>，最后才决定删什么。</p>' +
      '<p>危险提示应该比警告更暗、更重，而不是更亮。</p>',
  },
  {
    key: 'bug',
    label: 'Bug',
    title: '已知问题',
    aliases: [],
    note: '兼容性、缺陷、待修项。',
    icon: '<path d="M8.2 8.4a3.8 3.8 0 0 1 7.6 0v4.8a3.8 3.8 0 0 1-7.6 0Z"/><path d="M6.2 10.8h2M15.8 10.8h2M7.2 6.2l1.8 1.8M16.8 6.2l-1.8 1.8M7.2 17.4l1.8-1.8M16.8 17.4l-1.8-1.8M12 4.6v13.2"/>',
    body:
      '<p>Safari 对 <code>backdrop-filter</code> 的支持不稳定；在旧版本里，提示块会退回不透明底色，但不会影响可读性。</p>' +
      '<p>这类提示适合放在文末，而不是打断正文。</p>',
  },
  {
    key: 'example',
    label: 'Example',
    title: '留数定理',
    aliases: [],
    note: '示例、推导、可复制的模式。',
    icon: '<path d="M9.2 3.6h5.6M10.2 3.6v6.2L5.9 18a2 2 0 0 0 1.8 3h8.6a2 2 0 0 0 1.8-3L13.8 9.8V3.6"/><path d="M8.1 14.2h7.8"/>',
    body:
      '<p>下面是常被用来演示留数定理的积分：</p>' +
      '<p><span class="nc-math" data-display="1" data-tex="\\int_0^{2\\pi} \\frac{1}{2+\\cos\\theta}\\,d\\theta = \\frac{2\\pi}{\\sqrt{3}}"></span></p>' +
      '<p>示例块可以比正文更宽松，因为它要让人停下来抄。</p>',
  },
  {
    key: 'quote',
    label: 'Quote',
    title: '夜曲',
    aliases: ['cite'],
    note: '引用、题记、他人的声音。',
    icon: '<path d="M7.4 7.4h4.1v4.1c0 2.6-1.6 4.1-4.1 4.7"/><path d="M14.1 7.4h4.1v4.1c0 2.6-1.6 4.1-4.1 4.7"/>',
    body:
      '<p>“夜曲不是为耳朵写的，是为那些在夜里还醒着的人写的。”</p>' +
      '<p class="nc-quote-source">— 题记，为肖邦而作</p>',
  },
];

/** Obsidian 常见别名 → 本套系统的类型 key */
export const calloutAliases: Record<string, string> = {
  summary: 'abstract',
  tldr: 'abstract',
  hint: 'tip',
  important: 'tip',
  caution: 'warning',
  attention: 'warning',
  fail: 'failure',
  missing: 'failure',
  error: 'danger',
  cite: 'quote',
  check: 'success',
  done: 'success',
  help: 'question',
  faq: 'question',
};
