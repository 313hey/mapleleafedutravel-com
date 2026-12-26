/* Language switch. English is the page itself; every other language is one file, i18n/<code>.json,
   { "English text": "translation" }, fetched only when chosen. Text without a translation stays in English.
   Dates and weekdays are written by the browser. To add a language: add it to LANGS and add its file. */
{
const LANGS={en:'English',zh:'简体中文',th:'ไทย',tr:'Türkçe',ru:'Русский',ar:'العربية',es:'Español',fr:'Français',ja:'日本語',ko:'한국어',vi:'Tiếng Việt',id:'Bahasa Indonesia'};
const LOCALE={zh:'zh-CN',ar:'ar-u-nu-latn-ca-gregory',th:'th-u-ca-gregory-nu-latn',es:'es-ES',fr:'fr-FR',en:'en-GB'};
const VER=document.currentScript.dataset.v||'';
const root=document.documentElement,pick=document.getElementById('lang'),code=document.getElementById('langCode');
let lang='en',dict={};
const cache={},miss=window.__i18nMiss=new Set();

/* ---- dates: "18 July", "Mon 19 – Fri 23 July", "18 July – 9 August 2027", "Sunday" ---- */
const MON={Jul:6,July:6,Aug:7,August:7},WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const ONE='(?:(Sun|Mon|Tue|Wed|Thu|Fri|Sat) )?(\\d{1,2})(?: (July|August|Jul|Aug))?',DATE=new RegExp(`^${ONE}(?: – ${ONE})?( 2027)?$`);
const fmts={},fmt=o=>{const k=lang+JSON.stringify(o);return fmts[k]=fmts[k]||new Intl.DateTimeFormat(LOCALE[lang]||lang,{timeZone:'UTC',...o});};
const asDate=s=>{
 const w=WD.indexOf(s);if(w>=0)return fmt({weekday:'long'}).format(Date.UTC(2027,7,1+w));
 const m=DATE.exec(s);if(!m||!(m[3]||m[6]))return null;
 const day=(d,mo)=>Date.UTC(2027,MON[mo],+d),o={day:'numeric',month:/^(Jul|Aug)$/.test(m[3]||m[6])?'short':'long',...(m[1]?{weekday:'short'}:{}),...(m[7]?{year:'numeric'}:{})};
 return m[5]?fmt(o).formatRange(day(m[2],m[3]||m[6]),day(m[5],m[6])):fmt(o).format(day(m[2],m[3]));};

/* ---- one piece of text ---- */
const NUM=/^(Day|Week|Weekend) (\d+)$/;
const tr=s=>{
 if(dict[s])return dict[s];
 const d=asDate(s);if(d)return d;
 const n=NUM.exec(s);if(n&&dict[n[1]+' {n}'])return dict[n[1]+' {n}'].replace('{n}',n[2]);
 for(const sep of [' | ',' · ',' — ',': ']){const p=s.split(sep);if(p.length>1&&(sep!==': '||p.length===2)){const t=p.map(tr);if(t.some((x,i)=>x!==p[i]))return t.join(sep);}}
 if(s.startsWith('Show ')){const x=tr(s.slice(5));if(x!==s.slice(5))return x;}
 if(/[A-Za-z]{2}/.test(s))miss.add(s);
 return s;};
const say=raw=>{const s=raw.replace(/\s+/g,' ').trim();if(!s||lang==='en')return raw;const t=tr(s);return t===s?raw:(/^\s/.test(raw)?' ':'')+t+(/\s$/.test(raw)?' ':'');};

/* ---- the page ---- */
const seen=new WeakMap(),ATTR=['aria-label','alt','data-who'];
const SKIP='script,style,svg,.credits,[lang],#words,.hero h1,.sh h1,.no-tr';
const skip=el=>{const x=el&&el.closest(SKIP);return x&&x!==root;};
const put=(node,get,set)=>{let r=seen.get(node);if(!r)seen.set(node,r={});return k=>{const now=get();if(now==null)return;const c=r[k];if(!c||now!==c.out)r[k]={src:now,out:now};const out=say(r[k].src);r[k].out=out;if(out!==now)set(out);};};
const text=n=>{if(!skip(n.parentElement))put(n,()=>n.data,v=>{n.data=v;})('t');};
const attrs=el=>{for(const a of ATTR)if(el.hasAttribute(a)&&(a!=='data-who'||el.tagName==='TD')&&!el.closest('.no-tr'))put(el,()=>el.getAttribute(a),v=>el.setAttribute(a,v))(a);};
const walk=n=>{if(n.nodeType===3)return text(n);if(n.nodeType!==1)return;attrs(n);n.querySelectorAll('[aria-label],[alt],td[data-who]').forEach(attrs);const w=document.createTreeWalker(n,4);while(w.nextNode())text(w.currentNode);};

/* headings and the black paragraph are cut into animated pieces: keep the pieces, change what is in them */
const setPieces=(els,list)=>els.forEach((el,i)=>{el.dataset.en=el.dataset.en??el.textContent;el.textContent=lang==='en'?el.dataset.en:list[i]||'';});
const words=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter(lang,{granularity:'word'}).segment(t)].reduce((a,x)=>{if(x.isWordLike||!a.length)a.push(x.segment);else a[a.length-1]+=x.segment;return a;},[]):t.split(/(?<= )/);
const W=document.getElementById('words'),WT=W&&W.textContent.trim(),WS=W?[...W.children]:[],WG=W?[...W.childNodes].filter(n=>n.nodeType===3):[],HOT=WS.filter(s=>s.hasAttribute('data-hot'));
const pieces=()=>{
 document.querySelectorAll('.hero h1 .ln').forEach((l,i)=>setPieces([...l.children],[tr(['Summer 2027.','Made in China.'][i])]));
 [['shTitle','Shanghai'],['dlTitle','Dalian']].forEach(([id,n])=>{const h=document.getElementById(id);if(h)setPieces([...h.children],[tr(n)]);});
 if(W){const a=lang==='en'?[]:words(tr(WT)),n=WS.length;setPieces(WS,WS.map((_,i)=>a.slice(Math.round(i*a.length/n),Math.round((i+1)*a.length/n)).join('')));WG.forEach(g=>{g.data=lang==='en'?' ':'';});HOT.forEach(s=>s.toggleAttribute('data-hot',lang==='en'));}};
const title=document.querySelector('title');
const all=()=>{walk(document.body);text2title();pieces();};
const text2title=()=>{const n=title.firstChild;if(n)put(n,()=>n.data,v=>{n.data=v;})('t');};
const mo=new MutationObserver(ms=>{if(lang==='en')return;for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(n=>title.contains(n)?text2title():n.isConnected&&!(n.nodeType===1?n:n.parentElement).closest('#words,.hero h1,.sh h1')&&walk(n));else if(m.type==='attributes')attrs(m.target);else text(m.target);}});
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});mo.observe(title,{childList:true});

const ready=()=>root.classList.remove('i18n-wait');
const use=async(l,save)=>{
 if(!LANGS[l])l='en';
 try{if(l!=='en'&&!cache[l]){const r=await fetch(`i18n/${l}.json?v=${VER}`);if(!r.ok)throw r.status;cache[l]=await r.json();}}catch(e){pick.value=lang;ready();return;}
 lang=l;dict=cache[l]||{};root.lang=l==='zh'?'zh-CN':l;root.dir=l==='ar'?'rtl':'ltr';pick.value=l;code.textContent=l==='zh'?'中文':l.toUpperCase();
 all();ready();dispatchEvent(new Event('resize'));
 if(save){try{localStorage.setItem('mlgsa-lang',l);}catch(e){}const u=new URL(location.href);if(l==='en')u.searchParams.delete('lang');else u.searchParams.set('lang',l);history.replaceState(history.state,'',u);}};
pick.innerHTML=Object.entries(LANGS).map(([k,n])=>`<option value="${k}" lang="${k}">${n}</option>`).join('');
pick.addEventListener('change',()=>use(pick.value,true));
use(root.dataset.lang||'en');
}
