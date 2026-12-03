/* Simply Chess · shell. Navigation, screens, parallax and quick settings.
   It WRAPS the original app.js functions (never replaces them) and re-uses the original DOM nodes,
   so every original handler, setting, account flow, saved game and shared link keeps working. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],B=document.body,W=window;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const PAGES={ovm:'play',ovs:'settings'};
let cur='home',from='home',live=0;

/* ---------- router ---------- */
function go(n){
 if(n!==cur){
  if(cur==='home'||cur==='game')from=cur;
  cur=n;B.dataset.screen=n;
  for(const id in PAGES)if(PAGES[id]!==n)$('#'+id).classList.remove('show');
  closeQS();
  $$('#nav .tab').forEach(t=>t.classList.toggle('on',t.dataset.nav===n));
  if(n!=='game')scrollTo(0,0)}
 render(n)}
function render(n){
 if(n==='home'){chip();$('#resume').hidden=!live}
 else if(n==='account')renderAcct();else if(n==='history')renderHist();else if(n==='profile')renderProf()}
const back=()=>from==='game'&&live?'game':'home';
function nav(n){
 if(n==='back')return go(back());
 if(n==='play'){if(cur!=='play')$('#hpl').click();return go('play')}      // original handler: syncSeg + open setup (+ lobby)
 if(n==='settings'){if(cur!=='settings')$('#hst').click();return go('settings')}
 if(n==='account'||n==='history'||n==='profile')homeUI();
 go(n)}
document.addEventListener('click',e=>{const n=e.target.closest('[data-nav]');if(n){e.preventDefault();nav(n.dataset.nav)}});
$('#resume').onclick=()=>go('game');

/* keep in sync with the original overlay code (it toggles .show on these) */
const mo=new MutationObserver(ms=>{for(const m of ms){const el=m.target,on=el.classList.contains('show');
 if(el.id==='ovh'){if(on){el.classList.remove('show');go('home')}}
 else if(PAGES[el.id]){if(on)go(PAGES[el.id]);else if(cur===PAGES[el.id])go(back())}}});
['ovh','ovm','ovs'].forEach(id=>mo.observe($('#'+id),{attributes:true,attributeFilter:['class']}));

/* wrap original functions (global function declarations are resolved at call time) */
const wrap=(name,fn)=>{const o=W[name];if(typeof o!=='function')return;W[name]=function(){const r=o.apply(this,arguments);try{fn.apply(this,arguments)}catch(e){console.error(e)}return r}};
wrap('newGame',()=>{live=1;go('game')});
wrap('openGame',i=>{if(PF.g[i]){live=1;go('game')}});
wrap('homeUI',()=>{chip();if(cur==='history')renderHist();if(cur==='profile')renderProf();if(cur==='account')renderAcct()});
wrap('applyCu',()=>{B.dataset.ac=cu.ac||0;B.dataset.gl=cu.gl==null?1:cu.gl});
wrap('cuUI',()=>{$$('#ovs [data-x]').forEach(b=>{const k=b.dataset.k,v=cu[k]==null?(k==='gl'?1:0):cu[k];b.classList.toggle('on',+b.dataset.v===+v)});refreshQS()});
const hh=()=>{if(/^#(g|room)-/.test(location.hash)){live=1;go('game')}};   // shared game / room links
addEventListener('hashchange',hh);

/* ---------- data screens (all numbers come from the saved profile PF; nothing is invented) ---------- */
const VNm=k=>(typeof VN!=='undefined'&&VN[k])||k;
const KIND={guest:'Guest',google:'Google',claude:'Claude'};
function chip(){const a=$('#chav'),g=PF.kind==='guest';a.textContent=(PF.name||'?')[0].toUpperCase();a.style.background=PF.col||'';$('#chnm').textContent=g?'Sign in':PF.name+' · '+((PF.r&&PF.r.std)||1200)}
let gT=0;
function ensureGoogle(){const g=$('#gbtn');if(PF.kind!=='guest'||!g||g.children.length||Date.now()-gT<10000)return;gT=Date.now();try{googleIn()}catch(e){}}
const RULES=[['y','✓','Rated','Standard chess against another signed-in player, in the online lobby or through a friend invite.'],['n','✕','Not rated','Games against the computer, same-device games, every variant, and games against guests.']].map(([c,i,t,d])=>`<li class="${c}"><i>${i}</i><span><b>${t}</b><br><small style="color:var(--mut)">${d}</small></span></li>`).join('');
function renderAcct(){
 const p=PF,acc=p.kind!=='guest';
 $('#acct-elo').innerHTML=acc?`<div class="elo"><b>${(p.r&&p.r.std)||1200}</b><span>Elo · ${p.w|0}W ${p.l|0}L ${p.d|0}D in rated games</span></div>`:'<h3>Create your account</h3><p class="em" style="margin:6px 0 0">Sign in with Google to get an Elo rating and play rated games against other signed-in players.</p>';
 $('#acct-rules').innerHTML=RULES;if(!acc)ensureGoogle();
 $('#acct-info').innerHTML=[['Account type',KIND[p.kind]||p.kind],['Display name',p.name],['Saved games',(p.g||[]).length],
  ['Storage',typeof DBH!=='undefined'&&DBH?'Synced with your Claude account':'This browser']].map(([a,b])=>`<div><span>${a}</span><b>${E(b)}</b></div>`).join('')}
const res=x=>x.c?(x.r==='1/2-1/2'?'d':((x.r==='1-0')===(x.c==='w')?'w':'l')):'d';
const badge=x=>x.c?res(x).toUpperCase():(x.r==='1/2-1/2'?'½':x.r==='1-0'?'1–0':x.r==='0-1'?'0–1':'·');
const fdate=t=>t?new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'';
const MODE={online:'Online',bot:'vs Computer',local:'With a friend'};
const row=(x,i)=>`<button class="hrow" data-g="${i}"><b class="rb ${res(x)}">${badge(x)}</b><span class="hm"><strong>${E(VNm(x.v||'std'))} · ${E(x.o)}</strong><small>${fdate(x.t)}${MODE[x.m]?' · '+MODE[x.m]:''}</small></span>${x.d?`<em class="dl ${x.d>0?'up':'dn'}">${x.d>0?'+':''}${x.d}</em>`:'<em></em>'}</button>`;
function renderHist(){
 const g=PF.g||[];
 $('#hist-list').innerHTML=g.length?g.map(row).join(''):'<p class="empty">No finished games yet. Play one and it will be saved here.</p>'}
function renderProf(){
 const p=PF,g=p.g||[],acc=p.kind!=='guest',w=p.w|0,l=p.l|0,d=p.d|0,t=w+l+d;
 const pct=t?Math.round(w/t*100)+'%':'—',rt=acc?((p.r&&p.r.std)||1200):'—';
 const C=2*Math.PI*52;let o=0;
 const ring=`<circle r="52" cx="70" cy="70" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14"/>`+[[w,'#34c759'],[d,'#8e9bb3'],[l,'#ff453a']].map(([n,c])=>{const f=t?n/t:0,s=f?`<circle r="52" cx="70" cy="70" fill="none" stroke="${c}" stroke-width="14" stroke-dasharray="${(f*C).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-o*C).toFixed(1)}" transform="rotate(-90 70 70)"/>`:'';o+=f;return s}).join('')+`<text x="70" y="77" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${pct}</text>`;
 const ds=g.slice(0,24).reverse().map(x=>x.d|0).filter(Boolean),mx=Math.max(8,...ds.map(Math.abs));
 const bars=ds.length?`<svg class="bars" viewBox="0 0 ${ds.length*10} 80" preserveAspectRatio="none"><line x1="0" x2="${ds.length*10}" y1="40" y2="40" stroke="rgba(255,255,255,.18)"/>${ds.map((v,i)=>{const h=Math.max(2,Math.abs(v)/mx*36);return`<rect x="${i*10+2}" width="6" rx="2" y="${v>0?40-h:40}" height="${h}" fill="${v>0?'#34c759':'#ff453a'}"/>`}).join('')}</svg>`:'<p class="empty">Rated games will chart your rating changes here.</p>';
  $('#prof').innerHTML=`<div class="ph"><button class="btn back" data-nav="back">‹ Back</button><h1>Profile</h1></div>
<div class="pnl glass"><div class="pf-hd"><div class="av" style="background:${E(p.col||'')}">${E((p.name||'?')[0].toUpperCase())}</div><div><h2 style="font-size:30px;letter-spacing:-.03em">${E(p.name)}</h2><small style="color:var(--mut)">${acc?E(KIND[p.kind]||p.kind)+' account':'Guest · unrated'}</small></div></div>
<div class="stats"><div class="stat"><small>Elo</small><b>${rt}</b></div><div class="stat w"><small>Wins</small><b>${w}</b></div><div class="stat"><small>Draws</small><b>${d}</b></div><div class="stat l"><small>Losses</small><b>${l}</b></div><div class="stat"><small>Win rate</small><b>${pct}</b></div></div><p class="em" style="margin:0;color:var(--mut)">Wins, draws, losses and win rate count rated games only (Standard chess against signed-in players).</p></div>
<div class="g2"><div class="pnl glass"><h3>Results</h3><div class="chart"><svg viewBox="0 0 140 140">${ring}</svg><div class="lg"><span><i style="background:#34c759"></i>${w} won</span><span><i style="background:#8e9bb3"></i>${d} drawn</span><span><i style="background:#ff453a"></i>${l} lost</span></div></div></div>
<div class="pnl glass"><h3>Rating changes${ds.length?' · last '+ds.length+' rated games':''}</h3>${bars}</div></div>
<div class="g2"><div class="pnl glass"><h3>What counts toward Elo</h3><ul class="rules">${RULES}</ul></div>
<div class="pnl glass"><h3>Recent games</h3><div class="hl">${g.length?g.slice(0,5).map(row).join(''):'<p class="empty">No finished games yet.</p>'}</div></div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('.hrow[data-g]');if(b)openGame(+b.dataset.g)});

/* ---------- re-use original nodes inside the new screens ---------- */
$('#acct-slot').append($('#ovh .pf'),$('#hsi'));            // avatar, name, rating line, sign out + Google/Claude buttons (original handlers stay bound)
(()=>{const c=$('#ovm .card'),b=document.createElement('button');b.className='btn back';b.dataset.nav='back';b.textContent='‹ Back';c.prepend(b);c.querySelector('h2').textContent='Play'})();
(()=>{ /* Play: rated/casual note + Learn mode toggle (shown with the computer settings) */
 const c=$('#ovm .card'),n=document.createElement('p');n.id='rnote';c.insertBefore(n,$('#go'));
 const lr=document.createElement('label');lr.className='tr';lr.innerHTML='<span>Learn mode<small>Stockfish rates every move you play</small></span><input type="checkbox" class="tg" data-t="ln">';$('#dr').append(lr);
 const upd=()=>{const acc=PF.kind!=='guest',v=cfg.v||'std';let t,r=0;
  if(cfg.o==='on'){if(v!=='std')t='<b>Casual game</b> · variants never change your Elo.';else if(acc){t='<b>Rated game</b> · Standard chess against a signed-in player changes your Elo.';r=1}else t='<b>Casual game</b> · sign in with Google to play rated games.'}
  else if(cfg.o==='fr')t='<b>Same-device game</b> · not rated.';else t='<b>Practice game</b> · games against the computer never change your Elo.'+(cu.ln?' Learn mode is on.':'');
  n.innerHTML=t;n.className=r?'rated':''};
 $('#ovm').addEventListener('click',()=>setTimeout(upd,0));
 $('#ovm').addEventListener('change',e=>{const t=e.target.dataset&&e.target.dataset.t;if(t){cu[t]=+e.target.checked;applyCu();cuUI()}upd()});
 new MutationObserver(upd).observe($('#ovm'),{attributes:true,attributeFilter:['class']});upd()})();
(()=>{ /* Settings: same controls, grouped into categories, plus new customisation */
 const c=$('#ovs .card'),sd=$('#sd'),mk=(t,n)=>{const s=document.createElement('section');s.className='cat';const h=document.createElement('h3');h.textContent=t;s.append(h,...n);return s};
 const tg=k=>c.querySelector('.tg[data-t="'+k+'"]').closest('label'),tgs=ks=>{const d=document.createElement('div');d.className='tgs';d.append(...ks.map(tg));return d};
 const grp=(label,k,items)=>{const d=document.createElement('div');d.innerHTML=`<label>${label}</label><div class="sws">${items.map((it,i)=>`<button data-k="${k}" data-v="${i}" data-x="1" class="sw" aria-label="${label}: ${it[0]}" title="${it[0]}" style="background:${it[1]}"></button>`).join('')}</div>`;return d};
 const ui=document.createElement('label');ui.className='tr';ui.innerHTML='UI click sounds<input type="checkbox" class="tg" data-t="us">';
 const ln=document.createElement('label');ln.className='tr';ln.innerHTML='Learn mode (rate my moves vs computer)<input type="checkbox" class="tg" data-t="ln">';
 c.querySelector('h2').textContent='Settings';
 const bk=document.createElement('button');bk.className='btn back';bk.dataset.nav='back';bk.textContent='‹ Back';c.prepend(bk);
 const bgOwn=$('#bgu').closest('.row').parentElement,sp=$('#ssp').parentElement,pre=[$('#sbt').parentElement,$('#sps').parentElement];
 const cats=[
  mk('Appearance',[...pre,grp('Accent','ac',[['Blue','linear-gradient(135deg,#5aa9ff,#2b78e4)'],['Teal','linear-gradient(135deg,#4fd6c4,#169989)'],['Violet','linear-gradient(135deg,#a99bff,#6a52e6)'],['Silver','linear-gradient(135deg,#cfd6e4,#7d889e)'],['Rose','linear-gradient(135deg,#ff8fb0,#e0507f)']]),grp('Glass','gl',[['Light','rgba(255,255,255,.14)'],['Standard','rgba(255,255,255,.36)'],['Deep','rgba(255,255,255,.62)']])]),
  mk('Background',[$('#sbg').parentElement,bgOwn]),
  mk('Board & gameplay',[sp,tgs(['an','hn','lm','co','tx','aq','pm','zn'])]),
  mk('Sound, engine & learning',[(()=>{const d=tgs(['sn']);d.append(ui,tg('sf'),ln);return d})()])];
 $$('#ovs .card>.tgs').forEach(x=>{if(!x.children.length)x.remove()});
 cats.forEach(x=>c.insertBefore(x,sd))})();

/* ---------- quick settings (in game) ---------- */
const qs=$('#qs'),qb=$('#qsb');
const QT=[['pm','Premoves'],['hn','Move hints'],['lm','Highlight last move'],['co','Coordinates'],['an','Animations'],['sn','Sound effects'],['us','UI click sounds'],['ln','Learn mode (vs computer)'],['aq','Auto-queen promotion'],['zn','Zen mode in games']];
qs.innerHTML=`<div class="qh"><b>Quick settings</b><button class="btn" id="qx">Done</button></div>
<div><h3>Board</h3><div class="sws" id="qbt"></div></div><div><h3>Pieces</h3><div class="sws" id="qps"></div></div>
<div><h3>Animation speed</h3><div class="seg" id="qsp"><button data-k="sp" data-v="0">Slow</button><button data-k="sp" data-v="1">Normal</button><button data-k="sp" data-v="2">Fast</button></div></div>
<div class="tgs">${QT.map(([k,l])=>`<label class="tr">${l}<input type="checkbox" class="tg" data-t="${k}"></label>`).join('')}</div>
<button class="btn" id="qall">All settings…</button>`;
function refreshQS(){$('#qbt').innerHTML=$('#sbt').innerHTML;$('#qps').innerHTML=$('#sps').innerHTML;$$('#qsp button').forEach(x=>x.classList.toggle('on',+x.dataset.v===cu.sp))}
function closeQS(){qs.classList.remove('open');qb.setAttribute('aria-expanded','false')}
qb.onclick=()=>{const o=!qs.classList.contains('open');if(o)cuUI();qs.classList.toggle('open',o);qb.setAttribute('aria-expanded',String(o))};
qs.addEventListener('change',e=>{const t=e.target.dataset&&e.target.dataset.t;if(t){cu[t]=+e.target.checked;applyCu();cuUI()}});
qs.addEventListener('click',e=>{
 const b=e.target.closest('button[data-k]');
 if(b){cu[b.dataset.k]=+b.dataset.v;applyCu();cuUI();try{draw()}catch(_){}return}
 if(e.target.closest('#qx'))closeQS();else if(e.target.closest('#qall')){closeQS();nav('settings')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeQS()});
$('header').insertBefore(qb,$('#nw'));$('#qsz').onclick=qb.onclick;       // quick settings lives in the game controls (floating button in zen mode)

/* ---------- home: cursor parallax (lerped rAF), reacting light, ambient particles ---------- */
const home=$('#sc-home'),bgx=$('#bgx'),kpl=$('#kpl');
let tx=0,ty=0,cx=0,cy=0,raf=0;
function loop(){
 cx+=(tx-cx)*.075;cy+=(ty-cy)*.075;
 const a=cx.toFixed(4),b=cy.toFixed(4);
 home.style.setProperty('--mx',a);home.style.setProperty('--my',b);bgx.style.setProperty('--mx',a);bgx.style.setProperty('--my',b);
 kpl.setAttribute('x',(28+cx*26).toFixed(1));kpl.setAttribute('y',(6+cy*20).toFixed(1));
 raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.0006?requestAnimationFrame(loop):0}
addEventListener('pointermove',e=>{
 if(cur!=='home'||reduce.matches||!fine.matches)return;      // touch devices use the CSS ambient drift instead
 tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
if(!reduce.matches){const P=$('#pts');for(let i=0;i<16;i++){const e=document.createElement('i');e.className='pt';
 e.style.cssText=`--x:${(Math.random()*100).toFixed(1)}%;--y:${(Math.random()*100).toFixed(1)}%;--s:${(2+Math.random()*4).toFixed(1)}px;--t:${(9+Math.random()*10).toFixed(1)}s;animation-delay:-${(Math.random()*12).toFixed(1)}s`;P.append(e)}}

/* ---------- init ---------- */
const br=$('header .brand');if(br&&br.lastChild&&br.lastChild.nodeType===3)br.lastChild.textContent='Home';
document.title='Simply Chess';
W.applyCu();W.cuUI();chip();
$$('#nav .tab').forEach(t=>t.classList.toggle('on',t.dataset.nav===cur));
hh();                                                       // opening a shared link goes straight to the game
W.__sc={go,nav,get cur(){return cur}};
})();
