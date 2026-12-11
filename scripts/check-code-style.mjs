/**
 * 文件职责：执行不依赖编辑器插件的代码排版检查。
 *
 * 当前策略：
 * - 所有源码都检查尾随空格、Tab 和文件末尾换行；
 * - 已完成迁移的文件额外执行 120 字符硬上限；
 * - 大型遗留页面按模块迁移，避免一次提交产生无法审阅的格式噪声。
 *
 * 入口：main()
 */

import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/* ==========================================================================
 * §1 检查范围
 * ========================================================================== */

const PROJECT_ROOT = fileURLToPath(new URL('..', import.meta.url));
const MAX_LINE_LENGTH = 120;

const SOURCE_EXTENSIONS = new Set([
  '.astro',
  '.css',
  '.html',
  '.js',
  '.json',
  '.mjs',
  '.scss',
  '.ts',
]);

const IGNORED_DIRECTORIES = new Set([
  '.astro',
  '.git',
  'dist',
  'gen',
  'node_modules',
  'readmode',
  'target',
]);

const IGNORED_FILES = new Set([
  'package-lock.json',
  'narcard-editor/package-lock.json',
  'src/data/posts.ts',
]);

const STRICT_LINE_LENGTH_FILES = new Set([
  'narcard-editor/index.html',
  'narcard-editor/src/editor.js',
  'narcard-editor/src/main.js',
  'narcard-editor/styles.css',
  'public/editor.css',
  'public/editor.html',
  'scripts/check-code-style.mjs',
  'scripts/check-docs.mjs',
  'scripts/generate-posts.mjs',
  'scripts/verify-theme-sync.mjs',
]);

/* ==========================================================================
 * §2 文件发现
 * ========================================================================== */

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isDirectory() && IGNORED_DIRECTORIES.has(entry.name)) {
      continue;
    }

    const absolutePath = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectSourceFiles(absolutePath)));
      continue;
    }

    const relativePath = normalizePath(relative(PROJECT_ROOT, absolutePath));
    if (IGNORED_FILES.has(relativePath)) continue;
    if (!SOURCE_EXTENSIONS.has(extname(entry.name))) continue;

    files.push({ absolutePath, relativePath });
  }

  return files;
}

function normalizePath(filePath) {
  return filePath.replaceAll('\\', '/');
}

/* ==========================================================================
 * §3 单文件检查
 * ========================================================================== */

function checkFile(file, source) {
  const problems = [];
  const lines = source.split(/\r?\n/);
  let isStrictRegion = false;
  let strictRegionStart = null;

  if (!source.endsWith('\n')) {
    problems.push('文件末尾缺少换行。');
  }

  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    if (line.includes('code-style: strict-start')) {
      if (isStrictRegion) {
        problems.push(`第 ${lineNumber} 行重复开始严格检查区域。`);
      }

      isStrictRegion = true;
      strictRegionStart = lineNumber;
    }

    if (/[ \t]+$/.test(line)) {
      problems.push(`第 ${lineNumber} 行包含尾随空白。`);
    }

    if (/\t/.test(line)) {
      problems.push(`第 ${lineNumber} 行包含 Tab，请使用空格缩进。`);
    }

    if (
      (STRICT_LINE_LENGTH_FILES.has(file.relativePath) || isStrictRegion) &&
      line.length > MAX_LINE_LENGTH &&
      !isAllowedLongLine(line)
    ) {
      problems.push(
        `第 ${lineNumber} 行为 ${line.length} 字符，超过 ${MAX_LINE_LENGTH} 字符硬上限。`,
      );
    }

    if (line.includes('code-style: strict-end')) {
      if (!isStrictRegion) {
        problems.push(`第 ${lineNumber} 行结束了一个未开始的严格检查区域。`);
      }

      isStrictRegion = false;
      strictRegionStart = null;
    }
  });

  if (isStrictRegion) {
    problems.push(`第 ${strictRegionStart} 行开始的严格检查区域缺少结束标记。`);
  }

  return problems;
}

function isAllowedLongLine(line) {
  const trimmed = line.trim();
  const urls = trimmed.match(/https?:\/\/\S+/g) ?? [];
  const isSyntaxData =
    /^['`].*['`][,;]?$/.test(trimmed) && (trimmed.match(/\|/g) ?? []).length >= 8;
  const isInlineSvgData = /<(?:path|circle|rect)\b/.test(trimmed) && /['`][,;]?$/.test(trimmed);

  return (
    urls.length === 1 ||
    isSyntaxData ||
    isInlineSvgData ||
    trimmed.includes('data:image/svg+xml') ||
    trimmed.includes('integrity="sha')
  );
}

/* ==========================================================================
 * §4 报告与入口
 * ========================================================================== */

async function main() {
  const files = await collectSourceFiles(PROJECT_ROOT);
  const failures = [];

  for (const file of files) {
    const source = await readFile(file.absolutePath, 'utf8');
    const problems = checkFile(file, source);

    if (problems.length > 0) {
      failures.push({ file: file.relativePath, problems });
    }
  }

  if (failures.length === 0) {
    console.log(`Code style checks passed for ${files.length} source files.`);
    return;
  }

  console.error('Code style checks failed:');

  failures.forEach(({ file, problems }) => {
    console.error(`\n${file}`);
    problems.forEach((problem) => console.error(`- ${problem}`));
  });

  process.exitCode = 1;
}

await main();
