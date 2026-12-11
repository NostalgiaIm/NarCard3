import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://127.0.0.1:4398';
const PORT = 9700 + Math.floor(Math.random() * 100);
const profile = mkdtempSync(join(tmpdir(), 'narcard3-theme-'));
const edge = spawn(
  EDGE,
  [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let socketUrl;
for (let attempt = 0; attempt < 60 && !socketUrl; attempt += 1) {
  try {
    const pages = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    socketUrl = pages.find((page) => page.type === 'page')?.webSocketDebuggerUrl;
  } catch {
    // Edge 的调试端口可能仍在启动；循环结束后会抛出明确错误。
  }
  if (!socketUrl) await sleep(200);
}
if (!socketUrl) throw new Error('Unable to connect to headless Edge');

const ws = new WebSocket(socketUrl);
await new Promise((resolve) => {
  ws.onopen = resolve;
});
let id = 0;
const pending = new Map();
const consoleErrors = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
  if (message.method === 'Runtime.exceptionThrown') {
    consoleErrors.push(
      message.params.exceptionDetails.exception?.description ||
        message.params.exceptionDetails.text,
    );
  }
};

const send = (method, params = {}) =>
  new Promise((resolve) => {
    const requestId = ++id;
    pending.set(requestId, resolve);
    ws.send(JSON.stringify({ id: requestId, method, params }));
  });
const evaluate = async (expression) => {
  const response = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (response.result?.exceptionDetails) throw new Error(response.result.exceptionDetails.text);
  return response.result?.result?.value;
};

const waitFor = async (expression, timeout = 8000, interval = 200) => {
  const deadline = Date.now() + timeout;
  let lastError = null;

  while (Date.now() < deadline) {
    try {
      if (await evaluate(expression)) return true;
      lastError = null;
    } catch (error) {
      lastError = error;
    }

    await sleep(interval);
  }

  if (lastError) throw lastError;
  return false;
};

const go = async (path, wait = 1400) => {
  await send('Page.navigate', { url: `${BASE}${path}` });
  await sleep(wait);
};
const tests = [];
const check = async (name, fn) => {
  try {
    tests.push([(await fn()) ? 'PASS' : 'FAIL', name]);
  } catch (error) {
    tests.push(['ERR ', `${name}: ${error.message}`]);
  }
};

await send('Page.enable');
await send('Runtime.enable');

await go('/');
await check('首页使用 NarCard3 雕刻金标题', () =>
  evaluate(
    `document.querySelector('.hero-title')?.innerText.replace(/\\s+/g,' ').trim()==='NarCard3'`,
  ),
);
await check('首页集合卡片覆盖全部 3 篇 Markdown 文章', async () => {
  const values = await evaluate(
    `({
      cards: document.querySelectorAll('.collection-card').length,
      total: [...document.querySelectorAll('.collection-count')].reduce(
        (sum, node) => sum + (parseInt(node.textContent) || 0),
        0,
      ),
    })`,
  );
  return values.cards >= 1 && values.total === 3;
});
await check('三套主题选择器均已渲染', () =>
  evaluate(`document.querySelectorAll('[data-theme-choice]').length===3`),
);
await check('新版移动菜单与画廊 lightbox 已挂载', () =>
  evaluate(
    `!!document.querySelector('#mobileMenu') && !!document.querySelector('#galleryLightbox')`,
  ),
);

await send('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await go('/');
await check('390px 视口无横向溢出', () =>
  evaluate(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`),
);
await check('手机导航按钮可见', () =>
  evaluate(`getComputedStyle(document.querySelector('.mobile-menu-btn')).display!=='none'`),
);

await send('Emulation.clearDeviceMetricsOverride');
await go('/#article/markdown-editor-complete-showcase', 1900);
await check('SPA 文章启用笔记目录与 5 个阅读工具', () =>
  waitFor(
    `!document.querySelector('[data-view="article"]').hidden
      && !!document.querySelector('.spa-note-rail')
      && document.querySelectorAll('.article-tools .tool-btn').length === 5`,
  ),
);
await check('SPA 文章正文由 Markdown 渲染', () =>
  waitFor(`document.querySelector('.md-body')?.textContent.length>500`),
);

await go('/blog/markdown-editor-complete-showcase/', 1700);
await check('独立文章页启用目录与共享笔记模式', () =>
  evaluate(`!!document.querySelector('.toc') && !!document.querySelector('.note-tools')`),
);
await check('完整功能展示文章已升级新版 Callout', () =>
  waitFor(
    `document.querySelectorAll('.nc-callout').length>=8 && document.querySelectorAll('.callout').length===0`,
  ),
);
await check('完整功能展示文章代码块带常亮复制按钮', () =>
  waitFor(`document.querySelectorAll('pre .md-code-copy').length>=8`),
);

await go('/callouts/');
await check('Callout Atelier 展示 13 种提示块', () =>
  evaluate(`document.querySelectorAll('.nc-callout').length>=13`),
);

await go('/markdown-theme/');
await check('Markdown 参考页使用新版雕刻金标题', () =>
  evaluate(
    `getComputedStyle(document.querySelector('.page-header h1'))
      .backgroundImage.includes('linear-gradient')
      && getComputedStyle(document.querySelector('.page-header'), '::after').content !== 'none'`,
  ),
);
await check('Markdown 参考页使用新版 nc-callout', () =>
  evaluate(
    `document.querySelectorAll('.nc-callout').length===4 && document.querySelectorAll('blockquote.callout').length===0`,
  ),
);
await check('Markdown 参考页代码块带语言徽章与复制按钮', () =>
  evaluate(
    `document.querySelectorAll('pre[data-language]').length===document.querySelectorAll('pre .md-code-copy').length`,
  ),
);
await check('Markdown 参考页可切换三套主题', () =>
  evaluate(
    `document.querySelectorAll('[data-theme-choice]').length === 3
      && (
        document.querySelector('[data-theme-choice="gold"]').click(),
        document.documentElement.dataset.theme === 'gold'
      )`,
  ),
);

await go('/editor.html');
await check('浏览器编辑器已移除 AI 浮钮', () => evaluate(`!document.querySelector('#btnTexAI')`));
await check('浏览器编辑器加载外部主题样式', () =>
  evaluate(`[...document.styleSheets].some(sheet=>sheet.href?.endsWith('/editor.css'))`),
);

await go('/read-mode/');
await check('既有 read-mode 页面仍可打开', () => evaluate(`document.body.textContent.length>300`));
await check('页面脚本无未捕获异常', async () => consoleErrors.length === 0);

for (const [status, name] of tests) console.log(`${status} ${name}`);
const failures = tests.filter(([status]) => status !== 'PASS');

try {
  ws.close();
} catch (error) {
  console.warn('Unable to close the regression-test WebSocket cleanly.', error);
}
try {
  edge.kill();
  await Promise.race([new Promise((resolve) => edge.once('exit', resolve)), sleep(1500)]);
} catch (error) {
  console.warn('Unable to stop the regression-test browser cleanly.', error);
}
try {
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
} catch (error) {
  console.warn('Unable to remove the temporary browser profile.', error);
}

console.log(`\n${tests.length - failures.length}/${tests.length} checks passed`);
if (failures.length) process.exitCode = 1;
