import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const indexHtml = join(root, 'index.html');
let ok = true;

if (!existsSync(indexHtml)) {
  console.error('[失败] 缺少 index.html');
  ok = false;
} else {
  const html = readFileSync(indexHtml, 'utf8');
  console.log('[通过] 找到 index.html');
  if (/<html[\s>]/i.test(html) && /<body[\s>]/i.test(html)) {
    console.log('[通过] HTML 结构完整');
  } else {
    console.error('[失败] 缺少 <html> 或 <body> 标签');
    ok = false;
  }
}

if (!ok) {
  console.error('\n自检未通过，已中止发布。');
  process.exit(1);
}
console.log('\n自检全部通过，可以发布了！');
