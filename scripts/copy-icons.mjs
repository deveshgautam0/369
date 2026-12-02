import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = join(import.meta.dirname, '..');
const srcIcons = join(root, 'node_modules', 'lucide-static', 'icons');
const destIcons = join(root, 'src', 'assets', 'icons');

const files = [
  'phone', 'phone-call', 'mail', 'map-pin', 'clock', 'menu', 'x', 'chevron-down',
  'arrow-right', 'arrow-up-right', 'arrow-up', 'check', 'circle-check', 'plus',
  'minus', 'message-circle', 'megaphone', 'handshake', 'wrench', 'shield-check',
  'zap', 'wallet', 'funnel', 'umbrella', 'landmark', 'house', 'key', 'plane',
  'heart-pulse', 'briefcase', 'info', 'users', 'newspaper', 'graduation-cap',
  'scale', 'star', 'chart-column', 'route', 'building-2', 'car', 'shield', 'trending-up'
];

const brandIcons = {
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="17.5" x2="17.51" y2="17.5"/></svg>`,
  twitter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>`
};

async function main() {
  await mkdir(destIcons, { recursive: true });
  let copied = 0;
  for (const name of files) {
    const src = join(srcIcons, `${name}.svg`);
    try {
      const content = await readFile(src, 'utf8');
      await writeFile(join(destIcons, `${name}.svg`), content);
      copied += 1;
    } catch (err) {
      console.error(`MISSING lucide icon: ${name}.svg`, err.message);
    }
  }
  for (const [name, content] of Object.entries(brandIcons)) {
    await writeFile(join(destIcons, `${name}.svg`), content);
    copied += 1;
  }
  console.log(`Copied ${copied} icon files into ${destIcons}`);
}

main().catch((err) => { console.error(err); process.exit(1); });
