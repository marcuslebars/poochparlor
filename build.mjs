// node build.mjs            -> dist/     draft site (noindex, missing facts highlighted)
// node build.mjs --launch   -> dist/     live site; refuses while required facts are missing
// node build.mjs --preview  -> preview/  every page in one file, for sharing
import {readFileSync as rd,writeFileSync as wr,mkdirSync,rmSync,cpSync} from 'node:fs';
import {dogs,bow,box} from './src/dogs.mjs';
import {sizes,included,single,addons,flea,money} from './src/prices.mjs';
import {areas} from './src/areas.mjs';
const c=JSON.parse(rd('site.config.json','utf8')), launch=process.argv.includes('--launch'), preview=process.argv.includes('--preview');
const need=['town','phone','about'].filter(k=>!c[k]).concat(c.hours.length?[]:['hours'],c.photos.length<3?['photos (3 or more genuine ones)']:[],c.showAddress&&!c.street?['street, or showAddress: false']:[],c.areas.length?[]:['areas']);
if(launch&&need.length){console.error('Not ready to launch. Missing in site.config.json:\n - '+need.join('\n - '));process.exit(1)}
const esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt()};`);
const v=(x,label)=>x?esc(x):`<mark class="todo">${label}</mark>`;
const town=v(c.town,'Town'), inTown=c.town?` for ${c.town} and ${c.locality}`:'';
const L=preview?{home:'#home',est:'#estimate',full:'#full-groom',tidy:'#tidy-up',services:'#services',contact:'#contact'}:{home:'/',est:'/#estimate',full:'/full-groom',tidy:'/tidy-up',services:'/services',contact:'/contact'};
const areaL=a=>(preview?'#':'/')+a.slug;
const areaLinks=(t='name')=>areas.map(a=>`<a href="${areaL(a)}">${a[t]}</a>`);
// town = the headline search target, locality = where the shop actually is
const tel='tel:+1'+(c.phone||'').replace(/\D/g,''), addr=[c.showAddress&&c.street,c.locality,c.region+(c.postalCode?' '+c.postalCode:'')].filter(Boolean).join(', ');
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(`${c.name}, ${addr}`);
const place=c.showAddress&&c.street?`${esc(c.street)}, ${esc(c.locality)}`:esc(c.locality);
const book=c.bookingUrl?esc(c.bookingUrl):L.contact;
const bowSvg=`<svg viewBox="-26 -14 52 28" aria-hidden="true"><g class="bow">${bow}</g></svg>`;
const bowAt=([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s*.85})"><g class="bow">${bow}</g></g>`;
const art=(k,extra='',attrs='')=>`<svg viewBox="${box(dogs[k])}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" ${attrs}>${dogs[k].s}${extra}${bowAt(dogs[k].bow)}</svg>`;
const defs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(dogs).map(([k,d])=>`<symbol id="d-${k}" viewBox="${box(d)}" overflow="visible">${d.s}</symbol>`).join('')}</defs></svg>`;
const pup=(k,on)=>{const [,,w,h]=box(dogs[k]).split(' ');return `<button type="button" tabindex="-1" class="pup ${k}${dogs[k].w?' side':''}${on?' on':''}"><svg viewBox="${box(dogs[k])}" style="aspect-ratio:${w}/${h}"><use href="#d-${k}" x="${box(dogs[k]).split(' ')[0]}" y="${box(dogs[k]).split(' ')[1]}" width="${w}" height="${h}"/>${bowAt(dogs[k].bow)}</svg></button>`};
const K=Object.keys(dogs), row=(o,n,on=[])=>`<div class="row">${Array.from({length:n},(_,i)=>pup(K[(i*4+o)%K.length],on.includes(i))).join('')}</div>`;
const wall=`<div class="wall" aria-hidden="true">${[[0,[6]],[2,[11]],[9,[3]],[5,[12]],[7,[8]],[13,[5]],[3,[9]]].map(([o,on])=>row(o,17,on)).join('')}</div>`;
const pr=(name,p,note)=>`<li class="pr"><span>${name}${note?`<small>${note}</small>`:''}</span><b>${money(p)}</b></li>`;
const sizeList=k=>`<ul>${sizes.map(s=>pr(s.name,s[k],s.lbs)).join('')}</ul>`;
const ticks=k=>`<ul class="ticks">${included[k].map(x=>`<li>${bowSvg}${x}</li>`).join('')}</ul>`;
const caveat=`<p class="note">Prices can go up depending on your dog’s coat condition and behaviour. If fleas or ticks are present, there’s an extra $${flea} charge.</p>`;
const chips=(a,pre)=>a.map(x=>`<label class="chip"><input type="checkbox" id="${pre}-${x.id}">${x.name}</label>`).join('');
const bubbles=`<g class="bub"><circle cx="20" cy="112" r="9"/><circle cx="32" cy="100" r="6"/><circle cx="98" cy="108" r="10"/><circle cx="88" cy="96" r="6"/><circle cx="14" cy="132" r="6"/><circle cx="106" cy="126" r="6"/><circle cx="60" cy="112" r="7"/><circle cx="72" cy="120" r="5"/><circle cx="112" cy="92" r="4"/><circle cx="8" cy="94" r="4"/></g><path class="shine" d="M84 62 q2 8 10 10 q-8 2-10 10 q-2-8-10-10 q8-2 10-10Z"/>`;
const estimator=`<section class="est band" id="estimate"><form class="wrap" id="est"><div><h2>What will it cost for your dog?</h2><p>Set the weight, pick a service and see the price range before you book.</p>
<fieldset><legend>Service</legend><div class="seg"><label><input type="radio" name="mode" id="m-full" value="full" checked>Full groom</label><label><input type="radio" name="mode" id="m-tidy" value="tidy">Tidy up</label><label><input type="radio" name="mode" id="m-single" value="single">Single services</label></div></fieldset>
<div id="weight"><div class="lb"><label class="lab" for="lbs">Your dog’s weight</label><output id="lbsOut" for="lbs">18 lbs</output></div><input type="range" id="lbs" min="5" max="130" value="18"></div>
<fieldset id="adds"><legend>Add-ons</legend><div class="chips">${chips(addons,'a')}</div></fieldset>
<fieldset id="singles" hidden><legend>Choose any</legend><div class="chips">${chips(single,'s')}</div></fieldset>
<fieldset style="margin:0"><legend>Anything we should know?</legend><div class="chips"><label class="chip"><input type="checkbox" id="fleas">Fleas or ticks</label></div></fieldset></div>
<div class="stage"><div class="pic fin">${sizes.map((s,i)=>art(s.dog,bubbles,`data-size="${s.id}"${i?' hidden':''}`)).join('')}</div>
<div class="tot"><span>Estimated price</span><strong id="price" aria-live="polite">$65–75</strong><p id="what">Full groom, small dog (18 lbs).</p><p>Coat condition and behaviour can raise the final price.</p><div class="acts"><a class="btn" href="${book}">Book this</a>${c.phone&&c.acceptsTexts?`<a class="btn line" id="sms" data-to="${esc(c.phone)}" href="sms:${esc(c.phone)}">Text this to us</a>`:''}${c.email?`<a class="btn line" id="mail" data-to="${esc(c.email)}" href="mailto:${esc(c.email)}">Email this to us</a>`:''}<button class="btn line" type="button" id="copy">Copy the details</button></div><p id="copied" role="status"></p></div></div></form>
<script type="application/json" id="prices">${JSON.stringify({sizes:sizes.map(({id,name,max,full,tidy})=>({id,name,max:max===Infinity?null:max,full,tidy})),single:single.map(({id,name,p})=>({id,name,p})),addons:addons.map(({id,name,p})=>({id,name,p})),flea})}</script></section>`;
const photos=c.photos.length?c.photos.map(p=>`<figure><img src="/${esc(p.file)}" alt="${esc(p.alt)}" loading="lazy"></figure>`).join(''):
 `<figure><img src="${preview?'':'/'}sample-pup.jpg" alt="Shih Tzu type dog with a topknot and red bow tie on a grooming table" loading="lazy" width="900" height="1200"><figcaption>Stand-in: swap for the original photo</figcaption></figure>`+['doodle','schnauzer','poodle','corgi'].map(k=>`<figure>${art(k)}<figcaption>Customer photo needed</figcaption></figure>`).join('');
const cta=(h,t)=>`<section class="band black"><div class="wrap head" style="margin-bottom:0"><h2>${h}</h2><div><p style="margin-bottom:22px">${t}</p><a class="btn red" href="${book}">Book a groom</a></div></div></section>`;
const top=(h,t,k)=>`<section class="band pagewrap" style="border-bottom:2px solid #111"><div class="wrap page" style="border:0"><div><h1>${h}</h1><p>${t}</p><a class="btn" href="${L.est}">Estimate my price</a></div>${art(k)}</div></section>`;

const pages={
home:{path:'/',title:`Dog Grooming ${c.town} & ${c.locality}, ON | Pooch Parlor`,desc:`Dog grooming${inTown}: full grooms from $65, tidy ups from $40 and nail trims from $15. Estimate the price for your dog’s size and book.`,html:
`<section class="hero">${wall}<div class="sign">${bowSvg}<h1>Dog grooming for ${town}</h1><p>Full grooms, tidy ups and nail trims for dogs of every size, with the prices up front. You’ll find us in ${esc(c.locality)}, serving ${town}, Penetang and the surrounding area.</p><a class="btn red" href="${L.est}">Estimate my price</a><small id="bows" aria-live="off">Tap any dog to dress it up.</small></div></section>
${estimator}
<section class="band" id="prices-list"><div class="wrap"><div class="head"><h2>Two ways to leave looking good</h2><p>Both include the bath, blow dry, brush-out, nails, ears and cologne. A full groom adds a clip and style all over. A tidy up trims the face and sanitary areas only.</p></div>
<div class="two"><div class="menu"><h3>Full groom</h3>${sizeList('full')}<a class="more" href="${L.full}">What’s in a full groom</a></div><div class="menu"><h3>Tidy up</h3>${sizeList('tidy')}<a class="more" href="${L.tidy}">What’s in a tidy up</a></div></div>${caveat}
<p style="margin-top:28px">Only need nails, ears or a de-shed? <a href="${L.services}">See single services and add-ons</a>.</p></div></section>
<section class="band black"><div class="wrap"><h2>Fresh off the table</h2><p style="margin-top:14px">Dogs groomed at Pooch Parlor.</p><div class="regs">${photos}</div></div></section>
<section class="band"><div class="wrap two"><div><h2>Meet ${c.groomer?esc(c.groomer):'your groomer'}</h2><p style="margin-top:18px">${v(c.about,'Her story in her own words: years grooming, training, and the dogs she’s best with')}</p></div><div><h2>Where to find us</h2><p style="margin:18px 0 22px">Pooch Parlor is at <a href="${maps}">${place}</a>. We groom dogs from ${town}, ${areaLinks().join(', ')} and the surrounding areas.</p><a class="btn" href="${L.contact}">Hours and contact</a></div></div></section>`},
'full-groom':{path:'/full-groom',title:`Full Dog Grooming, ${c.town} & ${c.locality} | Pooch Parlor`,desc:`Full dog grooming${inTown}: bath, blow dry, de-shedding, full body clip and style, nails and ears. $65–75 for small dogs to $95–105 for extra large.`,service:['Full groom','full'],html:
top('Full groom','The whole works: bathed, dried, brushed out, then clipped and styled from nose to tail.','poodle')+
`<section class="band"><div class="wrap two"><div><h2 style="margin-bottom:24px">What’s included</h2>${ticks('full')}</div><div><h2 style="margin-bottom:24px">Price by size</h2><div class="menu">${sizeList('full')}</div></div></div><div class="wrap">${caveat}</div></section>
<section class="band" style="background:var(--grey)"><div class="wrap two"><div><h2>Add to any groom</h2><p style="margin-top:16px">Usually cheaper than booking them on their own.</p></div><ul class="menu">${addons.map(x=>pr(x.name,x.p,x.note)).join('')}</ul></div></section>
<section class="band faq"><div class="wrap two"><h2>Good to know</h2><div><details open><summary>Do I need a full groom or a tidy up?</summary><p>Choose a full groom if you want the coat clipped and styled all over. If the body length is fine and only the face and sanitary areas need trimming, <a href="${L.tidy}">a tidy up</a> costs less.</p></details><details><summary>Why is the price a range?</summary><p>Each size covers a span of weights, and the coat’s condition and your dog’s behaviour on the table can also change the price.</p></details><details><summary>Are nails and ears extra?</summary><p>No. A nail trim or grind and an ear clean are part of every full groom, with plucking if it’s needed.</p></details></div></div></section>`+cta('Ready for a fresh coat?','Work out your range first, or get in touch and we’ll find a time.')},
'tidy-up':{path:'/tidy-up',title:`Dog Bath & Tidy Up, ${c.town} & ${c.locality} | Pooch Parlor`,desc:`Dog bath and tidy up${inTown}: bath, blow dry, de-shedding, face and sanitary trim, nails and ears. From $40–55 for small dogs.`,service:['Tidy up','tidy'],html:
top('Tidy up','A bath and brush-out with a neat face, for dogs who don’t need a full clip.','schnauzer')+
`<section class="band"><div class="wrap two"><div><h2 style="margin-bottom:24px">What’s included</h2>${ticks('tidy')}</div><div><h2 style="margin-bottom:24px">Price by size</h2><div class="menu">${sizeList('tidy')}</div></div></div><div class="wrap">${caveat}</div></section>
<section class="band" style="background:var(--grey)"><div class="wrap two"><div><h2>Add to any tidy up</h2><p style="margin-top:16px">Usually cheaper than booking them on their own.</p></div><ul class="menu">${addons.map(x=>pr(x.name,x.p,x.note)).join('')}</ul></div></section>`+cta('Time for a tidy?','Work out your range first, or get in touch and we’ll find a time.')},
services:{path:'/services',title:`Dog Nail Trims & De-shedding, ${c.town} | Pooch Parlor`,desc:`Single dog grooming services${inTown}: nail trims $15–20, de-shedding $20–30, ear cleaning $10, teeth brushing $15 and more.`,html:
top('Nails, ears and everything between','Book one service on its own, or add extras to a groom for less.','frenchie')+
`<section class="band"><div class="wrap"><h2 style="margin-bottom:30px">Single services</h2><ul class="cols">${single.map(x=>pr(x.name,x.p,x.note)).join('')}</ul></div></section>
<section class="band" style="background:var(--grey)"><div class="wrap two"><div><h2>Add-ons with a groom</h2><p style="margin-top:16px">These prices apply when you book a <a href="${L.full}">full groom</a> or <a href="${L.tidy}">tidy up</a>. Nail trims and ear cleaning are already included in both.</p></div><ul class="menu">${addons.map(x=>pr(x.name,x.p,x.note)).join('')}</ul></div></section>
<section class="band" style="padding-bottom:clamp(40px,5vw,60px)"><div class="wrap">${caveat.replace('class="note"','class="note" style="margin:0"')}</div></section>`+cta('Just need the nails done?','Get in touch and we’ll find a time.')},
contact:{path:'/contact',title:`Contact Pooch Parlor | Dog Grooming in ${c.locality}, ON`,desc:`Book a dog groom at Pooch Parlor, ${addr}. Call ${c.phone||''} or email us.`,html:
`<section class="band pagewrap" style="border-bottom:2px solid #111"><div class="wrap page" style="border:0"><div><h1>Book a groom</h1><p>Tell us your dog’s name, breed and weight, and which service you’d like. If there’s matting, fleas or nerves, mention that too so we can set aside enough time.</p>${c.phone?`<a class="btn red" href="${tel}">Call ${esc(c.phone)}</a>${c.email?` <a class="btn" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Grooming appointment')}">Email us</a>`:''}`:`<span class="btn red">Call ${v('', 'phone number')}</span>`}</div>${art('doodle')}</div></section>
<section class="band"><div class="wrap two"><div><h2>Contact</h2><dl><dt>Phone${c.acceptsTexts?' or text':''}</dt><dd>${c.phone?`<a href="${tel}">${esc(c.phone)}</a>`:v('','Phone number')}</dd><dt>Email</dt><dd>${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:v('','Email address')}</dd><dt>Location</dt><dd>${esc(addr)}</dd><dd><a href="${maps}">Get directions</a></dd></dl></div><div><h2>Hours</h2>${c.hours.length?`<ul style="margin-top:22px">${c.hours.map(h=>`<li class="pr"><span>${esc(h.days)}</span><b>${esc(h.time)}</b></li>`).join('')}</ul>`:`<p style="margin-top:22px">${v('','Opening hours, matching her Google profile')}</p>`}<p style="margin-top:28px">Want a price first? <a href="${L.est}">Use the estimator</a>.</p></div></div></section>`}};

const pick=([id,name,why])=>pr(id==='full'||id==='tidy'?`<a href="${L[id]}">${name}</a>`:name,id==='full'||id==='tidy'?[sizes[0][id][0],sizes.at(-1)[id][1]]:single.find(x=>x.id===id).p,why);
for(const a of areas)pages[a.slug]={path:'/'+a.slug,title:a.title,desc:a.desc,area:a.name,html:
top(a.h1,a.intro,a.dog)+`<section class="band"><div class="wrap two"><div><h2>${a.h2}</h2>${a.body.map(p=>`<p style="margin-top:18px">${p}</p>`).join('')}</div><div><h3 style="margin-bottom:14px">What we’d suggest</h3><ul class="menu">${a.picks.map(pick).join('')}</ul></div></div></section>
<section class="band" style="background:var(--grey)"><div class="wrap two"><h2>${a.factsTitle}</h2><div><ul class="ticks">${a.facts.map(x=>`<li>${bowSvg}${x}</li>`).join('')}</ul><p style="margin-top:18px">Rules change, so check the <a href="${a.link[0]}">${a.link[1]}</a>.</p></div></div></section>
<section class="band"><div class="wrap two"><div><h2>Full groom or tidy up?</h2><p style="margin-top:18px">Both include the bath, blow dry, brush-out, nails and ears. A <a href="${L.full}">full groom</a> adds a clip and style all over, from $${sizes[0].full[0]}. A <a href="${L.tidy}">tidy up</a> trims the face and sanitary areas only, from $${sizes[0].tidy[0]}.</p></div><div><h2>Also nearby</h2><p style="margin-top:18px">Pooch Parlor is in ${a.name===c.locality?esc(c.locality):`<a href="${areaL(areas.find(b=>b.name===c.locality))}">${esc(c.locality)}</a>`} and also grooms dogs from <a href="${L.home}">${town}</a>, ${areas.filter(b=>b!==a&&b.name!==c.locality).map(b=>`<a href="${areaL(b)}">${b.short}</a>`).join(' and ')}.</p></div></div></section>`+cta(`Coming from ${a.short}?`,'Work out your range first, or get in touch and we’ll find a time.')};

const biz={'@type':'LocalBusiness','@id':c.url+'/#business',name:c.name,url:c.url+'/',description:'Dog grooming',priceRange:'$10–$105',currenciesAccepted:'CAD',
 ...(c.phone&&{telephone:'+1-'+c.phone}),...(c.email&&{email:c.email}),...(c.locality&&{address:{'@type':'PostalAddress',...(c.showAddress&&c.street&&{streetAddress:c.street,postalCode:c.postalCode||undefined}),addressLocality:c.locality,addressRegion:c.region,addressCountry:'CA'},areaServed:[c.town,...c.areas]}),
 ...(c.groomer&&{employee:{'@type':'Person',name:c.groomer,jobTitle:'Dog groomer'}}),...(c.hours.some(h=>h.schema)&&{openingHours:c.hours.map(h=>h.schema).filter(Boolean)}),...([c.googleProfile,c.instagram,c.facebook].some(Boolean)&&{sameAs:[c.googleProfile,c.instagram,c.facebook].filter(Boolean)})};
const ld=p=>JSON.stringify({'@context':'https://schema.org','@graph':[biz,...(p.area?[{'@type':'Service',name:`Dog grooming for ${p.area}`,serviceType:'Dog grooming',url:c.url+p.path,provider:{'@id':c.url+'/#business'},areaServed:{'@type':'AdministrativeArea',name:`${p.area}, Ontario`}}]:[]),...(p.service?[{'@type':'Service',name:p.service[0],serviceType:'Dog grooming',url:c.url+p.path,provider:{'@id':c.url+'/#business'},...(c.town&&{areaServed:[c.town,...c.areas]}),offers:sizes.map(s=>({'@type':'Offer',name:`${p.service[0]}, ${s.name} (${s.lbs})`,priceSpecification:{'@type':'PriceSpecification',minPrice:s[p.service[1]][0],maxPrice:s[p.service[1]][1],priceCurrency:'CAD'}}))}]:[])]}).replace(/</g,'\\u003c');
const nav=cur=>[['full-groom',L.full,'Full groom'],['tidy-up',L.tidy,'Tidy up'],['services',L.services,'Single services'],['contact',L.contact,'Contact']].map(([k,h,t])=>`<a href="${h}"${k===cur?' aria-current="page"':''}>${t}</a>`).join('');
const shell=(head,cur,main)=>`<!DOCTYPE html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${head}</head><body><a class="skip" href="#main">Skip to content</a>${defs}
${launch?'':'<div class="draft"><p>Draft. Yellow marks details still needed from the owner.</p></div>'}
<header><div class="wrap"><a class="logo" href="${L.home}">${bowSvg}Pooch Parlor</a><nav aria-label="Main">${nav(cur)}</nav><a class="btn" href="${book}">Book</a></div></header>
${main}
<footer><div class="wallstrip" aria-hidden="true">${row(1,17,[4,8,13])}</div><div class="band"><div><b>Pooch Parlor</b><br>${esc(addr)}<br>${c.phone?`<a href="${tel}">${esc(c.phone)}</a>`:''}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:''}<br>Serving <a href="${L.home}">${town}</a>${areaLinks('short').join('')}</div><div>${nav('')}</div></div></footer>
`;
const css=rd('src/styles.css','utf8'), js=rd('src/app.js','utf8'), out=preview?'preview':'dist';
rmSync(out,{recursive:true,force:true});mkdirSync(out);
if(preview){
 const b64=f=>`data:font/woff2;base64,${rd('assets/'+f).toString('base64')}`;
 const inl=css.replace(/url\(([\w-]+\.woff2)\)/g,(_,f)=>`url(${b64(f)})`);
 cpSync('assets/sample-pup.jpg','preview/sample-pup.jpg');
 wr('preview/index.html',shell(`<title>Pooch Parlor website draft</title><meta name="claude:search" content="Draft website for Pooch Parlor, a dog grooming business. Visitors tap line-drawn dogs to give them red bow ties, estimate a grooming price by weight and service, and read price lists. Black, white and red dog-wallpaper look."><style>${inl}</style>`,'',`<div id="main">${Object.entries(pages).map(([k,p])=>`<main data-page="${k}" id="${k}"${k==='home'?'':' hidden'}>${p.html}</main>`).join('\n')}</div>`)+`<script>${js}</script></body></html>`);
}else{
 for(const f of ['gloock-latin-400-normal.woff2','instrument-sans-latin-wght-normal.woff2',...(c.photos.length?c.photos.map(p=>p.file):['sample-pup.jpg'])])cpSync('assets/'+f,'dist/'+f);
 wr('dist/styles.css',css);wr('dist/app.js',js);wr('dist/icon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-26 -26 52 52"><rect x="-26" y="-26" width="52" height="52" fill="#fff"/><g fill="#b3132b">${bow.replace(/<path class="bd"[^>]*>/,'')}</g></svg>`);
 for(const [k,p] of Object.entries(pages)){
  const head=`<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${launch?'':'<meta name="robots" content="noindex">'}<link rel="canonical" href="${c.url+p.path}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${c.url+p.path}"><meta property="og:type" content="website"><link rel="icon" href="/icon.svg"><link rel="preload" href="/gloock-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script type="application/ld+json">${ld(p)}</script>`;
  wr(`dist/${k==='home'?'index':k}.html`,shell(head,k,`<main id="main">${p.html}</main>`)+'<script src="/app.js"></script></body></html>');
 }
 wr('dist/404.html',shell('<title>Page not found | Pooch Parlor</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/styles.css">','',`<main id="main">${top('That page ran off','Try the menu above, or start with a price.','dachshund')}</main>`)+'</body></html>');
 wr('dist/robots.txt',launch?`User-agent: *\nAllow: /\nSitemap: ${c.url}/sitemap.xml\n`:'User-agent: *\nAllow: /\n');
 if(launch)wr('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(pages).map(p=>`<url><loc>${c.url+p.path}</loc></url>`).join('')}</urlset>`);
}
console.log(`Built ${out}/`+(need.length?` (still missing: ${need.join(', ')})`:''));
