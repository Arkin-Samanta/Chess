/* Simply Chess · Learn mode + Game review upgrade. Loaded after app.js.
   Uses the app's own Stockfish plumbing (sfLoad / sfSetup / sfPos). Everything is keyed off Stockfish's evaluation. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const WP=cp=>50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,cp))))-1);       // win % for the side that is ahead by cp
const ACCY=l=>Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*l)-3.1669));                  // per-move accuracy from win-% lost
const SYM={B:'!!',G:'!',b:'★',e:'✓',g:'✓',i:'?!',m:'?',x:'??'};
Object.assign(QL,{B:'Brilliant',G:'Great',e:'Excellent',g:'Good'});
Object.assign(QG,{B:'!!',G:'!',b:'★',e:'',g:'',i:'?!',m:'?',x:'??'});
window.badgeSym=q=>SYM[q]||'';

/* ---------- classification (win-% lost vs the engine's best line) ---------- */
function cq(bv,av,same){
 let l=same?0:Math.max(0,WP(bv)-WP(av));
 if(!same&&bv>9e4&&av<9e4)l=Math.max(l,12);                                                  // missed a forced mate
 return{wl:l,q:same?'b':l<=2?'e':l<=5?'g':l<=10?'i':l<=20?'m':'x'}}
function sacrifice(P,M,i){const s=P[i],m=M[i],pn=P[i+1],pc=s.b[m.f];if(!pc||'PK'.includes(pc[1]))return 0;
 const me=s.t,op=pn.t,val=V[pc[1]]-(m.cp?V[m.cp[1]]:0);if(val<250||!att(pn.b,m.t,op))return 0;
 if(!att(pn.b,m.t,me))return 1;
 const lo=Math.min(1e9,...gen({...pn,t:op,ep:-1}).filter(x=>x.t==m.t).map(x=>V[pn.b[x.f][1]]||0));return lo+150<=V[pc[1]]?1:0}
const _grade=window.grade;
window.grade=function(P,M,i,EV){
 const x=_grade(P,M,i,EV),r=cq(x.bv,x.av,x.same);x.wl=r.wl;x.q=r.q;
 x.n=x.n.map(t=>t.replace(/ \((?:−|-)?\d{3,}\.\d\)/,x.av<-9e4?' — the move played allows a forced mate':''));
 const v2=EV&&EV[i]?EV[i].v2:null;
 if(v2!=null&&(x.q=='b'||x.q=='e')){const wb=WP(x.bv),wa=WP(x.av),rec=i&&M[i-1].cp&&M[i].cp&&M[i-1].t==M[i].t;
  if(WP(x.bv)-WP(v2)>=14&&wb<94&&wa>=42&&!rec&&!inChk(P[i])){x.q='G';x.n.unshift('The only strong move');if(wb<82&&sacrifice(P,M,i)){x.q='B';x.n[0]='A brilliant sacrifice'}}}
 return x};

/* ---------- Stockfish: best + second-best line ---------- */
async function sfPos2(E,S0,mv,ms){
 const vr=VR!='std'&&vres(S0);if(vr)return{v:vr.w?(vr.w==S0.t?1e5:-1e5):0,m:null};
 const Ls=legal(S0);if(!Ls.length)return{v:inChk(S0)?-1e5:(VR=='anti'?1e5:0),m:null};
 const base=VR=='960'?'position fen '+fen960(home())+' moves '+mv.join(' '):'position startpos moves '+mv.join(' ');
 const L=await E.run([base,'go movetime '+ms],/^bestmove/,ms+9000),sc=(k,n)=>k=='cp'?+n:(+n>0?1:-1)*(1e5-Math.abs(+n)),got={};
 for(let i=L.length-1;i>=0;i--){const m=/multipv (\d+) score (cp|mate) (-?\d+)/.exec(L[i]);if(m&&!(m[1] in got))got[m[1]]=sc(m[2],m[3])}
 if(got[1]==null)for(let i=L.length-1;i>=0;i--){const m=/score (cp|mate) (-?\d+)/.exec(L[i]);if(m){got[1]=sc(m[1],m[2]);break}}
 let bm=null;const bl=L.find(l=>/^bestmove/.test(l));if(bl){const u=bl.split(' ')[1];if(u&&u!='(none)')bm=uciMove(S0,u)}
 return{v:got[1]||0,v2:Ls.length>1&&got[2]!=null?got[2]:null,m:bm}}

/* ---------- Game review: analyse, classify, then auto-play like chess.com ---------- */
const MS=240,tick0=()=>new Promise(r=>setTimeout(r,0));
async function review(){
 if(!(over||spec)||(RV&&!RV.v)||!stack.length)return;
 const P=RV?RV.P:[...stack.map(x=>x[0]),S],M=RV?RV.M:[...stack.slice(1).map(x=>x[1]),last],n=M.length,g=gid,it=[],R=RV={P,M,n,k:n,it,busy:1,p:0};
 rvw=1;document.body.classList.add('rv');rvUI();let EV=null;
 if(VR!='sq'&&cu.sf){R.msg='Loading Stockfish…';rvUI();const E=await sfLoad();if(g!=gid||RV!==R)return;
  if(E){try{await sfSetup(E);await E.run(['setoption name MultiPV value 2','isready'],/readyok/,7000);const mv=M.map(mvUci);EV=[];
    for(let i=0;i<=n;i++){if(g!=gid||RV!==R)return;R.msg='Stockfish is analyzing…';EV[i]=await sfPos2(E,P[i],mv.slice(0,i),MS);R.p=i+1;rvUI()}}
   catch(e){EV=null}finally{try{await E.run(['setoption name MultiPV value 1','isready'],/readyok/,7000)}catch(e){}}}}
 R.eng=EV?'Stockfish':'Built-in engine';R.ev=EV;R.msg='Grading the moves…';R.p=0;rvUI();
 for(let i=0;i<n;i++){if(g!=gid||RV!==R)return;const x=grade(P,M,i,EV);x.san=sn[i];it.push(x);R.p=i+1;rvUI();await tick0()}
 R.busy=0;
 const idx=it.map((x,i)=>[x,i+1]),neg=idx.filter(a=>'imx'.includes(a[0].q)&&a[0].wl>=8).sort((a,b)=>b[0].wl-a[0].wl).slice(0,6),pos=idx.filter(a=>a[0].q=='B'||a[0].q=='G').slice(0,4);
 R.km=[...neg,...pos].map(a=>a[1]).sort((a,b)=>a-b);
 R.auto=1;R.ph=0;R.spd=R.spd||1;go(0);sched(800)}
function sched(ms){const R=RV;if(!R)return;clearTimeout(R.tm);R.tm=setTimeout(step,ms/(R.spd||1))}
function step(){const R=RV;if(!R||R.busy||!R.auto)return;
 if(R.ph==1){R.ph=0;go(R.k,1);return sched(2400)}                                              // 2nd beat on a mistake: show the better move
 if(R.k>=R.n){R.auto=0;R.done=1;rvUI();return}
 const k=R.k+1,q=R.it[k-1].q;go(k,0);
 if('imx'.includes(q)){R.ph=1;return sched(1700)}                                              // criticism: slow down and explain
 sched(q=='B'||q=='G'?2400:320)}                                                               // quiet moves fly by
function stop(){const R=RV;if(R){R.auto=0;clearTimeout(R.tm)}}
window.review=review;$('#rw').onclick=review;
const _close=window.rvClose;window.rvClose=function(){stop();return _close.apply(this,arguments)};
$('#mv').addEventListener('click',e=>{const R=RV;if(!R||!R.it)return;const b=e.target.closest('button'),eg=e.target.closest('.eg');
 if(b&&b.dataset.p){e.stopImmediatePropagation();if(R.auto)stop();else{if(R.k>=R.n)go(0);R.auto=1;R.ph=0;sched(250)}rvUI();return}
 if(b&&b.dataset.sp){e.stopImmediatePropagation();R.spd=R.spd==1?2:R.spd==2?4:1;if(R.auto)sched(200);rvUI();return}
 if(eg||(b&&(b.dataset.k!=null||b.dataset.g||b.dataset.m||b.dataset.a)))stop()},true);
addEventListener('keydown',e=>{if(!RV||!RV.it||RV.busy||/INPUT|SELECT|TEXTAREA/.test((e.target.tagName||'')))return;
 if(e.key=='ArrowRight'){stop();go(RV.k+1)}else if(e.key=='ArrowLeft'){stop();go(RV.k-1)}else if(e.key==' '){e.preventDefault();const b=$('#mv [data-p]');b&&b.click()}});

const _rvUI=window.rvUI;
window.rvUI=function(){
 const R=RV;if(!R||R.busy||!R.it)return _rvUI();
 const el=$('#mv'),W={w:'White',b:'Black'},p=R.a?R.k-1:R.k,
  cp=R.ev&&R.ev[p]?(R.P[p].t=='w'?1:-1)*R.ev[p].v:(p?R.it[p-1].e:0),wp=WP(cp),
  et=Math.abs(cp)>9e4?'M'+(1e5-Math.abs(cp)):(cp>=0?'+':'')+(cp/100).toFixed(1),x=R.k?R.it[R.k-1]:null;
 const side=c=>{const a=R.it.filter((y,i)=>R.P[i].t==c),n={};a.forEach(y=>n[y.q]=(n[y.q]||0)+1);
  const ac=a.length?Math.round(a.reduce((s,y)=>s+ACCY(y.wl||0),0)/a.length):100;
  return `<div class="sm"><small>${W[c]}${ai&&c==me?' · you':''}</small><b>${ac}<i>%</i></b><span class="chs">${'BGbegimx'.split('').filter(q=>n[q]).map(q=>`<span class="uu q${q}" title="${QL[q]}">${SYM[q]} ${n[q]}</span>`).join('')}</span></div>`};
 const ply=R.k?(R.k%2?Math.ceil(R.k/2)+'.':Math.ceil(R.k/2)+'…')+' ':'';
 el.innerHTML=`<div class="rvh"><b>Game review${R.eng?' · '+R.eng:''}</b><button class="btn" id="rvx">Close</button></div>`
 +`<div class="rc top"><button class="btn" data-g="f" aria-label="Start">⏮\uFE0E</button><button class="btn" data-g="-1" aria-label="Previous">‹</button><button class="btn pri" data-p="1">${R.auto?'❚❚ Pause':R.done?'↻ Replay':'▶\uFE0E Auto review'}</button><button class="btn" data-g="1" aria-label="Next">›</button><button class="btn" data-g="l" aria-label="End">⏭\uFE0E</button><button class="btn" data-sp="1" title="Auto-review speed">${R.spd||1}×</button></div>`
 +`<div class="rvd">${x?`<b class="cq q${x.q}"><i class="bdg inl q${x.q}">${SYM[x.q]}</i> ${ply}${x.san} · ${QL[x.q]}</b> ${x.t.map(y=>`<i class="tc">${y}</i>`).join('')}<div>${x.n.join(' · ')}</div>${'imxeg'.includes(x.q)?`<button class="btn" data-a="1">${R.a?'Show the move played':'Show the better move'}</button>`:''}`:'Press Auto review, tap a move, or use ‹ › to step through.'}</div>`
 +`<div class="evb" title="Evaluation (White's view)"><i style="width:${wp.toFixed(1)}%"></i><b>${et}</b></div>`
 +`<div class="rvs">${side('w')+side('b')}</div>${gfx()}`
 +`<div class="rvl">${R.it.map((y,i)=>`<button class="rm q${y.q}${R.k==i+1?' on':''}" data-k="${i+1}">${i%2?'':(i/2+1)+'. '}${y.san}${QG[y.q]?' '+QG[y.q]:''}${y.t.includes('Fork')?' ⚡':''}</button>`).join('')}</div>`}

/* ---------- Learn mode (vs computer): Stockfish rates every move you play ---------- */
const LN={ev:new Map(),cls:new Map(),sg:-1,best:null,mine:null};
const lnOn=()=>!!(cu.ln&&cu.sf&&ai&&!net&&VR!=='sq'&&!rvw&&!spec);
const memo={sn:null,mv:[]};const mvs_=()=>{if(memo.sn!==sn||memo.l!==last){memo.sn=sn;memo.l=last;memo.mv=curMoves()}return memo.mv};
window.mq=i=>{if(!LN.cls.size||rvw)return'';const c=LN.cls.get(mvs_().slice(0,i+1).join(' '));return c?` <i class="mq q${c.q}">${SYM[c.q]}</i>`:''};
window.badgeInfo=()=>{
 if(rvw&&RV&&RV.it&&RV.k&&!RV.a){const x=RV.it[RV.k-1];return x?{sq:RV.M[RV.k-1].t,q:x.q}:null}
 const m=LN.mine;if(rvw||!m||!m.q)return null;const cur=mvs_().join(' ');if(cur!==m.key&&!cur.startsWith(m.key+' '))return null;
 const p=S.b[m.sq];return p&&p[0]===me?{sq:m.sq,q:m.q}:null};      // stays on your piece after the computer replies
function placeBadge(){document.querySelectorAll('.board .bdg').forEach(x=>x.remove());const b=window.badgeInfo();if(!b)return;
 document.querySelectorAll(`.board .sq[data-i="${b.sq}"]`).forEach(s=>s.insertAdjacentHTML('beforeend',`<i class="bdg q${b.q}">${SYM[b.q]}</i>`))}
function coach(h,q){let el=$('#coach');if(!el){el=document.createElement('div');el.id='coach';$('.log').prepend(el)}el.hidden=!h;el.className=q?'q'+q:'';el.innerHTML=h||''}
function evalPos(Sx,mv){const k=mv.join(' ');if(LN.ev.has(k))return LN.ev.get(k);
 const p=(async()=>{const E=await sfLoad();if(!E)throw 0;if(LN.sg!==gid){await sfSetup(E);LN.sg=gid}return sfPos(E,Sx,mv,260)})();
 LN.ev.set(k,p);p.catch(()=>LN.ev.delete(k));return p}
const prefetch=()=>{if(lnOn()&&!over&&S.t===me)evalPos(S,curMoves()).catch(()=>{})};
const TXT={b:'Best move',e:'Excellent',g:'Good move',i:'Inaccuracy',m:'Mistake',x:'Blunder'};
async function learn(Sb,mvb,m,Sa,after,gi){
 const key=after.join(' ');LN.mine={key,sq:m.t,q:null};coach('<span class="spin"></span> Checking your move…','');
 try{const[b,a]=await Promise.all([evalPos(Sb,mvb),evalPos(Sa,after)]);
  if(gi!==gid||rvw)return;
  const same=!!(b.m&&b.m.f==m.f&&b.m.t==m.t&&b.m.pr==m.pr),r=cq(b.v,-a.v,same),bs=b.m&&!same?san(Sb,b.m,legal(Sb)):'';
  LN.cls.set(key,{q:r.q,best:b.m});mvList();
  if(LN.mine&&LN.mine.key===key){LN.mine.q=r.q;LN.best=b.m;placeBadge();
   coach(`<i class="bdg inl q${r.q}">${SYM[r.q]}</i> <b>${TXT[r.q]}</b>${bs&&'imx'.includes(r.q)?` · better was <span class="uu">${bs}</span> <button class="btn" data-lc="1">Show</button>`:''}`,r.q)}
 }catch(e){if(gi===gid)coach('Learn mode can’t reach Stockfish right now. Check your connection, or Settings → Stockfish analysis.','x')}}
const _play=window.play;
window.play=function(m){
 const my=lnOn()&&S.t===me&&!over,Sb=S,mvb=my?curMoves():null,gi=gid;
 const r=_play.apply(this,arguments);
 try{if(my)learn(Sb,mvb,m,S,curMoves(),gi);else prefetch()}catch(e){}
 return r};
const _ng=window.newGame;
window.newGame=function(){const r=_ng.apply(this,arguments);LN.cls.clear();LN.best=null;LN.mine=null;coach('');prefetch();return r};
const _un=$('#un').onclick;$('#un').onclick=function(){const r=_un.apply(this,arguments);LN.mine=null;coach('');placeBadge();return r};
const _ac=window.applyCu;window.applyCu=function(){if(cu.ln&&!cu.sf)cu.sf=1;const r=_ac.apply(this,arguments);if(cu.ln)prefetch();else coach('');return r};
document.addEventListener('click',e=>{const b=e.target.closest('#coach [data-lc]');if(b&&LN.best){hnt=LN.best;draw()}});
})();
