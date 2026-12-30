{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
// Tap a dog, it gets a bow
const wall=$('.wall'), say=$('#bows');
let bows=0;
document.addEventListener('click',e=>{const p=e.target.closest('.pup');if(!p)return;p.classList.toggle('on');
  if(wall&&wall.contains(p)){bows+=p.classList.contains('on')?1:-1;say.textContent=bows<1?'Tap any dog to dress it up.':bows===1?'One dog dressed. Plenty to go.':bows<10?`${bows} dogs dressed.`:`${bows} dogs dressed. You could work here.`}});
// Estimator
const f=$('#est');
if(f){
  const P=JSON.parse($('#prices').textContent), pic=$('.pic'), arts=$$('.pic svg');
  const money=(a,b)=>a===b?`$${a}`:`$${a}–${b}`;
  let text='';
  const draw=()=>{
    const lbs=+$('#lbs').value, size=P.sizes.find(s=>s.max===null||lbs<=s.max), mode=f.elements.mode.value, solo=mode==='single', pup=mode==='puppy', cat=mode==='cat', dog=mode==='full'||mode==='tidy';
    $('#lbsOut').textContent=(lbs>=130?'130+':lbs)+' lbs';$('#lbs').setAttribute('aria-valuetext',`${lbs} pounds, ${size.name}`);
    $('#adds').hidden=!dog;$('#singles').hidden=!solo;$('#weight').hidden=!dog;$('#cats').hidden=!cat;
    const got=solo?P.single.filter(x=>$('#s-'+x.id).checked):dog?P.addons.filter(x=>$('#a-'+x.id).checked):[], kitty=P.cats.find(x=>x.id===f.elements.cat.value);
    let [lo,hi]=dog?size[mode]:pup?P.puppy:cat?kitty.p:[0,0];
    for(const x of got){lo+=x.p[0];hi+=x.p[1]}
    // The flea charge is on the dog price list. Whether it covers puppies and cats is unconfirmed, so it's only mentioned there.
    const ticks=$('#fleas').checked, fleas=ticks&&(dog||solo&&got.length);if(fleas){lo+=P.flea;hi+=P.flea}
    const what=(solo?(got.length?got.map(x=>x.name).join(', '):''):pup?'Puppy introduction':cat?`Cat ${kitty.name.toLowerCase()}`:`${mode==='full'?'Full groom':'Tidy up'}, ${size.name.toLowerCase()} dog (${lbs>=130?'130+':lbs} lbs)`+(got.length?', plus '+got.map(x=>x.name.toLowerCase()).join(', '):''));
    const notes=P.know.filter(x=>$('#k-'+x.id).checked).map(x=>x.name.toLowerCase());
    $('#price').textContent=what?money(lo,hi):'$0';
    $('#what').textContent=what?what+(fleas?', with the flea and tick charge':'')+'.':'Pick a service to see its price.';
    $('#vary').textContent=(pup?'Prices vary with breed and temperament.':cat?'Cat services don’t include a bath.':'Coat condition and behaviour can raise the final price.')+(ticks&&(pup||cat)?' A flea and tick charge may apply.':'');
    text=what?`Hi Pooch Parlor! I'd like to book: ${what}${ticks?' (fleas or ticks present)':''}. Website estimate: ${money(lo,hi)}.${notes.length?` Please note: ${notes.join(', ')}.`:''} My ${cat?'cat':pup?'puppy':'dog'}'s name and breed: `:'';
    $('#copy').disabled=!what;
    const sms=$('#sms');if(sms)sms.href=`sms:${sms.dataset.to}?&body=${encodeURIComponent(text)}`;
    const mail=$('#mail');if(mail)mail.href=`mailto:${mail.dataset.to}?subject=${encodeURIComponent('Grooming appointment')}&body=${encodeURIComponent(text)}`;
    const show=pup?'puppy':cat?(kitty.id==='lion'?'lion':'cat'):size.id;
    arts.forEach(a=>a.toggleAttribute('hidden',a.dataset.size!==show));
    pic.style.setProperty('--h',(pup||cat?230:Math.round(150+Math.min(lbs,130)*1.15))+'px');
    const has=(...i)=>got.some(x=>i.includes(x.id));
    pic.classList.toggle('fin',!solo);pic.classList.toggle('wash',has('shampoo','medicated'));pic.classList.toggle('shiny',has('teeth'));pic.classList.toggle('nails',has('polish'));
  };
  f.addEventListener('input',e=>{const o={'s-nails':'s-grind','s-grind':'s-nails'}[e.target.id];if(o&&e.target.checked)$('#'+o).checked=false;$('#copied').textContent='';draw()});
  f.addEventListener('submit',e=>e.preventDefault());
  $('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);$('#copied').textContent='Copied. Paste it into your message to us.'}catch{$('#copied').textContent=text}});
  const hot=window.claude?.hot;
  const boot=d=>{for(const [i,c,v] of d?.v||[]){const e=document.getElementById(i);if(e){e.checked=c;e.value=v}}draw()};
  hot?.snapshot?.(()=>({v:$$('input',f).map(e=>[e.id,e.checked,e.value])}));
  draw();hot?.ready?.(boot);
}
// Single-file preview: show one page at a time from the hash
const pages=$$('[data-page]');
if(pages.length){
  const go=()=>{const id=location.hash.slice(1)||'home', el=document.getElementById(id), pg=pages.find(p=>p.dataset.page===id)||el?.closest('[data-page]')||pages[0];
    pages.forEach(p=>p.hidden=p!==pg);$$('header nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+pg.dataset.page));
    if(el&&!el.dataset.page)el.scrollIntoView();else scrollTo(0,0)};
  addEventListener('hashchange',go);go();
}
}
