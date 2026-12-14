import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import './build.mjs';
import { places } from './structures.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'dist');
const pages=(await readdir(root)).filter(file=>file.endsWith('.html'));
let checks=0;
const check=(value,message)=>{assert.ok(value,message);checks++;};
for(const page of pages){
 const text=await readFile(join(root,page),'utf8');
 check((text.match(/<h1[ >]/g)||[]).length===1,`${page}: one h1`);
 check(text.includes('name="description"'),`${page}: description`);
 check(text.includes('name="robots" content="index, follow"')&&text.includes('rel="canonical"'),`${page}: publication indexing metadata`);
 check(!text.includes('LOCAL PREVIEW'),`${page}: live status label`);
 check(text.includes('id="main"'),`${page}: skip target`);
 check(!/Half-Blood|Heirs of Divine|HEIRS OF DIVINE/.test(text),`${page}: retired game name removed`);
 check(!/PMW Visuals|Asterion|camp-evening\.png|lakeside\.jpg|<video|<iframe|googlesyndication|google-analytics/i.test(text),`${page}: correct branding; no footage/tracking`);
 for(const match of text.matchAll(/(?:href|src)="([^"<>]+)"/g)){
  const ref=match[1];
  if(/^(?:https?:|mailto:|data:)/.test(ref))continue;
  const [path,hash]=ref.split('#');
  const target=resolve(root,path||page);
  check((await stat(target)).isFile(),`${page}: ${ref} exists`);
  if(hash){const body=await readFile(target,'utf8');check(body.includes(`id="${hash}"`),`${page}: ${ref} anchor`);}
 }
}
for(const page of pages){
 const html=await readFile(join(root,page),'utf8');
 check(html.includes('<span>PMW STUDIO™<small>'),page+': PMW Studio™ visible in shared identity');
 check(html.includes('© 2026 PMW Studio™'),page+': studio credit in footer');
 check(html.includes('| PMW Studio™</title>'),page+': studio in browser title');
}
const studio=await readFile(join(root,'studio.html'),'utf8');
check(studio.includes('MEET PMW STUDIO™')&&studio.includes('debut game in development at PMW Studio™'),'Publisher and game clearly distinguished');
const press=await readFile(join(root,'press.html'),'utf8');
check(press.includes('<dt>Developer</dt><dd>PMW Studio™</dd>'),'Press developer attribution');
const policy=await readFile(join(root,'privacy.html'),'utf8');
check(policy.includes('PMW Studio™ is the developer'),'Privacy contact attribution');
const download=await readFile(join(root,'downloads.html'),'utf8');
check(!/href="[^"]+\.apk/i.test(download),'No private APK offered');
check(download.includes('Public build<br>in preparation'),'Honest release state');
const contact=await readFile(join(root,'contact.html'),'utf8');
check(contact.includes('manvirupemitha@gmail.com'),'Correct contact');
check(contact.includes('It has not been sent.'),'Honest email status');
const script=await readFile(join(root,'assets/site.js'),'utf8');
check(script.includes('PMW Studio™')&&!script.includes('Half-Blood'),'Contact email subject uses studio brand');
const homePage=await readFile(join(root,'olympia.html'),'utf8');
const studioHome=await readFile(join(root,'index.html'),'utf8');
check(studioHome.includes('Work management')&&studioHome.includes('href="olympia.html"'),'Studio homepage lists both projects');
check(studioHome.includes('id="projects"')&&!studioHome.includes('<span>Olympia</span>'),'Studio, not Olympia, owns homepage');
check(homePage.includes('Created by <a href="studio.html">PMW Studio™</a>'),'Studio credit above hero description');
check(homePage.includes('The Divine Sons of Olympus')&&homePage.includes('<span>Olympia</span>'),'New name and tagline on the homepage');
check(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage/.test(script),'No contact exfiltration or storage');
const assets=await readdir(join(root,'assets'));
check(!assets.some(name=>/lakeside|meadow|poseidon|sanctuary\.jpg/.test(name)),'No game screenshots in package');
const hero=await stat(join(root,'assets/sanctuary-art.jpg'));
check(hero.size<1000000,'Hero asset below 1 MB');
const domain=(await readFile(join(root,'CNAME'),'utf8')).trim();
check(domain==='pmwstudio.space','Configured custom subdomain');
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
check(sitemap.includes(`https://${domain}/structures.html`)&&!sitemap.includes('chatgpt.site'),'Sitemap uses the custom domain');
for(const page of pages){
 const html=await readFile(join(root,page),'utf8');
 check(!html.includes('chatgpt.site')&&html.includes(`https://${domain}/`),`${page}: GitHub publication metadata`);
}
const guide=await readFile(join(root,'structures.html'),'utf8');
check(new Set(places.map(p=>p.id)).size===places.length,'Unique guide destinations');
check(places.filter(p=>p.group==='Temples').length===12,'All twelve temples covered');
check(places.filter(p=>p.group==='Temples'&&p.status==='Coming soon').length===9,'Nine temple interiors honestly marked coming soon');
for(const p of places){
 check(guide.includes(`id="place-${p.id}"`),`${p.name}: deep link`);
 check(p.role&&p.description&&p.purpose&&p.actions.length&&p.future,`${p.name}: complete visitor information`);
}
check(guide.includes('id="place-search"')&&guide.includes('aria-label="Filter destinations"'),'Guide search and accessible categories');
check(guide.includes('NOT A GAME MAP')&&guide.includes('SYMBOLIC ILLUSTRATION'),'Illustration context visible');
console.log(`PASS: ${checks} checks across ${pages.length} pages.`);
