{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=n=>(+n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MS=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const CAT_OUT=['Alimentação','Mercado','Transporte','Moradia','Contas','Saúde','Educação','Lazer','Compras','Assinaturas','Vestuário','Pets','Viagem','Impostos e taxas','Outros'];
const CAT_IN=['Salário','Freelance','Rendimentos','Reembolso','Vendas','Presente','Outros'];
const PAYF='Pagamento de fatura';
/* money that only moves between your own pockets: never counted as income or spending */
const TRF='Transferência entre contas',INV='Investimentos';
const NEUT=[PAYF,TRF,INV];
const PAY_OUT=[['pix','Pix'],['debito','Débito'],['dinheiro','Dinheiro'],['boleto','Boleto'],['transf','Transferência']];
const PAY_IN=[['pix','Pix'],['transf','Transferência'],['dinheiro','Dinheiro'],['deposito','Depósito']];
const COL=['#6b7cff','#4fc1c6','#f7e463','#ff7356','#b48cff','#7fd88f','#ff9fc7','#f0a43a','#62a8ff','#c9cfe8','#a3e3e6','#c8b25a','#e88a6f','#8b95c9','#5fd3a5'];
const CARD_COL=['#c8a600','#cc1f1f','#7a2cbf','#0f6b4f','#1d4fd8','#e0571b','#333a56'];
const IC={food:'M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 0-3 2-3 5s1 4 3 4v9',cart:'M3 4h2l2.5 11h10L20 7H7M9 20h.01M17 20h.01',home:'M3 11l9-8 9 8v10H3zM9 21v-6h6v6',car:'M5 16v-5l2-5h10l2 5v5M3 16h18v3H3zM7 13h.01M17 13h.01',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',book:'M4 19V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',bag:'M5 7h14l1 14H4zM9 10V6a3 3 0 0 1 6 0v4',repeat:'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',shirt:'M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z',paw:'M12 13c-3 0-5 3.5-5 5.5 0 1.5 1.5 2 5 2s5-.5 5-2c0-2-2-5.5-5-5.5zM5 10.5h.01M19 10.5h.01M9 6h.01M15 6h.01',plane:'M10.5 13.5L3 11l18-8-8 18z',pct:'M19 5L5 19M7 7h.01M17 17h.01',dots:'M5 12h.01M12 12h.01M19 12h.01',brief:'M3 7h18v13H3zM8 7V4h8v3M3 13h18',laptop:'M4 5h16v11H4zM2 20h20',grow:'M3 17l6-6 4 4 8-8M15 7h6v6',undo:'M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',tag:'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01',gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C10 8 7 7 7 5.2 7 3 10.5 3.5 12 8zM12 8c2 0 5-1 5-2.8C17 3 13.5 3.5 12 8z',card:'M2 6h20v12H2zM2 10h20',down:'M12 5v14M19 12l-7 7-7-7',up:'M12 19V5M5 12l7-7 7 7',imp:'M12 15V3M7 8l5-5 5 5M4 15v5h16v-5',wallet:'M3 7h16v12H3zM3 7l12-3v3M15 13h.01',coin:'M12 2v20M17 6.5C16 5 14.3 4 12 4 9 4 7 5.5 7 7.8 7 13 17 10 17 15.6 17 18 15 20 12 20c-2.6 0-4.4-1.2-5.3-3',swap:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',bars:'M3 21h18M6 21V11M11 21V5M16 21v-7M21 21V9'};
const CAT_IC={'Alimentação':'food','Mercado':'cart','Transporte':'car','Moradia':'home','Contas':'bolt','Saúde':'heart','Educação':'book','Lazer':'star','Compras':'bag','Assinaturas':'repeat','Vestuário':'shirt','Pets':'paw','Viagem':'plane','Impostos e taxas':'pct','Outros':'dots','Salário':'brief','Freelance':'laptop','Rendimentos':'grow','Reembolso':'undo','Vendas':'tag','Presente':'gift','Pagamento de fatura':'card','Transferência entre contas':'swap','Investimentos':'bars'};
const ico=(k,sz=18,w=2.2)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]||k}"/></svg>`;
const catTile=(c,cls='',sz=18)=>`<span class="tile ${cls}" style="background:${catCol(c)}">${ico(CAT_IC[c]||'tag',sz,2.4)}</span>`;
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const ym=d=>d.slice(0,7);
const addM=(m,n)=>{let[y,mm]=m.split('-').map(Number);mm+=n;while(mm>12){mm-=12;y++}while(mm<1){mm+=12;y--}return y+'-'+pad(mm)};
const dim=(y,m)=>new Date(y,m,0).getDate();
const mk=(y,m,d)=>{while(m>12){m-=12;y++}while(m<1){m+=12;y--}return y+'-'+pad(m)+'-'+pad(Math.min(d,dim(y,m)))};
const dbr=d=>d?d.slice(8,10)+'/'+d.slice(5,7):'';
const mlab=m=>MES[+m.slice(5,7)-1]+' '+m.slice(0,4);
const mshort=m=>MS[+m.slice(5,7)-1]+'/'+m.slice(2,4);
const days=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const norm0=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[0-9*#\/\\.\-_,:;()]+/g,' ').replace(/\s+/g,' ').trim();
const norm=s=>norm0(s).slice(0,40);
/* money text -> number. Accepts "3.500", "3.500,00", "3500,5", "1234.56", "1,234.56", "R$ 1.234" */
const parseNum=v=>{if(typeof v==='number')return v;let s=String(v||'').replace(/[R$\s]/g,'');let neg=/^-|-$|^\(.*\)$/.test(s);s=s.replace(/[-()]/g,'');
 const c=s.lastIndexOf(','),d=s.lastIndexOf('.');
 if(c>=0&&d>=0)s=c>d?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');
 else if(c>=0)s=(s.match(/,/g).length>1)?s.replace(/,/g,''):s.replace(',','.');
 else if(/^[1-9]\d{0,2}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 const n=parseFloat(s);return isNaN(n)?NaN:(neg?-n:n)};
const fmtNum=n=>(+n||0).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

/* ---------- state + storage ---------- */
let S={tx:{},cfg:fixCfg({onboarded:false})};
let view='home',month=ym(today()),ready=false,filt={q:'',type:'all',who:''},lastDel=null;
/* Cloud mode: when firebase-config.js has a config, data lives in Firestore under spaces/casa,
   readable only by the e-mails allowed in the Firestore security rules. Otherwise data stays on this device. */
const FBC=(window.FB_CONFIG&&window.FB_CONFIG.apiKey)?window.FB_CONFIG:null;
let FB=null,fbAuth=null,fbDb=null,user=null,unsub=[],authErr='';
const TX_KEYS=['id','type','amount','desc','cat','pay','date','place','who','due','inst','group','src','createdAt'];
function cleanTx(t){const o={};for(const k of TX_KEYS){const v=t[k];if(v===undefined||v===null)continue;if(k==='amount'||k==='createdAt'){const n=+v;if(isFinite(n))o[k]=n}else o[k]=String(v).slice(0,k==='desc'||k==='place'?300:120)}o.type=o.type==='in'?'in':'out';o.amount=Math.abs(o.amount||0);return o}
const ST={mode:FBC?'cloud':'local',
 async init(){
  if(!FBC){this.loadLocal();try{navigator.storage?.persist?.()}catch(e){}ready=true;render();return}
  try{navigator.storage?.persist?.()}catch(e){}
  try{FB=await import('./vendor/firebase.js')}catch(e){authErr='Não foi possível carregar o app. Verifique a internet e abra de novo.';view='login';ready=true;render();return}
  const app=FB.initializeApp(FBC);
  if(FBC.appCheckKey){try{FB.initializeAppCheck(app,{provider:new FB.ReCaptchaV3Provider(FBC.appCheckKey),isTokenAutoRefreshEnabled:true})}catch(e){}}
  fbAuth=FB.getAuth(app);fbAuth.languageCode='pt';
  try{fbDb=FB.initializeFirestore(app,{ignoreUndefinedProperties:true,localCache:FB.persistentLocalCache({tabManager:FB.persistentMultipleTabManager()})})}catch(e){fbDb=FB.initializeFirestore(app,{ignoreUndefinedProperties:true})}
  if(FBC.emulator){FB.connectAuthEmulator(fbAuth,'http://127.0.0.1:9099',{disableWarnings:true});FB.connectFirestoreEmulator(fbDb,'127.0.0.1',8080)}
  try{await FB.getRedirectResult(fbAuth)}catch(e){authErr=authMsg(e)}
  FB.onAuthStateChanged(fbAuth,u=>{user=u;unsub.forEach(f=>f());unsub=[];
   if(!u){S={tx:{},cfg:fixCfg({onboarded:false})};ready=true;view='login';render();return}
   ready=false;render();this.listen()});
 },
 listen(){
  let gotTx=false,gotCfg=false,cfgExists=false;
  const done=()=>{if(ready||!gotTx||!gotCfg)return;ready=true;if(view==='login'||view==='denied')view='home';
   if(!cfgExists&&!Object.keys(S.tx).length)this.migrate();render()};
  const fail=e=>{if(e&&e.code==='permission-denied'){view='denied';ready=true;render()}else toast('Sem conexão com o servidor. Os dados aparecem assim que a internet voltar.')};
  const remote=()=>{if(!ready)return;if(['cfg','imp'].includes(view)||$('#sheet').innerHTML){toast('Dados atualizados pelo outro celular.');return}const sc=$('#main').scrollTop;render();$('#main').scrollTop=sc};
  unsub.push(FB.onSnapshot(FB.doc(fbDb,'spaces','casa','meta','cfg'),{includeMetadataChanges:false},snap=>{
   cfgExists=snap.exists();if(snap.metadata.hasPendingWrites&&gotCfg)return;
   if(cfgExists){try{S.cfg=fixCfg(JSON.parse(snap.data().json||'{}'))}catch(e){}}
   const first=!gotCfg;gotCfg=true;first?done():remote()},fail));
  unsub.push(FB.onSnapshot(FB.collection(fbDb,'spaces','casa','tx'),snap=>{
   let ext=false;snap.docChanges().forEach(c=>{if(c.type==='removed')delete S.tx[c.doc.id];else S.tx[c.doc.id]={...c.doc.data(),id:c.doc.id};if(!c.doc.metadata.hasPendingWrites)ext=true});
   const first=!gotTx;gotTx=true;first?done():(ext&&remote())},fail));
 },
 async migrate(){let j=null;try{j=JSON.parse(localStorage.getItem('fin.v1')||'null')}catch(e){}
  if(!j||(!Object.keys(j.tx||{}).length&&!Object.keys(j.cfg?.cards||{}).length))return;
  try{S.cfg=fixCfg(j.cfg||{});const list=Object.values(j.tx||{});
   for(let k=0;k<list.length;k+=400){const b=FB.writeBatch(fbDb);list.slice(k,k+400).forEach(t=>{const c=cleanTx(t);b.set(FB.doc(fbDb,'spaces','casa','tx',c.id),c)});await b.commit()}
   await FB.setDoc(FB.doc(fbDb,'spaces','casa','meta','cfg'),{json:JSON.stringify(S.cfg),at:FB.serverTimestamp()});
   localStorage.removeItem('fin.v1');toast(list.length+' lançamentos deste celular foram enviados para a conta.')}catch(e){toast('Não consegui enviar os dados deste celular. Eles continuam guardados aqui.')}},
 loadLocal(){try{const j=JSON.parse(localStorage.getItem('fin.v1')||'null');if(j){S.tx=j.tx||{};S.cfg=fixCfg(j.cfg||{})}}catch(e){}},
 saveLocal(){try{localStorage.setItem('fin.v1',JSON.stringify(S))}catch(e){toast('Não foi possível salvar: armazenamento cheio ou bloqueado.')}},
 putTx(t){S.tx[t.id]=t;if(this.mode==='local')return this.saveLocal();const c=cleanTx(t);FB.setDoc(FB.doc(fbDb,'spaces','casa','tx',c.id),c).catch(e=>toast(e.code==='permission-denied'?'Sem permissão para salvar.':'Erro ao salvar: '+e.message))},
 delTx(id){delete S.tx[id];if(this.mode==='local')return this.saveLocal();FB.deleteDoc(FB.doc(fbDb,'spaces','casa','tx',id)).catch(e=>toast('Erro ao excluir: '+e.message))},
 putCfg(){if(this.mode==='local')return this.saveLocal();FB.setDoc(FB.doc(fbDb,'spaces','casa','meta','cfg'),{json:JSON.stringify(S.cfg),at:FB.serverTimestamp()}).catch(e=>toast('Erro ao salvar ajustes: '+e.message))},
 async signIn(){authErr='';const pr=new FB.GoogleAuthProvider();pr.setCustomParameters({prompt:'select_account'});
  try{await FB.signInWithPopup(fbAuth,pr)}catch(e){if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(e.code)){await FB.signInWithRedirect(fbAuth,pr);return}if(e.code!=='auth/popup-closed-by-user'&&e.code!=='auth/cancelled-popup-request'){authErr=authMsg(e);render()}}},
 async signOut(){unsub.forEach(f=>f());unsub=[];try{await FB.signOut(fbAuth)}catch(e){}try{await FB.terminate(fbDb);await FB.clearIndexedDbPersistence(fbDb)}catch(e){}location.reload()}
};
function authMsg(e){const c=e&&e.code||'';if(c==='auth/unauthorized-domain')return'Este endereço ainda não foi autorizado no Firebase (Authentication › Domínios autorizados).';if(c==='auth/network-request-failed')return'Sem internet. Tente de novo.';return'Não foi possível entrar ('+(c||e.message)+').'}
function fixCfg(c){c.cards=c.cards||{};c.rules=c.rules||{};c.extraOut=c.extraOut||[];c.whoRules=c.whoRules||{};if(!Array.isArray(c.people))c.people=[{id:'p1',name:'Pablo'},{id:'p2',name:'Fernanda'}];return c}
const people=()=>S.cfg.people||[];
const PCOL=['#6b7cff','#ff9fc7','#7fd88f','#f0a43a','#b48cff','#62a8ff'];
const personCol=id=>{const i=people().findIndex(p=>p.id===id);return i<0?'#8b95c9':PCOL[i%PCOL.length]};
const whoName=w=>w==='split'?'Dividido':(people().find(p=>p.id===w)?.name||'');
/* how much of a transaction belongs to each person; "split" divides evenly */
function shares(t){const P=people();if(t.who==='split'&&P.length)return Object.fromEntries(P.map(p=>[p.id,t.amount/P.length]));if(t.who&&P.some(p=>p.id===t.who))return{[t.who]:t.amount};return{_:t.amount}}
function byPerson(list){const g={};list.forEach(t=>{for(const[k,v]of Object.entries(shares(t)))g[k]=(g[k]||0)+v});return people().map(p=>[p.name,g[p.id]||0,p.id]).concat(g._?[['Sem dono',g._,'_']]:[]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])}
function matchPerson(name){const n=norm0(name);if(!n)return'';const p=people().find(p=>{const f=norm0(p.name).split(' ')[0];return f&&n.split(' ').includes(f)});return p?p.id:''}
function whoChips(cur,attr){return [...people().map(p=>[p.id,p.name]),['split','Dividido']].map(([k,nm])=>`<button class="chip ${cur===k?'on':''}" data-${attr}="${esc(k)}"><i class="dot" style="background:${k==='split'?'var(--mute)':personCol(k)}"></i>${esc(nm)}</button>`).join('')}
function whoOptions(cur){return `<option value="">Sem dono</option>`+[...people().map(p=>[p.id,p.name]),['split','Dividido']].map(([k,n])=>`<option value="${esc(k)}" ${cur===k?'selected':''}>${esc(n)}</option>`).join('')}
const catsOut=()=>[...CAT_OUT.slice(0,-1),...S.cfg.extraOut,'Outros'];
const cards=()=>Object.values(S.cfg.cards).sort((a,b)=>a.due-b.due);
const cardOf=t=>t.pay?.startsWith('card:')?S.cfg.cards[t.pay.slice(5)]:null;
const payName=p=>{if(!p)return'';if(p.startsWith('card:'))return S.cfg.cards[p.slice(5)]?.name||'Cartão';return([...PAY_OUT,...PAY_IN].find(x=>x[0]===p)||[0,p])[1]};
const catCol=c=>{if(NEUT.includes(c))return'#8b95c9';const l=[...catsOut(),...CAT_IN,PAYF];const i=l.indexOf(c);const j=i<0?l.length:i;return COL[(j+(j>=catsOut().length?3:0))%COL.length]};

/* card invoice logic: purchase on/after closing day goes to the next invoice */
function dueFor(c,ds){let[y,m,d]=ds.split('-').map(Number);let cy=y,cm=m;if(d>=c.close)cm++;let dm=cm;if(c.due<=c.close)dm++;return mk(cy,dm,c.due)}
function closeFor(c,due){let[y,m]=due.split('-').map(Number);if(c.due<=c.close)m--;return mk(y,m,c.close)}
/* due date of a card item; an installment "k/n" lands k-1 invoices after the purchase's own invoice */
function dueOf(c,date,inst){const b=dueFor(c,date);const k=inst?(+String(inst).split('/')[0]||1)-1:0;return k>0?mk(+b.slice(0,4),+b.slice(5,7)+k,c.due):b}
function invStatus(c,due){if(c.paid?.[due])return'paga';const t=today();if(t>due)return'vencida';if(t>=closeFor(c,due))return'fechada';return'aberta'}
const ST_LAB={paga:'Paga',vencida:'Vencida',fechada:'Fechada',aberta:'Aberta'};
const rmonth=t=>t.due?ym(t.due):ym(t.date);
const counts=t=>!NEUT.includes(t.cat);
/* a credit on a card (refund, cashback) lowers the spending, it is not income */
const cardCredit=t=>t.type==='in'&&!!t.pay?.startsWith('card:');
const isIncome=t=>t.type==='in'&&counts(t)&&!cardCredit(t);
function monthTx(m){return Object.values(S.tx).filter(t=>rmonth(t)===m)}
/* i: income · o: spending after card refunds · g: spending before refunds · r: card refunds */
function sums(list){let i=0,g=0,r=0;list.forEach(t=>{if(!counts(t))return;if(t.type!=='in')g+=t.amount;else if(cardCredit(t))r+=t.amount;else i+=t.amount});return{i,o:g-r,g,r}}
function groupSum(list,key){const g={};list.forEach(t=>{const k=key(t)||'—';g[k]=(g[k]||0)+t.amount});return Object.entries(g).sort((a,b)=>b[1]-a[1])}
function invoices(c){const g={};Object.values(S.tx).forEach(t=>{if(t.pay==='card:'+c.id&&t.due){(g[t.due]=g[t.due]||[]).push(t)}});const cur=dueFor(c,today());if(!g[cur])g[cur]=[];return Object.entries(g).map(([due,l])=>({due,list:l.sort((a,b)=>a.date<b.date?1:-1),total:l.reduce((s,t)=>s+(t.type==='in'?-t.amount:t.amount),0)})).sort((a,b)=>a.due<b.due?1:-1)}

/* ---------- ui helpers ---------- */
let toastT;
function toast(msg,undo){const el=$('#toast');el.innerHTML='<span></span>'+(undo?'<button>Desfazer</button>':'');el.firstChild.textContent=msg;el.hidden=false;if(undo)el.querySelector('button').onclick=()=>{undo();el.hidden=true};clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,undo?6000:Math.max(3500,msg.length*60))}
function txRow(t){const nc=!counts(t);const sub=[whoName(t.who),t.cat,nc?'não entra no saldo':cardCredit(t)?'abate da fatura':'',payName(t.pay)+(t.inst?' '+t.inst:''),t.place].filter(Boolean).map(esc).join(' · ');
 return `<div class="row" data-tx="${esc(t.id)}">${catTile(t.cat)}<div class="t"><b>${esc(t.desc||t.cat)}</b><small>${sub}</small></div><span class="num ${t.type==='in'?'in':''} ${nc?'nc':''}">${t.type==='in'?'+':'−'} ${brl(t.amount)}</span></div>`}
function hbars(rows,total,colorFn,iconFn){if(!rows.length)return'<p class="mute sm">Nada neste período.</p>';const max=rows[0][1]||1;return rows.map(([k,v])=>`<div class="hbar"><span class="nm" title="${esc(k)}">${iconFn?iconFn(k):''}<em>${esc(k)}</em></span><span class="tr"><i style="width:${(v/max*100).toFixed(1)}%;background:${colorFn(k)}"></i></span><span class="num">${brl(v)} <span class="mute">${total?Math.round(v/total*100):0}%</span></span></div>`).join('')}

/* ---------- views ---------- */
function render(){
 const hr=new Date().getHours();
 $('#hHi').textContent=view==='home'?(hr<5?'Boa noite':hr<12?'Bom dia':hr<18?'Boa tarde':'Boa noite'):'Minhas Finanças';
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 const showMon=['home','list','rep'].includes(view);$('#mon').style.visibility=showMon?'visible':'hidden';
 $('#hT').textContent=showMon?mlab(month):({bills:'Faturas',imp:'Importar',cfg:'Ajustes',onb:'Bem-vindo',login:'Entrar',denied:'Sem acesso'}[view]||'Finanças');
 const locked=view==='login'||view==='denied';
 $('#fab').style.visibility=ready&&!locked?'visible':'hidden';$('#nav').style.display=locked?'none':'';$('#gear').style.visibility=locked?'hidden':'visible';if(locked)$('#mon').style.visibility='hidden';
 if(!ready){$('#main').innerHTML='<div class="wrap"><div class="empty"><div class="spin"></div><p class="mute">Abrindo seus dados…</p></div></div>';return}
 if(!locked&&!S.cfg.onboarded&&!cards().length&&!Object.keys(S.tx).length&&view!=='cfg')view='onb';
 const V={home:vHome,list:vList,bills:vBills,rep:vRep,imp:vImp,cfg:vCfg,onb:vOnb,login:vLogin,denied:vDenied}[view];
 $('#main').innerHTML='<div class="wrap">'+V()+'</div>';
 after[view]?.();
}
const after={};
const GLOGO='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function vLogin(){return `<div class="card empty" style="max-width:440px;margin:24px auto"><span class="tile" style="width:64px;height:64px;border-radius:20px;background:var(--acc)">${ico('wallet',30,2)}</span><h2 style="font-size:24px">Minhas Finanças</h2><p class="mute">Entre com sua conta Google. Só as contas autorizadas veem os dados.</p><button class="btn" id="gIn" style="background:#fff;color:#1f1f1f;border-color:#fff;display:inline-flex;gap:10px;align-items:center">${GLOGO}Entrar com Google</button>${authErr?`<p class="warn">${esc(authErr)}</p>`:''}</div>`}
after.login=()=>{$('#gIn').onclick=()=>ST.signIn()};
function vDenied(){return `<div class="card empty" style="max-width:440px;margin:24px auto"><span class="tile" style="width:64px;height:64px;border-radius:20px;background:var(--out)">${ico('M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6zM9 9l6 6M15 9l-6 6',30,2)}</span><h2 style="font-size:22px">Esta conta não tem acesso</h2><p class="mute">${esc(user?.email||'')} não está na lista de pessoas autorizadas. Entre com outra conta Google.</p><button class="btn pri" id="gOut">Sair e trocar de conta</button></div>`}
after.denied=()=>{$('#gOut').onclick=()=>ST.signOut()};

function vOnb(){
 return `<div class="stack" style="max-width:560px;margin:0 auto">
 <h2 style="font-size:32px;margin-top:8px">Bem-vindo</h2>
 <p class="mute">Comece cadastrando seus cartões de crédito. Ajuste o nome e os dias de fechamento e de vencimento conforme o aplicativo do banco (o fechamento costuma ser uns 7 a 10 dias antes do vencimento).</p>
 <div class="card stack" id="onbCards">
  ${[['Banco do Brasil',6,16,0],['Santander',18,25,1]].map(([n,c,d,i])=>`<div class="grid2" data-oc style="grid-template-columns:minmax(0,2fr) 1fr 1fr;gap:8px">
   <label class="f">Cartão<input type="text" value="${n}" data-k="name"></label>
   <label class="f">Fecha dia<input type="number" min="1" max="31" value="${c}" data-k="close"></label>
   <label class="f">Vence dia<input type="number" min="1" max="31" value="${d}" data-k="due"></label></div>`).join('')}
 </div>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" id="onbGo">Começar</button><button class="btn" id="onbSkip">Pular, cadastro depois</button></div>
 <p class="mute sm">${ST.mode==='cloud'?'Os dados ficam na conta compartilhada e só as pessoas autorizadas veem.':'Seus dados ficam guardados só neste aparelho.'}</p></div>`}
after.onb=()=>{
 $('#onbGo').onclick=()=>{document.querySelectorAll('[data-oc]').forEach((r,i)=>{const g=k=>r.querySelector(`[data-k=${k}]`).value;const name=g('name').trim();if(!name)return;const id='c'+rid();S.cfg.cards[id]={id,name,close:+g('close')||1,due:+g('due')||10,color:CARD_COL[i%CARD_COL.length],paid:{}}});S.cfg.onboarded=true;ST.putCfg();view='home';render()};
 $('#onbSkip').onclick=()=>{S.cfg.onboarded=true;ST.putCfg();view='home';render()};
};

function nextBills(){return cards().map(c=>{const inv=invoices(c).filter(x=>!c.paid?.[x.due]&&(x.total>0||x.due===dueFor(c,today()))).sort((a,b)=>a.due<b.due?-1:1);return inv.length?{c,...inv[0]}:null}).filter(Boolean)}
function vHome(){
 const L=monthTx(month),{i,o,g,r}=sums(L),bal=i-o;
 const outs=L.filter(t=>t.type==='out'&&counts(t));
 const cats=groupSum(outs,t=>t.cat);
 const bills=nextBills();
 const recent=L.sort((a,b)=>(b.date+b.createdAt)>(a.date+a.createdAt)?1:-1).slice(0,6);
 const qa=`<div class="qa">${[['new','Gasto','down','var(--out)'],['newin','Receita','up','var(--in)'],['imp','Importar','imp','var(--acc)'],['bills','Faturas','card','#9fb0ff']].map(([g,n,k,c])=>`<button data-go="${g}"><i style="color:${c}">${ico(k,24,2)}</i>${n}</button>`).join('')}</div>`;
 const balCard=`<section class="bal"><div class="bl">${ico('wallet',18,2)}Saldo de ${MES[+month.slice(5)-1]}</div><div class="bv num ${bal<0?'neg':''}">${brl(bal)}</div>
  <div class="io"><div><span class="ar" style="background:var(--in);color:#06201f">${ico('up',18,2.4)}</span><span><small>Entrou</small><b class="num">${brl(i)}</b></span></div>
  <div><span class="ar" style="background:var(--out);color:#2a0b04">${ico('down',18,2.4)}</span><span><small>Saiu</small><b class="num">${brl(o)}</b></span></div></div></section>`;
 if(!Object.keys(S.tx).length)return balCard+qa+`<div class="card empty"><span class="tile" style="width:56px;height:56px;border-radius:18px;background:var(--acc)">${ico('coin',28,2.2)}</span><h2 style="font-size:22px">Nenhum lançamento ainda</h2><p class="mute">Toque no + amarelo para lançar um gasto, ou importe uma fatura ou extrato e deixe o app ler tudo para você.</p></div>${billsCard(bills)}`;
 const top=cats.slice(0,5),rest=cats.slice(5).reduce((s,x)=>s+x[1],0);if(rest>0)top.push(['Outros',rest]);
 let acc=0;const grad=g?top.map(([k,v])=>{const a=acc;acc+=v/g*100;return `${catCol(k)} ${a.toFixed(2)}% ${acc.toFixed(2)}%`}).join(','):'var(--s2) 0 100%';
 const pp=people().length?byPerson(outs):[];const ppt=pp.reduce((s,x)=>s+x[1],0);
 return balCard+qa+`<div class="grid2">
 <section class="card"><div class="hh"><h2>Para onde foi o dinheiro</h2><button class="lk" data-go="rep">Relatório</button></div>
  <div class="dn"><div class="ring" style="background:conic-gradient(${grad})"><div><span>gastos</span><b class="num">${g>=1000?'R$ '+(g/1000).toFixed(1).replace('.',',')+' mil':brl(g)}</b></div></div>
  <div class="lg">${top.length?top.map(([k,v])=>`<div>${catTile(k,'s',14)}<span class="n">${esc(k)}</span><b class="num">${Math.round(v/g*100)}%</b></div>`).join(''):'<span class="mute">Nenhum gasto neste mês.</span>'}</div></div>
  ${r?`<p class="mute sm" style="margin:10px 0 0">Estornos no cartão: <b class="num in">− ${brl(r)}</b> · saiu de fato <b class="num">${brl(o)}</b></p>`:''}
  ${ppt?`<div class="pp"><b class="sm">Quanto é de cada um</b><div class="bar">${pp.map(([n,v,id])=>`<i style="width:${v/ppt*100}%;background:${id==='_'?'var(--mute)':personCol(id)}"></i>`).join('')}</div><div class="lgp">${pp.map(([n,v,id])=>`<span><span style="color:${id==='_'?'var(--mute)':personCol(id)}">●</span> ${esc(n)}<b class="num">${brl(v)}</b></span>`).join('')}</div></div>`:''}
 </section>
 ${billsCard(bills)}</div>
 <section class="card" style="margin-top:16px"><div class="hh"><h2>Últimos lançamentos</h2><button class="lk" data-go="list">Ver todos</button></div>${recent.length?recent.map(txRow).join(''):'<p class="mute sm">Nada lançado neste mês.</p>'}</section>`}
function billsCard(b){return `<section class="card"><div class="hh"><h2>Faturas a pagar</h2><button class="lk" data-go="bills">Ver todas</button></div>${b.length?`<div class="mcs">${b.map(x=>{const st=invStatus(x.c,x.due),d=days(today(),x.due);return `<button class="mc" data-go="bills" style="background:linear-gradient(135deg,${esc(x.c.color)},color-mix(in srgb,${esc(x.c.color)} 55%,#000))"><div class="t1"><span>${esc(x.c.name)}</span>${x.c.last4?`<span>•${esc(x.c.last4)}</span>`:''}</div><b class="num">${brl(x.total)}</b><small>vence ${dbr(x.due)} · ${d<0?`atrasada ${-d} dia${d<-1?'s':''}`:d===0?'vence hoje':`em ${d} dia${d>1?'s':''}`}</small>${st==='vencida'||st==='fechada'?`<span class="pill">${ST_LAB[st]}</span>`:''}</button>`}).join('')}</div>`:'<p class="mute sm">Cadastre seus cartões em Ajustes para ver as faturas.</p>'}</section>`}

function vList(){
 let L=monthTx(month);const q=norm(filt.q);
 if(filt.type!=='all')L=L.filter(t=>t.type===filt.type);
 if(filt.who)L=L.filter(t=>t.who===filt.who||(t.who==='split'&&filt.who!=='_')||(filt.who==='_'&&!t.who));
 if(q)L=L.filter(t=>norm([t.desc,t.cat,t.place,payName(t.pay)].join(' ')).includes(q));
 L.sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.createdAt||0)-(a.createdAt||0));
 const {i,o}=sums(L);let last='',html='';
 L.forEach(t=>{if(t.date!==last){last=t.date;const dt=new Date(t.date+'T12:00');html+=`<div class="day">${dt.toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'short'})}</div>`}html+=txRow(t)});
 return `<div class="stack"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
  <input type="search" id="q" placeholder="Buscar descrição, local, categoria…" value="${esc(filt.q)}" style="flex:1 1 220px">
  <div class="chips">${[['all','Todos'],['out','Saídas'],['in','Entradas']].map(([k,n])=>`<button class="chip ${filt.type===k?'on':''}" data-ft="${k}">${n}</button>`).join('')}</div></div>
  ${people().length?`<div class="chips">${[['','Todas as pessoas'],...people().map(p=>[p.id,p.name]),['_','Sem dono']].map(([k,n])=>`<button class="chip ${filt.who===k?'on':''}" data-fw="${esc(k)}">${esc(n)}</button>`).join('')}</div>`:''}
  <div class="figs lfigs"><div class="fig card"><span class="mute sm">Entradas</span><b class="in num">${brl(i)}</b></div><div class="fig card"><span class="mute sm">Saídas</span><b class="out num">${brl(o)}</b></div><div class="fig card"><span class="mute sm">Lançamentos</span><b class="num">${L.length}</b></div></div>
  <section class="card" style="padding-top:4px">${html||'<p class="mute">Nenhum lançamento encontrado.</p>'}</section>
  <p class="mute sm">Compras no cartão aparecem no mês em que a fatura vence.</p></div>`}
after.list=()=>{const q=$('#q');q.oninput=()=>{filt.q=q.value;clearTimeout(q._t);q._t=setTimeout(()=>{render();const n=$('#q');n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)}};

function vBills(){
 const cs=cards();if(!cs.length)return `<div class="card empty"><h2>Nenhum cartão</h2><p class="mute">Cadastre seus cartões com o dia de fechamento e de vencimento.</p><button class="btn pri" data-go="cfg">Cadastrar cartão</button></div>`;
 return `<div class="grid2">${cs.map(c=>{const inv=invoices(c);const cur=dueFor(c,today());const open=inv.filter(x=>!c.paid?.[x.due]).reduce((s,x)=>s+Math.max(0,x.total),0);
  return `<section class="stack"><div class="cc" style="background:linear-gradient(135deg,${esc(c.color)},color-mix(in srgb,${esc(c.color)} 55%,#000))"><div class="nm">${esc(c.name)}</div>
   <div class="meta"><span>${c.last4?'Final '+esc(c.last4)+' · ':''}Fecha dia ${c.close} · vence dia ${c.due}</span><span>Melhor dia de compra: ${c.close}</span></div>
   <div class="meta"><span>Em aberto <b class="num">${brl(open)}</b></span>${c.limit?`<span>Limite livre <b class="num">${brl(c.limit-open)}</b></span>`:''}</div></div>
   <div class="card" style="padding-block:4px">${inv.slice(0,12).map(x=>{const st=invStatus(c,x.due);return `<details class="inv" ${x.due===cur?'open':''}><summary><div class="t"><b>Fatura ${mshort(ym(x.due))}</b><small class="mute" style="display:block;font-size:13px">fecha ${dbr(closeFor(c,x.due))} · vence ${dbr(x.due)} · ${x.list.length} itens</small></div><span class="pill ${st}">${ST_LAB[st]}</span><b class="num">${brl(x.total)}</b></summary>
    <div style="padding-bottom:10px">${x.list.length&&people().length?`<div class="legend" style="padding:6px 0 4px">${byPerson(x.list.filter(t=>t.type==='out')).map(([n,v,id])=>`<span><i class="dot" style="background:${personCol(id)}"></i>${esc(n)} <b class="num">${brl(v)}</b></span>`).join('')}</div>`:''}${x.list.map(txRow).join('')||'<p class="mute sm">Sem compras ainda.</p>'}
    ${x.list.length?`<button class="btn ${c.paid?.[x.due]?'':'pri'}" data-pay="${esc(c.id)}|${x.due}" style="margin-top:8px">${c.paid?.[x.due]?'Desmarcar pagamento':'Marcar como paga'}</button>`:''}</div></details>`}).join('')}</div></section>`}).join('')}</div>`}

function vRep(){
 const L=monthTx(month),{i,o,g,r}=sums(L);const outs=L.filter(t=>t.type==='out'&&counts(t)),ins=L.filter(isIncome);
 const byCat=groupSum(outs,t=>t.cat),byPay=groupSum(outs,t=>payName(t.pay)),byPlace=groupSum(outs.filter(t=>t.place),t=>t.place).slice(0,8),byIn=groupSum(ins,t=>t.cat);
 const prev=monthTx(addM(month,-1)).filter(t=>t.type==='out'&&counts(t));const pc={};prev.forEach(t=>pc[t.cat]=(pc[t.cat]||0)+t.amount);
 const po=prev.reduce((s,t)=>s+t.amount,0);
 let up=null;byCat.forEach(([k,v])=>{const d=v-(pc[k]||0);if(!up||d>up[1])up=[k,d]});
 const big=outs.slice().sort((a,b)=>b.amount-a.amount)[0];
 const [y,m]=month.split('-').map(Number);const nd=month===ym(today())?+today().slice(8):dim(y,m);
 const fixed=outs.filter(t=>['Moradia','Contas','Assinaturas','Educação'].includes(t.cat)).reduce((s,t)=>s+t.amount,0);
 return `<div class="stack">
 <h2 style="font-size:30px">${o>i?'Você gastou mais do que recebeu em '+MES[m-1]:o?'Sobrou '+brl(i-o)+' em '+MES[m-1]:'Relatório de '+MES[m-1]}</h2>
 <div class="ins">
  <div><span class="mute sm">Gasto médio por dia</span><b class="num">${brl(o/nd)}</b></div>
  <div><span class="mute sm">Comparado a ${MES[(m+10)%12]}</span><b class="num ${g>po?'out':'in'}">${po?(g>=po?'+':'−')+Math.abs(Math.round((g-po)/po*100))+'%':'—'}</b></div>
  <div><span class="mute sm">Taxa de poupança</span><b class="num">${i?Math.round((i-o)/i*100)+'%':'—'}</b></div>
  <div><span class="mute sm">Gastos fixos</span><b class="num">${brl(fixed)}</b></div>
  ${big?`<div><span class="mute sm">Maior gasto</span><b class="num">${brl(big.amount)}</b><span class="sm">${esc(big.desc)}</span></div>`:''}
  ${up&&up[1]>0?`<div><span class="mute sm">Maior aumento</span><b class="num out">+${brl(up[1])}</b><span class="sm">${esc(up[0])}</span></div>`:''}
 </div>
 <section class="card"><h2>Evolução: últimos 6 meses</h2><div class="legend" style="margin-bottom:6px"><span><i class="dot" style="background:var(--in)"></i>Entradas</span><span><i class="dot" style="background:var(--out)"></i>Saídas</span><span><i class="dot" style="background:var(--acc)"></i>Saldo</span></div><div class="evo" id="evo"></div></section>
 <div class="grid2">
  <section class="card"><h2>Gastos por pessoa</h2>${hbars(byPerson(outs).map(x=>[x[0],x[1]]),g,k=>personCol((people().find(p=>p.name===k)||{}).id))}<p class="mute sm">Gastos marcados como "Dividido" são repartidos igualmente entre as pessoas.</p></section>
  <section class="card"><h2>Para onde foi o dinheiro</h2>${hbars(byCat,g,catCol,k=>catTile(k,'s',14))}${r?`<p class="mute sm">Estornos no cartão: <b class="num in">− ${brl(r)}</b> · saiu de fato <b class="num">${brl(o)}</b></p>`:''}</section>
  <section class="card"><h2>De onde veio a receita</h2>${hbars(byIn,i,()=>'var(--in)',k=>catTile(k,'s',14))}<p class="mute sm">Transferências entre contas e investimentos (aplicação e resgate) não entram aqui.</p></section>
  <section class="card"><h2>Por forma de pagamento</h2>${hbars(byPay,g,()=>'var(--blue)')}</section>
  <section class="card"><h2>Onde você mais gastou</h2>${byPlace.length?hbars(byPlace,g,()=>'var(--acc)'):'<p class="mute sm">Preencha o campo "Local" nos lançamentos para ver este ranking.</p>'}</section>
 </div></div>`}
let evoRO;
after.rep=()=>{const el=$('#evo');if(!el)return;evoRO?.disconnect();
 const ms=[...Array(6)].map((_,k)=>addM(month,k-5)),data=ms.map(m=>({m,...sums(monthTx(m))}));
 const draw=()=>{const W=el.clientWidth,H=el.clientHeight;if(W<60||H<60)return;const ml=8,mr=8,mt=24,mb=26;const mx=Math.max(1,...data.map(d=>Math.max(d.i,d.o)));const cw=(W-ml-mr)/6,bw=Math.min(26,cw*0.3);const yv=v=>mt+(H-mt-mb)*(1-v/mx);
  let s='';const lab=v=>v>=1000?(v/1000).toFixed(v>=1e4?0:1).replace('.',',')+'k':Math.round(v)+'';
  data.forEach((d,k)=>{const cx=ml+cw*k+cw/2;s+=`<rect x="${cx-bw-2}" y="${yv(d.i)}" width="${bw}" height="${H-mb-yv(d.i)}" rx="3" fill="var(--in)"/><rect x="${cx+2}" y="${yv(d.o)}" width="${bw}" height="${H-mb-yv(d.o)}" rx="3" fill="var(--out)"/><text x="${cx}" y="${H-6}" text-anchor="middle" ${d.m===month?'style="fill:var(--ink);font-weight:700"':''}>${mshort(d.m)}</text>`;
   if(W>=520||k===5){const b=d.i-d.o;s+=`<text x="${cx}" y="${Math.min(yv(d.i),yv(d.o))-8}" text-anchor="middle" style="fill:${b<0?'var(--out)':'var(--acc)'}">${b<0?'−':''}${lab(Math.abs(b))}</text>`}});
  s+=`<line x1="${ml}" x2="${W-mr}" y1="${H-mb}" y2="${H-mb}" stroke="var(--line)"/>`;el.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${s}</svg>`};
 evoRO=new ResizeObserver(draw);evoRO.observe(el)};

function vCfg(){
 const cs=cards();
 return `<div class="stack" style="max-width:720px">
 <h2 style="font-size:30px">Ajustes</h2>
 <section class="card stack"><h2>Cartões de crédito</h2>
  ${cs.map(c=>`<div data-card="${esc(c.id)}" style="display:grid;gap:8px;padding:12px;border:1px solid var(--line);border-radius:12px;border-left:6px solid ${esc(c.color)}">
   <div style="display:flex;gap:8px;align-items:end"><label class="f" style="flex:1">Nome do cartão<input type="text" value="${esc(c.name)}" data-k="name"></label><button class="btn dan" data-delcard="${esc(c.id)}" aria-label="Remover">✕</button></div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(7.5em,1fr));gap:8px">
   <label class="f">Fecha (melhor dia)<input type="number" min="1" max="31" value="${c.close}" data-k="close"></label>
   <label class="f">Vence dia<input type="number" min="1" max="31" value="${c.due}" data-k="due"></label>
   <label class="f">Final<input type="text" inputmode="numeric" maxlength="4" value="${esc(c.last4||'')}" data-k="last4" placeholder="1234"></label>
   <label class="f">Limite<input type="number" min="0" step="100" value="${c.limit||''}" data-k="limit" placeholder="opcional"></label>
   <label class="f">Titular<select data-k="owner">${whoOptions(c.owner||'')}</select></label></div></div>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="addCard">Adicionar cartão</button><button class="btn pri" id="saveCards">Salvar cartões</button></div>
  <p class="mute sm">Compras feitas no dia do fechamento ou depois entram na fatura seguinte.</p></section>
 <section class="card stack"><h2>Pessoas</h2><p class="mute sm">Cada gasto pode ser de uma pessoa ou "Dividido" entre todas. O app lembra quem costuma pagar cada coisa.</p>
  ${people().map(p=>`<div data-person="${esc(p.id)}" style="display:flex;gap:8px;align-items:center"><i class="dot" style="background:${personCol(p.id)}"></i><input type="text" value="${esc(p.name)}" aria-label="Nome"><button class="btn dan" data-delperson="${esc(p.id)}" aria-label="Remover">✕</button></div>`).join('')}
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="addPerson">Adicionar pessoa</button><button class="btn pri" id="savePeople">Salvar pessoas</button></div></section>
 <section class="card stack"><h2>Categorias de gasto</h2><div class="chips">${catsOut().map(c=>`<span class="chip">${catTile(c,'xs',12)}${esc(c)}${S.cfg.extraOut.includes(c)?` <button class="ib" style="width:22px;height:22px" data-delcat="${esc(c)}" aria-label="Remover">✕</button>`:''}</span>`).join('')}</div>
  <div style="display:flex;gap:8px"><input type="text" id="newCat" placeholder="Nova categoria"><button class="btn" id="addCat">Adicionar</button></div></section>
 <section class="card stack"><h2>Aprendizado</h2><p class="mute sm">O app lembra a categoria que você escolhe para cada descrição e aplica nas próximas importações. Regras guardadas: <b>${Object.keys(S.cfg.rules).length}</b>.</p><div><button class="btn" id="clrRules">Esquecer regras</button></div></section>
 <section class="card stack"><h2>Leitura inteligente (Claude)</h2>
  <p class="mute sm">Para ler faturas e extratos em PDF ou foto, o app usa a API do Claude com a sua chave. Crie uma em <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener" style="color:var(--acc)">console.anthropic.com</a> (precisa de créditos pré-pagos; cada fatura lida custa em geral poucos centavos de dólar). A chave fica salva só neste aparelho e nunca vai para a conta compartilhada nem para o GitHub.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><input type="password" id="apiKey" placeholder="sk-ant-..." autocomplete="off" value="${esc(getKey())}" style="flex:1 1 220px"><button class="btn pri" id="keySave">Salvar e testar</button>${getKey()?'<button class="btn dan" id="keyDel">Remover</button>':''}</div>
  <p class="sm" id="keyMsg">${getKey()?'Chave cadastrada.':'Nenhuma chave cadastrada.'}</p></section>
 ${ST.mode==='cloud'?`<section class="card stack"><h2>Conta</h2><p class="sm">Conectado como <b>${esc(user?.email||'')}</b>. Os dados ficam na conta compartilhada e aparecem nos celulares das pessoas autorizadas.</p><div><button class="btn dan" id="gOut2">Sair desta conta</button></div><p class="mute sm">Ao sair, os dados guardados neste celular são apagados dele. Eles continuam na conta.</p></section>`:''}
 <section class="card stack"><h2>Backup</h2><p class="mute sm">${ST.mode==='cloud'?'Os dados ficam guardados na conta. Mesmo assim, exporte um backup de vez em quando.':'Seus dados ficam só neste aparelho. Exporte um backup de vez em quando e use "Restaurar backup" para levar os dados para outro celular.'}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="bkOut">Exportar backup (JSON)</button><button class="btn" id="csvOut">Exportar planilha (CSV)</button><button class="btn" id="bkIn">Restaurar backup</button></div></section>
 <button class="btn" data-go="home">Voltar</button></div>`}
after.cfg=()=>{
 const go2=$('#gOut2');if(go2)go2.onclick=()=>ST.signOut();
 const readCards=()=>{document.querySelectorAll('[data-card]').forEach(r=>{const c=S.cfg.cards[r.dataset.card];const g=k=>r.querySelector(`[data-k=${k}]`).value;c.name=g('name').trim()||c.name;c.close=Math.min(31,Math.max(1,+g('close')||1));c.due=Math.min(31,Math.max(1,+g('due')||1));c.limit=+g('limit')||0;c.last4=g('last4').replace(/\D/g,'');c.owner=g('owner')})};
 const readPeople=()=>{document.querySelectorAll('[data-person]').forEach(r=>{const p=people().find(x=>x.id===r.dataset.person);const v=r.querySelector('input').value.trim();if(p&&v)p.name=v})};
 $('#addPerson').onclick=()=>{readPeople();S.cfg.people.push({id:'p'+rid(),name:'Nova pessoa'});ST.putCfg();render()};
 $('#savePeople').onclick=()=>{readPeople();ST.putCfg();toast('Pessoas salvas.');render()};
 document.querySelectorAll('[data-delperson]').forEach(b=>b.onclick=()=>{if(b.dataset.armed){S.cfg.people=people().filter(p=>p.id!==b.dataset.delperson);ST.putCfg();render()}else{b.dataset.armed=1;b.textContent='Remover?'}});
 $('#addCard').onclick=()=>{readCards();const id='c'+rid();S.cfg.cards[id]={id,name:'Novo cartão',close:1,due:10,color:CARD_COL[cards().length%CARD_COL.length],paid:{}};ST.putCfg();render()};
 $('#saveCards').onclick=()=>{readCards();ST.putCfg();toast('Cartões salvos.')};
 /* every edit is saved right away, so leaving the page never loses it */
 document.querySelectorAll('[data-card] [data-k]').forEach(i=>i.addEventListener('change',()=>{readCards();ST.putCfg()}));
 document.querySelectorAll('[data-person] input').forEach(i=>i.addEventListener('change',()=>{readPeople();ST.putCfg()}));
 /* removing a card also removes its purchases (with undo), so nothing keeps counting without an invoice */
 document.querySelectorAll('[data-delcard]').forEach(b=>b.onclick=()=>{const id=b.dataset.delcard;const txs=Object.values(S.tx).filter(t=>t.pay==='card:'+id);
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent=txs.length?`Remover com ${txs.length} lançamento${txs.length>1?'s':''}?`:'Remover?';return}
  readCards();const card=S.cfg.cards[id];delete S.cfg.cards[id];txs.forEach(t=>ST.delTx(t.id));ST.putCfg();render();
  toast(`Cartão ${card.name} removido`+(txs.length?` com ${txs.length} lançamento${txs.length>1?'s':''}.`:'.'),()=>{S.cfg.cards[id]=card;ST.putCfg();txs.forEach(t=>ST.putTx(t));render()})});
 $('#addCat').onclick=()=>{const v=$('#newCat').value.trim();if(v&&!catsOut().includes(v)){S.cfg.extraOut.push(v);ST.putCfg();render()}};
 document.querySelectorAll('[data-delcat]').forEach(b=>b.onclick=()=>{S.cfg.extraOut=S.cfg.extraOut.filter(x=>x!==b.dataset.delcat);ST.putCfg();render()});
 $('#clrRules').onclick=()=>{S.cfg.rules={};ST.putCfg();render()};
 $('#bkOut').onclick=()=>save('financas-backup-'+today()+'.json',JSON.stringify({v:1,tx:S.tx,cfg:S.cfg},null,1),'application/json');
 $('#csvOut').onclick=()=>{const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const rows=[['Data','Tipo','Descrição','Categoria','De quem','Pagamento','Parcela','Local','Vencimento fatura','Valor']].concat(Object.values(S.tx).sort((a,b)=>a.date<b.date?-1:1).map(t=>[t.date,t.type==='in'?'Entrada':'Saída',t.desc,t.cat,whoName(t.who),payName(t.pay),t.inst||'',t.place||'',t.due||'',(t.type==='in'?1:-1)*t.amount.toFixed(2)]));save('lancamentos-'+today()+'.csv','﻿'+rows.map(r=>r.map(q).join(';')).join('\n'),'text/csv')};
 $('#bkIn').onclick=()=>$('#bkFile').click();
 $('#keySave').onclick=async()=>{const v=$('#apiKey').value.trim();const m=$('#keyMsg');if(!v){m.textContent='Cole a chave primeiro.';return}try{localStorage.setItem('fin.key',v)}catch(e){}m.textContent='Testando…';try{const c=await api();await c.models.retrieve(MODEL);m.textContent='Chave funcionando.';render()}catch(e){m.textContent=apiErr(e)}};
 const kd=$('#keyDel');if(kd)kd.onclick=()=>{try{localStorage.removeItem('fin.key')}catch(e){}render()};
};
async function save(filename,text,type){const blob=new Blob([text],{type});try{const f=new File([blob],filename,{type});if(/iPhone|iPad|Android/i.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e?.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},3000)}
$('#bkFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(!j.tx||!j.cfg)throw 0;S.cfg=fixCfg(j.cfg);ST.putCfg();for(const t of Object.values(j.tx))await ST.putTx(t);toast('Backup restaurado: '+Object.keys(j.tx).length+' lançamentos.');render()}catch(_){toast('Arquivo de backup inválido.')}};

/* ---------- add / edit sheet ---------- */
function openSheet(t,ty){
 const isNew=!t;t=t?{...t}:{type:ty||'out',amount:0,desc:'',cat:'',pay:'pix',date:today(),place:''};
 const orig={pay:t.pay,date:t.date};
 /* the invoice is recalculated when the card or the date changes; otherwise an existing item keeps its invoice */
 const moved=(pay,date)=>isNew||!t.due||pay!==orig.pay||date!==orig.date;
 let n=1,whoTouched=!isNew;if(isNew)t.who=(()=>{try{return localStorage.getItem('fin.lastWho')}catch(e){}})()||S.cfg.lastWho||'';
 const places=[...new Set(Object.values(S.tx).map(x=>x.place).filter(Boolean))].slice(-80);
 const draw=()=>{const out=t.type==='out';const cats=out?catsOut():CAT_IN;const pays=out?[...PAY_OUT,...cards().map(c=>['card:'+c.id,c.name])]:PAY_IN;
  if(!pays.some(p=>p[0]===t.pay))t.pay=pays[0][0];
  const c=cardOf(t);
  $('#sheet').innerHTML=`<div class="sheet" id="shBg"><div role="dialog" aria-label="Lançamento">
   <div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">${isNew?'Novo lançamento':'Editar lançamento'}</h2><button class="ib" id="shX" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>
   <div class="seg"><button class="o ${out?'on':''}" data-ty="out">Saída</button><button class="i ${!out?'on':''}" data-ty="in">Entrada</button></div>
   <input type="text" inputmode="decimal" id="fAmt" class="amt num ${out?'out':'in'}" placeholder="R$ 0,00" value="${t.amount?fmtNum(t.amount):''}" aria-label="Valor">
   <label class="f">Descrição<input type="text" id="fDesc" value="${esc(t.desc)}" placeholder="${out?'Ex.: Almoço, Uber, Conta de luz':'Ex.: Salário, Freela'}" autocomplete="off"></label>
   <div class="f"><span class="mute sm">${out?'Categoria':'Origem da receita'}</span><div class="chips" id="fCat">${cats.map(k=>`<button class="chip ${t.cat===k?'on':''}" data-cat="${esc(k)}">${catTile(k,'xs',12)}${esc(k)}</button>`).join('')}</div></div>
   <div class="f"><span class="mute sm">Não é ${out?'gasto':'receita'}? (não entra no saldo)</span><div class="chips">${[TRF,INV].map(k=>`<button class="chip ${t.cat===k?'on':''}" data-cat="${esc(k)}">${catTile(k,'xs',12)}${esc(k)}</button>`).join('')}</div></div>
   <div class="f"><span class="mute sm">${out?'Pago com':'Recebido via'}</span><div class="chips">${pays.map(([k,nm])=>`<button class="chip ${t.pay===k?'on':''}" data-pay2="${esc(k)}">${esc(nm)}</button>`).join('')}</div></div>
   ${people().length?`<div class="f"><span class="mute sm">De quem é</span><div class="chips">${whoChips(t.who,'who')}</div></div>`:''}
   ${c&&isNew?`<label class="f">Parcelas<select id="fN">${[...Array(24)].map((_,k)=>`<option value="${k+1}" ${n===k+1?'selected':''}>${k===0?'À vista':(k+1)+'x'}</option>`).join('')}</select></label>`:''}
   <div class="grid2" style="grid-template-columns:1fr 1fr;gap:10px"><label class="f">Data<input type="date" id="fDate" value="${t.date}"></label><label class="f">Local<input type="text" id="fPlace" list="plcs" value="${esc(t.place)}" placeholder="Onde?"></label></div>
   <datalist id="plcs">${places.map(p=>`<option value="${esc(p)}">`).join('')}</datalist>
   ${c?`<p class="hint" id="fHint"></p>`:''}
   <div style="display:flex;gap:10px"><button class="btn pri" id="shOk" style="flex:1">Salvar</button>${isNew?'':'<button class="btn dan" id="shDel">Excluir</button>'}</div>
  </div></div>`;
  const hint=()=>{const h=$('#fHint');if(!h)return;const d=$('#fDate').value||today();const due=moved(t.pay,d)?dueOf(c,d,t.inst):t.due;const nn=+($('#fN')?.value||1);const v=parseNum($('#fAmt').value)||0;h.textContent=`Entra na fatura que vence em ${dbr(due)}/${due.slice(0,4)}`+(nn>1?`, em ${nn} parcelas de ${brl(v/nn)}`:'')+'.'};
  hint();
  const keep=()=>{t.amount=Math.abs(parseNum($('#fAmt').value))||0;t.desc=$('#fDesc').value;t.date=$('#fDate').value||today();t.place=$('#fPlace').value;n=+($('#fN')?.value||1)};
  $('#shX').onclick=close;$('#shBg').onclick=e=>{if(e.target.id==='shBg')close()};
  document.querySelectorAll('[data-ty]').forEach(b=>b.onclick=()=>{keep();t.type=b.dataset.ty;t.cat='';draw()});
  document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{keep();t.cat=b.dataset.cat;draw()});
  document.querySelectorAll('[data-pay2]').forEach(b=>b.onclick=()=>{keep();t.pay=b.dataset.pay2;if(!t.pay.startsWith('card:'))delete t.due;if(!whoTouched&&cardOf(t)?.owner)t.who=cardOf(t).owner;draw()});
  document.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{keep();whoTouched=true;t.who=t.who===b.dataset.who?'':b.dataset.who;draw()});
  ['fDate','fAmt','fN'].forEach(id=>{const e=$('#'+id);if(e)e.addEventListener('input',hint)});
  /* show how the amount was understood: "3.500" becomes "3.500,00" */
  $('#fAmt').addEventListener('blur',()=>{const e=$('#fAmt');const v=Math.abs(parseNum(e.value));if(e.value.trim()&&isFinite(v)&&v>0){e.value=fmtNum(v);hint()}});
  $('#fDesc').onblur=()=>{const k=norm($('#fDesc').value);let ch=false;if(!t.cat){const r=S.cfg.rules[k];if(r&&[...cats,TRF,INV].includes(r)){t.cat=r;ch=true}}if(!whoTouched&&S.cfg.whoRules[k]){t.who=S.cfg.whoRules[k];ch=true}if(ch){keep();draw()}};
  $('#shOk').onclick=()=>{keep();if(!t.amount){toast('Informe o valor.');$('#fAmt').focus();return}
   if(!t.cat)t.cat='Outros';if(!t.desc)t.desc=t.cat;
   if(t.desc){S.cfg.rules[norm(t.desc)]=t.cat;if(t.who)S.cfg.whoRules[norm(t.desc)]=t.who}try{localStorage.setItem('fin.lastWho',t.who||'')}catch(e){};
   const cc=cardOf(t);const now=Date.now();let firstDue='';
   if(isNew&&cc&&n>1){const base=dueFor(cc,t.date),gid=rid();firstDue=base;const each=Math.round(t.amount/n*100)/100;for(let k=0;k<n;k++){const amt=k===n-1?Math.round((t.amount-each*(n-1))*100)/100:each;ST.putTx({...t,id:'t_'+rid(),amount:amt,due:mk(+base.slice(0,4),+base.slice(5,7)+k,cc.due),inst:(k+1)+'/'+n,group:gid,createdAt:now})}}
   else{if(cc&&moved(t.pay,t.date))t.due=dueOf(cc,t.date,t.inst);if(!cc)delete t.due;if(isNew){t.id='t_'+rid();t.createdAt=now}ST.putTx(t);firstDue=t.due||''}
   ST.putCfg();close();
   /* card purchases show up in the month the invoice is due: say where it went */
   const where=cc&&firstDue?` Entrou na fatura do ${cc.name} que vence em ${dbr(firstDue)}${n>1&&isNew?` (1ª de ${n} parcelas)`:''}`+(ym(firstDue)!==month?`, por isso aparece em ${MES[+firstDue.slice(5,7)-1]}.`:'.'):'';
   toast((isNew?'Lançamento salvo.':'Alterações salvas.')+where);render()};
  const del=$('#shDel');if(del)del.onclick=()=>{if(!del.dataset.armed){del.dataset.armed=1;del.textContent='Confirmar exclusão';return}const old={...t};ST.delTx(t.id);close();render();toast('Lançamento excluído.',()=>{ST.putTx(old);render()})};
  if(isNew&&!t.amount)setTimeout(()=>$('#fAmt')?.focus(),50);
 };
 const close=()=>{$('#sheet').innerHTML=''};
 draw();
}

/* ---------- smart import ---------- */
const PDFJS='vendor/pdf.min.js',PDFW='vendor/pdf.worker.min.js';
let IMP={kind:'card',card:'auto',target:'',newCard:null,cardAI:null,bulkWho:'',stage:'pick',rows:[],due:'',msg:'',file:null,pw:false,note:''};
const loadScript=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('Falha ao carregar leitor de PDF'));document.head.appendChild(s)});
async function pdfOpen(f,password){if(!window.pdfjsLib){await loadScript(PDFJS);await loadScript(PDFW)}return pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer()),password,isEvalSupported:false}).promise}
async function pdfText(doc){const out=[];for(let p=1;p<=Math.min(doc.numPages,30);p++){const pg=await doc.getPage(p);const tc=await pg.getTextContent();const lines={};tc.items.forEach(it=>{const y=Math.round(it.transform[5]/2);(lines[y]=lines[y]||[]).push([it.transform[4],it.str])});Object.keys(lines).sort((a,b)=>b-a).forEach(y=>out.push(lines[y].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join(' ').replace(/\s+/g,' ')));out.push('--- página '+p+' ---')}return out.join('\n')}
async function pdfImages(doc,max){const bl=[];for(let p=1;p<=Math.min(doc.numPages,max);p++){const pg=await doc.getPage(p);const vp=pg.getViewport({scale:1.8});const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;bl.push(await new Promise(r=>cv.toBlob(r,'image/jpeg',.85)))}return bl}
async function toJpeg(f){try{const bm=await createImageBitmap(f);const sc=Math.min(1,2200/Math.max(bm.width,bm.height));const cv=document.createElement('canvas');cv.width=Math.round(bm.width*sc);cv.height=Math.round(bm.height*sc);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);return await new Promise(r=>cv.toBlob(r,'image/jpeg',.88))}catch(e){return f}}
async function readText(f){const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\ufffd'))t=new TextDecoder('windows-1252').decode(buf);return t}
function parseDate(s){s=String(s||'').trim();let m;
 if(m=/^(\d{4})-?(\d{2})-?(\d{2})/.exec(s))return m[1]+'-'+m[2]+'-'+m[3];
 if(m=/^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?/.exec(s)){let y=m[3]?(m[3].length===2?'20'+m[3]:m[3]):today().slice(0,4);let d=y+'-'+pad(m[2])+'-'+pad(m[1]);if(!m[3]&&d>today())d=(+y-1)+d.slice(4);return d}
 return null}
function parseOFX(t){return t.split(/<STMTTRN>/i).slice(1).map(b=>{const g=k=>{const r=new RegExp('<'+k+'>\\s*([^<\\r\\n]*)','i').exec(b);return r?r[1].trim():''};const a=parseNum(g('TRNAMT'));return{date:parseDate(g('DTPOSTED')),desc:g('MEMO')||g('NAME'),amount:Math.abs(a),neg:a<0}}).filter(r=>r.date&&!isNaN(r.amount))}
function splitCSV(l,d){const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){c+='"';i++}else q=!q}else if(ch===d&&!q){o.push(c);c=''}else c+=ch}o.push(c);return o.map(x=>x.trim())}
function parseCSV(text){const lines=text.split(/\r?\n/).filter(l=>l.trim());if(lines.length<2)return[];const smp=lines.slice(0,8).join('\n');const d=[';',',','\t'].sort((a,b)=>smp.split(b).length-smp.split(a).length)[0];const rows=lines.map(l=>splitCSV(l,d));
 let h=rows.slice(0,12).findIndex(r=>r.some(c=>/^(data|date)/i.test(c)));if(h<0)return[];const H=rows[h].map(c=>norm(c));const fi=re=>H.findIndex(c=>re.test(c));
 /* description column by preference: Nubank has both "Identificador" (a code) and "Descrição" */
 const fiAny=(...res)=>{for(const re of res){const k=fi(re);if(k>=0)return k}return -1};
 const ci={date:fi(/^(data|date)/),desc:fiAny(/descri/,/hist/,/lancamento/,/estabelec/,/memo|title|titulo/,/detalhe/,/identific/),val:fi(/^(valor|amount|value|quantia)/),cr:fi(/credito|entrada/),db:fi(/debito|saida/)};
 if(ci.date<0||(ci.val<0&&ci.cr<0&&ci.db<0))return[];if(ci.desc<0)ci.desc=H.findIndex((_,k)=>k!==ci.date&&k!==ci.val);
 return rows.slice(h+1).map(r=>{let v;if(ci.val>=0)v=parseNum(r[ci.val]);else{const cr=parseNum(r[ci.cr]),db=parseNum(r[ci.db]);v=!isNaN(cr)&&cr?Math.abs(cr):!isNaN(db)&&db?-Math.abs(db):NaN}return{date:parseDate(r[ci.date]),desc:r[ci.desc]||'',amount:Math.abs(v),neg:v<0}}).filter(r=>r.date&&!isNaN(r.amount)&&r.amount>0&&!/saldo/i.test(r.desc))}
const KW=[[/ifood|restaur|lanchon|padaria|burger|pizz|churrasc|cafe|rappi|mcdonald|subway|bk |outback|sushi|acai|bar /,'Alimentação'],[/mercado|supermerc|atacad|assai|carrefour|hortifr|pao de acucar|extra |sams|dia /,'Mercado'],[/uber|\b99|posto|combust|shell|ipiranga|br mania|estacion|pedagio|sem parar|conectcar|metro|onibus|bilhete/,'Transporte'],[/farmac|drogar|droga|raia|pague menos|hospital|clinica|laborat|unimed|odonto|amil/,'Saúde'],[/netflix|spotify|prime video|disney|hbo|max\.com|youtube|apple com|google|deezer|globoplay|icloud/,'Assinaturas'],[/energia|enel|cemig|light|copel|celpe|coelba|sabesp|agua|saneam|vivo|claro|tim |oi |internet|gas /,'Contas'],[/aluguel|condomin|iptu/,'Moradia'],[/escola|curso|faculd|udemy|alura|livrar/,'Educação'],[/cinema|ingresso|show|steam|playstation|xbox|nintendo|cinemark/,'Lazer'],[/shopee|mercado ?livre|mercadolivre|amazon|magalu|magazine|americanas|aliexpress|casas bahia|kabum/,'Compras'],[/renner|riachuelo|shein|c a |zara|hering|centauro|netshoes/,'Vestuário'],[/petz|cobasi|pet /,'Pets'],[/hotel|airbnb|booking|latam|gol |azul |decolar|123 milhas/,'Viagem'],[/iof|tarifa|anuidade|juros|multa|encargo/,'Impostos e taxas']];
const KWI=[[/salario|folha|proventos|pagto sal|pro labore|prolabore/,'Salário'],[/rendimento|juros|dividend/,'Rendimentos'],[/estorno|reembolso|cashback/,'Reembolso']];
const KW_INV=/aplicacao|aplic |resgate| rdb | cdb |tesouro| lci | lca |corretora|invest/;
const KW_TRF=/mesma titularidade|entre contas|conta propria/;
function guessPay(d){d=norm(d);return /pix/.test(d)?'pix':/ted|doc |transf/.test(d)?'transf':/boleto|pagto|pagamento/.test(d)?'boleto':/saque/.test(d)?'dinheiro':'debito'}
function kwCat(r){const d=' '+norm0(r.desc)+' ';
 if(r.type==='in'&&/rendimento|juros|dividend/.test(d))return'Rendimentos';
 if(KW_INV.test(d))return INV;
 /* Pix or transfer to/from someone in "Pessoas", or between your own accounts */
 if(KW_TRF.test(d)||(/pix|transf|ted |doc /.test(d)&&matchPerson(r.desc)))return TRF;
 const L=r.type==='in'?KWI:KW;for(const[re,c]of L)if(re.test(d))return c;return null}
/* "Parcela 2/10", "PARC 02/10", or a card line ending in "02/10" */
function instOf(d,card){let m=/parc(?:ela)?\.?\s*(\d{1,2})\s*(?:\/|de)\s*(\d{1,2})/i.exec(d||'');if(!m&&card)m=/\s(\d{2})\/(\d{2})\s*$/.exec(d||'');if(!m)return'';const a=+m[1],b=+m[2];return a>=1&&b>=2&&a<=b&&b<=48?a+'/'+b:''}
function isPayf(r){return /pagamento (de )?fatura|pagto fatura|pag fatura|fatura cartao|pagamento recebido|pgto cartao|deb aut fatura/.test(norm(r.desc))}
const MODEL='claude-opus-5-5';
const getKey=()=>{try{return localStorage.getItem('fin.key')||''}catch(e){return''}};
let SDK=null;
async function api(){const key=getKey();if(!key)throw new Error('NOKEY');if(!SDK)SDK=(await import('./vendor/anthropic.js')).default;return new SDK({apiKey:key,dangerouslyAllowBrowser:true})}
function apiErr(e){
 if(e?.name==='InvalidPDFException')return 'Arquivo PDF inválido ou corrompido.';
 if(e?.message==='NOKEY')return 'Para ler PDF e fotos, cadastre sua chave da API do Claude em Ajustes. CSV e OFX funcionam sem chave.';
 if(SDK&&e instanceof SDK.AuthenticationError)return 'Chave da API inválida. Confira em Ajustes.';
 if(SDK&&e instanceof SDK.PermissionDeniedError)return 'A chave não tem permissão para este modelo.';
 if(SDK&&e instanceof SDK.RateLimitError)return 'Limite de uso da API atingido. Aguarde um pouco e tente de novo.';
 if(SDK&&e instanceof SDK.BadRequestError)return /credit|balance/i.test(e.message)?'Sua conta da API está sem créditos. Adicione em console.anthropic.com.':'O arquivo não pôde ser lido pela API ('+e.message.slice(0,120)+').';
 if(SDK&&e instanceof SDK.APIConnectionError)return 'Sem conexão com a internet.';
 if(SDK&&e instanceof SDK.APIError)return 'Erro da API ('+e.status+'). Tente de novo.';
 return e?.message||'Não consegui ler esse arquivo.'}
const b64=async blob=>{const u8=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
async function askJSON(content,schema,effort){
 const c=await api();
 const msg=await c.beta.messages.stream({model:MODEL,max_tokens:64000,betas:['server-side-fallback-2026-07-01'],fallbacks:'default',output_config:{effort,format:{type:'json_schema',schema}},messages:[{role:'user',content}]}).finalMessage();
 if(msg.stop_reason==='refusal')throw new Error('O Claude não leu este documento. Tente outro arquivo.');
 if(msg.stop_reason==='max_tokens')throw new Error('Documento grande demais para uma leitura. Envie menos páginas por vez.');
 return JSON.parse(msg.content.filter(b=>b.type==='text').map(b=>b.text).join(''))}
const str={type:'string'};
function extractSchema(){return{type:'object',additionalProperties:false,required:['vencimento','cartao','itens'],properties:{
 vencimento:{type:'string',description:'AAAA-MM-DD ou vazio'},
 cartao:{type:'object',additionalProperties:false,required:['banco','nome','final','fechamento'],properties:{banco:{type:'string',description:'banco ou emissor, ex.: Nubank, Itaú, Banco do Brasil'},nome:{type:'string',description:'nome curto do cartão, ex.: Nubank, Itaú Visa, BB Ourocard'},final:{type:'string',description:'4 últimos dígitos do cartão titular, ou vazio'},fechamento:{type:'string',description:'data de fechamento/corte desta fatura (AAAA-MM-DD), ou vazio'}}},
 itens:{type:'array',items:{type:'object',additionalProperties:false,required:['data','descricao','local','valor','tipo','categoria','forma','parcela','portador'],properties:{
  portador:{type:'string',description:'nome do portador do cartão (titular ou adicional) na seção onde o item aparece, ou vazio'},
  data:{type:'string',description:'AAAA-MM-DD'},descricao:str,local:str,valor:{type:'number'},tipo:{type:'string',enum:['saida','entrada']},
  categoria:{type:'string',enum:[...new Set([...catsOut(),...NEUT,...CAT_IN])]},forma:{type:'string',enum:['pix','debito','transf','boleto','dinheiro','cartao']},parcela:{type:'string',description:'ex.: 3/10, ou vazio'}}}}}}}
const neutralRule=()=>`"${TRF}": Pix, TED ou transferência entre as pessoas da casa (${people().map(p=>p.name).join(', ')||'nenhuma cadastrada'}) ou entre contas do mesmo titular. "${INV}": aplicação e resgate de investimentos (RDB, CDB, poupança, Tesouro, corretora). Rendimentos e juros recebidos são "Rendimentos". Essas duas categorias valem para entrada e saída e não contam como receita nem gasto.`;
async function aiExtract(parts){
 const card=IMP.kind==='card';
 const prompt=`Você extrai lançamentos de ${card?'uma FATURA DE CARTÃO DE CRÉDITO':'um EXTRATO DE CONTA BANCÁRIA'} brasileiro (o documento está acima). Hoje é ${today()}.
Regras:
- "valor" sempre positivo; "tipo" diz a direção.
- Datas sem ano: deduza o ano mais provável (nunca depois de hoje, exceto o vencimento).
- ${card?'Compras, tarifas, IOF e anuidade são saída; estornos e créditos são entrada. Ignore: pagamento da fatura anterior, saldo anterior, totais, resumo, limites, simulações de parcelamento e parcelas futuras listadas como projeção. "vencimento" é a data de vencimento desta fatura. "forma" = "cartao".':'Débitos, compras no débito, Pix enviados, boletos e saques são saída; créditos, Pix recebidos, salário e rendimentos são entrada. Ignore linhas de saldo. Pagamento de fatura de cartão leva categoria "'+PAYF+'". "vencimento" = "".'}
- "descricao": texto curto e legível. "local": o estabelecimento ou pessoa, sem códigos de cidade ou números; vazio se não houver.
- Categorias de saída: ${catsOut().join(', ')}, ${NEUT.join(', ')}. Categorias de entrada: ${CAT_IN.join(', ')}, ${TRF}, ${INV}.
- ${neutralRule()}
- "parcela": "3/10" quando for compra parcelada, senão vazio.
- ${card?'"cartao": identifique o banco, um nome curto para o cartão, o final do cartão titular e a data de fechamento (também chamada de corte ou melhor dia de compra), se aparecerem. "portador": se a fatura separa compras por portador (titular e cartões adicionais), informe o nome de quem fez cada compra.':'"cartao": todos os campos vazios. "portador": vazio.'}
- Não invente lançamentos; inclua todos os que existirem.`;
 IMP.msg='Lendo o documento com o Claude… (pode levar até um minuto)';drawImp();
 const r=await askJSON([...parts,{type:'text',text:prompt}],extractSchema(),'medium');
 IMP.cardAI=r?.cartao||null;
 const it=Array.isArray(r?.itens)?r.itens:[];
 if(r?.vencimento&&/^\d{4}-\d{2}-\d{2}$/.test(r.vencimento))IMP.dueAI=r.vencimento;
 return it.map(x=>({date:parseDate(x.data),desc:String(x.descricao||'').slice(0,80),place:String(x.local||'').slice(0,60),amount:Math.abs(parseNum(x.valor)),type:x.tipo==='entrada'?'in':'out',cat:String(x.categoria||''),pay:['pix','debito','transf','boleto','dinheiro'].includes(x.forma)?x.forma:null,inst:/^\d+\/\d+$/.test(x.parcela||'')?x.parcela:'',who:matchPerson(x.portador)})).filter(x=>x.date&&x.amount>0)}
async function aiCategorize(rows){const need=rows.filter(r=>!r.cat);if(!need.length||!getKey())return;
 try{IMP.msg='Categorizando com o Claude…';drawImp();const uniq=[...new Set(need.map(r=>(r.type==='in'?'[entrada] ':'[saida] ')+r.desc))];
  const r=await askJSON([{type:'text',text:`Classifique cada transação bancária brasileira abaixo numa categoria e extraia o estabelecimento (legível, ou vazio). Devolva um item por linha, com "linha" exatamente como recebida. Saídas: ${catsOut().join(', ')}, ${NEUT.join(', ')}. Entradas: ${CAT_IN.join(', ')}, ${TRF}, ${INV}.\n${neutralRule()}\nLinhas:\n${uniq.join('\n')}`}],
   {type:'object',additionalProperties:false,required:['itens'],properties:{itens:{type:'array',items:{type:'object',additionalProperties:false,required:['linha','categoria','local'],properties:{linha:str,categoria:str,local:str}}}}},'low');
  const m={};(r?.itens||[]).forEach(x=>m[x.linha]=x);
  need.forEach(r=>{const k=m[(r.type==='in'?'[entrada] ':'[saida] ')+r.desc];if(k){r.cat=k.categoria||'';if(!r.place&&k.local)r.place=String(k.local).slice(0,60)}})}catch(e){}
}
async function processFile(f,password){
 IMP.stage='work';IMP.msg='Abrindo arquivo…';IMP.file=f;IMP.pw=false;IMP.dueAI='';IMP.note='';drawImp();
 try{const nm=f.name.toLowerCase();let rows=[];
  if(/\.pdf$/.test(nm)||f.type==='application/pdf'){
   let doc;try{doc=await pdfOpen(f,password)}catch(e){if(e?.name==='PasswordException'){IMP.stage='pick';IMP.pw=true;IMP.note=password?'Senha incorreta.':'Este PDF tem senha (geralmente parte do CPF). Digite para abrir.';drawImp();return}throw e}
   if(!password)rows=await aiExtract([{type:'document',source:{type:'base64',media_type:'application/pdf',data:await b64(f)}}]);
   else{const text=await pdfText(doc);
    if(text.replace(/\s|--- página \d+ ---/g,'').length>200)rows=await aiExtract([{type:'text',text:'DOCUMENTO:\n'+text}]);
    else{IMP.msg='Convertendo páginas…';drawImp();const imgs=await pdfImages(doc,20);rows=await aiExtract(await Promise.all(imgs.map(async b=>({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await b64(b)}}))))}}
  }else if(f.type.startsWith('image/')||/\.(jpe?g|png|heic|webp)$/.test(nm)){
   const j=await toJpeg(f);const mt=['image/jpeg','image/png','image/webp','image/gif'].includes(j.type)?j.type:'image/jpeg';
   rows=await aiExtract([{type:'image',source:{type:'base64',media_type:mt,data:await b64(j)}}]);
  }else{const text=await readText(f);
   if(/<OFX>|OFXHEADER/i.test(text))rows=parseOFX(text);else rows=parseCSV(text);
   const card=IMP.kind==='card';rows.forEach(r=>{if(r.type)return;r.type=card?(r.neg?'in':'out'):(r.neg?'out':'in');r.place='';r.cat='';r.inst=instOf(r.desc,card);r.pay=card?null:(r.type==='in'&&!/pix/i.test(r.desc)?'transf':guessPay(r.desc))});
   if(!rows.length)rows=await aiExtract([{type:'text',text:'DOCUMENTO:\n'+text}]);
  }
  rows.forEach(r=>{const learned=S.cfg.rules[norm(r.desc)]||S.cfg.rules[norm(r.place)];if(learned)r.cat=learned});
  await aiCategorize(rows);
  rows.forEach(r=>{const valid=[...(r.type==='in'?CAT_IN:catsOut()),...NEUT];if(!valid.includes(r.cat))r.cat=kwCat(r)||'Outros';if(isPayf(r))r.cat=PAYF;if(!r.pay)r.pay=IMP.kind==='card'?null:(r.type==='in'&&!/pix/i.test(r.desc)?'transf':guessPay(r.desc))});
  const ex=Object.values(S.tx),bank=IMP.kind==='bank';
  /* same value and direction, same installment number when both have one, and same day
     (incomes in a bank statement: up to 3 days apart, e.g. salary typed on the 5th and credited on the 6th) */
  const same=(t,r)=>{if(t.type!==r.type||Math.abs(t.amount-r.amount)>=.005)return false;const ti=t.inst||instOf(t.desc,!!t.due);return(!ti||!r.inst||ti===r.inst)&&(t.date===r.date||(bank&&r.type==='in'&&!t.due&&Math.abs(days(t.date,r.date))<=3))};
  rows.forEach(r=>{r.dup=ex.some(t=>same(t,r));r.on=!r.dup&&r.cat!==PAYF;r.id=rid()});
  rows.sort((a,b)=>a.date<b.date?-1:1);
  IMP.rows=rows;
  if(IMP.kind==='card'){resolveCard();const c=impCard();const outs=rows.filter(r=>r.type==='out').map(r=>r.date).sort();IMP.due=IMP.dueAI||(outs.length&&c?dueFor(c,outs[outs.length-1]):'')||(c?dueFor(c,today()):today())}
  const owner=IMP.kind==='card'?impCard()?.owner||'':'';
  rows.forEach(r=>{if(!r.who)r.who=S.cfg.whoRules[norm(r.desc)]||owner||''});IMP.bulkWho='';
  IMP.stage=rows.length?'review':'pick';IMP.note=rows.length?'':'Não encontrei lançamentos nesse arquivo.';drawImp();
 }catch(e){IMP.stage='pick';IMP.note=apiErr(e);drawImp()}
}

const GENW=['banco','cartao','credito','do','da','de','mastercard','visa','elo','amex','platinum','gold','black','internacional','nacional','s','a','sa','fatura'];
const keyw=n=>norm(n).split(' ').map(w=>w==='bb'?'brasil':w==='nu'?'nubank':w).filter(w=>w.length>1&&!GENW.includes(w));
/* pick the registered card that matches what was read on the invoice, or prepare a new one */
function resolveCard(){IMP.newCard=null;
 if(IMP.card!=='auto'){IMP.target=IMP.card;return}
 const a=IMP.cardAI||{};const fin=String(a.final||'').replace(/\D/g,'').slice(-4);
 let m=fin?cards().find(c=>c.last4===fin):null;
 if(!m){const k=[...keyw(a.banco),...keyw(a.nome)];if(k.length)m=cards().find(c=>keyw(c.name).some(w=>k.includes(w)))}
 if(m){IMP.target=m.id;if(fin&&!m.last4)m.last4=fin;return}
 if(!a.banco&&!a.nome){IMP.target=cards().length?'':'new';if(IMP.target==='new')IMP.newCard={name:'',last4:'',due:10,close:3,guessed:true};return}
 const dueD=IMP.dueAI?+IMP.dueAI.slice(8):10;const closeD=/^\d{4}-\d{2}-\d{2}$/.test(a.fechamento||'')?+a.fechamento.slice(8):0;
 IMP.target='new';IMP.newCard={name:(a.nome||a.banco).slice(0,40),last4:fin,due:dueD,close:closeD||Math.max(1,((dueD-8+30)%30)||1),guessed:!closeD}}
const impCard=()=>IMP.target==='new'?IMP.newCard:S.cfg.cards[IMP.target]||null;
function vImp(){return '<div id="imp"></div>'}
after.imp=()=>drawImp();
function drawImp(){const el=$('#imp');if(!el)return;const cs=cards();if(IMP.card!=='auto'&&!S.cfg.cards[IMP.card])IMP.card='auto';
 if(IMP.stage==='work'){el.innerHTML=`<div class="card empty"><div class="spin"></div><p>${esc(IMP.msg)}</p><p class="mute sm">${esc(IMP.file?.name||'')}</p></div>`;return}
 if(IMP.stage==='review')return drawReview(el);
 el.innerHTML=`<div class="stack" style="max-width:760px">
 <h2 style="font-size:30px">Importar fatura ou extrato</h2>
 <p class="mute">Envie o PDF da fatura, uma foto, ou o arquivo CSV/OFX que o banco exporta. O app lê os lançamentos, sugere as categorias e mostra tudo para você revisar antes de salvar.</p>
 <div class="card stack">
  <div class="seg"><button class="o ${IMP.kind==='card'?'on':''}" data-kind="card" style="${IMP.kind==='card'?'background:var(--acc);color:#0b1433':''}">Fatura de cartão</button><button class="i ${IMP.kind==='bank'?'on':''}" data-kind="bank" style="${IMP.kind==='bank'?'background:var(--acc);color:#0b1433':''}">Extrato da conta</button></div>
  ${IMP.kind==='card'?`<div class="f"><span class="mute sm">De qual cartão?</span><div class="chips"><button class="chip ${IMP.card==='auto'?'on':''}" data-icard="auto">Reconhecer pela fatura</button>${cs.map(c=>`<button class="chip ${IMP.card===c.id?'on':''}" data-icard="${esc(c.id)}"><i class="dot" style="background:${esc(c.color)}"></i>${esc(c.name)}</button>`).join('')}</div><span class="mute sm">Com "Reconhecer", o app identifica o banco, o final do cartão e as datas. Se o cartão for novo, ele é cadastrado na hora.</span></div>`:''}
  <label class="drop" id="drop"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 15v5h16v-5"/></svg><b>Escolher arquivo ou tirar foto</b><span class="mute sm">PDF, foto (JPG/PNG), CSV ou OFX</span><input type="file" id="impFile" accept=".pdf,.csv,.ofx,.txt,image/*,application/pdf,text/csv" hidden></label>
  ${IMP.pw?`<div style="display:flex;gap:8px"><input type="password" id="pdfPw" placeholder="Senha do PDF" autocomplete="off"><button class="btn pri" id="pwGo">Abrir</button></div>`:''}
  ${IMP.note?`<p class="warn">${esc(IMP.note)}</p>`:''}
  ${getKey()?'':'<p class="mute sm">Para ler PDF e fotos, cadastre sua chave da API do Claude em <a href="#" data-go="cfg" style="color:var(--acc)">Ajustes</a>. CSV e OFX funcionam sem chave.</p>'}
 </div>
 <details class="card"><summary style="cursor:pointer;font-weight:700">Dicas para cada banco</summary><ul class="sm mute" style="margin:10px 0 0;padding-left:18px">
  <li><b>Banco do Brasil</b>: no app, Cartões › Fatura › compartilhar PDF; ou Extrato › exportar OFX/PDF.</li>
  <li><b>Santander</b>: Cartões › Fatura › Baixar PDF; o extrato da conta sai em PDF ou OFX pelo internet banking.</li>
  <li><b>Qualquer outro banco</b> (Nubank, Itaú, Inter, C6, Caixa…): mande o PDF ou um print da fatura. CSV e OFX também funcionam e são lidos direto no aparelho.</li>
  <li>PDF com senha: normalmente são os primeiros dígitos do CPF.</li>
  <li>CSV e OFX são lidos no próprio aparelho, sem custo. PDF e fotos são enviados à API do Claude com a sua chave.</li></ul></details></div>`;
 document.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{IMP.kind=b.dataset.kind;IMP.note='';drawImp()});
 document.querySelectorAll('[data-icard]').forEach(b=>b.onclick=()=>{IMP.card=b.dataset.icard;drawImp()});
 const fi=$('#impFile'),dr=$('#drop');
 const go=f=>{if(f)processFile(f)};
 fi.onchange=()=>go(fi.files[0]);
 dr.ondragover=e=>{e.preventDefault();dr.classList.add('over')};dr.ondragleave=()=>dr.classList.remove('over');dr.ondrop=e=>{e.preventDefault();go(e.dataTransfer.files[0])};
 const pw=$('#pwGo');if(pw)pw.onclick=()=>processFile(IMP.file,$('#pdfPw').value);
}
function drawReview(el){const card=IMP.kind==='card';const c=impCard();const nc=IMP.newCard;const R=IMP.rows;const sel=R.filter(r=>r.on);const cnt=sel.filter(counts);const so=cnt.filter(r=>r.type==='out').reduce((s,r)=>s+r.amount,0),si=cnt.filter(r=>r.type==='in').reduce((s,r)=>s+r.amount,0);
 const pays=[...PAY_OUT,...PAY_IN.filter(p=>!PAY_OUT.some(q=>q[0]===p[0]))];
 el.innerHTML=`<div class="stack" style="max-width:860px">
 <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:end"><div><h2 style="font-size:28px;margin-bottom:4px">Revise ${R.length} lançamentos</h2><p class="mute sm" style="margin:0">${esc(IMP.file?.name||'')}</p></div>
  <div class="chips"><button class="chip" id="rvAll">Marcar todos</button><button class="chip" id="rvNone">Desmarcar</button><button class="chip" id="rvCancel">Cancelar importação</button></div></div>
 ${card?`<div class="card stack">
  <label class="f">Cartão<select id="rvCard"><option value="" ${IMP.target===''?'selected':''}>Escolha o cartão…</option>${cards().map(x=>`<option value="${esc(x.id)}" ${IMP.target===x.id?'selected':''}>${esc(x.name)}${x.last4?' final '+esc(x.last4):''}</option>`).join('')}<option value="new" ${IMP.target==='new'?'selected':''}>+ Cadastrar novo cartão</option></select></label>
  ${IMP.target==='new'&&nc?`<p class="hint" style="margin:0">${IMP.cardAI?.banco||IMP.cardAI?.nome?'Cartão novo reconhecido na fatura. Confira os dados:':'Preencha os dados do cartão:'}</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(7.5em,1fr));gap:8px">
   <label class="f" style="grid-column:1/-1">Nome<input type="text" id="ncName" value="${esc(nc.name)}" placeholder="Ex.: Nubank"></label>
   <label class="f">Fecha (melhor dia)<input type="number" min="1" max="31" id="ncClose" value="${nc.close}"></label>
   <label class="f">Vence dia<input type="number" min="1" max="31" id="ncDue" value="${nc.due}"></label>
   <label class="f">Final<input type="text" inputmode="numeric" maxlength="4" id="ncLast" value="${esc(nc.last4)}"></label>
   <label class="f">Titular<select id="ncOwner">${whoOptions(nc.owner||'')}</select></label></div>
  ${nc.guessed?'<p class="warn" style="margin:0">Não achei o dia de fechamento na fatura. Coloquei uma estimativa: confira no app do banco.</p>':''}`:''}
  <label class="f">Vencimento desta fatura<input type="date" id="rvDue" value="${IMP.due}"></label>
  <p class="mute sm" style="margin:0">Todos os itens entram na fatura que vence nesta data.${IMP.dueAI?' Data lida do documento.':''}</p></div>`:''}
 ${people().length?`<div class="card" style="display:flex;gap:10px;align-items:end;flex-wrap:wrap"><label class="f" style="flex:1 1 200px">De quem são estes gastos?<select id="rvBulk"><option value="">Manter o que foi sugerido</option>${[...people().map(p=>[p.id,p.name]),['split','Dividido']].map(([k,n])=>`<option value="${esc(k)}" ${IMP.bulkWho===k?'selected':''}>Tudo de ${esc(n)}</option>`).join('')}</select></label><span class="mute sm" style="flex:1 1 200px">Ou escolha item por item abaixo.</span></div>`:''}
 ${R.some(r=>r.dup)?'<p class="warn">Itens marcados como possível duplicado já existem com o mesmo valor e a mesma data (receitas: até 3 dias de diferença); vieram desmarcados.</p>':''}
 ${R.some(r=>r.cat===PAYF)?'<p class="warn">Pagamentos de fatura vieram desmarcados, pois as compras do cartão já são contadas na fatura.</p>':''}
 ${R.some(r=>r.cat===TRF||r.cat===INV)?`<p class="warn">Itens em "${TRF}" e "${INV}" são guardados, mas não contam como receita nem gasto.</p>`:''}
 <section class="card" style="padding-block:0 4px">${R.map((r,k)=>`<div class="rv ${r.on?'':'off'}" data-rv="${k}"><input type="checkbox" ${r.on?'checked':''} data-k="on" aria-label="Incluir">
  <div class="stack" style="gap:8px">
   <div style="display:flex;gap:8px;align-items:center"><input type="text" value="${esc(r.desc)}" data-k="desc" aria-label="Descrição" style="flex:1 1 0"><span style="flex:none" class="num ${r.type==='in'?'in':''}" style="font-weight:700">${r.type==='in'?'+':'−'} ${brl(r.amount)}</span></div>
   <div class="fs">
    <input type="date" value="${r.date}" data-k="date" aria-label="Data">
    <input type="text" value="${esc(r.place||'')}" data-k="place" placeholder="Local" aria-label="Local">
    <select data-k="cat" aria-label="Categoria">${[...(r.type==='in'?CAT_IN:catsOut()),...NEUT].map(x=>`<option ${x===r.cat?'selected':''}>${esc(x)}</option>`).join('')}</select>
    ${people().length?`<select data-k="who" aria-label="De quem">${whoOptions(r.who)}</select>`:''}
    <select data-k="type" aria-label="Tipo"><option value="out" ${r.type==='out'?'selected':''}>Saída</option><option value="in" ${r.type==='in'?'selected':''}>Entrada</option></select>
    ${card?'':`<select data-k="pay" aria-label="Forma">${pays.map(([v,n])=>`<option value="${v}" ${v===r.pay?'selected':''}>${n}</option>`).join('')}</select>`}
   </div>
   ${r.inst||r.dup?`<div class="sm">${r.inst?`<span class="pill">Parcela ${esc(r.inst)}</span> `:''}${r.dup?'<span class="pill fechada">Possível duplicado</span>':''}</div>`:''}
  </div></div>`).join('')}</section>
 <div class="card rvbar"><span class="sm"><b>${sel.length}</b> de ${R.length} selecionados<br>${so?`<b class="num out">− ${brl(so)}</b>`:''}${so&&si?' · ':''}${si?`<b class="num in">+ ${brl(si)}</b>${card?' estornos':''}`:''}</span><button class="btn pri" id="rvSave" ${sel.length&&(!card||IMP.target)?'':'disabled'}>Salvar ${sel.length}</button></div></div>`;
 el.querySelectorAll('[data-rv]').forEach(row=>{const r=R[+row.dataset.rv];row.querySelectorAll('[data-k]').forEach(inp=>{inp.onchange=()=>{const k=inp.dataset.k;if(k==='on'){r.on=inp.checked;drawReview(el);return}r[k]=inp.value;if(k==='type'&&!NEUT.includes(r.cat))r.cat=kwCat(r)||'Outros';if(k==='type'||k==='cat')drawReview(el)}})});
 const due=$('#rvDue');if(due)due.onchange=()=>IMP.due=due.value;
 const readNC=()=>{const nc=IMP.newCard;if(!nc||!$('#ncName'))return;nc.name=$('#ncName').value.trim();nc.close=Math.min(31,Math.max(1,+$('#ncClose').value||1));nc.due=Math.min(31,Math.max(1,+$('#ncDue').value||1));nc.last4=$('#ncLast').value.replace(/\D/g,'');nc.owner=$('#ncOwner').value};
 ['ncName','ncClose','ncDue','ncLast','ncOwner'].forEach(id=>{const e=$('#'+id);if(e)e.onchange=readNC});
 const rc=$('#rvCard');if(rc)rc.onchange=()=>{readNC();IMP.target=rc.value;if(rc.value==='new'&&!IMP.newCard)IMP.newCard={name:'',last4:'',due:10,close:3,guessed:true};const c2=impCard();if(c2&&!IMP.dueAI){const outs=R.filter(r=>r.type==='out').map(r=>r.date).sort();IMP.due=dueFor(c2,outs[outs.length-1]||today())}if(c2?.owner)R.forEach(r=>{if(!r.who)r.who=c2.owner});drawReview(el)};
 const bw=$('#rvBulk');if(bw)bw.onchange=()=>{readNC();IMP.bulkWho=bw.value;if(bw.value)R.forEach(r=>r.who=bw.value);drawReview(el)};
 $('#rvAll').onclick=()=>{R.forEach(r=>r.on=true);drawReview(el)};$('#rvNone').onclick=()=>{R.forEach(r=>r.on=false);drawReview(el)};
 $('#rvCancel').onclick=()=>{IMP.stage='pick';IMP.rows=[];drawImp()};
 $('#rvSave').onclick=async()=>{readNC();let cid=IMP.target;
  if(card&&cid==='new'){const nc=IMP.newCard;if(!nc.name){toast('Dê um nome ao cartão.');$('#ncName')?.focus();return}cid='c'+rid();S.cfg.cards[cid]={id:cid,name:nc.name,close:nc.close,due:nc.due,last4:nc.last4,owner:nc.owner||'',color:CARD_COL[cards().length%CARD_COL.length],paid:{}}}
  const b=$('#rvSave');b.disabled=true;b.textContent='Salvando…';const now=Date.now();const list=R.filter(r=>r.on);
  for(let k=0;k<list.length;k+=10){await Promise.all(list.slice(k,k+10).map(r=>{const t={id:'t_'+rid(),type:r.type,amount:Math.round(r.amount*100)/100,desc:r.desc||r.cat,cat:r.cat,pay:card?'card:'+cid:(r.pay||'debito'),date:r.date,place:r.place||'',who:r.who||'',src:'import',createdAt:now};if(card)t.due=IMP.due;if(r.inst)t.inst=r.inst;S.cfg.rules[norm(r.desc)]=r.cat;if(r.who)S.cfg.whoRules[norm(r.desc)]=r.who;return ST.putTx(t)}))}
  for(const RB of [S.cfg.rules,S.cfg.whoRules]){const keys=Object.keys(RB);if(keys.length>3000)keys.slice(0,keys.length-3000).forEach(k=>delete RB[k])}
  ST.putCfg();toast(list.length+' lançamentos importados.');IMP={...IMP,stage:'pick',rows:[],note:'',pw:false,newCard:null,cardAI:null,target:''};
  if(card)month=ym(IMP.due);view=card?'bills':'list';render()};
}

/* ---------- wiring ---------- */
$('#nav').onclick=e=>{const b=e.target.closest('button[data-v]');if(b){view=b.dataset.v;render();$('#main').scrollTop=0}};
$('#gear').onclick=()=>{view='cfg';render()};
$('#fab').onclick=()=>openSheet();
$('#mPrev').onclick=()=>{month=addM(month,-1);render()};$('#mNext').onclick=()=>{month=addM(month,1);render()};
$('#main').addEventListener('click',e=>{
 const tx=e.target.closest('[data-tx]');if(tx&&!e.target.closest('summary')){const t=S.tx[tx.dataset.tx];if(t)openSheet(t);return}
 const g=e.target.closest('[data-go]');if(g){if(g.dataset.go==='new')openSheet();else if(g.dataset.go==='newin')openSheet(null,'in');else{view=g.dataset.go;render()}return}
 const ft=e.target.closest('[data-ft]');if(ft){filt.type=ft.dataset.ft;render();return}
 const fw=e.target.closest('[data-fw]');if(fw){filt.who=fw.dataset.fw;render();return}
 const p=e.target.closest('[data-pay]');if(p){const[cid,due]=p.dataset.pay.split('|');const c=S.cfg.cards[cid];c.paid=c.paid||{};if(c.paid[due])delete c.paid[due];else c.paid[due]=true;ST.putCfg();render();return}
});
render();
ST.init();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
