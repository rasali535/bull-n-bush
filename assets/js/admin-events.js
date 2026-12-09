(() => {
 const KEY='bullbush.events.v1',form=document.querySelector('#event-form'),list=document.querySelector('#admin-events'),notice=document.querySelector('#admin-notice');
 if(!form||!list)return;
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
 const write=items=>localStorage.setItem(KEY,JSON.stringify(items));
 const msg=s=>{notice.textContent=s;notice.hidden=false;};
 const fmt=s=>new Date(s).toLocaleString('en-BW',{dateStyle:'medium',timeStyle:'short'});
 const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const render=()=>{const items=read().sort((a,b)=>new Date(a.publishAt)-new Date(b.publishAt));list.innerHTML=items.length?items.map(e=>{const now=Date.now(),state=new Date(e.endsAt).getTime()<=now?'Expired':new Date(e.publishAt).getTime()>now?'Scheduled':'Live';return '<article class="admin-event"><div><strong>'+esc(e.title)+'</strong><small>'+esc(e.category)+' · '+state+'</small><small>Publish: '+fmt(e.publishAt)+' · End: '+fmt(e.endsAt)+'</small></div><button type="button" data-delete="'+e.id+'" class="admin-delete">Delete</button></article>';}).join(''):'<p>No events have been created yet.</p>';};
 form.addEventListener('submit',async ev=>{ev.preventDefault();const data=new FormData(form),file=data.get('flyer');let flyer='';if(file&&file.size){if(file.size>2*1024*1024){msg('Flyer must be 2 MB or smaller for this local prototype.');return;}flyer=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
 const event={id:crypto.randomUUID(),title:data.get('title').trim(),category:data.get('category'),description:data.get('description').trim(),startsAt:data.get('startsAt'),publishAt:data.get('publishAt'),endsAt:data.get('endsAt'),ctaUrl:data.get('ctaUrl').trim(),flyer,status:'published'};
 if(!event.title||!event.publishAt||!event.startsAt||!event.endsAt){msg('Please complete the required fields.');return;}
 if(new Date(event.endsAt)<=new Date(event.startsAt)){msg('The end time must be after the event start time.');return;}
 if(new Date(event.publishAt)>=new Date(event.endsAt)){msg('The publish time must be before the expiry time.');return;}
 const items=read();items.push(event);write(items);form.reset();render();msg('Event saved in this browser. It will appear on this browser’s website preview at its publish time and disappear after its end time.');
 });
 list.addEventListener('click',ev=>{const id=ev.target.closest('[data-delete]')?.dataset.delete;if(!id)return;write(read().filter(e=>e.id!==id));render();msg('Event removed from this browser preview.');});
 document.querySelector('#clear-all')?.addEventListener('click',()=>{if(confirm('Delete all locally saved demo events?')){write([]);render();msg('All demo events cleared.');}});
 render();
})();