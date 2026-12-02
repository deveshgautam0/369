import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const srcDir = join(root, 'src');
const publicDir = join(root, 'public');
const distDir = join(root, 'dist');

const failures = [];

const ROUTES = [
  '/', '/merchants', '/affiliates', '/tools', '/fraud-prevention', '/automatization',
  '/payouts', '/lead-generation', '/insurance', '/finance', '/home-services', '/real-estate',
  '/travel', '/rehab', '/about', '/contact', '/careers', '/blog', '/terms', '/policy',
  '/help', '/support'
];

const FORBIDDEN_STRINGS = ['Pay to Connects', 'paytoconnects', 'Chandigarh', 'IFZA'];
const FORBIDDEN_DEPS = [
  'react', 'react-dom', '@astrojs/react', '@astrojs/mdx', 'tailwindcss',
  '@tailwindcss/vite', 'framer-motion', 'motion', 'gsap', 'shadcn',
  'class-variance-authority', 'clsx'
];

function fail(msg) { failures.push(msg); }
function readText(p) { return readFile(p, 'utf8'); }

// ---------- token parsing ----------
const tokensCss = await readText(join(srcDir, 'styles', 'tokens.css')).catch(() => '');
const tokenMap = new Map();
for (const m of tokensCss.matchAll(/--([a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
  tokenMap.set(m[1], m[2].trim());
}
function resolveToken(value) {
  if (!value) return value;
  const v = value.trim();
  if (v.startsWith('#')) return v;
  if (tokenMap.has(v)) return tokenMap.get(v);
  if (v.startsWith('--')) return tokenMap.get(v) || v;
  const vm = v.match(/^var\(--([a-zA-Z0-9-]+)\)/);
  if (vm) return tokenMap.get(vm[1]) || v;
  return v;
}

// ---------- color / contrast ----------
function parseHex(hex) {
  const h = hex.replace('#', '');
  const sh = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return {
    r: parseInt(sh.slice(0, 2), 16),
    g: parseInt(sh.slice(2, 4), 16),
    b: parseInt(sh.slice(4, 6), 16)
  };
}
function linear(c) {
  c = c / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function luminance(r, g, b) {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}
function contrastRatio(fgHex, bgHex) {
  const f = parseHex(fgHex);
  const b = parseHex(bgHex);
  const lf = luminance(f.r, f.g, f.b);
  const lb = luminance(b.r, b.g, b.b);
  const light = Math.max(lf, lb);
  const dark = Math.min(lf, lb);
  return (light + 0.05) / (dark + 0.05);
}
async function walk(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

// ---------- Rule 2: forbidden strings ----------
async function scanForbidden() {
  const dirs = [srcDir, publicDir];
  const files = [];
  for (const d of dirs) await walk(d, files);
  files.push(join(root, 'README.md'));
  const allSrc = await Promise.all(files.map(readText).map((p) => p.catch(() => '')));
  for (let i = 0; i < files.length; i++) {
    const content = allSrc[i] || '';
    for (const s of FORBIDDEN_STRINGS) {
      if (content.includes(s)) fail(`Forbidden string "${s}" found in ${files[i].slice(root.length + 1)}`);
    }
    // Check for placeholder image markers
    if (content.includes('Replace:')) fail(`Placeholder "Replace:" found in ${files[i].slice(root.length + 1)}`);
    if (content.includes('image-slot--empty')) fail(`Placeholder "image-slot--empty" found in ${files[i].slice(root.length + 1)}`);
  }
}

// ---------- Rule 5: raw hex ----------
async function scanRawHex() {
  const files = await walk(srcDir, []);
  const hexRe = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})(?![0-9a-fA-F])/g;
  for (const f of files) {
    const rel = f.slice(root.length + 1);
    if (rel === 'styles/tokens.css') continue;
    if (rel.startsWith('assets/icons/')) continue;
    const content = await readText(f).catch(() => '');
    let m;
    while ((m = hexRe.exec(content))) {
      fail(`Raw hex color ${m[0]} found in ${rel}`);
    }
  }
}

// ---------- Helpers for HTML ----------
function attr(html, name) {
  const re = new RegExp(`\\s${name}=["']([^"']*)["']`, 'i');
  const m = html.match(re);
  return m ? m[1] : null;
}
function allAttrs(html, name) {
  const re = new RegExp(`\\s${name}=["']([^"']*)["']`, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}
function tagContent(html, tag) {
  const re = new RegExp(`<${tag}[\\s\\S]*?>[\\s\\S]*?</${tag}>`, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[0]);
  return out;
}

// ---------- Route file existence ----------
function distRoutePath(route) {
  if (route === '/') return join(distDir, 'index.html');
  if (route === '/404') return join(distDir, '404.html');
  return join(distDir, route.slice(1), 'index.html');
}

async function main() {
  await scanForbidden();

  // package.json + astro.config checks (rule 6 partial)
  const pkgText = await readText(join(root, 'package.json')).catch(() => '{}');
  const pkg = JSON.parse(pkgText);
  const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  for (const dep of Object.keys(allDeps)) {
    for (const forbidden of FORBIDDEN_DEPS) {
      if (dep === forbidden || dep.startsWith(forbidden.replace(/\*/g, ''))) {
        fail(`Forbidden dependency "${dep}" in package.json`);
      }
      if (forbidden.includes('*') && dep.includes(forbidden.replace(/\*/g, ''))) {
        fail(`Forbidden dependency "${dep}" in package.json`);
      }
    }
  }
  const astroConfig = await readText(join(root, 'astro.config.mjs')).catch(() => '');
  if (/vite|alias/i.test(astroConfig)) fail('astro.config.mjs contains vite or alias');

  // src imports check (rule 6)
  const srcFiles = await walk(srcDir, []);
  for (const f of srcFiles) {
    const rel = f.slice(root.length + 1);
    const content = await readText(f).catch(() => '');
    if (/\.tsx$|\.mdx$/.test(rel)) fail(`Forbidden file extension: ${rel}`);
    if (content.includes('from "@/"') || content.includes('from \'@/\'') || content.includes('@/')) {
      fail(`Path alias "@/" used in ${rel}`);
    }
  }

  // Rule 1: routes exist in dist; src/pages no extras
  const pageFiles = await readdir(join(srcDir, 'pages'));
  const validPageFiles = [
    ...ROUTES.map((r) => (r === '/' ? 'index.astro' : `${r.slice(1)}.astro`)),
    '404.astro'
  ];
  for (const pf of pageFiles) {
    if (!validPageFiles.includes(pf)) fail(`Extra route in src/pages: ${pf}`);
  }
  for (const r of [...ROUTES, '/404']) {
    const p = distRoutePath(r);
    try { await readText(p); } catch { fail(`Missing route in dist: ${r} (${p.slice(root.length + 1)})`); }
  }

  // Build a map of dist pages
  const distPages = new Map();
  const distHtml = await walk(distDir, []);
  const distHtmlFiles = distHtml.filter((f) => f.endsWith('.html') && !f.includes('sitemap'));
  for (const f of distHtmlFiles) {
    const content = await readText(f).catch(() => '');
    distPages.set(f, content);
  }

  // Rule 3: title, description, canonical, h1
  const titles = new Map();
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    const titleM = content.match(/<title>([^<]*)<\/title>/i);
    if (!titleM) fail(`Missing <title> in ${rel}`);
    else {
      const t = titleM[1].trim();
      if (titles.has(t)) fail(`Duplicate title "${t}" in ${rel} (also ${titles.get(t)})`);
      titles.set(t, rel);
    }
    if (!content.match(/<meta[^>]*name=["']description["']/i)) fail(`Missing meta description in ${rel}`);
    if (!content.match(/<link[^>]*rel=["']canonical["']/i)) fail(`Missing canonical link in ${rel}`);
    const h1s = tagContent(content, 'h1');
    if (h1s.length !== 1) fail(`Expected exactly 1 <h1> in ${rel}, found ${h1s.length}`);
  }

  // Rule 4: internal links (href starting with "/" or "#")
  function distPathForHref(href) {
    if (href === '/') return join(distDir, 'index.html');
    if (href === '/404') return join(distDir, '404.html');
    let p = href;
    if (p.endsWith('/')) p = p + 'index.html';
    else if (!/\.[A-Za-z0-9]+$/.test(p)) p = p + '/index.html';
    return join(distDir, p);
  }
  function idExistsIn(html, id) {
    return html.includes(`id="${id}"`) || html.includes(`id='${id}'`);
  }
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    const hrefs = allAttrs(content, 'href');
    for (const href of hrefs) {
      if (href.startsWith('mailto:') || href.startsWith('tel:') || href === '#') continue;
      if (href.startsWith('http')) continue;
      // Astro-generated asset URLs are real files in dist/_astro
      if (href.startsWith('/_astro/')) {
        try { await readText(join(distDir, href.slice(1))); } catch { fail(`Missing asset ${href} in ${rel}`); }
        continue;
      }
      if (href.startsWith('#')) {
        const id = href.slice(1);
        if (id && !idExistsIn(content, id)) fail(`Broken anchor ${href} in ${rel} (id "${id}" not found on this page)`);
        continue;
      }
      // Cross-page anchor: /path#id
      let route = href, anchorId = null;
      if (href.includes('#')) {
        [route, anchorId] = href.split('#');
      }
      if (route === '') route = '/';
      try {
        const target = await readText(distPathForHref(route));
        if (anchorId && !idExistsIn(target, anchorId)) fail(`Broken anchor ${href} in ${rel} (id "${anchorId}" not found on ${route})`);
      } catch { fail(`Broken link ${href} in ${rel} (target missing)`); }
    }
  }

  // Check for external image sources in dist pages
  const imgSrcRe = /<img[^>]+src=["']([^"']+)["']/gi;
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    let m;
    while ((m = imgSrcRe.exec(content))) {
      if (m[1].startsWith('http')) fail(`External image src "${m[1]}" found in dist/${rel}`);
    }
  }

  // Check for placeholder captions in dist
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    if (content.includes('440x440') || content.includes('400x180') || content.includes('600x300')) {
      fail(`Placeholder caption found in dist/${rel}`);
    }
  }

  // Rule 2 scan dist too
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    for (const s of FORBIDDEN_STRINGS) {
      if (content.includes(s)) fail(`Forbidden string "${s}" found in dist/${rel}`);
    }
  }

  // Rule 7: contrast pairs
  const pairs = JSON.parse(await readText(join(root, 'scripts', 'contrast-pairs.json')));
  for (const p of pairs.pairs) {
    const fg = resolveToken(p.fg);
    const bg = resolveToken(p.bg);
    if (!fg || !bg) { fail(`Cannot resolve contrast pair "${p.label}": fg=${p.fg} bg=${p.bg}`); continue; }
    const ratio = contrastRatio(fg, bg);
    if (ratio < p.min) fail(`Contrast FAIL "${p.label}": ${fg} on ${bg} ratio ${ratio.toFixed(2)} < ${p.min}`);
  }

  // Button variant hover/text equality
  for (const bv of pairs.buttonVariants) {
    const restBg = resolveToken(bv.rest.bg);
    const restFg = resolveToken(bv.rest.fg);
    const hoverBg = resolveToken(bv.hover.bg);
    const hoverFg = resolveToken(bv.hover.fg);
    // Opaque buttons: hover background must not equal rest text colour
    if (restBg !== 'transparent' && hoverBg === restFg) fail(`Button ${bv.name}: hover background equals rest text color`);
    // Hover text must not equal hover background
    if (hoverBg !== 'transparent' && hoverFg !== undefined && hoverFg === hoverBg) fail(`Button ${bv.name}: hover text equals hover background`);
  }

  // Rule 8: components.css button variant rules
  const componentsCss = await readText(join(srcDir, 'styles', 'components.css')).catch(() => '');
  function extractRule(css, selector) {
    const idx = css.indexOf(selector);
    if (idx === -1) return null;
    const braceIdx = css.indexOf('{', idx);
    if (braceIdx === -1) return null;
    let depth = 0;
    let end = -1;
    for (let i = braceIdx; i < css.length; i++) {
      if (css[i] === '{') depth++;
      if (css[i] === '}') {
        depth--;
        if (depth === 0) { end = i; break; }
      }
    }
    return end === -1 ? null : css.slice(braceIdx + 1, end);
  }
  for (const bv of pairs.buttonVariants) {
    for (const state of [':hover', ':focus-visible', ':active']) {
      const sel = `${bv.name}${state}`;
      const block = extractRule(componentsCss, sel);
      if (!block) fail(`components.css missing rule ${sel}`);
      else {
        if (!/background-color\s*:/i.test(block)) fail(`components.css ${sel} missing background-color`);
        if (!/color\s*:/i.test(block)) fail(`components.css ${sel} missing color`);
      }
    }
  }

  // Rule 9: dark-section guard on dist HTML
  const sectionRe = /<section[\s\S]*?<\/section>/gi;
  for (const [f, content] of distPages) {
    const rel = f.slice(root.length + 1);
    let m;
    while ((m = sectionRe.exec(content))) {
      const block = m[0];
      const isDark = /section--dark|cta-section|page-hero/.test(block);
      const hasDarkCard = /var\(--ink\)/.test(block);
      const hasLightBtn = /btn-primary\b/.test(block) || /btn-accent\b/.test(block) || /btn-outline\b/.test(block) || /btn-submit\b/.test(block);
      // exclude -dark variants from the light-btn check
      const hasLightBtnOnly = hasLightBtn && !/btn-primary-dark\b/.test(block) && !/btn-outline-dark\b/.test(block);
      if (isDark && hasLightBtnOnly) fail(`Light button variant inside dark section in ${rel}`);
      if (!isDark && !hasDarkCard && (/btn-primary-dark\b/.test(block) || /btn-outline-dark\b/.test(block))) {
        fail(`Dark button variant inside light section in ${rel}`);
      }
    }
  }

  // ---------- Report ----------
  if (failures.length > 0) {
    console.log('CHECK FAILED:\n');
    failures.forEach((f) => console.log(`  - ${f}`));
    process.exit(1);
  }
  console.log(`CHECK PASSED (${distPages.size} pages, ${failures.length} issues)`);
}

main().catch((err) => {
  console.error('CHECK ERROR:', err);
  process.exit(1);
});
