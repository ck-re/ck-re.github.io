const S=[...document.querySelectorAll('section')],A=[...document.querySelectorAll('nav a')],$=i=>document.getElementById(i);
let cur='전체';
function draw(){$('cards').innerHTML=PEOPLE.filter(p=>cur==='전체'||p.f===cur).map(p=>`<article style="--c:#f3e600"><div class="ph">${p.img?`<img src="${p.img}" alt="${p.name}">`:p.name[0]}</div><h3>${p.name}</h3><p>나이 ${p.age} · ${p.f}</p><p class="k">${p.tags.map(t=>'#'+t).join(' ')}</p><p>${p.desc}</p></article>`).join('');
[...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===cur))}
['전체',...new Set(PEOPLE.map(p=>p.f))].forEach(f=>{const b=document.createElement('button');b.textContent=f;b.onclick=()=>{cur=f;draw()};$('filters').append(b)});
document.querySelectorAll('[data-f]').forEach(a=>a.onclick=()=>{cur=a.dataset.f;draw()});
function go(scroll){const id=location.hash.slice(1),ok=S.some(e=>e.id===id),k=ok?id:'history';S.forEach(e=>e.hidden=e.id!==k);A.forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(ok&&scroll!==false)document.querySelector('nav').scrollIntoView({behavior:'smooth'})}
addEventListener('hashchange',go);draw();go();
document.querySelectorAll('[data-img]').forEach(e=>{const s=ZONE_IMG[e.dataset.img];if(s)e.innerHTML=`<img src="${s}" alt="${e.dataset.img}">`});
