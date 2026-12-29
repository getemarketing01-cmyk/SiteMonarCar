/* Monarcar · site conceito. Sem bibliotecas. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const brl=v=>'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink=t=>'https://wa.me/5521998897644?text='+encodeURIComponent(t);
const PIX=.92,plus='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg>';
const ch='<svg viewBox="0 0 28 28" aria-hidden="true"><use href="#ch"/></svg>';

/* Catálogo: vem de catalogo.js, com o mesmo id de produto do site da loja */
const CATS={lav:'Lavagem',des:'Descontaminação',pol:'Polimento',boi:'Boinas e suportes',pro:'Proteção',int:'Interior',rod:'Pneus e rodas',vid:'Vidros',ace:'Acessórios',aro:'Aromatizantes',adi:'Motor'};
const P={};
const PL=window.CATALOGO.map(([i,n,p,b,c,e,x,g,v,u,t,k])=>P[i]={id:i,n,p,b,c,e,x,g,v,u,t,k});
const litros=n=>{const m=n.match(/([\d,]+) L\b/);return m?+m[1].replace(',','.'):0};
const id=n=>PL.find(x=>x.n===n)?.id;
/* parcela mínima de R$ 35, no máximo 3x, como no site da loja */
const par=(v,x)=>{x=x||Math.min(3,Math.max(1,Math.floor(v/35.4)));return x>1?`ou ${x}x de ${brl(v/x)} sem juros`:`ou ${brl(v)} no cartão`};
const aviso=p=>waLink(`Olá, Monarcar! Quero saber quando chega: ${p.n}`);
const SNOW=id('Snow Many lava auto neutro 500 mL'),HYPO=id('Hypo Float lava auto pré-lavagem 500 mL'),NAT=id('Native Spray Wax 500 mL'),SHINE=id('Good Shine revitalizador de pneus em spray 400 mL'),LUVA=id('Luva de microfibra'),GAL=id('Snow Many lava auto neutro 5 L'),TOA=id('Toalha de secagem Twist 60 x 90'),ESC=id('Escova longa para caixa de roda'),INT=id('Intense renovador de plásticos internos 500 mL'),COU=id('Limpa couro 500 mL');
const IMG={[SNOW]:'snow',[HYPO]:'hypo',[NAT]:'native',[SHINE]:'shine',[LUVA]:'luva',[GAL]:'galao',[TOA]:'toalha',[ESC]:'escova',[INT]:'intense',[COU]:'couro'};

const INFO={ // o que faz, como usar
[SNOW]:['Shampoo neutro que limpa a pintura sem tirar a cera.','Dilua conforme o rótulo e lave de cima para baixo com luva de microfibra.',[LUVA,TOA]],
[HYPO]:['Pré-lavagem que solta a sujeira pesada antes de você encostar no carro.','Aplique, espere agir sem deixar secar e enxágue. Depois venha com o shampoo neutro.',[SNOW,LUVA]],
[NAT]:['Cera em spray que protege a pintura e dá brilho.','Com o carro limpo e seco, aplique, espalhe e finalize com microfibra.',[SNOW,TOA]],
[SHINE]:['Revitaliza a lateral do pneu com brilho intenso, sem esfregar.','Use com o pneu limpo e seco, só na lateral. Não aplique na banda de rodagem nem no disco de freio.',[SNOW,ESC]],
[LUVA]:['Microfibra com tentáculos, para lavar com menos atrito na pintura.','Molhe, carregue de shampoo neutro e enxágue sempre que terminar uma parte do carro.',[SNOW,HYPO]],
[TOA]:['Toalha de microfibra de 60 x 90 cm para secar o carro.','Enxágue bem o carro e seque na sombra, sem esfregar.',[NAT,SNOW]],
[ESC]:['Alcança a caixa de roda, onde fica a sujeira mais pesada.','Comece a lavagem pelas rodas e use a escova antes de lavar a pintura.',[SNOW,SHINE]],
[INT]:['Renovador que devolve o aspecto dos plásticos.','Limpe a poeira com microfibra antes. Não aplique no volante nem nos pedais.',[COU,NAT]],
[COU]:['Limpador próprio para banco de couro.','Aplique no pano, limpe por partes e retire o excesso.',[INT,TOA]],
[GAL]:['Shampoo neutro concentrado em galão de 5 litros, para quem lava muito carro.','A diluição está no rótulo.',[LUVA,HYPO]]};
const chev='<svg viewBox="0 0 300 336" preserveAspectRatio="none" aria-hidden="true"><path d="M-60-60h110l228 228L50 396H-60l228-228z"/></svg>';
/* fotos divididas em 4 pastas (resto da divisão do id por 4) para caber no envio pelo navegador do GitHub */
const foto=k=>IMG[k]?`img/${IMG[k]}.webp`:`fotos-${k%4+1}/${k}.webp`;
const pic=(k,c='')=>`<img src="${foto(k)}" alt="" loading="lazy" ${c}>`;

/* pedido */
let cart={};try{cart=JSON.parse(localStorage.getItem('mc-pedido')||'{}')||{}}catch(e){}
const FIELDS=['ord','bairro','pag','nome','fT','fC','fP','rRet'];
$('#bairro').innerHTML=['Cafubá','Piratininga','Jacaré','Jardim Imbuí','Maravista','Camboinhas','Itaipu','Itacoatiara','Engenho do Mato','Serra Grande','Outro bairro de Niterói','São Gonçalo','Maricá'].map(b=>`<option>${b}</option>`).join('');
const say=t=>$('#say').textContent=t;let tav;const aviza=t=>{say(t);const e=$('#aviso');e.textContent=t;e.classList.add('on');clearTimeout(tav);tav=setTimeout(()=>e.classList.remove('on'),3200)};
function add(k,q=1){const era=cart[k]||0,max=P[k].e;cart[k]=Math.min(era+q,max);if(q>0&&era+q>max)aviza(max?`Só temos ${max} ${max===1?'unidade':'unidades'} deste produto`:'Produto sem estoque agora');if(cart[k]<=0)delete cart[k];try{localStorage.setItem('mc-pedido',JSON.stringify(cart))}catch(e){}renderCart()}
function buy(ids,from){
 ids.forEach((k,i)=>{fly(k,from,i*90);add(k)});
 say(ids.length>1?'Kit adicionado ao pedido':P[ids[0]].n+' adicionado ao pedido');
}
function fly(k,from,delay){
 const c=$('#cartBtn');setTimeout(()=>{c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit')},RM?0:620+delay);
 if(RM||!from)return;
 const a=from.getBoundingClientRect(),b=$('#cartN').getBoundingClientRect();let e;
 e=new Image();e.src=foto(k);e.className='voa';
 document.body.append(e);
 const x0=a.left+a.width/2-32,y0=a.top+a.height/2-32,x1=b.left+b.width/2-32,y1=b.top+b.height/2-32;
 e.animate([{transform:`translate(${x0}px,${y0}px) scale(1.6)`},{transform:`translate(${x0+(x1-x0)*.35}px,${Math.min(y0,y1)+Math.abs(y0-y1)*.25}px) rotate(-20deg) scale(1.9)`,offset:.4},{transform:`translate(${x1}px,${y1}px) rotate(20deg) scale(.35)`}],{duration:700,delay,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'}).finished.finally(()=>e.remove());
}
function upsell(ids,s){const f=200-s,c=[LUVA,NAT,SHINE,TOA,SNOW,HYPO,INT].filter(k=>P[k].e&&!ids.includes(String(k))).sort((a,b)=>f>0?Math.abs(P[a].p-f)-Math.abs(P[b].p-f):0).slice(0,2);
 return c.length?`<div class="sugc"><b>${f>0?'Complete para ganhar o frete':'Combina com seu pedido'}</b>${c.map(junto).join('')}</div>`:''}
const junto=k=>`<div class="jt">${pic(k)}<span>${esc(P[k].n)}<br><b class="num">${brl(P[k].p*PIX)} no Pix</b></span><button data-a="${k}" aria-label="Adicionar ${esc(P[k].n)}">Adicionar</button></div>`;
function renderCart(){
 let s=0,n=0;const ids=Object.keys(cart).filter(k=>P[k]?.e);ids.forEach(k=>{s+=P[k].p*cart[k];n+=cart[k]});
 $('#cartN').textContent=n;$('#cartBtn').setAttribute('aria-label',`Abrir pedido, ${n} ${n===1?'item':'itens'}`);
 $('#items').innerHTML=ids.length?ids.map(k=>`<div class="ci">${pic(k)}<b>${esc(P[k].n)}</b><small class="num">${brl(P[k].p*PIX)} no Pix</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="Tirar um">−</button><em class="num">${cart[k]}</em><button data-q="${k}" data-d="1" aria-label="Pôr mais um">+</button></div></div>`).join('')+upsell(ids,s):'<p class="vazio">Seu pedido está vazio.</p><button class="tag v" data-ver>Ver mais vendidos</button>';
 $('#sub').textContent=brl(s);$('#pix').textContent=brl(s*PIX);
 $('#bP').textContent=brl(s*PIX);$('#bN').textContent=`${n} ${n===1?'item':'itens'} no Pix`;$('#barra').classList.toggle('on',n>0);
 const ent=!$('#rRet').checked,f=200-s;
 $('#freeTxt').textContent=!ent?'Retirada na loja sem custo':f>0?`Faltam ${brl(f)} para o frete grátis`:'Frete grátis liberado';
 $$('#frete svg').forEach((e,i)=>e.classList.toggle('on',!ent||s>=(i+1)*20));
 $('#bairro').disabled=!ent;$('#bairro').style.opacity=ent?1:.4;
 const nome=$('#nome').value.trim();
 $('#send').href=waLink(`Olá, Monarcar! Pedido pelo site:\n${ids.map(k=>`• ${cart[k]}x ${P[k].n} (${brl(P[k].p*cart[k])})`).join('\n')||'(ainda escolhendo)'}\n\nSubtotal: ${brl(s)}\nNo Pix: ${brl(s*PIX)}\nReceber: ${ent?'entrega em '+$('#bairro').value:'retirada na loja'}\nPagamento: ${$('#pag').value}${nome?'\nNome: '+nome:''}`);
}
$('#items').onclick=e=>{const a=e.target.closest('[data-a]');if(a)return add(+a.dataset.a);if(e.target.closest('[data-ver]')){openCart(false);$('#vendidos').scrollIntoView();return}
 const b=e.target.closest('[data-q]');if(b){const{q,d}=b.dataset;add(+q,+d);$(`#items [data-q="${q}"][data-d="${d}"]`)?.focus()}};
['rEnt','rRet','bairro','pag','nome'].forEach(i=>$('#'+i).addEventListener('input',renderCart));
const back=[$('main'),$('.nav'),$('footer'),$('#fab'),$('#barra')];
function openCart(o){$('#cart').classList.toggle('on',o);$('#dim').classList.toggle('on',o);back.forEach(e=>e.inert=o);document.documentElement.style.overflow=o?'hidden':'';(o?$('#cartX'):$('#cartBtn')).focus({preventScroll:true})}
$('#bB').onclick=()=>openCart(true);$('#cartBtn').onclick=()=>openCart(true);$('#cartX').onclick=$('#dim').onclick=()=>openCart(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#cart').classList.contains('on'))openCart(false)});

/* abertura: três produtos, um na frente */
/* banners: só Vonixx, a marca mais procurada segundo a loja. ids do catálogo, do principal para os lados */
const BAN=[[361,350,149],[371,313,64],[312,315,295],[354,182,161]].map(L=>L.filter(k=>P[k]&&P[k].e)),DUR=7000;
const LIN=[['all','Ver linha Vonixx'],['pro','Ver ceras e selantes'],['rod','Ver pneus e rodas'],['int','Ver linha de interior']];
let bn=0,tp=0,TRIO=BAN[0],bauto=!RM,bt0=0,btr=0;const hero=$('#inicio');
BAN.flat().forEach((k,i)=>setTimeout(()=>{new Image().src=`img/von/${k}.webp`},i<3?0:2500));
function setTrio(i){tp=i;const n=TRIO.length;$$('.trio .b').forEach((b,j)=>b.dataset.p=(j-i+n)%n);const p=P[TRIO[i]];$('#eN').textContent=p.n;$('#eP').textContent=brl(p.p*PIX);$('#eB').setAttribute('aria-label','Comprar '+p.n);$('#eL').textContent=LIN[bn][1]}
function trio(){$('#trio').innerHTML='<svg viewBox="0 0 760 1000" aria-hidden="true"><defs><linearGradient id="gcorte" x1="0" y1="0" x2=".6" y2="1"><stop class="g1"/><stop class="g2" offset="1"/></linearGradient></defs><path d="M0 0h260l500 500-500 500H0l500-500z"/></svg>'+TRIO.map((k,i)=>`<button class="b" data-i="${i}" style="--i:${i}" aria-label="Ver ${esc(P[k].n)}"><img src="img/von/${k}.webp" alt=""></button>`).join('');setTrio(0)}
function marca(){$$('#bnav [data-b]').forEach((b,i)=>b.setAttribute('aria-current',i===bn));hero.classList.toggle('roda-auto',bauto);$('#bpau').setAttribute('aria-pressed',!bauto);$('#bpau').setAttribute('aria-label',bauto?'Pausar banners':'Rodar banners')}
function banner(i){if(i===bn||btr)return;btr=1;bt0=Date.now();
 const troca=()=>{bn=i;TRIO=BAN[i];hero.dataset.b=i;hero.classList.add('vivo');$$('.ban').forEach((b,j)=>b.classList.toggle('on',j===i));trio();marca();bt0=Date.now()};
 if(RM){troca();btr=0;return}
 const t=$('#troca');t.style.background=['var(--gv) #5c0813','var(--gp) #f3ede1','var(--gv) #5c0813','var(--go) #d6b051'][i];
 const a=t.animate([{transform:'translateX(-101%)'},{transform:'translateX(0)'}],{duration:620,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});
 a.onfinish=()=>{troca();a.cancel();btr=0}}
trio();marca();
$('#trio').onclick=e=>{const b=e.target.closest('.b');if(b){para();setTrio(+b.dataset.i===tp?(tp+1)%TRIO.length:+b.dataset.i)}};
const para=()=>{bauto=false;marca()};
$('#bnav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='bpau'){bauto=!bauto;bt0=Date.now();marca();return}para();banner(+b.dataset.b)};
$('#eB').onclick=()=>{para();buy([TRIO[tp]],$('.trio .b[data-p="0"]'))};
$('#eL').onclick=()=>{para();busca='Vonixx';cat=LIN[bn][0];lim=8;renderShop();irLista()};
/* passar o dedo troca o banner */
let toqX=null,toqY=0;hero.addEventListener('touchstart',e=>{toqX=e.touches[0].clientX;toqY=e.touches[0].clientY},{passive:true});
hero.addEventListener('touchend',e=>{if(toqX===null)return;const d=e.changedTouches[0].clientX-toqX,v=e.changedTouches[0].clientY-toqY;toqX=null;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(v)*1.5){para();banner((bn+(d<0?1:3))%4)}},{passive:true});
bt0=Date.now()+1200;
setInterval(()=>{if(!bauto)return;if(document.hidden||scrollY>innerHeight*.6){bt0=Date.now();return}if(Date.now()-bt0>DUR)banner((bn+1)%4)},250);
$('#inicio').addEventListener('pointermove',e=>{if(!RM)$('#trio').style.setProperty('--mx',((e.clientX/innerWidth-.5)*-2).toFixed(3))});

/* entrega ao vivo, no horário de Niterói (UTC-3) */
let city=0;const DIA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],util=d=>d>0&&d<6;
function prazo(c){const n=new Date(Date.now()-108e5),wd=n.getUTCDay(),s=n.getUTCHours()*3600+n.getUTCMinutes()*60+n.getUTCSeconds(),ok=util(wd)&&s<61200;
 let q=ok?0:1;while(!util((wd+q)%7))q++;const corte=q*86400+61200-s;let e=q;if(c===2){e++;while(!util((wd+e)%7))e++}
 return{ok,corte,q,e,dia:e===0?'hoje':e===1?'amanhã':DIA[(wd+e)%7],base:q===1?'amanhã':DIA[(wd+q)%7]}}
function tick(){const a=prazo(city),h=prazo(0),hs=Math.floor(a.corte/3600),mi=Math.floor(a.corte%3600/60),f=hs>47?`${Math.floor(hs/24)} dias`:hs?`${hs} h ${mi} min`:`${mi} min`;
 const r=`${city===2?'Chega até':'Chega'} ${a.dia}`;if($('#res').textContent!==r)$('#res').textContent=r;
 $('#relTxt').textContent=`Faltam ${f} para fechar os pedidos de ${a.ok?'hoje':a.base}.`;
 const m=innerWidth<701,L=m?'Niterói e SG':'Niterói e São Gonçalo';$('#fxA').textContent=h.ok?`Peça até as 17h e receba hoje em ${L}`:`Pedindo agora, chega ${h.dia} em ${L}`}
$('#cid').onclick=e=>{const b=e.target.closest('button');if(!b)return;city=[...b.parentNode.children].indexOf(b);[...b.parentNode.children].forEach((x,i)=>x.setAttribute('aria-pressed',i===city));tick()};
tick();setInterval(tick,15000);

/* mais vendidos: ordem provisória, trocar pelos dados de venda da loja */
const VEND=[SNOW,NAT,SHINE,LUVA,HYPO,INT,COU,TOA];
/* cartão de produto. L: ids do mesmo produto em outros tamanhos, cores ou medidas */
const cartao=(k,i=0,L=[k])=>{const p=P[k],m=L.length>1,min=Math.min(...L.map(x=>P[x].p));return`<article class="prod" style="--i:${i}"><button class="ph" data-v="${k}" tabindex="-1" aria-hidden="true">${pic(k)}</button><h3><button data-v="${k}">${esc(m?p.g:p.n)}</button></h3><p class="m">${esc(p.b||CATS[p.c])}${m?`, ${L.length} opções`:''}</p><p class="preco num">${m&&L.some(x=>P[x].p!==min)?'<span class="ap">a partir de</span>':''}<b>${brl(min*PIX)} <small>no Pix</small></b>${par(min,m?0:p.x)}</p>${m?`<button class="tag v" data-v="${k}" aria-label="Escolher ${esc(p.g)}">Escolher</button>`:`<button class="tag v" data-a="${k}" aria-label="Comprar ${esc(p.n)}">Comprar</button>`}</article>`};
$('#prods').innerHTML=VEND.filter(k=>P[k].e).map(k=>cartao(k)).join('');
$('#prods').onclick=e=>{const v=e.target.closest('[data-v]'),b=e.target.closest('[data-a]');if(v)ver(+v.dataset.v);if(b)buy([+b.dataset.a],b.closest('.prod').querySelector('img'))};

/* produto aberto */
const pd=$('#pd');let pk=0,pq=1;
function ver(k){pk=k;pq=1;const p=P[k],i=INFO[k],V=p.g?PL.filter(x=>x.g===p.g):[];
 const txt=i?`<p class="uso"><b>${i[0]}</b></p><p class="uso">${i[1]}</p>`:p.t?`<p class="uso">${esc(p.t)}</p>${p.k.length?`<ul class="pts">${p.k.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`:'<p class="uso">Fale com a equipe para saber como usar no seu caso.</p>';
 pd.innerHTML=`<button class="x fx" data-x aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4 4 20"/></svg></button><div class="pdp"><div class="im">${pic(k)}</div><div class="tx"><h2>${esc(p.n)}</h2><p class="m">${esc([p.b,CATS[p.c]].filter(Boolean).join(', '))}</p>${V.length>1?`<div class="vars" role="group" aria-label="Opções">${V.map(x=>`<button data-o="${x.id}" aria-pressed="${x.id===k}"${x.e?'':' class="sem"'}>${esc(x.v)}${x.e?'':'<small>esgotado</small>'}</button>`).join('')}</div>`:''}<p class="preco num"><b>${brl(p.p*PIX)} <small>no Pix</small></b>${par(p.p,p.x)}</p>${p.e?`<div class="buy"><div class="qty"><button data-m="-1" aria-label="Diminuir">−</button><em class="num" id="pQ">1</em><button data-m="1" aria-label="Aumentar">+</button></div><button class="tag v" data-c>Comprar</button></div>`:`<p class="uso"><b>Esgotado no momento.</b></p><div class="buy"><a class="tag p" href="${aviso(p)}" target="_blank" rel="noopener">Avise quando chegar</a></div>`}${txt}<ul class="chk"><li>${ch}<span>Pedindo até as 17h em dia útil, chega no mesmo dia em Niterói e São Gonçalo</span></li><li>${ch}<span>Frete grátis acima de R$ 200</span></li></ul>${i?`<div class="junto"><b>Leve junto</b>${i[2].filter(x=>P[x].e).map(junto).join('')}</div>`:''}</div></div>`;
 if(!pd.open)pd.showModal();pd.scrollTop=0}
pd.onclick=e=>{const t=e.target;if(t===pd||t.closest('[data-x]'))return pd.close();const o=t.closest('[data-o]');if(o){ver(+o.dataset.o);pd.querySelector('[data-o][aria-pressed=true]')?.focus({preventScroll:true});return}const m=t.closest('[data-m]'),a=t.closest('[data-a]');
 if(m){pq=Math.min(P[pk].e,Math.max(1,pq+ +m.dataset.m));$('#pQ').textContent=pq}
 if(a){add(+a.dataset.a);a.textContent='Adicionado';a.disabled=true;say(P[a.dataset.a].n+' adicionado ao pedido')}
 if(t.closest('[data-c]')){add(pk,pq);pd.close();openCart(true)}};

/* busca com sugestões */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const SIN={lav:'shampoo lavar sabao espuma',des:'limpeza ferro piche',pol:'polir risco',boi:'polir politriz suporte',pro:'proteger brilho',int:'painel banco plastico couro',rod:'pneu roda pretinho',vid:'parabrisa vidro',ace:'pano luva toalha escova',aro:'cheirinho perfume',adi:'radiador freio'};
const acha=q=>{const w=norm(q.trim()).split(/\s+/),t=p=>norm(`${p.n} ${p.b} ${CATS[p.c]} ${SIN[p.c]}${/wax|carna[uú]ba/i.test(p.n)?' cera':''}`).split(/[^a-z0-9,]+/);return PL.filter(p=>{const k=t(p);return w.every(x=>k.some(y=>y.startsWith(x)))}).sort((a,b)=>(b.e>0)-(a.e>0)||(b.id in IMG)-(a.id in IMG))};
$('#q').oninput=()=>{const q=$('#q').value.trim(),L=q?acha(q):[];$('#sug').classList.toggle('on',!!q);$('#sug').innerHTML=L.length?L.slice(0,5).map(p=>`<button type="button" data-v="${p.id}">${pic(p.id)}<span>${esc(p.n)}</span><b class="num">${brl(p.p*PIX)}</b></button>`).join('')+(L.length>5?`<button type="submit"><span>Ver os ${L.length} resultados</span></button>`:''):'<p>Nada com esse nome. Pergunte no WhatsApp que a equipe procura.</p>';if(!q&&busca){busca='';renderShop()}};
$('#sug').onclick=e=>{const b=e.target.closest('[data-v]');if(b){b.blur();ver(+b.dataset.v)}};
$('#busca').onsubmit=e=>{e.preventDefault();busca=$('#q').value.trim();cat='all';lim=8;renderShop();document.activeElement.blur();irLista()};

/* lista completa */
let cat='all',lim=8,busca='';
$('#tipo').innerHTML='<option value="all">Todos os tipos</option>'+Object.entries(CATS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
function renderShop(from=0){
 let L=(busca?acha(busca):PL.slice().sort((a,b)=>(b.e>0)-(a.e>0)||(b.id in IMG)-(a.id in IMG))).filter(p=>cat==='all'||p.c===cat);
 const o=$('#ord').value;if(o==='asc')L.sort((a,b)=>a.p-b.p);if(o==='desc')L.sort((a,b)=>b.p-a.p);if(o==='az')L.sort((a,b)=>a.n.localeCompare(b.n,'pt'));
 $('#catT').textContent=busca?(cat==='all'?`Resultados para "${busca}"`:`${CATS[cat]}: ${busca}`):cat==='all'?'Todos os produtos':CATS[cat];$('#limpa').hidden=!busca&&cat==='all';
 $('#count').textContent=`${L.length} ${L.length===1?'produto':'produtos'}`;
 $('#tipo').value=cat;
 const h=L.slice(from,lim).map((p,i)=>`<div class="it-row" style="--i:${i}"><div><b><button data-v="${p.id}">${esc(p.n)}</button></b>${p.b?`<small>${esc(p.b)}</small>`:''}</div><small class="c">${CATS[p.c]}</small><div class="pr num"><b>${brl(p.p*PIX)} no Pix</b><small>${p.e?`ou ${brl(p.p)}`:'Esgotado'}</small></div>${p.e?`<button data-a="${p.id}" aria-label="Comprar ${esc(p.n)}">${plus}</button>`:`<button class="off" data-v="${p.id}" aria-label="${esc(p.n)} esgotado, ver opções">${plus}</button>`}</div>`).join('');
 if(from)$('#list').insertAdjacentHTML('beforeend',h);else $('#list').innerHTML=h||'<p class="vazio">Nada com esse nome. Pergunte no WhatsApp que a equipe procura.</p>';
 $('#moreBtn').style.display=L.length>lim?'':'none';
}
$('#tipo').oninput=()=>{cat=$('#tipo').value;lim=8;renderShop()};
const lista=o=>{$('#catalogo').hidden=!o;$('#verTodos').setAttribute('aria-expanded',o);$('#verTodos').textContent=o?'Fechar a lista completa':'Prefiro ver a lista completa';vazio()};
const irLista=()=>{lista(true);$('#catalogo').scrollIntoView({behavior:RM?'auto':'smooth'})};
$('#verTodos').onclick=()=>lista($('#catalogo').hidden);
$$('[data-lista]').forEach(a=>a.onclick=e=>{e.preventDefault();cat='all';busca='';renderShop();irLista()});
$('#limpa').onclick=()=>{cat='all';busca='';$('#q').value='';lim=8;renderShop()};
$('#ord').oninput=()=>{lim=8;renderShop()};$('#moreBtn').onclick=()=>{const f=lim;lim+=14;renderShop(f)};
$('#list').onclick=e=>{const v=e.target.closest('[data-v]'),b=e.target.closest('[data-a]');if(v)return ver(+v.dataset.v);if(b)buy([+b.dataset.a],b)};

/* kits: o valor é a soma dos itens */
const MF=id('Microfibra 40 x 60 importada');
const KITS=[['Kit lavagem',[HYPO,SNOW,LUVA,TOA]],['Kit carro completo',[HYPO,SNOW,LUVA,TOA,NAT,SHINE]],['Kit interior',[INT,COU,MF]]],soma=a=>a.reduce((s,k)=>s+P[k].p,0);
$('#kitl').innerHTML=KITS.map((k,i)=>{const s=soma(k[1]);return`<article class="kitc${i===1?' d':''}"><figure>${k[1].slice(0,i===1?6:4).map((x,j)=>pic(x,`style="--i:${j}"`)).join('')}</figure><h3>${k[0]}</h3><ul>${k[1].map(x=>`<li>${ch}${esc(P[x].n)}</li>`).join('')}</ul>${s>=200?'<p class="fg">Já sai com frete grátis</p>':''}<p class="preco num"><b>${brl(s*PIX)} <small>no Pix</small></b>${par(s)}</p><button class="tag v" data-k="${i}">Comprar o kit</button></article>`}).join('');
$('#kitl').onclick=e=>{const b=e.target.closest('[data-k]');if(b)buy(KITS[b.dataset.k][1],b.closest('.kitc').querySelector('figure'))};

/* atendimento por uso: uma pergunta e os produtos já em seções.
   s: seções. e: endereço no catálogo, f: filtro pelo nome, i: o que aparece primeiro. */
const SE=(t,e,r,i='',f)=>({t,e,r,i:i?i.split('|'):[],f});
const ARVORE=[
{k:'carros',n:'Carros',q:'Cuido do meu em casa e quero acertar no produto.',p:'Qual parte do carro?',max:1.4,o:[
 {k:'externo',n:'Externo',d:'Pintura e vidros',s:[
  SE('Itens de lavagem','carros/externo/lavar','Comece pela pré-lavagem, siga com shampoo neutro e luva, e seque na sombra.','Hypo Float|Snow Many|Luva de microfibra|Toalha de secagem|V-Floc'),
  SE('Para descontaminar','carros/externo/descontaminar','Solta ferro, piche e cola grudados. Use depois da lavagem, com a pintura fria.','Iron Skunk|Ferrux'),
  SE('Para neutralizar chuva ácida','carros/externo/neutralizar','Trate as marcas antes de polir ou encerar.','Lady Bug'),
  SE('Para revitalizar a pintura','carros/externo/revitalizar','Para pintura opaca, sem vida. Depois, proteja.','Super polidor|Blend Black'),
  SE('Para proteger','carros/externo/proteger','Segura o brilho por mais tempo. Cera em spray é o caminho mais simples.','Native|Blend Spray|Carnaúba Hybrid|V80'),
  SE('Vidros','carros/externo/vidros','Use um pano só para o vidro, sem resto de cera.','Glass Brite|Glazy'),
  SE('Retoque de pintura','carros/externo/retoque','Confira a cor do seu carro antes de aplicar.')]},
 {k:'rodas',n:'Rodas e pneus',d:'Aro, pneu e caixa de roda',s:[
  SE('Itens de lavagem','carros/rodas/lavar','Comece o carro sempre por aqui, é onde fica a sujeira mais pesada.','Escova longa para caixa|Vexus|Escova longa'),
  SE('Para descontaminar','carros/rodas/descontaminar','Tira pó de freio e ferrugem. Aplique com a roda fria e enxágue bem.','Iron Skunk|Ferrux'),
  SE('Para revitalizar os pneus','carros/rodas/revitalizar','Aplique na lateral, com o pneu limpo e seco. Nunca na banda de rodagem.','Good Shine|Pneu Pretinho'),
  SE('Para proteger','carros/rodas/proteger','Aplique com tudo limpo e seco.','Revox|Shiny|Sinergy')]},
 {k:'interno',n:'Interno',d:'Painel, bancos e cheiro',s:[
  SE('Itens de limpeza','carros/interno/limpar','Aplique no pano, não direto na peça, e limpe por partes.','Limpa couro|Sintra Fast|Pano multiuso'),
  SE('Para neutralizar odores','carros/interno/neutralizar','Primeiro trate a origem do cheiro. O perfume vem depois.','Limpa ar|Sanitizante|Areon'),
  SE('Para revitalizar plásticos','carros/interno/revitalizar','Tire a poeira antes. Não aplique no volante nem nos pedais.','Intense'),
  SE('Para proteger e hidratar','carros/interno/proteger','Limpe o banco primeiro e aplique em seguida.','Hidracouro')]},
 {k:'motor',n:'Motor',d:'Limpeza, aditivo e fluido',s:[
  SE('Itens de limpeza','carros/motor','Aplique com o motor frio e proteja a parte elétrica.','',p=>!/aditivo|fluido|água|radiador|verniz/i.test(p.n)),
  SE('Fluidos e aditivos','carros/motor','Confira no manual a especificação do seu carro antes de trocar.','Aditivo|Fluido',p=>/aditivo|fluido|água|radiador/i.test(p.n)),
  SE('Acabamento','carros/motor','Aplique com o motor limpo, seco e frio.','',p=>/verniz/i.test(p.n))]},
 {k:'acessorios',n:'Acessórios',d:'Panos, escovas, palhetas e capas',s:[
  SE('Panos e aplicadores','carros/acessorios/panos-e-aplicadores','Separe um pano para cada etapa: pintura, vidro, interior e rodas.','Microfibra 40 x 60 importada|Flanela'),
  SE('Pincéis e escovas','carros/acessorios/pinceis-e-escovas','Para frestas, painel, rodas e emblemas.'),
  SE('Palhetas','carros/acessorios/palhetas','Meça a palheta atual antes de escolher o tamanho.'),
  SE('Capas e tapetes','carros/acessorios/capas-e-tapetes','Se tiver dúvida no tamanho, mande o modelo do carro para a equipe.'),
  SE('Elétrica','carros/acessorios/eletrica','Confira no manual o modelo certo para o seu carro.'),
  SE('Utilidades','carros/acessorios/utilidades','Para resolver o imprevisto.')]}]},
{k:'motos',n:'Motos',q:'Volto com lama no motor e graxa na corrente.',max:1.5,s:[
 SE('Itens de lavagem','motos/lavar','Lave com o motor frio e deixe a escova para a parte mais suja.','Moto-V'),
 SE('Para tirar a graxa','motos/desengraxar','Motor, quadro e corrente. Aplique com o motor frio e enxágue bem.','Removex'),
 SE('Para polir os metais','motos/metais','Trabalhe em áreas pequenas, com microfibra limpa.','Metald'),
 SE('Para proteger','motos/proteger','Cera em spray é rápida de passar no tanque e na carenagem.','Native')]},
{k:'profissional',n:'Profissional',q:'Vivo disso. Não posso parar por falta de produto.',p:'O que falta no seu box?',b2b:1,max:99,o:[
 {k:'lavagem',n:'Lavagem',d:'Shampoo, desengraxante e interior',s:[
  SE('Shampoos e pré-lavagem','profissional/volume-lavar','Para quem lava todo dia. Em volume, peça o orçamento de atacado.','Snow Many|Monster|V-Floc'),
  SE('Desengraxantes e limpeza pesada','profissional/volume-pesada','Motor, chassi, piche e incrustação. Siga a diluição do rótulo.','Removex'),
  SE('Interior e vidros','profissional/volume-limpar','Estofado, carpete, painel e vidro.','Limpa estofados|Sintra')]},
 {k:'finalizacao',n:'Finalização',d:'Pneu, plástico, cera e proteção',s:[
  SE('Pneus e rodas','profissional/volume-pneus','O acabamento que faz o cliente notar a entrega.','Pneu Pretinho'),
  SE('Plásticos e cera','profissional/volume-acabamento','Renovadores de plástico e cera líquida.','Intense'),
  SE('Selantes e cerâmicos','profissional/protecao-tecnica','Pedem superfície preparada e ambiente controlado.','Revestimento cerâmico 9H|Soft Touch|Sinergy')]},
 {k:'polimento',n:'Polimento',d:'Polidores, boinas e preparação',s:[
  SE('Preparação da pintura','profissional/descontaminacao','Descontamine antes de polir para não riscar.','Iron Skunk|Good Zilla'),
  SE('Polidores','profissional/polimento','Do corte ao acabamento. Conte o estado da pintura e a equipe ajuda na sequência.','Heavy Cut|Medium Cut|Super Finish'),
  SE('Boinas de lã','profissional/boinas','Confira a medida do prato da sua politriz antes de pedir.','',p=>/boina/i.test(p.n)&&/lã/i.test(p.n)&&!/suporte/i.test(p.n)),
  SE('Boinas de espuma','profissional/boinas','Corte, refino e lustro. Use uma boina para cada polidor.','',p=>/boina/i.test(p.n)&&/espuma/i.test(p.n)&&!/lã|suporte/i.test(p.n)),
  SE('Outras boinas, suportes e acessórios','profissional/boinas','Microfibra, veludo, jeans, suportes e limpeza de boina.','Suporte',p=>/suporte/i.test(p.n)||!(/boina/i.test(p.n)&&/lã|espuma/i.test(p.n)))]}]},
{k:'nautico',n:'Náutico',q:'Água salgada toda semana. Preciso cuidar logo.',max:5,av:'Confirme com a equipe se o produto serve para o casco e o acabamento da sua embarcação.',s:[
 SE('Para tirar o sal','nautico/lavar','Lave logo que sair da água, antes de o sal secar.','Snow Many'),
 SE('Para polir os metais','nautico/metais','Faça um teste em uma área pequena primeiro.','Metald'),
 SE('Para proteger','nautico/proteger','Aplique com tudo limpo, seco e na sombra.','V80')]},
{k:'domestico',n:'Doméstico',q:'Quero o mesmo capricho dentro de casa.',max:1.5,av:'Confirme com a equipe se o produto serve para o seu tecido ou superfície.',s:[
 SE('Sofá e estofado','domestico/estofados','Teste em um canto escondido antes de aplicar.','Limpa estofados'),
 SE('Couro','domestico/couro','Limpe primeiro e hidrate depois.','Limpa couro'),
 SE('Limpeza geral','domestico/multiuso','Aplique no pano e retire o excesso.','Sintra'),
 SE('Vidros','domestico/vidros','Use um pano limpo e seco para finalizar.','Glass Brite'),
 SE('Cheiro do ambiente','domestico/cheiro','Use com o ambiente ventilado.')]}];
const DES={
carros:'<path fill="#f3ede1" d="M14 108l4-22q3-12 20-14l30-3 28-25q5-5 13-5h50q9 0 15 6l24 24 20 5q12 3 12 16v18z"/><path fill="#0d0b0c" d="M82 69l20-19h24v19zM132 50h24q5 0 9 4l14 15h-47z"/><path fill="var(--ac)" d="M20 88h200v6H19z"/><circle cx="62" cy="108" r="21" fill="#0d0b0c"/><circle cx="184" cy="108" r="21" fill="#0d0b0c"/><circle cx="62" cy="108" r="9" fill="var(--ac)"/><circle cx="184" cy="108" r="9" fill="var(--ac)"/>',
motos:'<g fill="none" stroke-linecap="round"><g stroke="#0d0b0c" stroke-width="11"><circle cx="52" cy="102" r="25"/><circle cx="190" cy="102" r="25"/></g><path stroke="#f3ede1" stroke-width="7" d="M52 102L78 44l18-7M118 100h72M190 102l-22-34"/><path stroke="var(--ac)" stroke-width="9" d="M124 112h52l22-8"/></g><path fill="#f3ede1" d="M98 78h48l8 28q0 6-6 6h-40q-5 0-6-6z"/><path fill="var(--ac)" d="M84 58q4-12 20-13l24 1q14 2 20 18l-8 14H98z"/><path fill="#0d0b0c" d="M142 62l56-12q6 0 4 8-3 8-14 11l-42 9z"/><circle cx="74" cy="58" r="10" fill="#f3ede1"/><circle cx="52" cy="102" r="6" fill="var(--ac)"/><circle cx="190" cy="102" r="6" fill="var(--ac)"/>',
profissional:'<path fill="#f3ede1" d="M58 34h96q26 0 26 24v8q0 10-10 10h-52l-10 18H60L48 58V44q0-10 10-10z"/><path fill="#0d0b0c" d="M126 34h28q26 0 26 24v8q0 10-10 10h-44zM60 94h48v9H60z"/><path fill="var(--ac)" d="M66 44h44v8H66z"/><path fill="var(--ac)" d="M36 103h96l-7 24H43z"/><path fill="none" stroke="#0d0b0c" stroke-width="7" stroke-linecap="round" d="M180 60q34 0 34 30t22 32"/>',
nautico:'<path fill="#0d0b0c" d="M14 62h22v34H20z"/><path fill="#f3ede1" d="M16 76h214q-8 26-34 40H48q-26-6-32-40z"/><path fill="var(--ac)" d="M22 88h202l-6 9H27z"/><path fill="#0d0b0c" d="M104 76l22-28h32l-6 28z"/><path fill="#f3ede1" d="M62 60h28v16H62z"/><path fill="none" stroke="var(--ac)" stroke-width="7" d="M4 122l14 10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 10 7"/>',
domestico:'<path fill="#f3ede1" d="M46 38h148q12 0 12 12v44H34V50q0-12 12-12z"/><path fill="var(--ac)" d="M48 72h70v26H48zM122 72h70v26h-70z"/><path fill="#f3ede1" d="M18 64h20q8 0 8 8v46H18q-8 0-8-8V72q0-8 8-8zM202 64h20q8 0 8 8v38q0 8-8 8h-28V72q0-8 8-8z"/><path fill="#f3ede1" d="M40 98h160v20H40z"/><path fill="#0d0b0c" d="M26 118h14v12H26zM200 118h14v12h-14zM119 44h2v28h-2zM40 98h160v3H40z"/>'};
/* produtos de uma seção: só com estoque, um cartão por produto e as opções dentro dele */
const seta=d=>`<button data-r="${d}" aria-label="${d<0?'Voltar':'Avançar'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d<0?'M16 3 7 12l9 9':'M8 3l9 9-9 9'}"/></svg></button>`;
function itens(s,max){const pr=p=>{const i=s.i.findIndex(n=>p.n.startsWith(n));return i<0?99:i},G=new Map();
 PL.filter(p=>p.e&&p.u.includes('/'+s.e)&&litros(p.n)<=max&&(!s.f||s.f(p))).sort((a,b)=>pr(a)-pr(b)||(b.id in IMG)-(a.id in IMG)||a.p-b.p).forEach(p=>{const k=p.g||p.id;G.has(k)?G.get(k).push(p.id):G.set(k,[p.id])});
 return[...G.values()]}
let via=[];
const no=()=>{let l=ARVORE,r=[];for(const k of via){const x=l.find(y=>y.k===k);if(!x)break;r.push(x);l=x.o||[]}return r};
$('#usos').innerHTML=ARVORE.map(u=>`<button class="uso-b" data-u="${u.k}" aria-pressed="false"><span class="t">${u.n}</span><q>${u.q}</q><svg viewBox="0 0 240 136" aria-hidden="true">${DES[u.k]}</svg></button>`).join('');
const vazio=()=>$('#atendimento').classList.toggle('semres',!$('#achados').innerHTML&&$('#catalogo').hidden);
function atende(){
 const N=no(),u=N[0],f=N[N.length-1];
 $('#usos').classList.toggle('on',!!u);$$('.uso-b').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===u?.k));
 const A=$('#atend'),R=$('#achados');A.hidden=!u?.o;if(!u){A.innerHTML=R.innerHTML='';vazio();return}
 A.innerHTML=u.o?`<svg viewBox="0 0 500 500" aria-hidden="true"><path d="M0 0h130l250 250L130 500H0l250-250z"/></svg><div class="passo"${f.s?' style="animation:none"':''}><h3>${u.p}</h3><div class="esc" role="group" aria-label="${u.p}">${u.o.map(y=>`<button data-k="${y.k}" aria-pressed="${f===y}">${y.n}<small>${y.d}</small></button>`).join('')}</div></div>`:'';
 if(!f.s){R.innerHTML='';vazio();return}
 const onde=N.map(x=>x.n).join(', ');
 R.innerHTML=f.s.map((s,n)=>{const L=itens(s,u.max);return L.length?`<section class="eta" style="--n:${n}" aria-label="${s.t}"><div class="eta-h"><div><h3>${s.t}</h3><p>${s.r}</p></div><div class="nv">${seta(-1)}${seta(1)}</div></div><div class="fila">${L.map((g,i)=>cartao(g[0],Math.min(i,5),g)).join('')}</div>${L.length>4?`<button class="link" data-t="${L.length}">Ver os ${L.length} juntos</button>`:''}</section>`:''}).join('')
 +`<div class="fecha"><p>${u.av||(u.b2b?'Compra em volume? A equipe monta o preço para o seu negócio.':'Ficou na dúvida? A equipe ajuda a escolher.')}</p>${u.b2b?'<a class="tag p" href="#atacado">Pedir orçamento de atacado</a>':`<a class="tag p" href="${waLink(`Olá, Monarcar! Vim pelo site e quero ajuda para escolher.\nUso: ${onde}`)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>Falar com a equipe</a>`}</div>`;
 vazio();filas();
}
/* setas: somem quando tudo cabe e travam na ponta */
function filas(){$$('.eta').forEach(e=>{const q=e.querySelector('.fila'),[a,b]=e.querySelectorAll('.nv button'),t=()=>{e.classList.toggle('cabe',q.scrollWidth<=q.clientWidth+4);a.disabled=q.scrollLeft<4;b.disabled=q.scrollLeft+q.clientWidth>q.scrollWidth-4};q.onscroll=t;t()})}
addEventListener('resize',filas);
function desce(sel){const e=$(sel);if(!e)return;const top=e.getBoundingClientRect().top,m=innerWidth<701?130:90;if(top<m||top>innerHeight*.55)scrollTo({top:scrollY+top-m-14,behavior:RM?'auto':'smooth'})}
$('#usos').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;via=via[0]===b.dataset.u?[]:[b.dataset.u];const era=$('#usos').classList.contains('on');atende();if(via.length)setTimeout(()=>desce('#usos'),RM||era?0:560)};
$('#atend').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;via=[via[0],b.dataset.k];atende();
 $(`#atend [data-k="${b.dataset.k}"]`)?.focus({preventScroll:true});desce('#achados')};
$('#achados').onclick=e=>{const t=e.target,n=t.closest('[data-r]'),a=t.closest('[data-t]'),v=t.closest('[data-v]'),b=t.closest('[data-a]');
 if(n){const q=n.closest('.eta').querySelector('.fila');q.scrollBy({left:n.dataset.r*q.clientWidth*.9,behavior:RM?'auto':'smooth'})}
 if(a){const s=a.closest('.eta'),o=s.classList.toggle('tudo');a.textContent=o?'Mostrar menos':`Ver os ${a.dataset.t} juntos`;filas();if(!o)s.scrollIntoView({block:'start'})}
 if(v)ver(+v.dataset.v);if(b)buy([+b.dataset.a],b.closest('.prod').querySelector('img')||b)};

/* orçamento de atacado */
const orc=()=>$('#fB').href=waLink(`Olá, Monarcar! Quero um ORÇAMENTO de atacado.\nNegócio: ${$('#fT').value}\nCarros por semana: ${$('#fC').value}${$('#fP').value.trim()?'\nProduto que mais uso: '+$('#fP').value.trim():''}`);
$('#form').oninput=orc;$('#form').onsubmit=e=>{e.preventDefault();$('#fB').click()};orc();

/* moeda */
const cb=$('#coinbox'),coin=$('#coin');let ry=-28,vy=0,cd=null,moved=0;
cb.addEventListener('pointerdown',e=>{cd=e.clientX;moved=0;cb.setPointerCapture(e.pointerId)});
cb.addEventListener('pointermove',e=>{if(cd===null)return;const d=e.clientX-cd;cd=e.clientX;moved+=Math.abs(d);ry+=d*.6;vy=d*.6});
for(const t of['pointerup','pointercancel'])cb.addEventListener(t,()=>cd=null);
cb.onclick=()=>{if(moved<6)RM?ry+=180:vy=26};
const drawCoin=()=>coin.style.transform=`rotateX(8deg) rotateY(${ry}deg)`;drawCoin();

/* rolagem */
const qs=$$('[data-q]').map(e=>({e,v:0})),cortes=$$('.corte').map(e=>({e,v:RM?1:0})),near=(r,m=200)=>r.bottom>-m&&r.top<innerHeight+m;
const secs=['vendidos','atendimento','kits','atacado','duvidas'].map(i=>[$('#'+i),$(`.nav nav a[href="#${i}"]`)]);let sy=scrollY;
function frame(){
 const H=innerHeight,ds=scrollY-sy;sy=scrollY;
 for(const o of qs){const r=o.e.getBoundingClientRect();if(!near(r))continue;o.v+=(clamp((H-r.top)/(H+r.height))-o.v)*(RM?1:.12);o.e.style.setProperty('--q',o.v.toFixed(4))}
 for(const o of cortes){const r=o.e.parentNode.getBoundingClientRect();if(r.top>H||r.top<-400)continue;o.v+=(clamp((H-r.top)/(H*.6))-o.v)*(RM?1:.14);o.e.style.setProperty('--k',o.v.toFixed(3))}
 if(near(cb.getBoundingClientRect(),0)){if(!RM){if(cd===null){ry+=vy+.35;vy*=.965}ry+=ds*.22}drawCoin()}
 {const l=$('#catalogo').hidden?{top:1e6,bottom:0}:$('#list').getBoundingClientRect();$('#fab').classList.toggle('off',scrollY<H*.6||(l.top<H*.9&&l.bottom>H*.85)||(a=>a.top<H*.9&&a.bottom>H*.85)($('#atendimento').getBoundingClientRect()))}
 let cur=null;for(const[s,a]of secs){const r=s.getBoundingClientRect();if(r.top<H*.45&&r.bottom>H*.45)cur=a}for(const[,a]of secs)a.toggleAttribute('aria-current',a===cur);
 requestAnimationFrame(frame);
}
$('#grpWa').href=waLink('Olá! Quero entrar no grupo de ofertas da Monarcar.');
renderShop();renderCart();requestAnimationFrame(frame);

}
