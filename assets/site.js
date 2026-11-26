const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#site-nav');
function closeMenu(){nav?.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
nav?.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
window.matchMedia('(min-width:801px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const subject=`${data.get('topic')} — Half-Blood’s Sanctuary`;
  const message=`Name: ${data.get('name')}\nReply email: ${data.get('email')}\nTopic: ${data.get('topic')}\n\n${data.get('message')}`;
  document.querySelector('#email-open').href=`mailto:manvirupemitha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  document.querySelector('#email-copy').value=`To: manvirupemitha@gmail.com\nSubject: ${subject}\n\n${message}`;
  const result=document.querySelector('#email-result');
  result.hidden=false;
  document.querySelector('#email-status').textContent='Your message is prepared. It has not been sent.';
  result.focus();
});
document.querySelector('#copy-email')?.addEventListener('click',async()=>{
  const text=document.querySelector('#email-copy');
  const status=document.querySelector('#email-status');
  try{await navigator.clipboard.writeText(text.value);status.textContent='Message copied. Paste it into your email service, review it and send it.';}
  catch{text.focus();text.select();status.textContent='Select and copy the message, then paste it into your email service.';}
});

// Progressive enhancement: every place remains readable when JavaScript is off.
const atlas=document.querySelector('.atlas-section');
if(atlas){
  const entries=[...atlas.querySelectorAll('[data-entry]')];
  const choices=[...atlas.querySelectorAll('.place-choice')];
  const pins=[...atlas.querySelectorAll('.atlas-pin')];
  const filters=[...atlas.querySelectorAll('.atlas-filters button')];
  const search=atlas.querySelector('#place-search');
  const count=atlas.querySelector('.atlas-count');
  let group='All places';
  let current=null;
  atlas.querySelector('.atlas-tools').hidden=false;
  atlas.classList.add('atlas-enhanced');
  function selectPlace(id,{focus=false,historyMode=null}={}){
    if(!entries.some(e=>e.dataset.entry===id))return;
    current=id;
    for(const entry of entries)entry.hidden=entry.dataset.entry!==id;
    for(const control of [...choices,...pins]){
      if(control.dataset.place===id)control.setAttribute('aria-current','true');
      else control.removeAttribute('aria-current');
    }
    if(historyMode)history[historyMode](null,'',`#place-${id}`);
    if(focus){
      const heading=entries.find(e=>e.dataset.entry===id).querySelector('h3');
      heading.focus({preventScroll:true});
      if(matchMedia('(max-width:800px)').matches)heading.closest('.location-entry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
    }
  }
  function filterPlaces(){
    const term=search.value.trim().toLowerCase();
    const visible=choices.filter(choice=>{
      const matches=(group==='All places'||choice.dataset.group===group)&&choice.dataset.search.includes(term);
      choice.hidden=!matches;
      return matches;
    });
    count.textContent=`${visible.length} ${visible.length===1?'destination':'destinations'}`;
    atlas.querySelector('.atlas-empty').hidden=visible.length>0;
    if(!visible.length)for(const entry of entries)entry.hidden=true;
    else if(!visible.some(c=>c.dataset.place===current))selectPlace(visible[0].dataset.place,{historyMode:'replaceState'});
    else selectPlace(current);
  }
  function revealFromHash(){
    const id=location.hash?location.hash.replace(/^#place-/,''):'zeus';
    if(!entries.some(e=>e.dataset.entry===id))return;
    group='All places';search.value='';
    for(const f of filters)f.setAttribute('aria-pressed',String(f.dataset.group===group));
    selectPlace(id);filterPlaces();
  }
  for(const control of [...choices,...pins])control.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(control.classList.contains('atlas-pin')){
      group='All places';search.value='';
      for(const f of filters)f.setAttribute('aria-pressed',String(f.dataset.group===group));
      filterPlaces();
    }
    selectPlace(control.dataset.place,{focus:true,historyMode:'pushState'});
  });
  for(const filter of filters)filter.addEventListener('click',()=>{
    group=filter.dataset.group;
    for(const f of filters)f.setAttribute('aria-pressed',String(f===filter));
    filterPlaces();
  });
  search.addEventListener('input',filterPlaces);
  addEventListener('hashchange',revealFromHash);
  selectPlace('zeus');revealFromHash();
  // Fragment scrolling can happen before hidden entries finish collapsing.
  // Reposition once after layout so direct destination links land on the selected place.
  if(location.hash.startsWith('#place-')){
    const positionDestination=()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{
      const selected=entries.find(entry=>!entry.hidden);
      selected?.scrollIntoView({block:'start'});
    }));
    if(document.readyState==='complete')positionDestination();
    else addEventListener('load',positionDestination,{once:true});
  }
}
