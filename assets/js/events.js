(() => {
 const KEY='bullbush.events.v1';
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
 const active=()=>{const now=Date.now();return read().filter(e=>e.status==='published'&&new Date(e.publishAt).getTime()<=now&&new Date(e.endsAt).getTime()>now).sort((a,b)=>new Date(a.startsAt)-new Date(b.startsAt));};
 const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=s=>new Date(s).toLocaleString('en-BW',{dateStyle:'medium',timeStyle:'short'});
 const card=e=>{const flyer=e.flyer?'<img class="event-flyer" src="'+e.flyer+'" alt="Flyer for '+escape(e.title)+'">':'<div class="event-flyer-placeholder">B&amp;B<br><span>EVENT</span></div>';return '<article class="event-card">'+flyer+'<div class="event-card-body"><div class="eyebrow">'+escape(e.category||'EVENT')+'</div><h3>'+escape(e.title)+'</h3><p>'+escape(e.description)+'</p><div class="event-dates"><span>Starts · '+fmt(e.startsAt)+'</span><span>Ends · '+fmt(e.endsAt)+'</span></div>'+(e.ctaUrl?'<a class="btn gold" href="'+escape(e.ctaUrl)+'" target="_blank" rel="noopener">MORE INFORMATION</a>':'')+'</div></article>';};
 const list=active();
 const home=document.querySelector('#home-events');if(home)home.innerHTML=list.length?list.map(card).join(''):'<div class="event-empty"><span class="eyebrow">WHAT\'S ON</span><h3>No upcoming events announced.</h3><p>Check back soon for the next event.</p><a class="btn" href="whats-on.html">VIEW WHAT\'S ON</a></div>';
 const page=document.querySelector('#events-page-list');if(page)page.innerHTML=list.length?list.map(card).join(''):'<div class="event-empty"><h3>No upcoming events announced.</h3><p>Check back soon for the next event.</p><a class="btn" href="indoor-cricket.html">EXPLORE INDOOR CRICKET</a></div>';
})();