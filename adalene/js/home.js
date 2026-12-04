(() => {
  const A=window.Adalene;
  if(!A)return;
  const state=new URLSearchParams(location.search).get('state');
  const config=A.D.store.home||{};
  const best=A.D.products.filter(p=>p.badge?.toLowerCase()==='best seller'||p.rating>=4.8).slice(0,8);
  const groups={
    'home-best':best,
    'home-featured':A.D.products.slice(0,4),
    'home-new':A.D.products.filter(p=>p.badge==='New'),
    'home-trending':A.D.products.filter(p=>p.stock&&p.type!=='digital').slice(2,6),
    'home-offers':A.D.products.filter(p=>p.original),
    'home-category':A.D.products.filter(p=>p.category==='Bags'),
    'home-brand':A.D.products.filter(p=>p.brand==='Adalene').slice(0,4),
    'home-random':[...A.D.products].sort(()=>Math.random()-.5).slice(0,4)
  };
  for(const [id,items] of Object.entries(groups)){
    const el=document.getElementById(id);if(!el)continue;
    if(state==='loading')el.innerHTML='<div class="loading" role="status">Loading the collection…</div>';
    else if(state==='error')el.innerHTML='<div class="empty" role="alert"><h2>Something went wrong</h2><p>We couldn’t load this collection.</p><button class="btn" data-retry-home="'+id+'">Try again</button></div>';
    else if(state==='empty')el.innerHTML=A.empty('A new collection is on its way','Check back soon for the latest pieces.');
    else el.innerHTML=items.map(A.card).join('');
  }
  document.querySelectorAll('[data-retry-home]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.retryHome;document.getElementById(id).innerHTML=groups[id].map(A.card).join('');
  }));
  const track=document.getElementById('home-best');
  if(track){
    document.querySelector('.ada-carousel-prev')?.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.86,behavior:'smooth'}));
    document.querySelector('.ada-carousel-next')?.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.86,behavior:'smooth'}));
  }
  const newsletter=document.querySelector('[data-newsletter]');
  newsletter?.addEventListener('submit',event=>{
    event.preventDefault();const status=newsletter.querySelector('[role="status"]');
    if(!newsletter.reportValidity())return;
    status.textContent='Thanks for joining us. This preview does not send email.';newsletter.reset();
  });
})();
