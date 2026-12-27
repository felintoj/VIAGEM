(()=>{'use strict';
const $=s=>document.querySelector(s),VER='1';
const WD=['dom','seg','ter','qua','qui','sex','sáb'],WL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const clone=o=>JSON.parse(JSON.stringify(o));
function el(t,p,...c){const e=document.createElement(t);for(const k in p||{}){const v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k in e&&k!=='list'&&k!=='type')e[k]=v;else e.setAttribute(k,v===true?'':v)}e.append(...c.flat(3).filter(x=>x!=null&&x!==false&&x!==''));return e}
const P={r:'M8 3 4 21M16 3l4 18M12 4v3M12 10.5v3M12 17v3',f:'M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16M3.5 21h12M8 7h3v4H8zM14 11h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8.5L18 5.5',c:'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7h-2.5V7.5C14.500 5 15.700 3 17 3z',a:'M3 19 9.500 6l4.200 8L16 10.500 21 19zM7.800 10l1.700 1.500L11.200 10',p:'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 2.900-6 6.500-6s6.500 2 6.500 6M16 4.500a3.300 3.300 0 0 1 0 6.200M18 14.400c2.200.8 3.500 2.600 3.500 5.600',h:'M3 20V6M3 17h18v3M21 17v-3.500a3 3 0 0 0-3-3h-7V17M7 13a1.700 1.700 0 1 0 0-3.400A1.700 1.700 0 0 0 7 13z',
ok:'M5 12.500l4.500 4.500L19 7.500',nav:'M12 2 4 21l8-4 8 4z',l:'M15 5l-7 7 7 7',g:'M9 5l7 7-7 7',pl:'M12 5v14M5 12h14',road:'M6 21a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM18 8a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8.500 18.500H15a3.500 3.500 0 0 0 0-7H9a3 3 0 0 1 0-6h6.500',bag:'M6 9.500A5 5 0 0 1 11 4.500h2a5 5 0 0 1 5 5V20H6zM9.500 4.500V3h5v1.500M6 14h12M12 14v2.500M9.500 9h5',cal:'M4 6h16v14H4zM4 10.500h16M8.500 3v4M15.500 3v4',al:'M12 3 2.500 20h19zM12 10v4.500M12 17.300v.1',sun:'M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M19 5l-1.400 1.400M6.400 17.600 5 19',clk:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5.500l3.500 2',tel:'M6 3h3.500l1.800 5L9 9.800a12 12 0 0 0 5.200 5.200l1.800-2.300 5 1.800V18a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',ed:'M4 20h4L19.500 8.500l-4-4L4 16zM13.500 6.500l4 4',sh:'M12 15V3M8 6.500 12 3l4 3.500M5 11v9h14v-9',ch:'M4 20l1.300-4A8 8 0 1 1 8.300 19z'};
function ic(n){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','i');s.setAttribute('aria-hidden','true');const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',P[n]||P.r);s.append(p);return s}
const LS={g(k){try{return JSON.parse(localStorage.getItem('viagem.'+k))}catch(e){return null}},s(k,v){try{localStorage.setItem('viagem.'+k,JSON.stringify(v));return true}catch(e){return false}}};
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date()),mins=h=>{const[a,b]=String(h).split(':').map(Number);return a*60+b},hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return'x'+h.toString(36)};
const dn=d=>pd(d.date).getDate()+'/'+(pd(d.date).getMonth()+1),wd=d=>WD[pd(d.date).getDay()];
const dur=m=>{m=Math.abs(m);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')};
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
/* ---------- cifra: o roteiro só abre com o código ---------- */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const norm=k=>String(k).toLowerCase().replace(/[^a-z0-9]/g,'');
async function key(code){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(norm(code)),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('viagem-v1'),iterations:200000},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function pipe(u,S){return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer())}
async function seal(o){const iv=crypto.getRandomValues(new Uint8Array(12)),z=await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('deflate-raw'));
  const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},K,z)),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return b64(r)}
async function unseal(s,k){const r=ub64(s),z=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:r.subarray(0,12)},k||K,r.subarray(12)));
  return JSON.parse(new TextDecoder().decode(await pipe(z,new DecompressionStream('deflate-raw'))))}
/* ---------- dados: plano original + registro de mudanças com hora ---------- */
let K=null,seed=null,log=LS.g('log')||{},view=null,tab='agora',sel=null,flip=false;
/* log["stops/id|campo"]=[ts,valor]; "|*"=documento inteiro; "|-"=excluído. Vale sempre a mudança mais recente. */
let clock=0;const now=()=>clock=Math.max(Date.now(),clock+1);
function build(){const v={days:{},stops:{}};for(const c of['days','stops'])for(const{id,...r}of seed[c])v[c][id]=clone(r);
  for(const[k,e]of Object.entries(log).sort((a,b)=>a[1][0]-b[1][0])){const i=k.indexOf('|'),[c,id]=k.slice(0,i).split('/'),f=k.slice(i+1);if(!v[c])continue;
    if(f==='*')v[c][id]=clone(e[1]);else if(f==='-')delete v[c][id];else if(v[c][id]){if(f.startsWith('tk.'))(v[c][id].tk=v[c][id].tk||{})[f.slice(3)]=e[1];else v[c][id][f]=clone(e[1])}}
  v.D=Object.entries(v.days).map(([id,d])=>({...d,id})).sort((a,b)=>String(a.date).localeCompare(b.date));
  v.S=Object.entries(v.stops).map(([id,d])=>({...d,id})).sort((a,b)=>String(a.h).localeCompare(b.h)||a.id.localeCompare(b.id));view=v}
function commit(ops,msg,inv){const t=now();for(const o of ops){if(o.op==='set')log[o.path+'|*']=[t,o.data];else if(o.op==='delete')log[o.path+'|-']=[t,1];else for(const k in o.data){if(k==='tk')for(const x in o.data.tk)log[o.path+'|tk.'+x]=[t,o.data.tk[x]];else log[o.path+'|'+k]=[t,o.data[k]]}}
  if(!LS.s('log',log))msg='O aparelho está sem espaço: a mudança não foi salva.';build();render();if(msg)toast(msg,inv)}
const upd=(p,d)=>({op:'update',path:p,data:d});
/* ---------- mapas ---------- */
const isMap=u=>/^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps|(www\.)?google\.(com|com\.br)\/maps|maps\.google\.(com|com\.br)\/)/i.test(u||'');
function nav(s){if(isMap(s.q))return s.q;const p=new URLSearchParams({api:'1',destination:s.q,travelmode:s.m||'driving',dir_action:'navigate'});if(s.pid)p.set('destination_place_id',s.pid);return'https://www.google.com/maps/dir/?'+p}
function dayRoute(d,ss){const a=ss.filter(s=>!s.done&&s.q&&!isMap(s.q)&&(s.m||'driving')==='driving').filter((s,i,x)=>!i||x[i-1].q!==s.q);
  if(a.length<2)return null;let way=a.slice(0,-1),dest=a[a.length-1];
  if(way.length>3){if(d.km>=400)way=[way[0],way[Math.floor(way.length/2)],way[way.length-1]];else{dest=way[3];way=way.slice(0,3)}}
  const p=new URLSearchParams({api:'1',destination:dest.q,travelmode:'driving',dir_action:'navigate',waypoints:way.map(s=>s.ll||s.q).join('|')});if(dest.pid)p.set('destination_place_id',dest.pid);
  return{u:'https://www.google.com/maps/dir/?'+p,way,dest}}
const link=(u,c,...k)=>el('a',{href:u,target:'_blank',rel:'noopener',class:c},...k);
/* ---------- previsão ao vivo (Open-Meteo) ---------- */
let wx=LS.g('wx')||{};const wxBusy={};
function forecast(d){if(!d.ll)return null;const w=wx[d.ll],i=w&&w.d?w.d.time.indexOf(d.date):-1;
  if((!w||Date.now()-w.at>7.2e6)&&!wxBusy[d.ll]&&navigator.onLine!==false){wxBusy[d.ll]=1;const[a,b]=d.ll.split(',');
    fetch('https://api.open-meteo.com/v1/forecast?latitude='+a+'&longitude='+b+'&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=America%2FSao_Paulo&forecast_days=16').then(r=>r.ok?r.json():Promise.reject()).then(j=>{if(j&&j.daily&&Array.isArray(j.daily.time)){wx[d.ll]={at:Date.now(),d:j.daily};LS.s('wx',wx);delete wxBusy[d.ll];render()}}).catch(()=>setTimeout(()=>delete wxBusy[d.ll],60000))}
  if(i<0)return null;const g=k=>{const v=w.d[k]&&w.d[k][i];return typeof v==='number'?Math.round(v):null};
  return{max:g('temperature_2m_max'),min:g('temperature_2m_min'),rain:g('precipitation_probability_max'),uv:g('uv_index_max'),at:w.at}}
const uvT=u=>u>=11?'extremo':u>=8?'muito alto':u>=6?'alto':u>=3?'moderado':'baixo';
/* ---------- telas ---------- */
const TABS={agora:['nav','Agora'],roteiro:['road','Roteiro'],preparar:['bag','Preparar'],viagem:['cal','Viagem']};
function pick(){const t=today(),D=view.D;return(D.find(d=>d.date===t)||D.find(d=>d.date>t)||D[D.length-1]).id}
const stopsOf=id=>view.S.filter(s=>s.d===id);
function nextOf(ss){let last=-1;ss.forEach((s,i)=>{if(s.done)last=i});const r=ss.slice(last+1).filter(s=>!s.done);return r.find(s=>s.q)||r[0]||null}
const plain=l=>/^(Cuidados|Não levar)$/.test(l.t);
function ticks(d){let a=0,n=0;for(const l of d.lists||[])if(!plain(l))for(const x of l.i){n++;if((d.tk||{})[hash(l.t+x)])a++}return[a,n]}
function goTab(t){if(t===tab)return scrollTo({top:0,behavior:'smooth'});tab=t;if(t==='agora')sel=pick();try{history[location.hash&&location.hash!=='#agora'||t==='agora'?'replaceState':'pushState'](null,'','#'+t)}catch(e){}render();scrollTo(0,0)}
function goDay(id,t){sel=id;if(t&&t!==tab)return goTab(t);render();scrollTo(0,0)}
function render(){if(!view)return;if(!sel||!view.days[sel])sel=pick();
  $('nav').replaceChildren(...Object.entries(TABS).map(([k,[i,t]])=>el('a',{href:'#'+k,'aria-current':k===tab?'page':null,onclick:e=>{e.preventDefault();goTab(k)}},el('span',{},ic(i)),t)));
  const f=document.activeElement&&document.activeElement.id,m=$('#main');m.replaceChildren(...({agora:vNow,roteiro:vRoute,preparar:vPrep,viagem:vTrip})[tab]());
  if(f){const e=document.getElementById(f);if(e&&m.contains(e))e.focus({preventScroll:true})}
  const sg=$('.sign');$('meta[name=theme-color]').content=sg?getComputedStyle(sg).backgroundColor:'#00693e'}
function vNow(){const id=pick(),d=view.D.find(x=>x.id===id),ss=stopsOf(id),nx=nextOf(ss),t=today(),is=d.date===t,n=new Date(),m=n.getHours()*60+n.getMinutes(),dt=pd(d.date),dock=el('div',{class:'dock'});
  let sg;const top=el('div',{class:'top'},el('span',{},WL[dt.getDay()]+', '+dt.getDate()+' de '+MES[dt.getMonth()]),d.km?el('span',{},d.km.toLocaleString('pt-BR')+' km'):null);
  const sign=(k,...c)=>el('section',{class:'sign s-'+k+(flip?' flip':'')},el('div',{},top,...c));
  const [a,b]=ticks(d),left=b-a,w=forecast(d);
  if(nx){const i=ss.indexOf(nx),bf=ss.slice(0,i).filter(s=>!s.done),af=ss.slice(i+1).filter(s=>!s.done).slice(0,2),df=mins(nx.h)-m,late=is?m-mins((bf[0]||nx).h):0;
    sg=sign(nx.k,el('div',{class:'hero'},el('p',{class:'when'},ic(nx.k),el('span',{},nx.h+(is?(df>0?', em '+dur(df):df<0?', há '+dur(df):', agora'):''))),el('h1',{},nx.t),el('p',{class:'n'},bf.length?bf.map(s=>s.h+' '+s.t).join('. ')+'.':nx.n)),
      af.length?el('ul',{class:'then','aria-label':'Depois'},af.map(s=>el('li',{},el('span',{},s.t),el('time',{},s.h)))):null);
    if(is&&late>=15&&late<600)dock.append(el('button',{type:'button',class:'msg w',onclick:()=>shift(ss,late)},ic('clk'),el('span',{},el('b',{},'Passou '+dur(late)+' do horário. '),'Refazer os próximos'),ic('g')));
    else if(d.warn)dock.append(el('p',{class:'msg w'},ic('al'),el('span',{},d.warn)));
    if(left&&!ss.some(s=>s.done))dock.append(el('button',{type:'button',class:'msg',onclick:()=>goDay(id,'preparar')},ic('bag'),el('span',{},left===1?'Falta 1 item para preparar':'Faltam '+left+' itens para preparar'),ic('g')));
    else if(w&&w.rain!=null)dock.append(el('button',{type:'button',class:'msg',onclick:()=>goDay(id,'preparar')},ic('sun'),el('span',{},'Até '+w.max+' °C, chuva '+w.rain+'%'+(w.uv!=null?', UV '+uvT(w.uv):'')),ic('g')));
    if(nx.q)dock.append(link(nav(nx),'go',ic('nav'),'Navegar'));
    const r=dayRoute(d,ss),ar=el('button',{type:'button',class:nx.q?'bt':'go',onclick:()=>arrive(ss,nx)},nx.q?ic('ok'):null,nx.q?'Cheguei':'Feito');
    dock.append(r?el('div',{class:'two'},ar,el('button',{type:'button',class:'bt',onclick:()=>routeSheet(r)},ic('road'),'Rota do dia')):ar)}
  else{const nd=view.D[view.D.indexOf(d)+1],f=nd&&stopsOf(nd.id)[0];
    if(ss.length){sg=sign('r',el('div',{class:'hero'},el('h1',{},nd?'Dia concluído':'Viagem concluída'),d.sleep?el('p',{class:'n'},'Dormir: '+d.sleep):null),f?el('ul',{class:'then'},el('li',{},el('span',{},'Amanhã: '+f.t),el('time',{},f.h))):null);
      if(nd)dock.append(el('button',{type:'button',class:'go',onclick:()=>goDay(nd.id,'preparar')},'Preparar amanhã'))}
    else{sg=sign('r',el('div',{class:'hero'},el('h1',{},left?(left===1?'Falta 1 item':'Faltam '+left+' itens'):'Tudo pronto'),el('p',{class:'n'},d.s)),f?el('ul',{class:'then'},el('li',{},el('span',{},WL[pd(nd.date).getDay()]+': '+f.t),el('time',{},f.h))):null);
      dock.append(...[inst()].filter(Boolean),el('button',{type:'button',class:'go',onclick:()=>goDay(id,'preparar')},left?'Abrir as listas':'Rever as listas'))}}
  flip=false;return[el('div',{class:'now'},sg,dock)]}
function dayHead(d){const i=view.D.findIndex(x=>x.id===d.id),b=(o,n,l)=>el('button',{type:'button','aria-label':l,disabled:!view.D[i+o],onclick:()=>goDay(view.D[i+o].id)},ic(n));
  return el('header',{class:'dayh'},b(-1,'l','Dia anterior'),el('button',{type:'button',class:'m','aria-label':'Escolher outro dia',onclick:()=>goTab('viagem')},el('span',{},WL[pd(d.date).getDay()]+', '+dn(d)+(d.date===today()?', hoje':'')),el('b',{},d.t)),b(1,'g','Próximo dia'))}
function vRoute(){const d=view.D.find(x=>x.id===sel),ss=stopsOf(sel),nx=nextOf(ss),o=[];
  o.push(el('p',{class:'sum'},d.s+'.',d.km?' '+d.km.toLocaleString('pt-BR')+' km.':'',d.sleep?[' Dormir: ',el('b',{},d.sleep),'.']:''));
  if(ss.length)o.push(el('ul',{class:'tl'},ss.map(s=>el('li',{class:'k-'+s.k+(s.done?' done':'')+(nx&&nx.id===s.id?' nx':'')},
    el('button',{type:'button',class:'nd',id:'n-'+s.id,role:'checkbox','aria-checked':String(!!s.done),'aria-label':'Feito: '+s.t,onclick:()=>{buzz();commit([upd('stops/'+s.id,{done:!s.done})])}},el('span',{},ic(s.done?'ok':s.k))),
    el('button',{type:'button',class:'tx',onclick:()=>stopSheet(s)},el('time',{},s.h),el('b',{},s.t),s.n?el('small',{},s.n):null),
    s.q?Object.assign(link(nav(s),'nv',el('span',{},ic('nav'))),{ariaLabel:'Navegar até '+s.t}):el('span',{class:'nv'})))));
  else o.push(el('p',{class:'box note'},d.id==='d27'?'Nada na estrada hoje. As listas estão em Preparar.':'Nenhuma parada neste dia.'));
  o.push(el('div',{class:'two'},el('button',{type:'button',class:'bt',onclick:()=>editStop(null)},ic('pl'),'Parada'),el('button',{type:'button',class:'bt',onclick:()=>dayMenu(d,ss)},ic('ed'),'Ajustar dia')));
  if(d.alt&&d.alt.length)o.push(el('section',{class:'box'},el('h2',{},d.altw||'Plano B'),d.alt.map(a=>link(nav({q:a.q,pid:a.pid}),'r',el('span',{},a.t),ic('nav')))));
  if(d.tel&&d.tel.length)o.push(el('section',{class:'box'},el('h2',{},'Telefones'),d.tel.map(tel)));
  if(d.links&&d.links.length)o.push(el('section',{class:'box'},el('h2',{},'Reservas e ingressos'),d.links.filter(l=>/^https:\/\//.test(l.u)).map(l=>link(l.u,'r',l.t,ic('g')))));
  if(d.vid&&d.vid.length)o.push(el('section',{class:'box'},el('h2',{},'Vídeos'),d.vid.filter(l=>/^https:\/\/www\.youtube\.com\//.test(l.u)).map(l=>link(l.u,'r',el('span',{},l.t,el('small',{},l.n+', no YouTube')),ic('g')))));
  o.push(el('section',{class:'box'},el('div',{class:'bh'},el('h2',{},'Anotações'),el('button',{type:'button',onclick:()=>editNote(d)},d.note?'Editar':'Escrever')),el('p',{class:'note'+(d.note?'':' mut')},d.note||'Códigos de reserva, vaga do carro, gastos.')));
  return[dayHead(d),el('div',{class:'pad'},o)]}
function tel(p){const n=p.n.replace(/\D/g,''),c=n.length>=10;return el('div',{class:'r'},el('span',{},p.t,el('small',{},p.n)),el('span',{class:'q'},n.length===11?Object.assign(link('https://wa.me/55'+n,'sq',ic('ch')),{ariaLabel:'WhatsApp de '+p.t}):null,el('a',{href:'tel:'+(c?'+55':'')+n,class:'sq','aria-label':'Ligar para '+p.t},ic('tel'))))}
function vPrep(){const d=view.D.find(x=>x.id===sel),w=forecast(d),o=[],tk=d.tk||{};
  o.push(el('section',{class:'box'},el('h2',{},'Tempo em '+(d.city||'').replace(/ (MG|GO|SP|DF|RJ)$/,'')),w&&w.max!=null?el('div',{class:'wx'},el('p',{},el('b',{},w.max+'°'),el('span',{},'máxima, mínima '+w.min+'°')),el('p',{},el('b',{},(w.rain??'?')+'%'),el('span',{},'chance de chuva')),el('p',{},el('b',{},w.uv??'?'),el('span',{},'índice UV, '+(w.uv!=null?uvT(w.uv):'sem dado')))):el('p',{class:'note'},d.wx?d.wx+'.':'Sem previsão ainda. Ela aparece quando houver sinal.'),
    w&&w.uv>=8?el('p',{class:'note'},'Sol forte: reapliquem o protetor a cada 2 h e procurem sombra ao meio-dia.'):null,w?el('p',{class:'sum',style:'padding:0 0 8px'},'Atualizado às ',hm(new Date(w.at).getHours()*60+new Date(w.at).getMinutes()),' por ',link('https://open-meteo.com/','','Open-Meteo.com')):null));
  (d.lists||[]).forEach((l,i)=>{if(plain(l))return o.push(el('section',{class:'box care'},el('div',{class:'bh'},el('h2',{},l.t),el('button',{type:'button',style:'color:inherit','aria-label':'Editar '+l.t,onclick:()=>editList(d,i)},ic('ed'))),el('ul',{},l.i.map(x=>el('li',{},x)))));
    const n=l.i.filter(x=>tk[hash(l.t+x)]).length,p=el('i');p.style.width=(l.i.length?n/l.i.length*100:0)+'%';
    o.push(el('section',{class:'box'},el('div',{class:'bh'},el('h2',{},l.t),el('div',{class:'bh'},el('span',{},n===l.i.length?'pronto':n+' de '+l.i.length),el('button',{type:'button','aria-label':'Editar '+l.t,onclick:()=>editList(d,i)},ic('ed')))),el('div',{class:'bar'},p),
      el('ul',{},l.i.map(x=>{const k=hash(l.t+x);return el('li',{},el('label',{class:'ck'},el('input',{type:'checkbox',id:'t-'+k,checked:!!tk[k],onchange:e=>{buzz();commit([upd('days/'+d.id,{tk:{[k]:e.target.checked}})])}}),el('span',{},x)))}))))});
  return[dayHead(d),el('div',{class:'pad'},o)]}
let prompt=null;const standalone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
function inst(){return prompt&&!standalone()?el('button',{type:'button',class:'msg',onclick:async()=>{const p=prompt;prompt=null;p.prompt();try{await p.userChoice}catch(e){}render()}},ic('pl'),el('span',{},el('b',{},'Instalar no celular. '),'Abre sem internet'),ic('g')):null}
function vTrip(){const t=today(),o=[],D=view.D,km=D.reduce((a,d)=>a+(+d.km||0),0),pk=D.filter(d=>d.date<t).reduce((a,d)=>a+(+d.km||0),0);
  const i=inst();if(i)o.push(i);
  let g=null,ul;for(const d of D){if(d.g!==g){g=d.g;ul=el('ul',{class:'days'});o.push(el('section',{class:'box'},el('h2',{},g||'Dias'),ul))}
    const ss=stopsOf(d.id),n=ss.filter(s=>s.done).length;ul.append(el('li',{class:d.date===t?'t':d.date<t?'p':''},el('button',{type:'button',onclick:()=>goDay(d.id,ss.length?'roteiro':'preparar')},el('span',{class:'n'},el('b',{},String(pd(d.date).getDate())),d.date===t?'hoje':wd(d)),el('span',{},el('strong',{},d.t),el('small',{},[d.km?d.km.toLocaleString('pt-BR')+' km':'',ss.length?n+' de '+ss.length+' paradas':''].filter(Boolean).join(', ')||d.s)),ic('g'))))}
  const s=LS.g('sent');o.push(el('section',{class:'box'},el('h2',{},'Dois celulares'),el('p',{class:'note'},'As mudanças ficam neste aparelho. Enviem um link no WhatsApp para o outro celular receber.',s?' Último envio: '+new Date(s).toLocaleString('pt-BR',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})+'.':''),el('div',{style:'padding-bottom:10px'},el('button',{type:'button',class:'bt pri',onclick:share},ic('sh'),'Enviar mudanças'))));
  if(seed.mat)o.push(el('section',{class:'box'},el('h2',{},'Materiais'),matRows()));
  o.push(el('section',{class:'box'},el('h2',{},'Emergência'),[{t:'SAMU, emergência médica',n:'192'},{t:'Bombeiros',n:'193'},{t:'Polícia Rodoviária Federal',n:'191'}].map(tel)));
  return[el('header',{class:'hd'},el('h1',{},seed.name||'Viagem'),el('p',{},pk.toLocaleString('pt-BR')+' de '+km.toLocaleString('pt-BR')+' km')),el('div',{class:'pad'},o)]}
/* ---------- folhas ---------- */
let tt;function toast(m,inv){const t=$('#toast'),b=t.querySelector('button');t.firstElementChild.textContent=m;b.hidden=!inv;b.onclick=()=>{t.hidden=true;commit(inv)};t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,inv?9000:5000)}
const dlg=$('#dlg'),grab=()=>el('button',{type:'button',class:'grab','aria-label':'Fechar',onclick:()=>dlg.close()});
function sheet(...c){dlg.replaceChildren(grab(),...c.flat(3).filter(Boolean));if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientY<r.top)dlg.close()}});
{let y=0,on=false;dlg.addEventListener('touchstart',e=>{y=e.touches[0].clientY;on=dlg.scrollTop<=0&&!e.target.closest('textarea,select')},{passive:true});dlg.addEventListener('touchend',e=>{if(on&&e.changedTouches[0].clientY-y>110)dlg.close()},{passive:true})}
const H=(t,s)=>[el('h2',{id:'dt'},t),s?el('p',{class:'sub'},s):null];
const B=(c,i,t,f)=>el('button',{type:'button',class:'bt '+c,onclick:f},i?ic(i):null,t);
function form(title,body,save,lab,extra){const er=el('p',{class:'err',role:'alert',hidden:true});
  sheet(el('form',{onsubmit:e=>{e.preventDefault();const m=save();if(m){er.textContent=m;er.hidden=false;er.scrollIntoView({block:'nearest'})}else dlg.close()}},H(title),body,er,el('div',{class:'stk'},el('button',{type:'submit',class:'bt pri'},lab||'Salvar'),extra)))}
const fld=(l,i,h)=>el('label',{class:'f'},el('span',{},l),i,h?el('small',{},h):null);
const opts=(a,v)=>a.map(([x,t])=>el('option',{value:x,selected:String(x)===String(v)},t));
function arrive(ss,nx){buzz();const i=ss.findIndex(s=>s.id===nx.id),a=ss.slice(0,i+1).filter(s=>!s.done);flip=true;commit(a.map(s=>upd('stops/'+s.id,{done:true})),'Chegaram: '+nx.t,a.map(s=>upd('stops/'+s.id,{done:false})))}
function routeSheet(r){sheet(H('Rota do dia','O Google Maps abre com estas paradas, nesta ordem.'),el('ul',{class:'then',style:'border:0;margin-top:8px'},[...r.way,r.dest].map(s=>el('li',{},el('span',{},s.t),el('time',{},s.h)))),el('div',{class:'stk'},link(r.u,'go',ic('nav'),'Navegar')))}
function stopSheet(s){const d=view.days[s.d];sheet(H(s.t,s.h+(s.n?'. '+s.n:'')),el('div',{class:'stk'},s.q?link(nav(s),'go',ic('nav'),'Navegar'):null,el('div',{class:'two'},B('','ok',s.done?'Desmarcar':'Feito',()=>{dlg.close();buzz();commit([upd('stops/'+s.id,{done:!s.done})])}),B('','ed','Editar',()=>editStop(s))),
  B('del',null,'Excluir parada',()=>{const{id,...r}=s;dlg.close();commit([{op:'delete',path:'stops/'+id}],'Parada excluída',[{op:'set',path:'stops/'+id,data:r}])})))}
function dayMenu(d,ss){sheet(H('Ajustar '+dn(d),d.t),el('div',{class:'stk'},ss.some(s=>!s.done)?B('','clk','Atrasar ou adiantar',()=>shift(ss)):null,d.mv?B('','cal','Trocar com outro dia',()=>swap(d)):null,B('','h','Título e hospedagem',()=>editDay(d)),B('','pl','Adicionar parada',()=>editStop(null))))}
const KN={r:'Estrada',f:'Parada',c:'Refeição',a:'Passeio',p:'Compromisso',h:'Hospedagem'};
const dOpt=v=>opts(view.D.map(d=>[d.id,dn(d)+' '+wd(d)+', '+d.t]),v);
function editStop(s){const n=!s,o=s||{d:sel,h:'',k:'a',t:'',n:'',q:'',pid:'',ll:'',m:'driving',done:false};
  const h=el('input',{type:'time',id:'e-h',value:o.h,required:true}),t=el('input',{id:'e-t',value:o.t,required:true,maxLength:80,enterKeyHint:'next'}),q=el('input',{id:'e-q',value:o.q||'',maxLength:600,autocomplete:'off'}),no=el('textarea',{id:'e-n',value:o.n||'',maxLength:600}),d=el('select',{id:'e-d'},dOpt(o.d)),k=el('select',{id:'e-k'},opts(Object.entries(KN),o.k)),m=el('select',{id:'e-m'},opts([['driving','De carro'],['walking','A pé'],['transit','Transporte público']],o.m||'driving'));
  form(n?'Nova parada':'Editar parada',[fld('Nome',t),el('div',{class:'two'},fld('Hora',h),fld('Tipo',k)),fld('Destino no Google Maps',q,'Nome do lugar, endereço ou link do Maps. Vazio: sem botão de navegar.'),fld('Observação',no),fld('Dia',d),fld('Como ir',m)],()=>{
    if(!h.value||!t.value.trim())return'Preencham o nome e a hora.';const qv=q.value.trim();if(/^https?:/i.test(qv)&&!isMap(qv))return'O link precisa ser do Google Maps.';
    const v={d:d.value,h:h.value,k:k.value,t:t.value.trim(),n:no.value.trim(),q:qv,m:m.value};if(qv!==(o.q||'')){v.pid='';v.ll=''}
    if(n){const id='n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);commit([{op:'set',path:'stops/'+id,data:{pid:'',ll:'',done:false,...v}}],'Parada adicionada',[{op:'delete',path:'stops/'+id}])}
    else{const c={},old={};for(const x in v)if(v[x]!==(o[x]??'')){c[x]=v[x];old[x]=o[x]??''}if(Object.keys(c).length)commit([upd('stops/'+o.id,c)],'Parada atualizada',[upd('stops/'+o.id,old)])}},n?'Adicionar':'Salvar')}
function shift(ss,pre){const w=ss.filter(s=>!s.done),r=pre?Math.min(Math.max(15,Math.round(pre/15)*15),600):15,L=[[15,'Atrasar 15 min'],[30,'Atrasar 30 min'],[60,'Atrasar 1 h'],[120,'Atrasar 2 h'],[-15,'Adiantar 15 min'],[-30,'Adiantar 30 min'],[-60,'Adiantar 1 h']];
  if(!L.some(x=>x[0]===r))L.unshift([r,'Atrasar '+dur(r)]);const v=el('select',{id:'e-v'},opts(L,r)),fr=el('select',{id:'e-f'},opts(w.map(s=>[s.id,s.h+' '+s.t]),w[0].id));
  form('Atrasar ou adiantar',[fld('Quanto',v),fld('A partir de',fr,'Muda esta parada e todas as seguintes. O horário de entrada dos atrativos não muda: confiram.')],()=>{
    const a=w.slice(w.findIndex(s=>s.id===fr.value)),z=a.map(s=>mins(s.h)+ +v.value);if(z.some(x=>x<0||x>1439))return'Uma parada passaria da meia-noite. Editem essa parada antes.';
    commit(a.map((s,i)=>upd('stops/'+s.id,{h:hm(z[i])})),'Horários atualizados',a.map(s=>upd('stops/'+s.id,{h:s.h})))},'Aplicar')}
function swap(d){const o=view.D.filter(x=>x.mv&&x.id!==d.id&&x.sleep===d.sleep);if(!o.length){dlg.close();return toast('Nenhum outro dia com a mesma hospedagem.')}
  const s=el('select',{id:'e-s'},opts(o.map(x=>[x.id,dn(x)+' '+wd(x)+', '+x.t]),o[0].id));
  form('Trocar com outro dia',[el('p',{class:'sub'},'O programa inteiro de '+dn(d)+' troca de data.'),fld('Trocar com',s,'Avisem guia, amigas e reservas.')],()=>{const x=o.find(y=>y.id===s.value),k=(a,b)=>upd('days/'+a.id,{date:b.date,wx:b.wx||''});commit([k(d,x),k(x,d)],'Dias trocados',[k(d,d),k(x,x)])},'Trocar')}
function editDay(d){const t=el('input',{id:'e-t',value:d.t,maxLength:60}),s=el('input',{id:'e-s',value:d.s||'',maxLength:90}),z=el('input',{id:'e-z',value:d.sleep||'',maxLength:80});
  form('Título e hospedagem',[fld('Título do dia',t),fld('Resumo',s),fld('Onde dormir',z)],()=>{if(!t.value.trim())return'Preencham o título.';commit([upd('days/'+d.id,{t:t.value.trim(),s:s.value.trim(),sleep:z.value.trim()})],'Dia atualizado',[upd('days/'+d.id,{t:d.t,s:d.s||'',sleep:d.sleep||''})])})}
function editList(d,i){const l=d.lists[i],a=el('textarea',{id:'e-l',value:l.i.join('\n'),rows:11});
  form(l.t,[fld('Um item por linha',a)],()=>{const c=clone(d.lists);c[i].i=[...new Set(a.value.split('\n').map(x=>x.trim()).filter(Boolean))];commit([upd('days/'+d.id,{lists:c})],'Lista atualizada',[upd('days/'+d.id,{lists:d.lists})])})}
function editNote(d){const a=el('textarea',{id:'e-a',value:d.note||'',rows:8,maxLength:4000});form('Anotações de '+dn(d),[fld('Texto',a,'Não guardem senhas nem número de cartão.')],()=>{commit([upd('days/'+d.id,{note:a.value.trim()})],'Anotação salva',[upd('days/'+d.id,{note:d.note||''})])})}
/* ---------- enviar e receber mudanças ---------- */
async function share(){const p={};for(const k in log)if(!/\|tk\./.test(k))p[k]=log[k];const n=Object.keys(p).length;if(!n)return toast('Nenhuma mudança no roteiro para enviar.');
  let u;try{u=location.href.split('#')[0]+'#m='+await seal(p)}catch(e){return toast('Não foi possível gerar o link neste navegador.')}
  const text='Mudanças no roteiro. Toque para receber no app:',done=()=>{LS.s('sent',Date.now());render()};
  if(navigator.share)try{await navigator.share({text,url:u});return done()}catch(e){if(e.name==='AbortError')return}
  sheet(H('Enviar mudanças'),el('div',{class:'stk'},link('https://wa.me/?text='+encodeURIComponent(text+' '+u),'bt pri','Abrir o WhatsApp'),B('',null,'Copiar link',async()=>{try{await navigator.clipboard.writeText(u);dlg.close();toast('Link copiado');done()}catch(e){toast('O navegador não deixou copiar.')}})))}
const okKey=k=>/^(days|stops)\/[a-z0-9-]{1,40}\|(\*|-|[a-z]{1,8})$/.test(k);
async function receive(s){let p;try{p=await unseal(s)}catch(e){return toast('Este link não abre com o código deste aparelho.')}
  const c=Object.entries(p).filter(([k,v])=>okKey(k)&&Array.isArray(v)&&typeof v[0]==='number'&&v[0]<Date.now()+864e5&&(!log[k]||log[k][0]<v[0]));
  if(!c.length)return toast('O roteiro já está atualizado.');
  const n=new Set(c.map(([k])=>k.split('|')[0])).size;
  sheet(H('Receber mudanças',n===1?'1 parada ou dia mudou no outro celular.':n+' paradas ou dias mudaram no outro celular.'),el('div',{class:'stk'},B('y',null,'Atualizar meu roteiro',()=>{for(const[k,v]of c){log[k]=v;clock=Math.max(clock,v[0])}LS.s('log',log);dlg.close();build();render();toast('Roteiro atualizado')}),B('',null,'Agora não',()=>dlg.close())))}
/* ---------- materiais guardados no aparelho, cifrados ---------- */
const VIEWS={guia:'Roteiro completo e reservas',imagens:'Infográficos e calendários',mapa:'Mapa 3D'};
const mem={},have={};let layer=null,urls=[],loading=false;
const store=async()=>{try{return await caches.open('viagem-mat')}catch(e){return null}},mu=f=>new URL(f.f+'?v='+f.v,location.href.split('#')[0]).href;
async function bytes(f){if(mem[f.f])return mem[f.f];const c=await store(),u=mu(f);let r=c&&await c.match(u);
  if(!r){r=await fetch(u);if(!r.ok)throw new Error('rede');if(c){const n=r.clone();try{await c.put(u,n)}catch(e){}for(const q of await c.keys())if(q.url!==u&&q.url.split('?')[0]===u.split('?')[0])c.delete(q)}else mem[f.f]=new Uint8Array(await r.clone().arrayBuffer())}
  have[f.f]=true;const b=new Uint8Array(await r.arrayBuffer());return b}
async function open_(k){const f=seed.files[k],b=await bytes(f),z=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},K,b.subarray(12)));return f.z?new TextDecoder().decode(await pipe(z,new DecompressionStream('deflate-raw'))):URL.createObjectURL(new Blob([z],{type:'image/webp'}))}
async function known(){const c=await store();if(!c||!seed.files)return;for(const k in seed.files)if(await c.match(mu(seed.files[k])))have[seed.files[k].f]=true;if(tab==='viagem'&&!layer&&!dlg.open)render()}
async function fetchAll(){if(loading||!seed.files)return;loading=true;const c=await store();
  for(const k in seed.files){const f=seed.files[k];if(have[f.f])continue;try{if(c&&await c.match(mu(f)))have[f.f]=true;else await bytes(f)}catch(e){break}if(tab==='viagem'&&!layer&&!dlg.open)render()}
  loading=false;if(tab==='viagem'&&!layer&&!dlg.open)render()}
function matRows(){const F=Object.values(seed.files||{}),n=F.filter(f=>have[f.f]).length,go=k=>el('button',{type:'button',class:'r',onclick:()=>{try{history.pushState(null,'','#'+k)}catch(e){}openView(k)}},VIEWS[k],ic('g'));
  return[el('p',{class:'sum',style:'padding:2px 0 4px'},n===F.length?'Guardados neste aparelho. Abrem sem internet.':'Baixando para uso sem internet: '+n+' de '+F.length+'.'),...Object.keys(VIEWS).map(go),...seed.mat.filter(l=>/^https:\/\//.test(l.u)).map(l=>link(l.u,'r',el('span',{},l.t,el('small',{},'Precisa de internet')),ic('g')))]}
function closeView(){if(!layer)return;layer.remove();layer=null;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];$('#app').inert=false;$('nav').inert=false;document.documentElement.style.overflow='';render()}
const back=()=>{const me=layer;if(location.hash.slice(1)in VIEWS&&history.length>1)history.back();else closeView();setTimeout(()=>{if(me&&layer===me){try{history.replaceState(null,'','#viagem')}catch(e){}tab='viagem';closeView()}},400)};
async function openView(k){if(layer)closeView();const body=el('div',{class:'vb'},el('p',{class:'vw'},'Abrindo…')),t=el('h1',{},VIEWS[k]),bk=el('button',{type:'button','aria-label':'Voltar',onclick:back},ic('l'));
  const me=layer=el('section',{class:'view','aria-label':VIEWS[k]},el('header',{},bk,t),body);document.body.append(me);$('#app').inert=true;$('nav').inert=true;document.documentElement.style.overflow='hidden';bk.focus({preventScroll:true});
  try{await({guia:vGuide,imagens:vImgs,mapa:vMap})[k](body,t,me)}catch(e){if(layer===me)body.replaceChildren(el('p',{class:'vw'},e&&(e.message==='rede'||e instanceof TypeError)?'Este material ainda não foi baixado. Conecte à internet uma vez e abra de novo.':'Não foi possível abrir este material.'))}}
let mat=null;const getMat=async()=>mat||(mat=JSON.parse(await open_('guia')));
async function vGuide(b,t,me){const m=await getMat();if(layer!==me)return;const a=el('article',{class:'guide'});a.innerHTML=m.guia;const gk=LS.g('guia')||{};
  a.querySelectorAll('input[type=checkbox]').forEach(x=>{const l=x.closest('label'),k=hash(l.textContent.trim());x.id='g-'+k;x.checked=!!gk[k];x.addEventListener('change',()=>{gk[k]=x.checked;LS.s('guia',gk);buzz()})});
  a.querySelectorAll('a[href]').forEach(x=>{x.target='_blank';x.rel='noopener'});b.replaceChildren(a)}
async function vImgs(b,t,me){const m=await getMat();if(layer!==me)return;
  const list=()=>{t.textContent=VIEWS.imagens;b.className='vb';b.replaceChildren(el('div',{class:'gal'},m.img.map(i=>el('button',{type:'button',onclick:()=>one(i)},el('img',{src:i.th,alt:''}),el('span',{},i.t)))))};
  const one=async i=>{me.sub=1;try{history.pushState(null,'','#imagens')}catch(e){}t.textContent=i.t;b.replaceChildren(el('p',{class:'vw'},'Abrindo…'));let u;try{u=await open_(i.k)}catch(e){return b.replaceChildren(el('p',{class:'vw'},'Esta imagem ainda não foi baixada. Conecte à internet uma vez e abra de novo.'))}
    if(layer!==me)return URL.revokeObjectURL(u);urls.push(u);zoomer(b,u,i.t)};list()}
function zoomer(b,u,alt){const im=el('img',{src:u,alt}),bx=el('div',{class:'zm',tabindex:'0'},im);let z=1;
  const set=(n,x,y)=>{n=Math.max(1,Math.min(5,n));const r=bx.getBoundingClientRect(),cx=x==null?r.width/2:x-r.left,cy=y==null?r.height/2:y-r.top,k=n/z,sx=(bx.scrollLeft+cx)*k-cx,sy=(bx.scrollTop+cy)*k-cy;z=n;im.style.width=z*100+'%';bx.scrollLeft=sx;bx.scrollTop=sy};
  let d0=0,z0=1,tap=0,mv=false;const D=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  bx.addEventListener('touchstart',e=>{mv=false;if(e.touches.length===2){d0=D(e);z0=z;mv=true}},{passive:true});
  bx.addEventListener('touchmove',e=>{mv=true;if(e.touches.length===2&&d0){e.preventDefault();set(z0*D(e)/d0,(e.touches[0].clientX+e.touches[1].clientX)/2,(e.touches[0].clientY+e.touches[1].clientY)/2)}},{passive:false});
  bx.addEventListener('touchend',e=>{if(e.touches.length<2)d0=0;if(mv)return;const n=Date.now(),c=e.changedTouches[0];if(n-tap<320){tap=0;set(z>1.2?1:2.5,c.clientX,c.clientY)}else tap=n});
  b.replaceChildren(bx,el('div',{class:'zb'},el('button',{type:'button','aria-label':'Diminuir',onclick:()=>set(z/1.5)},'−'),el('button',{type:'button','aria-label':'Aumentar',onclick:()=>set(z*1.5)},'+')))}
async function vMap(b,t,me){const h=await open_('mapa');if(layer!==me)return;const u=URL.createObjectURL(new Blob([h],{type:'text/html'}));urls.push(u);b.replaceChildren(el('iframe',{src:u,title:'Mapa 3D'}))}
/* ---------- início ---------- */
function route(){const h=location.hash.slice(1);if(VIEWS[h])return openView(h);closeView();const m=/^m=([\w-]+)$/.exec(h);if(m){try{history.replaceState(null,'','#'+tab)}catch(e){}receive(m[1]);return}if(TABS[h]&&h!==tab){tab=h;if(h==='agora')sel=pick();render();scrollTo(0,0)}else if(!h&&tab!=='agora'){tab='agora';render()}}
async function unlock(code){const k=await key(code),o=await unseal((await blob()),k);if(!o||!o.days)throw 0;K=k;seed=o;LS.s('code',norm(code));start()}
let raw=null;async function blob(){if(raw)return raw;const r=await fetch('dados.txt',{cache:'no-cache'});if(!r.ok)throw new Error('rede');return raw=(await r.text()).trim()}
function start(){for(const k in log)clock=Math.max(clock,log[k][0]);$('#lock').hidden=true;$('#app').hidden=false;$('nav').hidden=false;document.title=seed.name||'Viagem';build();const h=location.hash.slice(1);if(TABS[h])tab=h;render();if(/^m=/.test(h)||VIEWS[h])route();known().finally(()=>setTimeout(fetchAll,1500));
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
function ask(msg){$('#lock').hidden=false;const e=$('#lock .err');e.textContent=msg||'';e.hidden=!msg}
$('#lock form').addEventListener('submit',async e=>{e.preventDefault();const b=$('#lock .go');b.disabled=true;try{await unlock($('#k').value)}catch(x){ask(x&&x.message==='rede'||x instanceof TypeError?'Sem conexão. Conecte e tente de novo.':'Código incorreto. Confira e tente de novo.')}b.disabled=false});
addEventListener('online',()=>{if(view)setTimeout(fetchAll,3000)});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;if(view)render()});addEventListener('appinstalled',()=>{prompt=null;if(view)render()});
addEventListener('hashchange',()=>{const k=/^#k=([\w-]+)$/.exec(location.hash);if(k&&!seed)return boot();if(view)route()});addEventListener('popstate',()=>{if(view)route()});
let min=-1;setInterval(()=>{const m=new Date().getMinutes();if(view&&tab==='agora'&&m!==min&&!dlg.open){min=m;render()}},5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view&&!dlg.open)render()});
{let x=0,y=0,on=false;const m=$('#main');m.addEventListener('touchstart',e=>{const t=e.touches[0];x=t.clientX;y=t.clientY;on=e.touches.length===1&&x>30&&x<innerWidth-30&&/^(roteiro|preparar)$/.test(tab)},{passive:true});
 m.addEventListener('touchend',e=>{if(!on||!view)return;const t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;if(Math.abs(dx)>80&&Math.abs(dx)>2.2*Math.abs(dy)){const d=view.D[view.D.findIndex(q=>q.id===sel)+(dx<0?1:-1)];if(d)goDay(d.id)}},{passive:true})}
async function boot(){const k=/^#k=([\w-]+)$/.exec(location.hash);if(k)try{history.replaceState(null,'',location.pathname)}catch(e){}
  const c=k?k[1]:LS.g('code');if(!c)return ask();try{await unlock(c)}catch(e){ask(e&&(e.message==='rede'||e instanceof TypeError)?'Sem conexão. Conecte uma vez para baixar o roteiro.':'Código incorreto. Confira e tente de novo.')}}
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
})();
