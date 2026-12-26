// Makes r/<slug>.html for every recipe. Usage: node mkshare.js <site folder> <out folder>
const fs=require("fs"),path=require("path");global.window={};const [site,out]=process.argv.slice(2);
const h=fs.readFileSync(path.join(site,"index.html"),"utf8");[...h.matchAll(/<script[^>]*src="([^"?]+\.js)/g)].forEach(m=>eval(fs.readFileSync(path.join(site,m[1]),"utf8")));
const BASE='https://j24richards.github.io/Family-Recipes/';
const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
fs.mkdirSync(out,{recursive:true});let n=0;
for(const r of window.RECIPES){
  const T=r.title.replace(/[*_`]/g,''),plain=String(r.summary||'').replace(/\*\*|[_`†]/g,'').trim();
  const from=r.section==='family'&&r.credit&&!r.creditUnsure?`From the kitchen of ${r.credit}.`.replace('..','.'):r.source&&r.source.url?`Source: ${r.source.text}.`:r.fromBox?'From the family recipe box.':'';
  const said=x=>{const n=String(x||'').split(/[,—(]/)[0].trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return !!n&&new RegExp('\\bfrom\\b[^.]*\\b'+n,'i').test(plain.replace(/[\u2018\u2019]/g,"'"))};
  const from2=/from the kitchen of/i.test(plain)||(r.credit&&said(r.credit))||(!r.credit&&r.source&&said(r.source.text))||(from&&plain.toLowerCase().includes(from.replace(/\.$/,'').toLowerCase()))?'':from;
  const D=[(plain&&!/[.!?]["”’)]?$/.test(plain)?plain+'.':plain)||(r.guide?'Kitchen tips.':(()=>{const i=(r.ingredients||[]).flatMap(g=>g.items).map(x=>x.replace(/\([^)]*\)|[*†]/g,'').split(',')[0].replace(/\s+/g,' ').trim()).filter(x=>x&&!/\b(salt|pepper|water|oil|spray)$/i.test(x));return i.length?'Made with '+i.slice(0,4).join(', ')+(i.length>4?' and more.':'.'):r.category+'.'})()),from2].filter(Boolean).join(' ');
  const go=BASE+'#/recipe/'+r.slug;
  fs.writeFileSync(path.join(out,r.slug+'.html'),`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(T)} · Family Recipes</title><meta name="robots" content="noindex">
<meta name="description" content="${e(D)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Family Recipes">
<meta property="og:title" content="${e(T)}"><meta property="og:description" content="${e(D)}">
<meta property="og:url" content="${BASE}r/${r.slug}.html">
<meta property="og:image" content="${BASE}share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style>body{font:18px/1.5 Georgia,serif;background:#f8f3ea;color:#2b2420;max-width:34em;margin:12vh auto;padding:0 20px}a{color:#8a4b1f}</style>
</head><body><h1>${e(T)}</h1><p>${e(D)}</p><p><a href="/Family-Recipes/#/recipe/${r.slug}">Open the recipe</a></p>
<script>requestAnimationFrame(function(){location.replace('../#/recipe/${r.slug}')})</script>
</body></html>
`);n++}
console.log(n);
