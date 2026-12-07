const $=s=>document.querySelector(s),V=$('#v'),H=$('#hd'),cart=[],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur='home';
const WA='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.6-4-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .5.5l.8 1.9c.1.2.1.3 0 .5l-.4.6c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.300 1.4.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.3.1.8-.2 1.2z"/></svg>',
logo='<img src="img/logo.png" alt="Radiadores Marin">',ph='<div class="ph">Aquí va la imagen</div>',
m$=n=>'$'+n.toLocaleString('es-MX'),wa=t=>`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`,
tr=p=>[[1,p],[10,Math.round(p*8.75)],[20,Math.round(p*16.5)]],
bk=f=>`<button class="ad" style="background:var(--k);margin-bottom:10px" onclick="${f}">← Volver</button>`,
tiers=(n,p)=>tr(p).map(([x,t])=>`<div class="tier"><span><b>${x}x</b> ${m$(t)} <small>(${m$(Math.round(t/x))} c/u)</small></span><button class="ad" onclick="add('${n}','${x}x por ${m$(t)}',1)">Agregar</button></div>`).join('');
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa('Hola, quiero más información.');a.target='_blank';a.rel='noopener';a.innerHTML=WA+'<span>'+TELV+'</span>'});
document.querySelectorAll('[data-map]').forEach(a=>a.href=MAPS);
function toast(t){let e=document.createElement('div');e.id='ts';e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),1500)}
function sc(){let y=scrollY;H.classList.toggle('on',cur!='home'||y>180);document.body.classList.toggle('in',cur!='home');$('#hero').hidden=cur!='home';$('#hero').style.opacity=Math.max(0,1-y/320);rm||($('#bg').style.transform=`translateY(${-y*.12}px)`)}
function view(h,k,keep){cur=k;V.innerHTML=h;$('#dim').classList.remove('on');keep||scrollTo(0,0);sc()}
addEventListener('scroll',sc,{passive:true});
const TL=[['svc','Cotizar servicios','🛠️'],['rad','Radiadores','🌡️'],['tap','Tapas','⭕'],['cos','Cosméticos','✨'],['otr','Otro','🧰'],['neg','Soy un negocio','🏢']];
function home(){view(`<h2 class="t">¿Qué necesitas?</h2><div class="bento">${TL.map(([k,n,i],j)=>`<button class="b b${j}" onclick="go('${k}')"><span>${i}</span>${n}</button>`).join('')}</div>`,'home')}
function go(k){k=='svc'?svc():k=='rad'||k=='tap'?veh(k):k=='cos'?lst(COS,'Cosméticos'):k=='otr'?lst(OTR,'Otro'):neg()}
function mod(h){$('#card').innerHTML='<button class="x" onclick="cm()">✕</button>'+h;$('#ov').classList.add('on')}
function cm(){$('#ov').classList.remove('on')}$('#ov').onclick=e=>e.target.id=='ov'&&cm();
function svc(){mod(`<div class="cols"><div>${SV.map(s=>`<div class="nm row"><span>${s}</span><button class="ad" onclick="add('${s}')">Cotizar</button></div>`).join('')}<div class="nm">🚚 Se hacen servicios a domicilio</div><a class="nm" style="display:block;color:inherit;text-decoration:none" href="${wa('Hola, necesito otro servicio.')}" target="_blank" rel="noopener">¿Necesitas otro servicio? <b>Contáctanos</b></a></div><div class="rt">${logo}<b>Contáctanos</b><a class="ct" target="_blank" rel="noopener" href="${wa('Hola, quiero cotizar un servicio.')}">${WA} ${TELV}</a></div></div>`)}
function cnt(){$('#cn').textContent=cart.reduce((s,c)=>s+c.q,0)}
function add(n,d='',b=0){let i=cart.find(c=>c.n==n&&c.d==d&&c.b==b);i?i.q++:cart.push({n,d,b,q:1});cnt();toast('Agregado a tu cotización')}
function ct(){mod(`<h2 class="t">Mi cotización</h2>${cart.length?cart.map((c,i)=>`<div class="nm row"><span><b>${c.n}</b><br><small>${c.d}${c.b?' · Negocio':''}</small></span><span style="white-space:nowrap"><button class="ad" onclick="qty(${i},-1)">−</button> ${c.q} <button class="ad" onclick="qty(${i},1)">+</button></span></div>`).join('')+'<button class="ad big" onclick="send()">Enviar cotización por WhatsApp</button>':'<p>Aún no has agregado nada. Elige un servicio o producto y pulsa Cotizar o Agregar.</p>'}`)}
function qty(i,d){cart[i].q+=d;cart[i].q<1&&cart.splice(i,1);cnt();ct()}
function send(){let u=wa('Hola, quiero cotizar lo siguiente:\n'+cart.map(c=>`• ${c.q}x ${c.n}${c.d?' ('+c.d+')':''}${c.b?' [Negocio]':''}`).join('\n'));u.length>2000&&toast('Lista muy larga: envíala en dos partes');open(u,'_blank')}
function veh(k,b,m){let h;
if(!b)h=`${bk('home()')}<h2 class="t">Busca tu vehículo</h2><div class="brands">${Object.keys(MARCAS).map(x=>`<button class="br" onclick="veh('${k}','${x}')">${x}</button>`).join('')}</div>`;
else if(!m)h=`${bk(`veh('${k}')`)}<h2 class="t">${b}</h2>`+Object.entries(MARCAS[b]).map(([y,ms])=>`<h3>${y}</h3><div class="chips">${ms.map(n=>`<button onclick="veh('${k}','${b}','${y}|${n}')">${n}</button>`).join('')}</div>`).join('');
else{let[y,n]=m.split('|');h=`${bk(`veh('${k}','${b}')`)}<h2 class="t">${b} ${n} ${y}</h2><h3>Tipo de servicio</h3>`+(k=='rad'?SERV:SERVT).map(s=>`<div class="row"><span>${s}</span><button class="ad" onclick="add('${s}','${b} ${n} ${y}')">Cotizar</button></div>`).join('')+`<div class="strip">${logo}<span>¿No encontraste lo que buscabas? <b>Contáctanos directamente.</b><br><a href="${MAPS}" target="_blank" rel="noopener">📍 Ver ubicación</a></span></div>`}
view(h,k)}
function lst(a,t){view(`${bk('home()')}<h2 class="t">${t}</h2><div class="gr">${a.map(([n,p])=>`<div class="cd">${ph}<div class="pr">${m$(p)}</div><div>${n}</div><div class="sh">Próximamente con envíos a tu ciudad</div><button class="ad" onclick="add('${n}')">Agregar</button></div>`).join('')}</div>`,'l')}
function neg(){view(`${bk('home()')}<h2 class="t">Soy un negocio</h2><div class="bento nb">${[['ant','Anticongelante','🧪'],['ntap','Tapas','⭕'],['nrad','Radiadores','🌡️'],['notr','Otro','🧰']].map(([k,n,i])=>`<button class="b" onclick="${k=='ant'?'ant()':`bv('${k}')`}"><span>${i}</span>${n}</button>`).join('')}</div>`,'n')}
function ant(){mod(`<h2 class="t">Anticongelante</h2>${[['Rojo','#d91e18'],['Verde','#1a9b3c'],['Azul','#1769d1']].map(([c,h])=>`<div class="nm"><b><i class="dot" style="background:${h}"></i> ${c}</b>${tiers('Anticongelante '+c,110)}<div class="hl">¿Buscas otra cantidad o precio? <a href="${wa('Hola, busco otra cantidad de anticongelante '+c)}" target="_blank" rel="noopener">Contáctanos</a></div></div>`).join('')}`)}
function bv(k,b){let it,h=`${bk('neg()')}<h2 class="t">${{ntap:'Tapas',nrad:'Radiadores',notr:'Otro'}[k]}</h2>`;
if(k=='notr')it=OTR;else{h+=`<div class="brands">${Object.keys(MARCAS).map(x=>`<button class="br${x==b?' act':''}" onclick="bv('${k}','${x}')">${x}</button>`).join('')}</div>`;
if(b){let P=k=='nrad'?'RAD':'TAP';it=[1,2,3,4,5].map(i=>[`${P}-${b.slice(0,3).toUpperCase()}-${100+i}`,k=='nrad'?400:150])}else h+='<p>Selecciona una marca para ver los códigos disponibles.</p>'}
if(it)h+=`<div class="gr" id="gr">${it.map(([n,p])=>`<div class="cd" onclick="pk(this)">${ph}<div class="cdn">${n}</div><div class="det" onclick="event.stopPropagation()"><button class="x2" onclick="pk()">✕</button>${tiers(n,p)}<div class="hl">¿Buscas otra cantidad o precio? <a href="${wa('Hola, busco otra cantidad o precio de '+n)}" target="_blank" rel="noopener">Contáctanos</a></div></div></div>`).join('')}</div>`;
view(h,k,b)}
function pk(e){let g=$('#gr');g.querySelectorAll('.cd').forEach(c=>c.classList.toggle('on',c==e));g.classList.toggle('sel',!!e);$('#dim').classList.toggle('on',!!e)}
$('#dim').onclick=()=>pk();
home();
