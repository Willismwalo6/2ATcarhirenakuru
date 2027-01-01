const CARS={"demio": {"name": "Mazda Demio", "pics": [6, 3, 5, 12, 24, 16, 30], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Mazda%20Demio%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}, "note": {"name": "Nissan Note", "pics": [28, 27, 1, 11, 20], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Nissan%20Note%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}, "axio": {"name": "Toyota Corolla Axio", "pics": [14, 10, 13, 4, 23, 9], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Toyota%20Corolla%20Axio%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}, "cx5": {"name": "Mazda CX-5", "pics": [15], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Mazda%20CX-5%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}, "prado": {"name": "Toyota Land Cruiser Prado", "pics": [7], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Toyota%20Land%20Cruiser%20Prado%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}, "serena": {"name": "Nissan Serena", "pics": [19, 18], "url": "https://wa.me/254798429013?text=Hello%202AT%20CAR%20HIRE%2C%20I%20am%20interested%20in%20hiring%20the%20Nissan%20Serena%20for%20self-drive.%20Kindly%20share%20your%20rental%20rates%2C%20availability%20and%20booking%20requirements."}},NUM="254798429013";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('.year').forEach(e=>e.textContent=new Date().getFullYear());

// menu
const menu=$('.menu');
menu.onclick=()=>{const o=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu';$('#nav').classList.toggle('open',o)};

// reveal
if('IntersectionObserver' in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});$$('.reveal').forEach(e=>io.observe(e))}
else $$('.reveal').forEach(e=>e.classList.add('in'));

// slideshow
const hero=$('.hero');
if(hero){const s=$$('.slide',hero),d=$$('.dots button',hero),pause=$('.pause',hero);let i=0,t,stopped=calm;
 const show=n=>{i=(n+s.length)%s.length;s.forEach((e,k)=>e.classList.toggle('on',k===i));d.forEach((e,k)=>{e.classList.remove('on');if(k===i){void e.offsetWidth;e.classList.add('on')}});play()};
 const play=()=>{clearTimeout(t);hero.classList.toggle('stopped',stopped);pause.innerHTML=stopped?'&#9654;':'&#10073;&#10073;';pause.setAttribute('aria-label',stopped?'Play slideshow':'Pause slideshow');if(!stopped)t=setTimeout(()=>show(i+1),6000)};
 $('.prev',hero).onclick=()=>show(i-1);$('.next',hero).onclick=()=>show(i+1);pause.onclick=()=>{stopped=!stopped;show(i)};
 d.forEach((b,k)=>b.onclick=()=>show(k));
 let x=null;hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
 hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))},{passive:true});
 play()}

// gallery
const v=$('#viewer'),vi=$('img',v);let car,p=0;
const draw=n=>{p=(n+car.pics.length)%car.pics.length;vi.src=`img/${car.pics[p]}-l.webp`;vi.alt=`${car.name}, photo ${p+1}`;$('span',v).textContent=`${car.name}  ${p+1} / ${car.pics.length}`;$$('.vbar button',v).forEach(b=>b.hidden=car.pics.length<2)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-gallery]');if(!b)return;car=CARS[b.dataset.gallery];$('a.btn',v).href=car.url;draw(0);v.showModal()});
$('.x',v).onclick=()=>v.close();$('.pv',v).onclick=()=>draw(p-1);$('.nx',v).onclick=()=>draw(p+1);
v.onclick=e=>{if(e.target===v)v.close()};
v.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')draw(p-1);if(e.key==='ArrowRight')draw(p+1)});
let vx=0;vi.addEventListener('touchstart',e=>vx=e.touches[0].clientX,{passive:true});
vi.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-vx;if(Math.abs(dx)>50)draw(p+(dx<0?1:-1))},{passive:true});

// filters
const q=$('#q');
if(q){const ids=['q','fc','ft','fs'].map(i=>$('#'+i)),cards=$$('.car');
 const run=()=>{const [s,c,t,n]=ids.map(e=>e.value.trim());let k=0;cards.forEach(el=>{const ok=el.dataset.name.includes(s.toLowerCase())&&(!c||el.dataset.cats.split('|').includes(c))&&(!t||el.dataset.trans===t)&&+el.dataset.seats>=+n;el.hidden=!ok;if(ok){k++;el.classList.add('in')}});$('#count').textContent=`${k} vehicle${k===1?'':'s'}`;$('.empty').hidden=k>0};
 ids.forEach(e=>e.addEventListener('input',run));
 $('#clear').onclick=()=>{ids.forEach((e,i)=>e.value=i===3?'0':'');run()}}

// forms
const now=new Date(),today=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$$('form.enq').forEach(f=>{const el=f.elements,book=f.dataset.kind==='book';
 if(book){el.pickup.min=el.return.min=today;el.pickup.addEventListener('change',()=>el.return.min=el.pickup.value||today);
  const want=new URLSearchParams(location.search).get('car');
  const preview=()=>{const c=CARS[el.car.value],box=$('#preview');if(!c||!box)return;const im=$('img',box);im.removeAttribute('srcset');im.src=`img/${c.pics[0]}-l.webp`;im.alt=c.name;$('figcaption',box).textContent=c.name;$('a',box).href=c.url};
  if(CARS[want]){el.car.value=want;preview()}el.car.addEventListener('change',preview)}
 const check=i=>{const x=i.value.trim();let m='';
  if(i.required&&!x)m='Please fill this in.';
  else if(i.name==='phone'&&!/^\+?\d{9,15}$/.test(x.replace(/[\s()-]/g,'')))m='Enter a phone number, e.g. 0712 345 678.';
  else if(i.type==='email'&&x&&!/^\S+@\S+\.\S+$/.test(x))m='Enter a valid email or leave it empty.';
  else if(i.type==='date'&&x<today)m='Choose today or a later date.';
  else if(i.name==='return'&&x<el.pickup.value)m='Return date cannot be earlier than pickup date.';
  i.setAttribute('aria-invalid',!!m);i.parentElement.querySelector('small').textContent=m;return !m};
 const fields=$$('input,select,textarea',f);
 fields.forEach(i=>i.addEventListener('change',()=>check(i)));
 f.onsubmit=e=>{e.preventDefault();const bad=fields.filter(i=>!check(i));if(bad.length){bad[0].focus();return}
  const g=n=>el[n].value.trim(),d=n=>new Date(g(n)+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  const msg=book?`Hello 2AT CAR HIRE,\n\nI would like to make a self-drive car hire enquiry.\n\nName: ${g('name')}\nPhone: ${g('phone')}\nPreferred Vehicle: ${CARS[g('car')].name}\nPickup Date: ${d('pickup')}\nReturn Date: ${d('return')}\nPickup Location: ${g('from')}\nDestination: ${g('to')}\nAdditional Requirements: ${g('notes')||'None'}\n\nKindly share your rental rates, vehicle availability and booking requirements.\n\nThank you.`
   :`Hello 2AT CAR HIRE,\n\n${g('message')}\n\nName: ${g('name')}\nPhone: ${g('phone')}${g('email')?`\nEmail: ${g('email')}`:''}\n\nThank you.`;
  const url=`https://wa.me/${NUM}?text=${encodeURIComponent(msg)}`;
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.click();
  const note=$('.note',f);note.innerHTML='Your message is ready. If WhatsApp did not open, <a target="_blank" rel="noopener">open it here</a>.';$('a',note).href=url}});
