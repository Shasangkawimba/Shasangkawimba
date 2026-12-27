// Builds assets/hero.svg: a single profile card styled as a git log graph, with a halftone portrait.
// Light/dark follow the viewer's GitHub theme (prefers-color-scheme inside the SVG).
// Usage: node card.mjs [stats.json]   (missing values are shown as "--")
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function render(stats = {}, light = '', dark = '', opt = {}) {
  const A = (x) => (opt.static ? '' : x);
  const f = (v) => (v === undefined || v === null ? '--' : String(v));
  const X = 424, L = 400;
  let step = 0;
  const fade = (extra = '') => (opt.static ? '' : `opacity="0"><animate attributeName="opacity" from="0" to="1" dur=".5s" begin="${(0.6 + step++ * 0.18).toFixed(2)}s" fill="freeze"/${extra}`);
  const g = (inner) => `<g ${opt.static ? '' : `opacity="0"`}>${A(`<animate attributeName="opacity" from="0" to="1" dur=".5s" begin="${(0.6 + step++ * 0.18).toFixed(2)}s" fill="freeze"/>`)}${inner}</g>`;

  const rows = [['backend', 'Laravel, Node.js, Express'], ['frontend', 'React, Next.js, Tailwind CSS'], ['database', 'PostgreSQL, MySQL, Prisma, Redis'], ['devops', 'Docker, Nginx, GitHub Actions, VPS'], ['ai', 'LangChain.js, Gemini API']];
  const rowSvg = rows.map(([k, v], i) => {
    const y = 176 + i * 30;
    return g(`<circle cx="${L}" cy="${y - 5}" r="4.5" class="bg" stroke-width="2" fill="none" stroke="currentColor"/><text x="${X}" y="${y}" font-size="14" class="mut">${k}</text><text x="${X + 96}" y="${y}" font-size="14" class="fg">${esc(v)}</text>`);
  }).join('\n');

  const stat = (n, l, x) => `<text x="${x}" y="468" font-size="22" font-weight="700" class="fg">${esc(n)}</text><text x="${x}" y="488" font-size="12" class="mut">${l}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 530" width="900" height="530" font-family="${MONO}" role="img" aria-label="Profile card for Belvarchie Arief Putra Shasangkawimba, Backend and Fullstack Developer from Bekasi, Indonesia. Stack: Laravel, Node.js, Next.js, PostgreSQL, Docker. Open for an internship from January to June 2027, on-site or hybrid in Greater Jakarta.">
<style>
.fg{fill:#1f2328}.mut{fill:#6a737d}.ac{fill:#d9480f}.acs{stroke:#d9480f}.ln{stroke:#b9bfc6}.bg{color:#1f2328}
.pl{display:inline}.pd{display:none}
@media (prefers-color-scheme: dark){.fg{fill:#e6edf3}.mut{fill:#8b949e}.ac{fill:#ff8a5c}.acs{stroke:#ff8a5c}.ln{stroke:#3d444d}.bg{color:#e6edf3}.pl{display:none}.pd{display:inline}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.cur{animation:blink 1.1s steps(1) infinite}
</style>
<defs><clipPath id="reveal"><rect x="0" y="0" width="400" height="${opt.static ? 438 : 0}">${A('<animate attributeName="height" from="0" to="438" dur="2.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".3 0 .2 1"/>')}</rect></clipPath></defs>

<g transform="translate(8 58) scale(.92)"><g clip-path="url(#reveal)">
<g class="pl bg">${light}</g><g class="pd bg">${dark}</g></g></g>
<text x="14" y="490" font-size="12" class="mut">Bekasi, Indonesia  /  UTC+7</text>

<text x="${X - 24}" y="38" font-size="14" class="mut">~/shasangkawimba % git log --graph</text><rect class="cur ac" x="${X - 24 + 14 * 8.4 * 0 + 34 * 8.4 + 2}" y="26" width="8" height="15"/>

<line x1="${L}" y1="66" x2="${L}" y2="300" class="ln" stroke-width="2"/>
<circle cx="${L}" cy="92" r="8" class="acs" fill="none" stroke-width="3"/><circle cx="${L}" cy="92" r="3.5" class="ac">${A('<animate attributeName="r" values="3.5;5.5;3.5" dur="2.4s" repeatCount="indefinite"/>')}</circle>
<text x="${X}" y="84" font-size="13" class="ac">HEAD -> main</text>
<text x="${X}" y="114" font-size="27" font-weight="700" class="fg">Belvarchie Arief Putra</text>
<text x="${X}" y="144" font-size="27" font-weight="700" class="fg">Shasangkawimba</text>
${rowSvg}

${g(`<path d="M${L} 330 C ${L} 350 ${L + 40} 346 ${L + 40} 366 L ${L + 40} 392 C ${L + 40} 412 ${L} 408 ${L} 428" fill="none" class="acs" stroke-width="2"/><line x1="${L}" y1="300" x2="${L}" y2="330" class="ln" stroke-width="2"/><line x1="${L}" y1="428" x2="${L}" y2="436" class="ln" stroke-width="2"/>
<circle cx="${L + 40}" cy="376" r="5.5" class="ac"/>
<text x="${X + 40}" y="372" font-size="15" font-weight="700" class="ac">feature/projects</text>
<text x="${X + 40}" y="394" font-size="13" class="fg">Pasar Antar, Vitara, StikIn, UnnesHub</text>`)}

${g(`${stat(f(stats.repos), 'repos', X)}${stat(f(stats.stars), 'stars', X + 100)}${stat(f(stats.followers), 'followers', X + 200)}${stat(f(stats.commits), 'commits', X + 300)}${stat(f(stats.since).slice(0, 4), 'since', X + 405)}`)}
<text x="${X - 24}" y="518" font-size="12" class="mut">archie220206@gmail.com  /  in/belvarchie220206  /  shasangka.my.id</text>
</svg>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sf = process.argv[2] || path.join(root, 'data', 'stats.json');
  const stats = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : {};
  const light = fs.readFileSync(path.join(here, 'portrait-light.svgpart'), 'utf8');
  const dark = fs.readFileSync(path.join(here, 'portrait-dark.svgpart'), 'utf8');
  const out = process.env.HERO_FILE || path.join(root, 'assets', 'hero.svg');
  fs.writeFileSync(out, render(stats, light, dark));
  console.log('wrote', out);
}
