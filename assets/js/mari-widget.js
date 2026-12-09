(() => {
 const launcher=document.querySelector('.mari-launcher'),panel=document.querySelector('.mari-panel'),close=document.querySelector('.mari-close'),form=document.querySelector('.mari-compose'),input=document.querySelector('.mari-compose input'),messages=document.querySelector('.mari-messages');
 if(!launcher||!panel||!form||!messages)return;
 const add=(text,who='bot')=>{const el=document.createElement('div');el.className='mari-msg'+(who==='user'?' user':'');el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;};
 launcher.addEventListener('click',()=>{panel.classList.toggle('open');if(panel.classList.contains('open'))input.focus();});
 close?.addEventListener('click',()=>panel.classList.remove('open'));
 const readMenu=async()=>{let root=document; if(!document.querySelector('.menu-item')){try{const response=await fetch('menu.html');if(response.ok){const doc=new DOMParser().parseFromString(await response.text(),'text/html');root=doc;}}catch(_){}}return [...root.querySelectorAll('.menu-item')].map(card=>({name:card.querySelector('h3')?.textContent?.trim()||card.dataset.name,description:card.querySelector('.menu-item-body p')?.textContent?.trim()||card.dataset.description,price:card.dataset.price,category:card.dataset.category}));};
 let booking=null;
 const prompts={name:'What name should I put on the reservation?',phone:'What phone number can the venue use to contact you?',date:'What date would you like? Please use YYYY-MM-DD.',time:'What time would you prefer? For example, 19:00.',guests:'How many guests should I include?',occasion:'Is this for a birthday, business meal, celebration or just a regular visit?'};
 const nextBookingStep=()=>['name','phone','date','time','guests','occasion'].find(k=>!booking[k]);
 const reservationReply=value=>{if(!booking){booking={};}const key=nextBookingStep();if(key==='date'&&!/^\d{4}-\d{2}-\d{2}$/.test(value)){add('Please enter the date as YYYY-MM-DD.');return;}if(key==='phone'&&value.replace(/\D/g,'').length<7){add('Please enter a valid contact number.');return;}if(key==='guests'&&!/\d+/.test(value)){add('Please enter the number of guests.');return;}if(key==='guests'){const n=Number(value.match(/\d+/)[0]);booking[key]=n<=2?'2 guests':n<=4?'3–4 guests':n<=6?'5–6 guests':n<=10?'7–10 guests':'More than 10';}else booking[key]=value;if(key!=='occasion'){add(prompts[nextBookingStep()]);return;}const params=new URLSearchParams(booking);const link=document.createElement('a');link.href='reservations.html?'+params.toString();link.className='mari-booking-link';link.textContent='Review reservation request';const wrap=add('Thanks. I’ve prepared your reservation details. Please review them on the booking page.');wrap.appendChild(document.createTextNode(' '));wrap.appendChild(link);add('Important: this is a prototype request only. Your table is not confirmed until the venue accepts it.');booking=null;};
 form.addEventListener('submit',async e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');input.value='';const lower=q.toLowerCase();
 if(booking){reservationReply(q);return;}
 if(/\b(book|booking|reserv|reserve|table)\b/.test(lower)){booking={};add('Absolutely — I can guide you through a table request. '+prompts.name);return;}
 const menu=await readMenu();
 if(/\b(menu|food|drink|price|beer|lager|wine|cocktail|spirit|dessert|starter|burger|steak|pizza)\b/.test(lower)){
   const matches=menu.filter(item=>(item.name+' '+item.description+' '+item.category).toLowerCase().split(/[^a-z0-9]+/).some(word=>word.length>2&&lower.includes(word)));
   if(/\bmenu\b/.test(lower)){add(menu.map(x=>x.name+' — P'+x.price).join(' | '));return;}
   if(matches.length){add(matches.slice(0,6).map(x=>x.name+' — P'+x.price+'. '+x.description).join('\n'));return;}
   const terms=lower.split(/[^a-z0-9]+/).filter(w=>w.length>3);const hits=menu.filter(x=>terms.some(t=>(x.name+' '+x.description+' '+x.category).toLowerCase().includes(t)));
   if(hits.length){add(hits.slice(0,6).map(x=>x.name+' — P'+x.price+'. '+x.description).join('\n'));return;}
   add('I can read the sample menu on this website. Try asking for a specific dish, drink or category. The listed prices are illustrative and need venue confirmation.');return;
 }
 if(/\b(hour|open|close|time)\b/.test(lower)){add('Opening hours have not yet been confirmed for this concept. Please check directly with Bull & Bush.');return;}
 if(/\b(where|location|address|direction)\b/.test(lower)){add('Bull & Bush is presented as a Gaborone venue in this concept. Please confirm the exact directions with the venue.');return;}
 add('I can help you explore the menu or prepare a table reservation request. Ask me about a dish or drink, or say “I want to book a table”.');
 });
 const params=new URLSearchParams(location.search),bookingFields=['name','phone','date','time','guests','occasion'];
 if(location.pathname.endsWith('reservations.html')&&[...params.keys()].length){bookingFields.forEach(k=>{const field=document.querySelector('[name="'+k+'"]');if(field&&params.has(k)){const value=params.get(k);if(field.tagName==='SELECT'){const option=[...field.options].find(o=>o.value===value||o.textContent.trim().toLowerCase()===value.toLowerCase());if(option)field.value=option.value;}else field.value=value;}});}
})();