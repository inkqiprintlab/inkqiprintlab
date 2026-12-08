// รันหลัง `astro build` : เปิด/ปิดโหมด Coming Soon ตามค่า comingSoon ใน src/content/site.json
import { readFileSync, writeFileSync, copyFileSync, existsSync, rmSync } from 'node:fs';

const site = JSON.parse(readFileSync('src/content/site.json', 'utf8'));
const soon = site.comingSoon === true;

if (soon) {
  const src = 'dist/coming-soon/index.html';
  if (!existsSync(src)) throw new Error('ไม่พบ dist/coming-soon/index.html');
  copyFileSync(src, 'dist/coming-soon.html');

  // ไฟล์ที่ต้องปล่อยผ่านจริง ส่วนทุก URL อื่นแสดง coming-soon.html (200! = บังคับแม้มีไฟล์จริงอยู่)
  const pass = ['/admin/*', '/_astro/*', '/fonts/*', '/icons/*', '/uploads/*'];
  const files = ['/favicon.svg', '/deco-bookmark.svg', '/robots.txt', '/coming-soon.html'];
  const lines = [
    '/admin /admin/index.html 200!',
    ...pass.map((p) => `${p} ${p.replace('*', ':splat')} 200!`),
    ...files.map((f) => `${f} ${f} 200!`),
    '/* /coming-soon.html 200!',
  ];
  writeFileSync('dist/_redirects', lines.join('\n') + '\n');
  writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n');
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  console.log('[post-build] COMING SOON: ทุกหน้าแสดง coming-soon.html (หลังบ้าน /admin/ ยังเข้าได้)');
} else {
  rmSync('dist/coming-soon', { recursive: true, force: true });
  rmSync('dist/coming-soon.html', { force: true });
  writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n');
  console.log('[post-build] เว็บเปิดเต็ม (comingSoon = false)');
}
