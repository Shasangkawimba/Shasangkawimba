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

export function render(stats = {}, P = {}, opt = {}) {
  const A = (x) => (opt.static ? '' : x);
  const f = (v) => (v === undefined || v === null ? '--' : String(v));
  const L = 530, X = 554, W = 1050, H = 700, FH = 662;
  let step = 0;
  const g = (inner) => `<g ${opt.static ? '' : `opacity="0"`}>${A(`<animate attributeName="opacity" from="0" to="1" dur=".5s" begin="${(0.6 + step++ * 0.18).toFixed(2)}s" fill="freeze"/>`)}${inner}</g>`;

  const pairs = [
    ['it works on my machine', '100 requests at once, 1 booking, 0 deadlocks'],
    ['ship it and see', '86 tests, with CI and security checks'],
    ['hope the roles hold', '4 authorization gaps found, 4 closed'],
  ];
  const CWD = 8.4;
  let introSvg = `<text x="${X}" y="178" font-size="14" class="fg">Backend and fullstack developer.</text>`;
  pairs.forEach(([bad, good], k) => {
    const y1 = 206 + k * 46, y2 = y1 + 20, t0 = 1.2 + k * 1.6;
    const sw = (bad.length + 2) * CWD;
    const strike = opt.static ? `<line x1="${X}" y1="${y1 - 4}" x2="${X + sw}" y2="${y1 - 4}" class="mutl" stroke-width="1.5"/>`
      : `<line x1="${X}" y1="${y1 - 4}" x2="${X}" y2="${y1 - 4}" class="mutl" stroke-width="1.5"><animate attributeName="x2" from="${X}" to="${X + sw}" dur=".35s" begin="${(t0 + 0.7).toFixed(2)}s" fill="freeze"/></line>`;
    const fade = (d) => (opt.static ? '' : `opacity="0"><animate attributeName="opacity" from="0" to="1" dur=".3s" begin="${d.toFixed(2)}s" fill="freeze"/`);
    introSvg += `<text x="${X}" y="${y1}" font-size="14" class="mut" ${fade(t0)}>- ${esc(bad)}</text>${strike}` +
      `<text x="${X}" y="${y2}" font-size="14" class="fg" ${fade(t0 + 1.15)}><tspan class="ac" font-weight="700">+</tspan> ${esc(good)}</text>`;
  });
  const R0 = 354;
  const rows = [['backend', 'Laravel, Node.js, Express'], ['frontend', 'React, Next.js, Tailwind CSS'], ['database', 'PostgreSQL, MySQL, Prisma, Redis'], ['devops', 'Docker, Nginx, GitHub Actions, VPS'], ['ai', 'LangChain.js, Gemini API']];
  const rowSvg = rows.map(([k, v], i) => {
    const y = R0 + i * 30;
    return g(`<circle cx="${L}" cy="${y - 5}" r="4.5" class="bg" stroke-width="2" fill="none" stroke="currentColor"/><text x="${X}" y="${y}" font-size="14" class="mut">${k}</text><text x="${X + 96}" y="${y}" font-size="14" class="fg">${esc(v)}</text>`);
  }).join('\n');
  const B0 = R0 + 4 * 30 + 24; // branch start
  const stat = (n, l, x, y) => `<text x="${x}" y="${y}" font-size="22" font-weight="700" class="fg">${esc(n)}</text><text x="${x}" y="${y + 20}" font-size="12" class="mut">${l}</text>`;
  const SY = B0 + 134;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${MONO}" role="img" aria-label="Profile card for Belvarchie Arief Putra Shasangkawimba. Backend and fullstack developer. 100 simultaneous requests, one booking, zero deadlocks; 86 tests; four authorization gaps found and closed. Stack: Laravel, Node.js, Next.js, PostgreSQL, Docker.">
<style>
.fg{fill:#1f2328}.mut{fill:#6a737d}.mutl{stroke:#6a737d}.ac{fill:#d9480f}.acs{stroke:#d9480f}.ln{stroke:#b9bfc6}.bg{color:#1f2328}
.pl{display:inline}.pd{display:none}
@media (prefers-color-scheme: dark){.fg{fill:#e6edf3}.mut{fill:#8b949e}.mutl{stroke:#8b949e}.ac{fill:#ff8a5c}.acs{stroke:#ff8a5c}.ln{stroke:#3d444d}.bg{color:#e6edf3}.pl{display:none}.pd{display:inline}}
.e{fill:none;stroke:currentColor;stroke-width:.7;opacity:.5}.n{fill:currentColor}
.f-all .f{fill:none;stroke:currentColor;stroke-width:.6;opacity:.18}.f-all .fn{fill:currentColor;opacity:.3}
@keyframes tw{0%,100%{opacity:.35}50%{opacity:1}}
.n0{animation:tw 3.6s ease-in-out infinite}.n1{animation:tw 3.6s ease-in-out -1.2s infinite}.n2{animation:tw 3.6s ease-in-out -2.4s infinite}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.cur{animation:blink 1.1s steps(1) infinite}
</style>
<defs><clipPath id="reveal"><rect x="0" y="0" width="500" height="${opt.static ? FH : 0}">${A('<animate attributeName="height" from="0" to="${FH}" dur="2.8s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".3 0 .2 1"/>')}</rect></clipPath></defs>

<g class="bg fieldg">${A('<animate attributeName="opacity" from="0" to="1" dur="1.6s" fill="freeze"/>')}<g class="f-all">${P.field || ''}</g>${opt.static ? '' : `<g class="fpk">${P.fpk || ''}</g>`}</g>
<g transform="translate(0 ${H - FH})"><g clip-path="url(#reveal)">
<g class="pl bg">${P.light || ''}${opt.static ? '' : (P.pl || '')}</g><g class="pd bg">${P.dark || ''}${opt.static ? '' : (P.pd || '')}</g></g></g>
<text x="18" y="40" font-size="12" class="mut">Bekasi, Indonesia  /  UTC+7</text>

<text x="${L}" y="40" font-size="14" class="mut">~/shasangkawimba % git log --graph</text><rect class="cur ac" x="${L + 34 * 8.4 + 2}" y="28" width="8" height="15"/>

<line x1="${L}" y1="70" x2="${L}" y2="${B0 - 40}" class="ln" stroke-width="2"/>
<circle cx="${L}" cy="96" r="8" class="acs" fill="none" stroke-width="3"/><circle cx="${L}" cy="96" r="3.5" class="ac">${A('<animate attributeName="r" values="3.5;5.5;3.5" dur="2.4s" repeatCount="indefinite"/>')}</circle>
<text x="${X}" y="88" font-size="13" class="ac">HEAD -> main</text>
<text x="${X}" y="118" font-size="27" font-weight="700" class="fg">Belvarchie Arief Putra</text>
<text x="${X}" y="148" font-size="27" font-weight="700" class="fg">Shasangkawimba</text>
${introSvg}
${rowSvg}

${g(`<line x1="${L}" y1="${B0 - 40}" x2="${L}" y2="${B0 - 10}" class="ln" stroke-width="2"/><path d="M${L} ${B0 - 10} C ${L} ${B0 + 10} ${L + 40} ${B0 + 6} ${L + 40} ${B0 + 26} L ${L + 40} ${B0 + 52} C ${L + 40} ${B0 + 72} ${L} ${B0 + 68} ${L} ${B0 + 88}" fill="none" class="acs" stroke-width="2"/><line x1="${L}" y1="${B0 + 88}" x2="${L}" y2="${B0 + 96}" class="ln" stroke-width="2"/>
<circle cx="${L + 40}" cy="${B0 + 36}" r="5.5" class="ac"/>
<text x="${X + 40}" y="${B0 + 32}" font-size="15" font-weight="700" class="ac">feature/projects</text>
<text x="${X + 40}" y="${B0 + 54}" font-size="13" class="fg">Pasar Antar, Vitara, StikIn, UnnesHub</text>`)}

${g(`${stat(f(stats.repos), 'repos', X, SY)}${stat(f(stats.stars), 'stars', X + 100, SY)}${stat(f(stats.followers), 'followers', X + 200, SY)}${stat(f(stats.commits), 'commits', X + 300, SY)}${stat(f(stats.since).slice(0, 4), 'since', X + 405, SY)}`)}
<text x="${L}" y="${H - 14}" font-size="12" class="mut">archie220206@gmail.com  /  in/belvarchie220206  /  shasangka.my.id</text>
</svg>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sf = process.argv[2] || path.join(root, 'data', 'stats.json');
  const stats = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : {};
  const rd = (n) => fs.readFileSync(path.join(here, n + '.svgpart'), 'utf8');
  const P = { light: rd('portrait-light'), dark: rd('portrait-dark'), pl: rd('packets-light'), pd: rd('packets-dark'), field: rd('field'), fpk: rd('field-packets') };
  const out = process.env.HERO_FILE || path.join(root, 'assets', 'hero.svg');
  fs.writeFileSync(out, render(stats, P));
  console.log('wrote', out);
}
