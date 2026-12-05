import { readFile } from 'node:fs/promises';

// Render the same versioned notices supplied in the game's first-launch panel.
export async function gameLegalPages(heading) {
 const definitions = [
  ['legal', 'overview', 'Game legal information'],
  ['game-terms', 'terms', 'Game terms of use'],
  ['asset-notices', 'notices', 'Third-party asset and software notices']
 ];
 const pages = {};
 for (const [slug, file, title] of definitions) {
  const source = await readFile(new URL(`./legal/${file}.html`, import.meta.url), 'utf8');
  const body = source.match(/<pre>([\s\S]*?)<\/pre>/)?.[1];
  if (!body) throw new Error(`Missing legal document: ${file}`);
  const paragraphs = body.trim().split(/\r?\n\s*\r?\n/).map((block, index) => {
   if (index === 0) return `<p>${block.split(/\r?\n/).slice(1).join('<br>')}</p>`;
   const lines = block.split(/\r?\n/);
   if (/^\d+\. /.test(lines[0])) return `<h2>${lines.shift()}</h2><p>${lines.join('<br>')}</p>`;
   return `<p>${lines.join('<br>')}</p>`;
  }).join('\n');
  pages[slug] = {
   title, desc: `${title} for Olympia: The Divine Sons of Olympus. Version 2026-12-05.3.`,
   content: `${heading('GAME INFORMATION', title, 'Effective 5 December 2026 · Version 2026-12-05.3')}
<section class="wrap section-topless prose legal" style="overflow-wrap:anywhere">
<nav aria-label="Game legal documents"><a href="legal.html">Overview</a> · <a href="game-terms.html">Game terms</a> · <a href="privacy.html">Privacy policy</a> · <a href="asset-notices.html">Asset notices</a></nav>
${paragraphs}</section>`
  };
 }
 return pages;
}


