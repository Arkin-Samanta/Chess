const $=s=>document.querySelector(s),F='abcdefgh',V={P:100,N:320,B:330,R:500,Q:900,K:0,S:900},
DN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],
DQ=[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],
ks=(b,c)=>b.indexOf(c+'K'),sq=i=>F[i&7]+(8-(i>>3)),bur=c=>[...Array(8)].map((_,i)=>`<u style="--a:${i*45}deg;--c:${c}"></u>`).join(''),NAME={P:'Pawn',N:'Knight',B:'Bishop',R:'Rook',Q:'Queen',S:'Pawn'},LVN=['','Easy','Medium','Hard','Expert'],
pc=(p,c,s='',k=ps)=>`<svg class="${c}" style="${s}" viewBox="0 0 100 100">${c&&c.includes('pc')&&!c.includes('gh')?'<ellipse cx="50" cy="91" rx="27" ry="4.5" fill="rgba(0,0,0,.26)"/>':''}<use href="#${p[1]=='S'?'P':p[1]}" fill="url(#g${p[0]}${PSS[k]})" stroke="${STK[k][p[0]=='w'?0:1]}" stroke-width="2.3" stroke-linejoin="round"/>${p[1]=='S'&&p[0]==me?'<path d="M36 24l4-12 10 7 10-7 4 12z" fill="#ffd60a" stroke="#8a6a00" stroke-width="1.6"/>':''}</svg>`;
let S,last,sn,stack,sel=-1,tg=new Map,L=[],chk=-1,cfg={s:'w',o:'ai',l:'2',m:'0',i:'0',v:'std',sd:0,b:'2'},me='w',ai=null,over=0,busy=0,fresh=0,intro=0,gid=0,lt=0,clk=null,lost=null,win=null,rh='',rs='',pend,nd=0,ps=0,dr=null,nc=0,hov=null,hnt=null,rsg=null,ac,nodes=0,dl=1/0,net=null,VR='std',SD=1,pre=null,SQP=0,fb1=0,lpv=null,pmc=null,dqf=0,dq=null,SFp=null,hb=0;

function home(){let b=Array(64).fill(null),o='RNBQKBNR',rf={K:7,Q:0},c={wK:1,wQ:1,bK:1,bQ:1};
 if(VR=='960'){let z=SD;const rn=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},x=Array(8).fill(''),fr=()=>x.map((v,i)=>v?-1:i).filter(i=>i>=0),pk=a=>a[rn()*a.length|0];
  x[pk([1,3,5,7])]='B';x[pk([0,2,4,6])]='B';x[pk(fr())]='Q';x[pk(fr())]='N';x[pk(fr())]='N';const f=fr();x[f[0]]='R';x[f[1]]='K';x[f[2]]='R';o=x.join('');rf={K:o.lastIndexOf('R'),Q:o.indexOf('R')}}
 if(VR=='race'){const A=['bK','bR','bB','bN','wN','wB','wR','wK'],B=['bQ','bR','bB','bN','wN','wB','wR','wQ'];for(let k=0;k<8;k++){b[48+k]=A[k];b[56+k]=B[k]}c={wK:0,wQ:0,bK:0,bQ:0}}
 else{for(let k=0;k<8;k++){b[k]='b'+o[k];b[8+k]='bP';b[48+k]='wP';b[56+k]='w'+o[k]}
  if(VR=='horde'){for(let i=32;i<64;i++)b[i]='wP';for(const i of[25,26,29,30])b[i]='wP';c.wK=c.wQ=0}
  if(VR=='anti')c={wK:0,wQ:0,bK:0,bQ:0}}
 return{b,t:'w',c,rf,k:{w:0,b:0},ep:-1,hm:0}}

function att(b,s,by){if(s<0)return 0;
 const r=s>>3,c=s&7,at=(y,x)=>y>=0&&y<8&&x>=0&&x<8?b[y*8+x]:undefined,pr=by=='w'?r+1:r-1;
 if(at(pr,c-1)==by+'P'||at(pr,c+1)==by+'P')return 1;
 for(const[d,e]of DN)if(at(r+d,c+e)==by+'N')return 1;
 for(let i=0;i<8;i++){const[d,e]=DQ[i];
  if(at(r+d,c+e)==by+'K')return 1;
  for(let k=1,p;(p=at(r+d*k,c+e*k))!==undefined;k++){
   if(p){if(p[0]==by&&(p[1]=='Q'||p[1]=='S'||p[1]==(i<4?'B':'R')))return 1;break}}}
 return 0}

function gen(S){
 const b=S.b,t=S.t,o=t=='w'?'b':'w',out=[],up=t=='w'?-1:1,add=(f,to,x)=>out.push({f,t:to,...x});
 b.forEach((p,f)=>{
  if(!p||p[0]!=t)return;
  const r=f>>3,c=f&7,k=p[1];
  if(k=='P'){
   const nr=r+up,end=nr==(t=='w'?0:7),push=to=>end?[...(VR=='anti'?'QRBNK':'QRBN')].forEach(q=>add(f,to,{pr:q})):add(f,to);
   if(!b[nr*8+c]){push(nr*8+c);if((r==(t=='w'?6:1)||(VR=='horde'&&t=='w'&&r==7))&&!b[(nr+up)*8+c])add(f,(nr+up)*8+c)}
   for(const dc of[-1,1]){const x=c+dc;if(x<0||x>7)continue;const to=nr*8+x;
    if(b[to]&&b[to][0]==o)push(to);else if(to==S.ep)add(f,to,{ep:1})}
  }else if(k=='N'||k=='K'){
   for(const[d,e]of k=='N'?DN:DQ){const y=r+d,x=c+e;if(y<0||y>7||x<0||x>7)continue;const q=b[y*8+x];if(!q||q[0]==o&&!(VR=='atom'&&k=='K'))add(f,y*8+x)}
   if(k=='K'&&VR!='anti'&&VR!='race'&&!att(b,f,o))for(const sd of'KQ'){
    if(!S.c[t+sd])continue;const hr=t=='w'?7:0,rs=hr*8+S.rf[sd],kd=hr*8+(sd=='K'?6:2),rd=hr*8+(sd=='K'?5:3);if(b[rs]!=t+'R'||(f>>3)!=hr)continue;let oc=1;for(let x=Math.min(f,kd,rs,rd);x<=Math.max(f,kd,rs,rd);x++)if(x!=f&&x!=rs&&b[x])oc=0;for(let x=Math.min(f,kd);x<=Math.max(f,kd);x++)if(att(b,x,o))oc=0;if(oc)add(f,kd,{cs:1,rs,rd});
    }
  }else{
   for(let i=k=='R'?4:0,z=k=='B'?4:8;i<z;i++){const[d,e]=DQ[i];
    for(let y=r+d,x=c+e;y>=0&&y<8&&x>=0&&x<8;y+=d,x+=e){const q=b[y*8+x];if(!q||q[0]==o)add(f,y*8+x);if(q)break}}}
 });
 return out}

function mk(S,m){
 const b=S.b.slice(),p=b[m.f],t=S.t,o=t=='w'?'b':'w',c={...S.c},rf=S.rf,R={[56+rf.K]:'wK',[56+rf.Q]:'wQ',[rf.K]:'bK',[rf.Q]:'bQ'},cap=(m.cs?null:b[m.t])||m.ep,k={...S.k};
 b[m.f]=null;b[m.t]=m.pr?t+m.pr:p;
 if(m.ep)b[m.t+(t=='w'?8:-8)]=null;
 if(m.cs){if(m.rs!=m.t)b[m.rs]=null;b[m.rd]=t+'R'}
 if(p[1]=='S'){const dr=(m.t>>3)-(m.f>>3),dc=Math.abs((m.t&7)-(m.f&7)),up=t=='w'?-1:1,pl=(!cap&&dc==0&&(dr==up||dr==2*up&&(m.f>>3)==(t=='w'?6:1)))||(cap&&dc==1&&dr==up);if(!pl||(m.t>>3)==(t=='w'?0:7))b[m.t]=t+'Q'}
 if(VR=='atom'&&cap){b[m.t]=null;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const y=(m.t>>3)+dy,x=(m.t&7)+dx;if(y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]&&b[y*8+x][1]!='P')b[y*8+x]=null}}
 if(p[1]=='K')c[t+'K']=c[t+'Q']=0;
 for(const s of[m.f,m.t])if(R[s])c[R[s]]=0;
 if(VR=='3c'){const q=ks(b,o);if(q>=0&&att(b,q,t))k[t]=(k[t]||0)+1}
 return{b,t:o,c,rf,k,ep:p[1]=='P'&&Math.abs(m.t-m.f)==16?(m.f+m.t)/2:-1,hm:cap||p[1]=='P'?0:S.hm+1}}

function inChk(S){const o=S.t=='w'?'b':'w',k=ks(S.b,S.t);if(k<0||VR=='anti'||VR=='race')return 0;if(VR=='atom'){const q=ks(S.b,o);if(q>=0&&Math.abs((k>>3)-(q>>3))<=1&&Math.abs((k&7)-(q&7))<=1)return 0}return att(S.b,k,o)}
function mvs(S){let L=gen(S);if(VR=='anti'&&L.some(m=>S.b[m.t]||m.ep))L=L.filter(m=>S.b[m.t]||m.ep);return L}
function ok(S,s){if(VR=='anti')return 1;const k=ks(s.b,S.t),o=s.t;
 if(VR=='atom'){const q=ks(s.b,o);if(k<0)return 0;if(q<0)return 1;if(Math.abs((k>>3)-(q>>3))<=1&&Math.abs((k&7)-(q&7))<=1)return 1;return!att(s.b,k,o)}
 if(VR=='race')return!att(s.b,k,o)&&!att(s.b,ks(s.b,o),S.t);
 return!att(s.b,k,o)}
function legal(S){return mvs(S).filter(m=>ok(S,mk(S,m)))}

function san(S,m,L){
 const p=S.b[m.f],k=p[1]=='S'?'Q':p[1],x=S.b[m.t]||m.ep;let s;
 if(m.cs)s=m.t>m.rd?'O-O':'O-O-O';
 else if(k=='P')s=(x?F[m.f&7]+'x':'')+sq(m.t)+(m.pr?'='+m.pr:'');
 else{const o=L.filter(y=>y.t==m.t&&y.f!=m.f&&S.b[y.f]==p);
  s=k+(o.length?(o.some(y=>(y.f&7)==(m.f&7))?8-(m.f>>3):F[m.f&7]):'')+(x?'x':'')+sq(m.t)}
 const n=mk(S,m);return s+(inChk(n)?legal(n).length?'+':'#':'')}

function ev(S){let s=0;S.b.forEach((p,i)=>{if(!p)return;const k=p[1],r=i>>3,c=i&7;
 let v=V[k]+(k=='R'||k=='K'?0:(12-Math.abs(2*c-7)-Math.abs(2*r-7))*(k=='P'?1:3))+(k=='K'&&VR=='koth'?(12-Math.abs(2*c-7)-Math.abs(2*r-7))*10:0)+(k=='K'&&VR=='race'?(7-r)*40:0);
 if(k=='P')v+=(p[0]=='w'?6-r:r-1)*6;
 s+=p[0]=='w'?v:-v});if(VR=='3c'&&S.k)s+=((S.k.w||0)-(S.k.b||0))*120;return VR=='anti'?-s:s}

function nm(S,d,a,b){
 const vr=VR!='std'&&vres(S);if(vr)return vr.w?(vr.w==S.t?1e5+d:-1e5-d):0;if(!d)return(S.t=='w'?1:-1)*ev(S);if((++nodes&1023)==0&&performance.now()>dl)throw 1;const L=mvs(S);
 if(!d)return(S.t=='w'?1:-1)*ev(S);
 const o=m=>(S.b[m.t]?V[S.b[m.t][1]]*10-V[S.b[m.f][1]]:0)+(m.pr?800:0);
 L.sort((x,y)=>o(y)-o(x));let r=-1e9,n=0;
 for(const m of L){const s=mk(S,m);if(!ok(S,s))continue;n++;const v=-nm(s,d-1,-b,-a);if(v>r)r=v;if(v>a)a=v;if(a>=b)break}
 return n?r:VR=='anti'?1e5+d:inChk(S)?-1e5-d:0}

async function pick(){
 const D=+cfg.l,N=[0,130,35,8,0][D],T=[0,0,0,700,1500][D],g=gid,w=m=>S.b[m.t]?V[S.b[m.t][1]]:0;
 let rm=[...L].sort((x,y)=>w(y)-w(x)),bm=rm[0],best=-1e9;dl=1/0;
 if(!T){for(const m of rm){const v=-nm(mk(S,m),D-1,-1e9,1e9)+Math.random()*N;if(v>best){best=v;bm=m}}return bm}
 const t0=performance.now();let ty=t0;dl=t0+T*1.5;nodes=0;
 for(let d=1;d<=9;d++){
  const sc=[];let b2=-1e9,m2=null;
  try{for(const m of rm){
   if(d>1&&performance.now()-t0>T)throw 2;
   const v=-nm(mk(S,m),d-1,-1e9,-b2)+Math.random()*N;
   sc.push([v,m]);if(v>b2){b2=v;m2=m}
   if(performance.now()-ty>12){await new Promise(r=>setTimeout(r));ty=performance.now();if(g!=gid)return null}}}catch(x){break}
  bm=m2;rm=sc.sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
  if(b2>9e4)break}
 dl=1/0;return bm}

function draw(){
 const pop=fresh,ro=intro,dd=nd;fresh=0;intro=0;nd=0;const PVv=PV(),fl=!!(PVv&&lpv&&lpv!=PVv&&pop),VB=!pop&&pre&&pre.length?pvs(pre[0].c).b:S.b,BQ=window.badgeInfo?window.badgeInfo():null;
 for(const v of'wb'){if(PVv&&v!=PVv)continue;let h='';
  for(let i=0;i<64;i++){
   const vr=i>>3,vc=i&7,r=v=='w'?vr:7-vr,c=v=='w'?vc:7-vc,q=r*8+c,p=VB[q],g=tg.get(q),src=pop&&last?q==last.t?(dd||fl?-1:last.f):q==last.rt?(fl?-1:last.rf):-1:-1;
   let k='sq '+((r+c)&1?'d':'l')+(src>=0?' mvd':'');
   if(q==sel)k+=' sel';if(hnt&&(q==hnt.f||q==hnt.t))k+=' hnt';let pn=0;if(pre){let z=0;for(let j=0;j<pre.length;j++){if(q==pre[j].f||q==pre[j].t)z=1;if(q==pre[j].t)pn=j+1}if(z)k+=' pmv'}if(VR=='koth'&&(q==27||q==28||q==35||q==36))k+=' hill';
   if(last&&(q==last.f||q==last.t))k+=pop?' lm fx':' lm';
   if(q==chk){k+=' chk';if(!rvw){if(over){if(!lost)k+=' mate'}else if(pop)k+=' shk'}}
   if(g)k+=p||g[0].ep?' cap':' mv';
   if(!over&&!busy&&(g||p&&p[0]==S.t&&S.t!=ai))k+=' can';
   h+=`<div class="${k}" data-i="${q}" style="background-position:${c*14.2857}% ${r*14.2857}%,0 0">`
    +(vc?'':`<b class="rk">${8-r}</b>`)+(vr<7?'':`<b class="fl">${F[c]}</b>`)+(pn?`<i class="pmn">${pn}</i>`:'')+(BQ&&q==BQ.sq?`<i class="bdg q${BQ.q}">${badgeSym(BQ.q)}</i>`:'')
    +(pop&&last&&last.cp&&q==last.cq?pc(last.cp,'pc gh')+bur('#ff7a45'):'')+(pop&&last&&last.pr&&q==last.t?bur('#ffd60a'):'')
    +(p?pc(p,'pc'+(src>=0?' sl':dd&&pop&&last&&q==last.t?' ld':ro?' in':''),src>=0?`--dx:${v=='w'?(src&7)-c:c-(src&7)};--dy:${v=='w'?(src>>3)-r:r-(src>>3)}`:ro?`animation-delay:${(vr+vc)*28}ms`:''):'')+'</div>'}
  $('#b'+v).innerHTML=h+(hnt?arw(v):'');if(fl){const bd=$('#b'+v);bd.classList.remove('flip');void bd.offsetWidth;bd.classList.add('flip')}}lpv=PVv}

function upd(){
 L=legal(S);const c=inChk(S),W={w:'White',b:'Black'},pcs=S.b.filter(x=>x&&x[1]!='K').map(x=>x[1]);
 let m=(VR=='std'?'':VN[VR]+' · ')+W[S.t]+' to move'+(c?' · Check':'');over=0;win=null;rh=rs='';const vr=VR!='std'&&vres(S);
 if(rsg){over=1;win=rsg=='w'?'b':'w';m=W[rsg]+' resigned';rh='Resigned';rs=W[win]+' wins'}
 else if(lost){over=1;win=lost=='w'?'b':'w';m='Time out · '+W[win]+' wins';rh='Time out';rs=W[win]+' wins on time'}
 else if(vr){over=1;win=vr.w||null;m=vr.w?W[vr.w]+' wins · '+vr.y:'Draw · '+vr.y;rh=vr.w?'Victory':'Draw';rs=vr.w?W[vr.w]+' wins · '+vr.y:vr.y}
 else if(!L.length){over=1;if(c){win=S.t=='w'?'b':'w';m='Checkmate · '+W[win]+' wins';rh='Checkmate';rs=W[win]+' wins'}else if(VR=='anti'){win=S.t;m=W[win]+' wins · no moves left';rh='Victory';rs=W[win]+' wins · no moves left'}else{m='Stalemate · draw';rh='Stalemate';rs='Draw'}}
 else if(S.hm>=100||rep3()||(STDL.includes(VR)&&(!pcs.length||pcs.length==1&&'NB'.includes(pcs[0])))){over=1;m='Draw';rh='Draw';rs=S.hm>=100?'Fifty-move rule':rep3()?'Threefold repetition':'Insufficient material'}
 chk=c?ks(S.b,S.t):-1;
 const st=$('#st');st.textContent=m;st.classList.toggle('al',!!(c||over));$('#rw').disabled=(!over&&!spec)||!stack.length;
 for(const v of'wb'){const s=$('#s'+v);s.classList.toggle('on',!over&&S.t==v);$('#t'+v).classList.toggle('thk',!!busy&&v==ai);s.classList.toggle('off',!!PV()&&v!=PV());s.classList.toggle('win',win==v);s.classList.toggle('lose',!!win&&win!=v);
  $('#t'+v).innerHTML=`<i style="background:${v=='w'?'#f6efe0':'#18181b'}"></i>${W[v]} <small>${net&&net.spec?'Live':v==me?'You':net?esc(net.n):ai?'Computer · '+LVN[cfg.l]:'Friend'}</small><span class="cp">${capd(v)}${VR=='3c'?'<b>'+((S.k&&S.k[v])||0)+'/3</b>':''}</span>${clk?`<em class="ck" id="c${v}"></em>`:''}`}
 mvList();
 $('#mv').scrollLeft=$('#mv').scrollTop=1e5;const T=$('.stage');const one=!!(ai||fb1);T.classList.toggle('one',one);document.body.classList.toggle('one',one);T.dataset.me=PV()||me;clocks();draw()}

function mvList(){$('#mv').innerHTML=sn.map((x,i)=>{x+=window.mq?window.mq(i):'';return i%2?' '+x+'</span>':'<span><b>'+(i/2+1)+'.</b> '+x}).join('')||'Moves appear here'}
function play(m){
 tick();if(over)return;hnt=null;
 const t=S.t,cq=m.ep?m.t+(t=='w'?8:-8):m.t;m.cp=S.b[cq];m.cq=cq;
 if(m.cs){m.rf=m.rs;m.rt=m.rd}
 stack.push([S,last,sn]);sn=[...sn,san(S,m,L)];S=mk(S,m);if(clk)clk[t]+=cfg.i*1e3;if(net){net.mv+=enc(m);if(t==me)netSend()}last=m;sel=-1;pmc=null;tg=new Map;fresh=1;upd();
 const x=over?'':chk>=0?'Check':m.pr?'Promotion':m.cs?'Castling':m.ep?'En passant':m.cp&&m.cp[1]!='P'?NAME[m.cp[1]]+' taken':'';
 if(x)toast(x,chk>=0?'r':m.cp?'o':'y');
 snd(over?'x':chk>=0?'k':m.cp?'c':'m');if(over)finish();if(pre&&pre.length&&!over&&S.t==pre[0].c)runPre();next()}
function next(){if(!over&&!net&&!SQP&&S.t==ai){busy=1;$('#t'+ai).classList.add('thk');$('#st').textContent='Computer is thinking…';const g=gid;setTimeout(async()=>{if(g!=gid)return;if(!busy||over){busy=0;return}const m=await pick();if(g!=gid||over||!m){busy=0;return}busy=0;play(m)},520)}}
function ask(g){if(cu.aq){play(g.find(m=>m.pr=='Q'));return}pend=g;$('#pr').innerHTML=[...'QRNB'].map(q=>`<button data-q="${q}" aria-label="${q}">${pc(S.t+q,'')}</button>`).join('');$('#ovp').classList.add('show')}
function newGame(){VR=cfg.v||'std';SD=cfg.sd||(Math.random()*1e9|0)+1;cfg.sd=0;pre=null;pmc=null;SQP=0;lpv=null;S=home();last=null;sn=[];stack=[];sel=-1;tg=new Map;busy=0;gid++;lost=null;rsg=null;hnt=null;RV=null;rvw=0;spec=0;document.body.classList.remove('rv');intro=1;lt=performance.now();clk=cfg.m>0?{w:cfg.m*6e4,b:cfg.m*6e4}:null;$('#un').disabled=!!clk||!!net;$('#ovr').classList.remove('show');$('#cf').innerHTML='';
 me=cfg.s=='r'?'wb'[Math.random()*2|0]:cfg.s;ai=cfg.o=='ai'?(me=='w'?'b':'w'):null;fb1=!ai&&!net&&cfg.o=='fr'&&cfg.b=='1';if(VR=='sq'&&ai&&!net){const bp=[];S.b.forEach((p,i)=>p==ai+'P'&&bp.push(i));S.b[bp[Math.random()*bp.length|0]]=ai+'S';SQP=1;busy=1;toast('Tap one of your pawns to hide your Secret Queen','y')}if(cu.zn)document.body.classList.add('zen');upd();next()}

const fmt=t=>{t=Math.max(0,Math.ceil(t/1e3));return(t/60|0)+':'+String(t%60).padStart(2,'0')};
function clocks(){if(clk)for(const v of'wb'){const e=$('#c'+v);if(e){const s=fmt(clk[v]);if(e.textContent!=s)e.textContent=s;e.classList.toggle('lo',clk[v]<1e4)}}}
function tick(){const n=performance.now(),d=n-lt;lt=n;if(!clk||over||$('#ovm').classList.contains('show')||$('#ovh').classList.contains('show'))return;
 clk[S.t]-=d;clocks();if(clk[S.t]<=0){clk[S.t]=0;if(net&&S.t!=me)return;lost=S.t;busy=0;sel=-1;tg=new Map;upd();if(net)netSend('to');finish()}}
setInterval(tick,100);
function toast(t,c){const e=$('#ts');e.textContent=t;e.className='glass '+c;void e.offsetWidth;e.classList.add('go')}
function finish(){saveGame();$('#rh').textContent=rh;$('#rs').textContent=rs;
 if(win&&(!ai||win==me)){const f=$('#cf');f.innerHTML=Array.from({length:44},()=>`<i class="cf" style="left:${Math.random()*100}%;--x:${(Math.random()-.5)*240}px;--r:${Math.random()*900}deg;background:hsl(${Math.random()*360} 90% 60%);animation-duration:${1.8+Math.random()*1.6}s;animation-delay:${Math.random()*.5}s"></i>`).join('');setTimeout(()=>f.innerHTML='',4200)}
 setTimeout(()=>over&&$('#ovr').classList.add('show'),1400);if(net){const id=net.id;setTimeout(()=>net&&net.id==id&&room&&room.presence({g:null}).catch(()=>{}),25000)}}
$('.stage').onclick=e=>{
 const q=e.target.closest('.sq');if(nc||!q)return;if(SQP){const i=+q.dataset.i;if(S.b[i]==me+'P'){S.b[i]=me+'S';SQP=0;busy=0;toast('Secret Queen hidden','y');draw();next()}return}{const pc_=pmCol(q);if(pc_&&(ai||pmc||((pvs(pc_).b[+q.dataset.i]||'')[0]==pc_))){pmClick(+q.dataset.i,pc_);return}}if(over||busy)return;
 const i=+q.dataset.i,p=S.b[i],g=tg.get(i);
 if(sel>=0&&g){g.length>1?ask(g):play(g[0]);return}
 if(i==sel){sel=-1;tg=new Map}
 else if(p&&p[0]==S.t&&S.t!=ai){sel=i;tg=tgs(i)}
 else{sel=-1;tg=new Map}
 hl()};
$('#pr').onclick=e=>{const q=e.target.closest('button');if(!q)return;$('#ovp').classList.remove('show');play(pend.find(m=>m.pr==q.dataset.q))};
$('#ovp').onclick=e=>{if(e.target.id=='ovp')e.target.classList.remove('show')};
$('#ovm').onclick=e=>{if(e.target.id=='ovm')e.target.classList.remove('show')};
document.querySelectorAll('.seg').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));cfg[g.dataset.k]=b.dataset.v;$('#dr').hidden=cfg.o!='ai';$('#onl').hidden=cfg.o!='on';$('#go').hidden=cfg.o=='on';$('#bdr').hidden=cfg.o!='fr';if(cfg.o=='on'&&g.dataset.k=='o')goOnline()});
$('#go').onclick=()=>{if(cfg.v=='sq'&&cfg.o!='ai'){toast('Secret Queen is Computer-only','o');return}$('#ovm').classList.remove('show');netLeave();newGame()};
$('#nw').onclick=()=>{syncSeg();$('#ovm').classList.add('show');if(cfg.o=='on')goOnline()};
$('#ra').onclick=()=>{$('#ovr').classList.remove('show');$('#ovm').classList.add('show')};
$('#rv').onclick=()=>$('#ovr').classList.remove('show');
$('#ovr').onclick=e=>{if(e.target.id=='ovr')e.target.classList.remove('show')};
$('#un').onclick=()=>{if(busy||rvw||!stack.length)return;
 do{[S,last,sn]=stack.pop()}while(ai&&S.t==ai&&stack.length);
 sel=-1;tg=new Map;$('#ovr').classList.remove('show');hnt=rsg=pre=null;upd();next()};

const BT=[['#f3e6cc','#aa7b53'],['#eeeed2','#6f9a52'],['#dde7f2','#6a8fb5'],['#e4e4e8','#6b6e7c'],['#f5e1e4','#c0707f'],['#e9e4d6','#7a6a58']],
BGS=[['#5b8cff','#c9a8ff','#ffb99a'],['#ff9a5c','#ff5c8a','#ffd166'],['#3ddc97','#2f80ed','#a3e635'],['#8b93a7','#4b5263','#c3c8d6']],
PSN=['Classic','Glass','Royal','Flat'],PSS=['','1','2','3'],STK=[['#4b3b25','#7a7a86'],['#5f7aa6','#c3d3f5'],['#5a430a','#97a6dc'],['#6b5d45','#8a8a93']],
GR={w1:['#ffffff99','#fffffff0','#eaf3ff99','#b9cff070'],b1:['#2a3558d0','#8ea2dcc0','#3a4a80c8','#141c3acc'],w2:['#8a6a1c','#ffe9a3','#e6bd55','#7a5a14'],b2:['#0b1330','#3a4a86','#172354','#060a1a'],w3:['#f4efe4','#f4efe4','#f4efe4','#f4efe4'],b3:['#2b2b31','#2b2b31','#2b2b31','#2b2b31']};
for(const k in GR)$('defs').insertAdjacentHTML('beforeend',`<linearGradient id="g${k}" x1="0" x2="1">${GR[k].map((c,i)=>`<stop offset="${[0,.3,.62,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient>`);
let cu={bt:0,ps:0,bg:0,an:matchMedia('(prefers-reduced-motion:reduce)').matches?0:1,hn:1,lm:1,co:1,tx:1,sn:1,aq:0,sp:1,pm:0,zn:0,sf:1,dim:30};
try{Object.assign(cu,JSON.parse(localStorage.getItem('chessCu')||'{}'))}catch(e){}
function applyCu(){const b=document.body;ps=cu.ps;b.style.setProperty('--k',[1.7,1,.55][cu.sp]);b.style.setProperty('--dim',(cu.dim==null?30:cu.dim)/100);b.dataset.bt='abcdef'[cu.bt];b.dataset.bg='abcd'[cu.bg];
 for(const[k,c]of[['an','noan'],['hn','nohn'],['lm','nolm'],['co','noco'],['tx','flat']])b.classList.toggle(c,!cu[k]);
 try{localStorage.setItem('chessCu',JSON.stringify(cu))}catch(e){}}
function cuUI(){
 $('#sbt').innerHTML=BT.map((t,i)=>`<button data-k="bt" data-v="${i}" aria-label="Board ${i+1}" class="sw${cu.bt==i?' on':''}" style="background:linear-gradient(135deg,${t[0]} 50%,${t[1]} 50%)"></button>`).join('');
 $('#sbg').innerHTML=BGS.map((t,i)=>`<button data-k="bg" data-v="${i}" aria-label="Background ${i+1}" class="sw${cu.bg==i?' on':''}" style="background:linear-gradient(135deg,${t.join(',')})"></button>`).join('');
 $('#sps').innerHTML=PSN.map((n,i)=>`<button data-k="ps" data-v="${i}" class="pv${cu.ps==i?' on':''}"><span class="pp">${pc('wN','','',i)}${pc('bN','','',i)}</span><small>${n}</small></button>`).join('');
 document.querySelectorAll('.tg').forEach(x=>x.checked=!!cu[x.dataset.t]);document.querySelectorAll('#ssp button').forEach(x=>x.classList.toggle('on',+x.dataset.v==cu.sp))}
$('#ovs').onclick=e=>{const b=e.target.closest('button[data-k]');
 if(b){cu[b.dataset.k]=+b.dataset.v;applyCu();cuUI();draw()}
 else if(e.target.id=='ovs'||e.target.id=='sd')$('#ovs').classList.remove('show')};
$('#ovs').onchange=e=>{cu[e.target.dataset.t]=+e.target.checked;applyCu()};
$('#se').onclick=()=>{cuUI();$('#ovs').classList.add('show')};
const dgEl=document.createElement('div');dgEl.id='dg';document.body.append(dgEl);
$('.stage').addEventListener('pointerdown',e=>{
 const q=e.target.closest('.sq');if(!q||over||e.button)return;
 const i=+q.dataset.i,pc_=pmCol(q),p=pc_?pvs(pc_).b[i]:S.b[i];
 if(pc_&&p&&p[0]==pc_)dr={i,id:e.pointerId,x:e.clientX,y:e.clientY,w:q.getBoundingClientRect().width,m:0,pm:pc_};
 else if(!busy&&!SQP&&p&&p[0]==S.t&&S.t!=ai)dr={i,id:e.pointerId,x:e.clientX,y:e.clientY,w:q.getBoundingClientRect().width,m:0,pm:0}});
addEventListener('pointermove',e=>{
 if(!dr)return;
 if(e.pointerType=='mouse'&&!e.buttons){endDrag();return}
 if(!dr.m){
  if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<6)return;
  dr.m=1;hov=null;try{document.body.setPointerCapture(dr.id)}catch(x){}
  sel=dr.i;if(dr.pm){pmc=dr.pm;tg=pmT(dr.i,dr.pm)}else tg=tgs(dr.i);hl();
  dgEl.innerHTML=pc(dr.pm?pvs(dr.pm).b[dr.i]:S.b[dr.i],'pc');dgEl.style.width=dgEl.style.height=dr.w*1.12+'px';dgEl.style.transform=`translate(${e.clientX-dr.w*.56}px,${e.clientY-dr.w*.56}px)`;dgEl.classList.add('on');document.body.classList.add('dgn');
  document.querySelectorAll(`.sq[data-i="${dr.i}"] .pc`).forEach(x=>x.style.opacity=.25)}
 dq=e;if(!dqf){dqf=1;requestAnimationFrame(()=>{dqf=0;const e=dq;if(!dr||!dr.m||!e)return;
  dgEl.style.transform=`translate(${e.clientX-dr.w*.56}px,${e.clientY-dr.w*.56}px)`;
  const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest('.sq'),h=s&&tg.has(+s.dataset.i)?s:null;
  if(h!==hov){hov&&hov.classList.remove('ho');hov=h;h&&h.classList.add('ho')}})}});
addEventListener('pointerup',e=>{
 if(!dr)return;const d=dr;dr=null;if(!d.m)return;
 dgEl.classList.remove('on');document.body.classList.remove('dgn');if(hov)hov.classList.remove('ho');hov=null;nc=1;setTimeout(()=>nc=0,80);
 const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest('.sq'),g=s&&tg.get(+s.dataset.i);
 if(d.pm){if(g){pre=[...(pre&&pre.length&&pre[0].c==d.pm?pre:[]),{c:d.pm,f:g[0].f,t:g[0].t,pr:g[0].pr?'Q':undefined}];sel=-1;tg=new Map;pmc=null;restorePc();draw();return}restorePc();hl();return}
 if(g&&g.length>1){restorePc();hl();ask(g)}else if(g){nd=1;play(g[0])}else{restorePc();hl()}});
addEventListener('pointercancel',()=>endDrag());
addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.board')){e.preventDefault();if(pre){pre=null;sel=-1;pmc=null;tg=new Map;draw()}}});
const ST0={P:8,N:2,B:2,R:2,Q:1},mat=a=>a.reduce((s,p)=>s+V[p[1]],0)/100;
function miss(c){const n={P:0,N:0,B:0,R:0,Q:0};S.b.forEach(p=>p&&p[0]==c&&p[1]!='K'&&n[p[1]=='S'?'P':p[1]]++);return[...'QRBNP'].flatMap(k=>Array(Math.max(0,ST0[k]-n[k])).fill(c+k))}
function capd(v){const o=v=='w'?'b':'w',a=miss(o),d=mat(a)-mat(miss(v));return a.map(p=>pc(p,'')).join('')+(d>0?`<b>+${d}</b>`:'')}
const key=s=>s.b.join()+s.t+Object.values(s.c)+s.ep;
function rep3(){const k=key(S);return stack.filter(x=>key(x[0])==k).length>=2}
function snd(t){if(!cu.sn)return;try{ac=ac||new AudioContext();if(ac.state=='suspended')ac.resume();const n=ac.currentTime;
 for(const[f,d,s]of({m:[[300,.07,0]],c:[[190,.1,0],[110,.14,.03]],k:[[660,.09,0],[880,.14,.09]],x:[[330,.22,0],[262,.22,.2],[196,.4,.4]]})[t]){
  const o=ac.createOscillator(),g=ac.createGain();o.type=t=='m'||t=='c'?'triangle':'sine';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,n+s);g.gain.exponentialRampToValueAtTime(.16,n+s+.012);g.gain.exponentialRampToValueAtTime(.0001,n+s+d);
  o.connect(g);g.connect(ac.destination);o.start(n+s);o.stop(n+s+d+.03)}}catch(e){}}
$('#hi').onclick=async()=>{if(over||busy||net||hb||ai&&S.t==ai)return;hb=1;const g=gid;toast('Thinking…','y');let m=null;try{m=await sfHint()}catch(e){}
 hb=0;if(g!=gid||over)return;
 if(!m){dl=1/0;let b=-1e9;for(const x of L){const v=-nm(mk(S,x),2,-1e9,1e9);if(v>b){b=v;m=x}}}
 hnt=m;sel=-1;tg=new Map;draw()};
$('#rg').onclick=e=>{const b=e.target;if(over)return;
 if(b.dataset.a!='1'){b.dataset.a='1';b.textContent='Sure?';setTimeout(()=>{b.dataset.a='';b.textContent='Resign'},2200);return}
 b.dataset.a='';b.textContent='Resign';rsg=ai?me:S.t;sel=-1;tg=new Map;upd();if(net)netSend('rs');snd('x');finish()};
$('#rp').onclick=e=>{const t=`[Event "Chess"]\n[Result "${win=='w'?'1-0':win=='b'?'0-1':'1/2-1/2'}"]\n\n`+sn.map((x,i)=>i%2?x:(i/2+1)+'. '+x).join(' ');
 const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove();
 e.target.textContent='Copied!';setTimeout(()=>e.target.textContent='Copy PGN',1500)};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();
 if(rvw&&/^(arrow|home|end)/.test(k)){go(k=='arrowleft'?RV.k-1:k=='arrowright'?RV.k+1:k=='home'?0:RV.n);e.preventDefault()}else if(k=='z')$('#un').click();else if(k=='h')$('#hi').click();else if(k=='n')$('#nw').click();else if(k=='f')$('#zn').click();
 else if(k=='escape')document.querySelectorAll('.ov.show').forEach(o=>{if(o.id!='ovp')o.classList.remove('show')})});
const QL={b:'Best',g:'Good',i:'Inaccuracy',m:'Mistake',x:'Blunder'},QG={b:'★',g:'',i:'?!',m:'?',x:'??'},B64='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/',enc=m=>B64[m.f]+B64[m.t]+(m.pr||'-'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let RV=null,rvw=0,room=null,myP=null,out=null,inc=null,seen={};
function syncSeg(){$('#bdr').hidden=cfg.o!='fr';$('#vs').value=cfg.v||'std';$('#vd').textContent=VD[cfg.v||'std'];$('#dr').hidden=cfg.o!='ai';$('#onl').hidden=cfg.o!='on';$('#go').hidden=cfg.o=='on';document.querySelectorAll('.seg[data-k]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v==cfg[g.dataset.k])))}
function rb(s,d){dl=1/0;let b=-1e9,bm=null;const w=m=>s.b[m.t]?V[s.b[m.t][1]]:0;for(const m of legal(s).sort((x,y)=>w(y)-w(x))){const v=-nm(mk(s,m),d-1,-1e9,-b);if(v>b){b=v;bm=m}}return{m:bm,v:b}}
function forks(s,m){const p=s.b[m.t];if(!p||p[1]=='K')return 0;const o=s.t,T={...s,t:o=='w'?'b':'w',ep:-1};
 const h=gen(T).filter(x=>{const q=s.b[x.t];return x.f==m.t&&q&&q[0]==o&&q[1]!='P'&&(q[1]=='K'||V[q[1]]>V[p[1]]||!att(s.b,x.t,o))}).map(x=>s.b[x.t][1]);
 return h.length>1?h.map(k=>NAME[k]||'King'):0}
function grade(P,M,i,EV){
 const s=P[i],m=M[i],pn=P[i+1],Ls=legal(s),b=EV?EV[i]:rb(s,3),v=EV?-EV[i+1].v:-nm(pn,2,-1e9,1e9),same=!b.m||(b.m.f==m.f&&b.m.t==m.t&&b.m.pr==m.pr),
 loss=same?0:Math.max(0,b.v-v),q=same?'b':loss<=40?'g':loss<=110?'i':loss<=280?'m':'x',pv=i?M[i-1]:null,cp=m.cp,t=[],n=[];
 if(cp){if(pv&&pv.cp&&pv.t==m.t){const e=Math.abs(V[cp[1]]-V[pv.cp[1]])<=100;t.push(e?'Trade':'Recapture');n.push(e?'Even trade':'Recaptures the '+NAME[cp[1]].toLowerCase())}else{t.push('Capture');n.push('Takes the '+NAME[cp[1]].toLowerCase())}}
 const fk='bgi'.includes(q)&&forks(pn,m);if(fk){t.push('Fork');n.push('Fork: attacks the '+fk.map(x=>x.toLowerCase()).join(' and the '))}
 if(inChk(pn))t.push(legal(pn).length?'Check':'Checkmate');
 if(same)n.push('Best move');else{n.push((b.v>9e4&&v<9e4?'Missed mate: ':'Better was ')+san(s,b.m,Ls)+' (−'+(loss/100).toFixed(1)+')');
  if(q=='m'||q=='x'){const r=EV?EV[i+1]:rb(pn,2);if(r.m&&pn.b[r.m.t])n.push('Allows '+san(pn,r.m,legal(pn))+', winning the '+NAME[pn.b[r.m.t][1]].toLowerCase())}}
 return{q,loss,bm:b.m,t,n,bv:b.v,av:v,same,e:Math.max(-800,Math.min(800,(s.t=='w'?1:-1)*v))}}
async function review(){
 if(!(over||spec)||(RV&&!RV.v)||!stack.length)return;
 const P=RV?RV.P:[...stack.map(x=>x[0]),S],M=RV?RV.M:[...stack.slice(1).map(x=>x[1]),last],n=M.length,g=gid,it=[],R=RV={P,M,n,k:n,it,busy:1,p:0};
 rvw=1;document.body.classList.add('rv');rvUI();let EV=null;
 if(VR!='sq'&&cu.sf){R.msg='Loading Stockfish…';rvUI();const E=await sfLoad();if(g!=gid||RV!==R)return;
  if(E){try{await sfSetup(E);const mv=M.map(mvUci);EV=[];for(let i=0;i<=n;i++){if(g!=gid||RV!==R)return;R.msg='Stockfish is analyzing…';EV[i]=await sfPos(E,P[i],mv.slice(0,i),170);R.p=i+1;rvUI()}}catch(e){EV=null}}}
 R.eng=EV?'Stockfish':'Built-in engine';R.msg='Grading the moves…';R.p=0;rvUI();
 for(let i=0;i<n;i++){
  if(g!=gid||RV!==R)return;
  const x=grade(P,M,i,EV);x.san=sn[i];it.push(x);R.p=i+1;rvUI();
  await new Promise(r=>setTimeout(r,0))}
 R.busy=0;R.km=it.map((x,i)=>[x,i+1]).filter(a=>a[0].q=='m'||a[0].q=='x'||a[0].t.includes('Fork')||a[0].t.includes('Checkmate')).sort((a,b)=>b[0].loss-a[0].loss).slice(0,8).map(a=>a[1]).sort((a,b)=>a-b);go(R.km.length?R.km[0]:n,R.km.length&&'mx'.includes(it[R.km[0]-1].q)?1:0)}
function go(k,a){if(!RV||RV.busy)return;k=Math.max(0,Math.min(RV.n,k));a=a&&k&&RV.it&&RV.it[k-1].q!='b'?1:0;const p=a?k-1:k;
 fresh=!a&&k>RV.k?1:0;RV.k=k;RV.a=a;S=RV.P[p];last=p?RV.M[p-1]:null;chk=inChk(S)?ks(S.b,S.t):-1;sel=-1;tg=new Map;
 hnt=a?RV.it[k-1].bm:null;$('#st').textContent=k?'Move '+k+' of '+RV.n+(RV.it?' · '+QL[RV.it[k-1].q]:''):'Starting position';draw();rvUI()}
function rvUI(){
 const el=$('#mv'),W={w:'White',b:'Black'};
 if(RV.busy){el.innerHTML=`<div class="rvh"><b>${RV.msg||'Reviewing the game…'}</b><button class="btn" id="rvx">Cancel</button></div><div class="pg"><i style="width:${RV.p*100/RV.n}%"></i></div>`;return}
 if(!RV.it){const lv=net&&net.spec;el.innerHTML=`<div class="rvh"><b>${lv?'Live game':'Shared game'}</b><button class="btn" id="rvx">${lv?'Close':'Play on from here'}</button></div><div class="rvd">${RV.k?'Move '+RV.k+' of '+RV.n:'Starting position'}<br><button class="btn" data-z="1">Analyze this game</button></div><div class="rvl">${RV.M.map((m,i)=>`<button class="rm${RV.k==i+1?' on':''}" style="--g:#0a84ff" data-k="${i+1}">${i%2?'':(i/2+1)+'. '}${sn[i]||''}</button>`).join('')}</div><div class="rc"><button class="btn" data-g="f">⏮</button><button class="btn" data-g="-1">◀</button><button class="btn" data-g="1">▶</button><button class="btn" data-g="l">⏭</button></div>`;return}
 const st=c=>{const a=RV.it.filter((x,i)=>RV.P[i].t==c),n={b:0,i:0,m:0,x:0,Fork:0,Recapture:0,Trade:0};a.forEach(x=>{if(x.q in n)n[x.q]++;x.t.forEach(y=>{if(y in n)n[y]++})});
  const ac=a.length?Math.max(0,Math.round(100-a.reduce((s,x)=>s+Math.min(x.loss,500),0)/a.length*.45)):100;
  return `<div><small>${W[c]}${ai&&c==me?' · you':''}</small><b>${ac}%</b><span>${n.b} best · ${n.i} inaccuracies · ${n.m} mistakes · ${n.x} blunders</span><span>${n.Fork} forks · ${n.Recapture} recaptures · ${n.Trade} trades</span></div>`};
 const x=RV.k?RV.it[RV.k-1]:null;
 el.innerHTML=`<div class="rvh"><b>Game review${RV.eng?' · '+RV.eng:''}</b><button class="btn" id="rvx">Close</button></div><div class="rvs">${st('w')+st('b')}</div>${gfx()}`
 +`<div class="rvd">${x?`<b class="cq q${x.q}">${QL[x.q]}</b> ${x.t.map(y=>`<i class="tc">${y}</i>`).join('')}<div>${x.n.join(' · ')}</div>${x.q!='b'?`<button class="btn" data-a="1">${RV.a?'Back to the game':'Show the better move'}</button>`:''}`:'Tap a move or use ◀ ▶ to step through the game.'}</div>`
 +`<div class="rvl">${RV.it.map((y,i)=>`<button class="rm q${y.q}${RV.k==i+1?' on':''}" data-k="${i+1}">${i%2?'':(i/2+1)+'. '}${y.san}${QG[y.q]?' '+QG[y.q]:''}${y.t.includes('Fork')?' ⚡':''}${y.t.includes('Recapture')?' ↻':''}${y.t.includes('Trade')?' ⇄':''}</button>`).join('')}</div>`
 +`<div class="rc"><button class="btn" data-g="f">⏮</button><button class="btn" data-g="-1">◀</button><button class="btn" data-g="1">▶</button><button class="btn" data-g="l">⏭</button></div>`}
function rvClose(){const f=RV;RV=null;rvw=0;document.body.classList.remove('rv');hnt=null;if(f){S=f.P[f.n];last=f.M[f.n-1]}if(spec&&!(net&&net.spec)){spec=0;busy=0}upd();if(net&&net.pend){const p=net.pend;net.pend=null;specApply(...p)}}
$('#mv').onclick=e=>{const gp=e.target.closest&&e.target.closest('.eg');if(gp&&RV&&RV.it){const r=gp.getBoundingClientRect();go(Math.round((e.clientX-r.left)/r.width*RV.n));return}const b=e.target.closest('button');if(!b||!RV)return;
 if(b.id=='rvx')return rvClose();
 const d=b.dataset;if(d.k!=null)go(+d.k,d.a=='1');else if(d.a)go(RV.k,!RV.a);else if(d.m)nextKey(+d.m);else if(d.g)go(d.g=='f'?0:d.g=='l'?RV.n:RV.k+ +d.g);else if(d.z)review()};
$('#rw').onclick=review;$('#ra2').onclick=()=>{$('#ovr').classList.remove('show');review()};
function netSend(r){if(!net)return;if(r){net.r=r;net.rc=me}if(net.p2p)return p2pSend({t:'st',m:net.mv,r:net.r,rc:net.rc});if(!room)return;const g={id:net.id,o:net.opp,c:me,m:net.mv};if(net.r)g.r=net.r;room.presence({g}).catch(()=>{})}
function netLeave(){if(net&&room&&!net.p2p)room.presence({g:null}).catch(()=>{});cancelLobby();p2pClose();net=null;spec=0}
function startOnline(x){net={id:x.id,opp:x.opp,n:x.n,mv:'',a:x.a|0,or:x.or||1200};cfg.s=x.c;cfg.o='ai';cfg.m=x.m;cfg.i=x.i;cfg.v=x.v||'std';cfg.sd=x.sd||0;$('#ovo').classList.remove('show');$('#ovc').classList.remove('show');$('#ovm').classList.remove('show');newGame();netSend()}
function nmOf(p){return String(p.presence.n||'Player').slice(0,16)}
function onP(ch){
 const ps=ch.peers,m0=ps.find(p=>p.sameTab);myP=m0&&m0.peer;lobP(ps);
 const oth=ps.filter(p=>!p.isMe&&p.kind=='viewer');
 $('#on').textContent=oth.length?'Online · '+oth.length:'Online';
 $('#pl').innerHTML=oth.length?oth.map(p=>{const g=p.presence.g,w=out&&out.to==p.peer;return `<div class="lr"><i class="${g?'bz':''}"></i><span>${esc(nmOf(p))}${p.guest?' · guest':''}</span><small>${g?'In a game':w?'Waiting…':'Available'}</small><button class="btn" data-p="${esc(p.peer)}"${g||net||out&&!w?' disabled':''}>${w?'Cancel':'Challenge'}</button></div>`}).join(''):'<p class="em">Nobody else is here yet. Share this page and ask a friend to open it.</p>';
 if(!net&&!inc)for(const p of oth){const c=p.presence.ch;if(c&&!c.lb&&c.to==myP&&!seen[c.id]){seen[c.id]=1;inc={p:p.peer,c,n:nmOf(p)};$('#ch').textContent=inc.n+' challenges you';$('#cs').textContent='You play '+(c.c=='w'?'Black':'White')+' · '+(+c.m?c.m+' min':'no clock')+(+c.i?' +'+c.i+'s':'');$('#ovc').classList.add('show');break}}
 if(inc){const p=oth.find(q=>q.peer==inc.p),c=p&&p.presence.ch;if(!c||c.id!=inc.c.id){inc=null;$('#ovc').classList.remove('show')}}
 if(out){const p=oth.find(q=>q.peer==out.to),g=p&&p.presence.g;
  if(g&&g.id==out.id){const o=out;out=null;room.presence({ch:null}).catch(()=>{});startOnline({id:o.id,opp:o.to,c:o.c,n:o.n,m:o.m,i:o.i,v:o.v,sd:o.sd,a:o.a,or:o.or})}
  else if(p&&p.presence.dc==out.id){out=null;room.presence({ch:null}).catch(()=>{});toast('Challenge declined','o')}
  else if(!p&&Date.now()-out.t>6000){out=null;room.presence({ch:null}).catch(()=>{})}}
 if(net){const p=ps.find(q=>q.peer==net.opp),g=p&&p.presence.g;
  if(g&&g.id==net.id){const s=String(g.m||'');
   while(!over&&S.t==ai&&s.length>=net.mv.length+3){const k=net.mv.length,f=B64.indexOf(s[k]),t=B64.indexOf(s[k+1]),pr=s[k+2]=='-'?undefined:s[k+2],m=L.find(x=>x.f==f&&x.t==t&&x.pr==pr);if(!m)break;play(m)}
   if(g.r&&!over){if(g.r=='rs')rsg=ai;else lost=ai;sel=-1;tg=new Map;upd();finish()}}}}
$('#pl').onclick=e=>{const b=e.target.closest('button[data-p]');if(!b||!room||net)return;
 if(out){if(out.to==b.dataset.p){out=null;room.presence({ch:null}).catch(()=>{});onP({peers:room.peers()})}return}
 const p=room.peers().find(q=>q.peer==b.dataset.p),c=cfg.s=='r'?'wb'[Math.random()*2|0]:cfg.s;
 out={id:Math.random().toString(36).slice(2,8),to:b.dataset.p,c,m:cfg.m,i:cfg.i,n:p?nmOf(p):'Player',t:Date.now()};
 room.presence({ch:{to:out.to,id:out.id,c,m:out.m,i:out.i}}).catch(()=>{});onP({peers:room.peers()})};
$('#ca').onclick=()=>{if(!inc)return;const x=inc;inc=null;if(out){out=null;room.presence({ch:null}).catch(()=>{})}startOnline({id:x.c.id,opp:x.p,c:x.c.c=='w'?'b':'w',n:x.n,m:x.c.m,i:x.c.i})};
$('#cd').onclick=()=>{if(!inc)return;room.presence({dc:inc.c.id}).catch(()=>{});setTimeout(()=>room.presence({dc:null}).catch(()=>{}),6000);inc=null;$('#ovc').classList.remove('show')};
const sv=(()=>{try{return localStorage.getItem('chessName')}catch(e){}})();$('#nmi').value=sv||'Player '+(100+Math.random()*900|0);
$('#nmi').oninput=e=>{try{localStorage.setItem('chessName',e.target.value)}catch(x){}if(room)room.presence({n:e.target.value.slice(0,16)}).catch(()=>{})};
$('#on').onclick=()=>{cfg.o='on';syncSeg();$('#ovm').classList.add('show');goOnline()};
$('#oc').onclick=()=>$('#ovo').classList.remove('show');
$('#ovo').onclick=e=>{if(e.target.id=='ovo')e.target.classList.remove('show')};
$('#ost').textContent='Connecting…';
(window.claude&&claude.use?claude.use('room'):Promise.resolve(null)).then(r=>{
 if(!r){rmFail=1;if(cfg.o=='on')goOnline();return}$('#apb').hidden=false;
 room=r;$('#ost').textContent='Everyone who has this page open right now appears here.';
 room.presence({n:$('#nmi').value.slice(0,16)}).catch(()=>{});room.onPeers(onP,()=>{$('#ost').textContent='Online play disconnected.'})}).catch(()=>{});
setInterval(()=>{if(net&&!net.p2p&&!over&&room){const p=room.peers().find(q=>q.peer==net.opp);if(!p){net.gt=net.gt||Date.now();if(Date.now()-net.gt>15000&&!net.gn){net.gn=1;toast('Opponent disconnected','r')}}else net.gt=0}},3000);
let P2={c:[],host:0,room:null,es:null,gid:null,opp:null,got:0},curHash='',spec=0;
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]},
myName=()=>(PF.kind!='guest'?PF.name:($('#nmi').value||'Player')).slice(0,16),
pack=d=>btoa(JSON.stringify(d)),unpack=s=>JSON.parse(atob(s.trim())),
rnd=n=>Array.from({length:n},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join(''),
uci=m=>sq(m.f)+sq(m.t)+(m.pr?m.pr.toLowerCase():''),
dec=s=>Array.from({length:s.length/3|0},(_,i)=>({f:B64.indexOf(s[3*i]),t:B64.indexOf(s[3*i+1]),pr:s[3*i+2]=='-'?undefined:s[3*i+2]})),
ucl=s=>s.split('-').filter(u=>/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u)).map(u=>({f:F.indexOf(u[0])+(8-u[1])*8,t:F.indexOf(u[2])+(8-u[3])*8,pr:u[4]?u[4].toUpperCase():undefined})),
inClaude=!!window.claude,
gather=pc=>new Promise(r=>{if(pc.iceGatheringState=='complete')return r();pc.addEventListener('icegatheringstatechange',()=>pc.iceGatheringState=='complete'&&r());setTimeout(r,3500)}),
sub=(r,fn)=>new Promise((ok,no)=>{let es,o=0;try{es=new EventSource('https://ntfy.sh/chess-'+r+'/sse?since=20s')}catch(e){return no()}const t=setTimeout(()=>{if(!o){es.close();no()}},6000);es.onopen=()=>{o=1;clearTimeout(t);ok(es)};es.onerror=()=>{if(!o){clearTimeout(t);es.close();no()}};es.onmessage=e=>{try{fn(JSON.parse(JSON.parse(e.data).message))}catch(x){}}}),
pub=(r,m)=>fetch('https://ntfy.sh/chess-'+r,{method:'POST',body:JSON.stringify(m)}),
box=h=>{$('#pbox').innerHTML=h;$('#pbox').hidden=false};
function cpy(t){try{navigator.clipboard.writeText(t)}catch(e){}const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();toast('Copied','y')}
function hist(){const M=RV?RV.M.slice(0,RV.k):[...stack.slice(1).map(x=>x[1]),last];return M.filter(Boolean).map(uci).join('-')}
function share(){const h=hist();if(!h){toast('Make a move first','o');return}curHash='g-'+(VR=='std'?'':VR+'-'+(VR=='960'?SD+'-':''))+h;location.hash=curHash;
 $('#gu').value=location.href;$('#gn').textContent=inClaude?'In the Claude app, copy this page’s link from your browser’s address bar (or use Share → Copy link). It now includes this game.':'Anyone who opens this link can step through the game and analyze it.';$('#ovg').classList.add('show');$('#gu').select()}
function prep(m,s){const t=s.t,cq=m.ep?m.t+(t=='w'?8:-8):m.t;m.cp=s.b[cq];m.cq=cq;if(m.cs){m.rf=m.rs;m.rt=m.rd}}
function loadMoves(list){S=home();last=null;sn=[];stack=[];sel=-1;tg=new Map;hnt=null;
 for(const d of list){const Ls=legal(S),m=Ls.find(x=>x.f==d.f&&x.t==d.t&&x.pr==d.pr);if(!m)break;prep(m,S);stack.push([S,last,sn]);sn=[...sn,san(S,m,Ls)];S=mk(S,m);last=m}}
function openViewer(){const P=[...stack.map(x=>x[0]),S],M=[...stack.slice(1).map(x=>x[1]),last].filter(Boolean);if(!M.length)return;RV={P,M,n:M.length,k:M.length,it:null,busy:0,v:1,a:0};rvw=1;document.body.classList.add('rv');go(RV.n)}
function onHash(){const h=location.hash.slice(1);if(h==curHash)return;curHash=h;
 if(h.startsWith('g-')){const tk=h.slice(2).split('-');let v='std';if(VS.includes(tk[0])){v=tk.shift();if(v=='960')SD=+tk.shift()||1}const l=ucl(tk.join('-'));if(!l.length)return;netLeave();VR=v;ai=null;fb1=0;clk=null;$('#ovm').classList.remove('show');$('#ovh').classList.remove('show');loadMoves(l);spec=1;busy=1;upd();openViewer()}
 else if(h.startsWith('room-')&&/^[a-z0-9]{6,16}$/.test(h.slice(5))){$('#ovm').classList.remove('show');$('#ovo').classList.add('show');joinRoom(h.slice(5))}}
function wire(c){const d=c.dc;d.onopen=()=>{c.open=1;if(!P2.host)d.send(JSON.stringify({t:'nm',n:myName(),a:ACC(),r:PF.r[P2.jv||'std']||1200}))};d.onmessage=e=>{try{onMsg(c,JSON.parse(e.data))}catch(x){}};d.onclose=()=>{c.open=0;if(net&&net.p2p&&!over&&(P2.host?c.role=='p':1))toast('Connection lost','r')};if(d.readyState=='open')d.onopen()}
async function mkHost(){const pc=new RTCPeerConnection(ICE),c={pc,dc:pc.createDataChannel('c')};wire(c);P2.c.push(c);await pc.setLocalDescription(await pc.createOffer());await gather(pc);c.offer=pc.localDescription.toJSON();return c}
async function mkGuest(offer){const pc=new RTCPeerConnection(ICE),c={pc};pc.ondatachannel=e=>{c.dc=e.channel;wire(c)};P2.c.push(c);await pc.setRemoteDescription(offer);await pc.setLocalDescription(await pc.createAnswer());await gather(pc);c.answer=pc.localDescription.toJSON();return c}
function p2pSend(m){const s=JSON.stringify(m);P2.c.forEach(c=>{if(c.dc&&c.dc.readyState=='open')c.dc.send(s)})}
function p2pRelay(){const s=JSON.stringify({t:'st',m:net.mv,r:net.r,rc:net.rc});P2.c.forEach(c=>{if(c.role=='s'&&c.dc&&c.dc.readyState=='open')c.dc.send(s)})}
function p2pClose(){P2.c.forEach(c=>{try{c.pc.close()}catch(e){}});if(P2.es)P2.es.close();P2={c:[],host:0,room:null,es:null,gid:null,opp:null,got:0}}
function applyRemote(s,r){
 while(!over&&S.t==ai&&s.length>=net.mv.length+3){const k=net.mv.length,f=B64.indexOf(s[k]),t=B64.indexOf(s[k+1]),pr=s[k+2]=='-'?undefined:s[k+2],m=L.find(x=>x.f==f&&x.t==t&&x.pr==pr);if(!m)break;play(m)}
 if(r&&!over){net.r=r;net.rc=ai;if(r=='rs')rsg=ai;else lost=ai;sel=-1;tg=new Map;upd();finish()}}
function startP2P(x){net={id:'p2p',opp:null,n:x.n,mv:'',p2p:1,a:x.a|0,or:x.or||1200};cfg.s=x.c;cfg.o='ai';cfg.m=x.m;cfg.i=x.i;cfg.v=x.v||'std';cfg.sd=x.sd||0;$('#ovo').classList.remove('show');$('#ovm').classList.remove('show');newGame()}
function startSpec(h){net={id:'p2p',spec:1,n:String(h.hn||'Host').slice(0,16),mv:'',p2p:1};cfg.o='ai';cfg.s='w';cfg.m='0';cfg.v=h.v||'std';cfg.sd=h.sd||0;$('#ovo').classList.remove('show');$('#ovm').classList.remove('show');newGame();spec=1;busy=1;specApply(h.m,h.r,h.rc)}
function specApply(s,r,rc){s=String(s||'');if(rvw){net.pend=[s,r,rc];return}loadMoves(dec(s));net.mv=s;fresh=1;if(r){if(r=='rs')rsg=rc;else lost=rc}upd();if(over)finish()}
function onMsg(c,m){
 if(m.t=='nm'&&P2.host){if((m.a|0)!=ACC()){c.dc.close();return}c.name=String(m.n||'Friend').slice(0,16);
  if(!c.role){if(!P2.opp){c.role='p';P2.opp=c;const L0=LB0||{c:cfg.s=='r'?'wb'[Math.random()*2|0]:cfg.s,m:cfg.m,i:cfg.i},hc=L0.c;startP2P({c:hc,n:c.name,m:L0.m,i:L0.i,v:L0.v,sd:L0.sd,a:m.a|0,or:m.r||1200});c.dc.send(JSON.stringify({t:'hi',role:'p',c:hc=='w'?'b':'w',hn:myName(),m:L0.m,i:L0.i,v:L0.v,sd:L0.sd,a:ACC(),r:PF.r[L0.v||'std']||1200}))}
   else{c.role='s';c.dc.send(JSON.stringify({t:'hi',role:'s',hn:myName(),m:net?net.mv:'',r:net&&net.r,rc:net&&net.rc,v:VR,sd:SD}))}}}
 else if(m.t=='hi'&&!P2.host){c.role=m.role;if(m.role=='p')startP2P({c:m.c,n:String(m.hn||'Host').slice(0,16),m:m.m,i:m.i,v:m.v,sd:m.sd,a:m.a|0,or:m.r||1200});else startSpec({hn:m.hn,m:m.m,r:m.r,rc:m.rc,v:m.v,sd:m.sd})}
 else if(m.t=='st'&&net&&net.p2p){
  if(net.spec)specApply(m.m,m.r,m.rc);
  else if(!P2.host||c.role=='p'){applyRemote(String(m.m||''),m.r);if(P2.host)p2pRelay()}}}
async function onSig(m){
 if(P2.host&&m.t=='join'){const c=await mkHost();c.gid=m.id;pub(P2.room,{t:'offer',to:m.id,sdp:c.offer}).catch(()=>{})}
 else if(P2.host&&m.t=='answer'){const c=P2.c.find(x=>x.gid==m.from);if(c)c.pc.setRemoteDescription(m.sdp).catch(()=>{})}
 else if(!P2.host&&m.t=='offer'&&m.to==P2.gid&&!P2.got){P2.got=1;const c=await mkGuest(m.sdp);pub(P2.room,{t:'answer',from:P2.gid,sdp:c.answer}).catch(()=>{})}}
async function manualHost(pre){const c=await mkHost();P2.m=c;
 box((pre||'')+`<p>1. Send this code to your friend:</p><textarea id="mc" readonly>${pack(c.offer)}</textarea><button class="btn" data-a="cm">Copy code</button><p>2. Paste their reply code here:</p><textarea id="mr" placeholder="Reply code"></textarea><button class="btn pri" data-a="cn">Connect</button><p>Want someone to watch too? Create another code for them.</p><button class="btn" data-a="mh">New code</button>`)}
async function createRoom(){p2pClose();P2.host=1;P2.room=rnd(10);
 try{P2.es=await sub(P2.room,onSig);const lk=location.href.split('#')[0]+'#room-'+P2.room;
  box(`<p>Send this link to your friend. They connect automatically, and anyone else who opens it can watch.</p><input id="plk" readonly value="${lk}"><div class="row"><button class="btn" data-a="cp">Copy link</button><button class="btn" data-a="mh">Use a code instead</button></div><p>Waiting for a friend…</p>`)}
 catch(e){await manualHost('<p>Automatic matchmaking isn’t reachable from this page (it’s blocked inside the Claude app). Use a code instead, or host the downloaded page on your own site for link-only play.</p>')}}
function joinCode(){box('<p>Paste the code your friend sent you:</p><textarea id="jc" placeholder="Host code"></textarea><button class="btn pri" data-a="jn">Join</button>')}
async function joinRoom(code){p2pClose();P2.room=code;P2.gid=rnd(8);box('<p>Connecting to the room…</p>');
 try{P2.es=await sub(code,onSig);await pub(code,{t:'join',id:P2.gid});setTimeout(()=>{if(!P2.c.some(c=>c.open))box('<p>No answer yet. Ask your friend to keep their game page open, or use a code instead.</p><button class="btn" data-a="jc">Join with code</button>')},15000)}
 catch(e){joinCode();$('#pbox').insertAdjacentHTML('afterbegin','<p>Can’t reach the matchmaking relay from here, so ask your friend for a code instead.</p>')}}
$('#pbox').onclick=async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;
 if(a=='cp')cpy($('#plk').value);else if(a=='cm')cpy($('#mc').value);else if(a=='mh')manualHost().catch(()=>toast('Peer-to-peer isn’t available here','r'));else if(a=='jc')joinCode();
 else if(a=='cn'){try{await P2.m.pc.setRemoteDescription(unpack($('#mr').value));toast('Connecting…','y')}catch(x){toast('That code didn’t work','r')}}
 else if(a=='jn'){try{const c=await mkGuest(unpack($('#jc').value));box(`<p>Send this reply code back to your friend:</p><textarea id="mc" readonly>${pack(c.answer)}</textarea><button class="btn" data-a="cm">Copy code</button><p>Keep this page open. The game starts when they paste it.</p>`)}catch(x){toast('That code didn’t work','r')}}};
$('#pc').onclick=()=>createRoom().catch(()=>toast('Peer-to-peer isn’t available here','r'));$('#pj').onclick=joinCode;
$('#sh').onclick=share;$('#gx').onclick=()=>$('#ovg').classList.remove('show');$('#gc').onclick=()=>cpy($('#gu').value);$('#ovg').onclick=e=>{if(e.target.id=='ovg')e.target.classList.remove('show')};
const hs=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)},
pw=(id,c)=>hs(id+':'+c),
rnd7=()=>Array.from({length:7},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random()*24|0]).join('');
let LB0=null,LBS={},lbT=0,jid=null,jtxt='',rmFail=0;
async function bus(){if(P2.es)return 1;try{p2pClose();P2.room='lobby';P2.es=await sub('lobby',onSig2);return 1}catch(e){return 0}}
async function onSig2(m){
 if(m.t=='lb'){if(!LB0||m.id!=LB0.id){LBS[m.id]={...m,src:'n',ts:Date.now()};lobUI()}}
 else if(LB0&&P2.host&&m.t=='join'&&m.lb==LB0.id&&(m.a|0)==ACC()&&m.p==pw(m.g,LB0.code)){const c=await mkHost();c.gid=m.g;pub('lobby',{t:'offer',to:m.g,sdp:c.offer}).catch(()=>{})}
 else if(P2.host&&m.t=='answer'){const c=P2.c.find(x=>x.gid==m.from);if(c)c.pc.setRemoteDescription(m.sdp).catch(()=>{})}
 else if(!P2.host&&m.t=='offer'&&m.to==P2.gid&&!P2.got){P2.got=1;const c=await mkGuest(m.sdp);pub('lobby',{t:'answer',from:P2.gid,sdp:c.answer}).catch(()=>{})}}
function lobP(ps){for(const k in LBS)if(LBS[k].src=='r')delete LBS[k];
 for(const p of ps){const l=!p.isMe&&p.kind=='viewer'&&p.presence.lb;if(l&&l.id)LBS[l.id]={...l,n:nmOf(p),src:'r',peer:p.peer}}
 if(LB0&&room&&!net)for(const p of ps){const c=p.presence.ch;if(c&&c.lb==LB0.id&&c.to==myP&&!seen[c.id]&&(c.a|0)==ACC()&&c.p==pw(c.id,LB0.code)){seen[c.id]=1;const o=LB0;cancelLobby();startOnline({id:c.id,opp:p.peer,c:o.c,n:nmOf(p),m:c.m,i:c.i,v:o.v,sd:o.sd,a:c.a|0,or:c.r||1200});break}}
 lobUI()}
function announce(){if(!LB0)return;const m={t:'lb',id:LB0.id,m:LB0.m,i:LB0.i,c:LB0.c,h:pw(LB0.id,LB0.code),lv:P2.opp?1:0,a:ACC(),r:PF.r[LB0.v]||1200,v:LB0.v,sd:LB0.sd};
 if(room)room.presence({lb:m}).catch(()=>{});else{m.n=myName();pub('lobby',m).catch(()=>{})}}
async function makeLobby(){if(LB0)return;if(cfg.v=='sq'){toast('Secret Queen is Computer-only','o');return}
 if(!room&&!(await bus())){toast('Online play isn’t reachable here','r');return}
 const id=rnd(5),code=rnd7(),c=cfg.s=='r'?'wb'[Math.random()*2|0]:cfg.s;
 LB0={id,code,c,m:cfg.m,i:cfg.i,v:cfg.v||'std',sd:(Math.random()*1e9|0)+1};if(!room)P2.host=1;announce();lbT=setInterval(announce,5000);lobUI(1)}
function cancelLobby(){if(!LB0)return;LB0=null;clearInterval(lbT);if(room)room.presence({lb:null}).catch(()=>{});P2.host=0}
function lobUI(f){const el=$('#lob');if(!el)return;const a=document.activeElement;if(!f&&a&&a.classList&&a.classList.contains('pw'))return;
 const now=Date.now(),ls=Object.values(LBS).filter(l=>(l.src=='r'||now-l.ts<16000)&&(!LB0||l.id!=LB0.id)&&(l.a|0)==ACC());
 el.innerHTML=(LB0?`<div class="mine"><small>Your passcode</small><b data-l="cp" title="Copy">${LB0.code}</b><span>Share it with your friend. ${P2.opp?'Game in progress.':'Waiting for an opponent…'}</span><button class="btn" data-l="cx">Close lobby</button></div>`:'<button class="btn pri" data-l="mk">Create lobby</button>')
 +(ls.length?ls.map(l=>`<div class="lr"><i class="${l.lv?'bz':''}"></i><span>${esc(l.n||'Player')}</span><small>${esc(VN[l.v||'std']||'Standard')} · ${+l.m?l.m+' min':'no clock'}${l.a?' · '+(l.r||1200):''}${l.lv?' · live':''}</small>${jid==l.id?`<input class="pw" maxlength="7" placeholder="Passcode" value="${esc(jtxt)}"><button class="btn pri" data-l="go">Go</button>`:`<button class="btn" data-l="jn" data-id="${esc(l.id)}">${l.lv?'Watch':'Join'}</button>`}</div>`).join(''):'<p class="em">No open lobbies right now. Create one and share the passcode with a friend.</p>')}
async function joinLobby(l,code){
 if(l.src=='r'){if(net||out)return;const gid=rnd(6),c=l.c=='w'?'b':'w';out={id:gid,to:l.peer,c,m:l.m,i:l.i,n:l.n,t:Date.now(),v:l.v,sd:l.sd,a:l.a|0,or:l.r||1200};room.presence({ch:{to:l.peer,id:gid,c,m:l.m,i:l.i,lb:l.id,p:pw(gid,code),a:ACC(),r:PF.r[l.v||'std']||1200}}).catch(()=>{});toast('Joining…','y')}
 else{if(!P2.es&&!(await bus())){toast('Can’t reach the relay','r');return}P2.host=0;P2.got=0;P2.gid=rnd(8);P2.jv=l.v;pub('lobby',{t:'join',lb:l.id,g:P2.gid,p:pw(P2.gid,code),a:ACC()}).then(()=>toast('Joining…','y')).catch(()=>toast('Can’t reach the relay','r'))}}
function tryJoin(){const l=LBS[jid];if(!l){toast('That lobby closed','r');jid=null;lobUI(1);return}
 const code=jtxt.toUpperCase().replace(/[^A-Z]/g,'');if(pw(l.id,code)!=l.h){toast('Wrong passcode','r');return}
 jid=null;joinLobby(l,code)}
async function goOnline(){
 if(room){lobUI(1);return}
 if(inClaude&&!rmFail){$('#lob').innerHTML='<p class="em">Connecting to the lobby…</p>';return}
 $('#lob').innerHTML='<p class="em">Connecting…</p>';
 if(await bus())lobUI(1);else $('#lob').innerHTML='<p class="em">The lobby isn’t reachable from here. Open this page from claude.ai while signed in, or host the downloaded page on your own site.</p>'}
$('#lob').onclick=e=>{const b=e.target.closest('button[data-l],b[data-l]');if(!b)return;const a=b.dataset.l;
 if(a=='mk')makeLobby();else if(a=='cx'){cancelLobby();lobUI(1)}else if(a=='cp')cpy(LB0.code);
 else if(a=='jn'){jid=b.dataset.id;jtxt='';lobUI(1);const i=$('#lob .pw');if(i)i.focus()}else if(a=='go')tryJoin()};
$('#lob').oninput=e=>{if(e.target.classList.contains('pw'))jtxt=e.target.value.toUpperCase()};
$('#lob').onkeydown=e=>{if(e.key=='Enter'&&e.target.classList.contains('pw'))tryJoin()};
setInterval(()=>{if(cfg.o=='on'&&$('#ovm').classList.contains('show'))lobUI()},4000);
function gfx(){const n=RV.n,w=300/n,km=RV.km||[];
 const bars=RV.it.map((x,i)=>{const v=x.e,h=Math.max(Math.abs(v)/800*32,.8),y=v>=0?35-h:35;return `<rect x="${(i*w).toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w-.6,.8).toFixed(1)}" height="${h.toFixed(1)}" fill="${v>=0?'#f2f2f2':'#2a2a2e'}"/>`}).join('');
 const cur=RV.k?`<rect x="${((RV.k-1)*w).toFixed(1)}" y="0" width="${Math.max(w,1.4).toFixed(1)}" height="70" fill="none" stroke="#0a84ff" stroke-width="1.2"/>`:'';
 const dots=km.map(k=>`<circle cx="${((k-.5)*w).toFixed(1)}" cy="4" r="2.4" fill="#ff3b30"/>`).join('');
 const kms=km.map(k=>{const x=RV.it[k-1],neg=x.q=='m'||x.q=='x';return `<button class="km q${x.q}${RV.k==k?' on':''}" data-k="${k}" data-a="${neg?1:0}"><b>${Math.ceil(k/2)}${k%2?'.':'…'} ${x.san}${QG[x.q]?' '+QG[x.q]:''} · ${QL[x.q]}</b><span>${x.n.join(' · ')}</span></button>`}).join('');
 return `<svg class="eg" viewBox="0 0 300 70" preserveAspectRatio="none"><rect width="300" height="70" fill="rgba(128,128,128,.28)"/><line x1="0" x2="300" y1="35" y2="35" stroke="rgba(128,128,128,.6)" stroke-width=".6"/>${bars}${cur}${dots}</svg>`+(kms?`<div class="rvh kh"><b>Key moments</b><span><button class="btn" data-m="-1">◀</button><button class="btn" data-m="1">▶</button></span></div><div class="kml">${kms}</div>`:'')}
function nextKey(d){const km=RV.km||[];if(!km.length)return;let k=d>0?km.find(x=>x>RV.k):[...km].reverse().find(x=>x<RV.k);if(k==null)k=d>0?km[0]:km[km.length-1];const x=RV.it[k-1];go(k,x.q=='m'||x.q=='x'?1:0)}
function arw(v){const a=hnt,P=i=>{const c=i&7,r=i>>3;return[((v=='w'?c:7-c)+.5)*12.5,((v=='w'?r:7-r)+.5)*12.5]},[x1,y1]=P(a.f),[x2,y2]=P(a.t),dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,ex=x2-ux*4.2,ey=y2-uy*4.2,sx=x1+ux*2.5,sy=y1+uy*2.5;
 return `<svg class="arw" viewBox="0 0 100 100"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#34c759" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round"/><path d="M${x2} ${y2}L${ex-uy*3.2} ${ey+ux*3.2}L${ex+uy*3.2} ${ey-ux*3.2}Z" fill="#34c759" fill-opacity=".9"/></svg>`}
const VN={std:'Standard','960':'Chess960',koth:'King of the Hill','3c':'Three-check',atom:'Atomic',anti:'Antichess',horde:'Horde',race:'Racing Kings',sq:'Secret Queen'},
VS=Object.keys(VN),STDL=['std','960','koth','3c','sq'],
VD={std:'Classic chess.','960':'The back-rank pieces start shuffled (Fischer Random). Castling works the same way: the king and rook land on their usual squares.',koth:'Win by checkmate, or by walking your king to one of the four centre squares.','3c':'Win by checkmate, or by giving check three times.',atom:'Captures explode: the capturing piece and every non-pawn piece next to the capture vanish. Blow up the enemy king to win.',anti:'Captures are forced and there is no check. Lose all your pieces, or run out of moves, to win.',horde:'White has 36 pawns and no king. White wins by checkmate, Black by capturing every white piece.',race:'Checks are illegal. Get your king to the eighth rank first (Black gets one reply to equalise).',sq:'Each side secretly picks a pawn that moves like a queen. It is revealed on its first non-pawn move. Computer only.'};
function vres(S){const b=S.b;
 if(VR=='koth'){for(const c of'wb')if([27,28,35,36].includes(ks(b,c)))return{w:c,y:'King of the Hill'}}
 else if(VR=='3c'){const k=S.k||{};for(const c of'wb')if((k[c]||0)>=3)return{w:c,y:'Three checks'}}
 else if(VR=='atom'){if(ks(b,'w')<0)return{w:'b',y:'King exploded'};if(ks(b,'b')<0)return{w:'w',y:'King exploded'}}
 else if(VR=='horde'){if(!b.some(p=>p&&p[0]=='w'))return{w:'b',y:'Horde destroyed'}}
 else if(VR=='anti'){for(const c of'wb')if(!b.some(p=>p&&p[0]==c))return{w:c,y:'All pieces lost'}}
 else if(VR=='race'){const wk=ks(b,'w'),bk=ks(b,'b'),wr=wk>=0&&wk<8,br=bk>=0&&bk<8;
  if(S.t=='w'){if(br&&wr)return{w:0,y:'Both kings arrived'};if(br)return{w:'b',y:'King reached the 8th rank'};if(wr)return{w:'w',y:'King reached the 8th rank'}}
  else if(wr){if(br)return{w:0,y:'Both kings arrived'};if(!legal(S).some(m=>S.b[m.f]=='bK'&&(m.t>>3)==0))return{w:'w',y:'King reached the 8th rank'}}}
 return null}
function tgs(i){const g=new Map;L.filter(m=>m.f==i).forEach(m=>{g.set(m.t,[...(g.get(m.t)||[]),m]);if(m.cs&&m.rs!=m.t)g.set(m.rs,[m])});return g}
const PV=()=>ai?me:fb1?S.t:null;
function pmCol(q){if(!cu.pm||over||rvw||spec||SQP||fb1||(net&&net.spec))return null;if(ai)return S.t==ai?me:null;const c=q.closest('.board').id=='bw'?'w':'b';return c!=S.t?c:null}
function pvs(c){let s={...S,t:c,ep:-1};if(pre)for(const p of pre){const m=gen({...s,t:p.c,ep:-1}).find(x=>x.f==p.f&&x.t==p.t&&(!x.pr||x.pr==(p.pr||'Q')));if(!m)break;s={...mk(s,m),t:c,ep:-1}}return s}
function pmT(i,c){return new Map(gen({...pvs(c),t:c,ep:-1}).filter(m=>m.f==i&&(!m.pr||m.pr=='Q')).map(m=>[m.t,[m]]))}
function hl(){document.querySelectorAll('.sq').forEach(el=>{const q=+el.dataset.i,p=S.b[q],g=tg.get(q),cl=el.classList;
 cl.toggle('sel',q==sel);cl.toggle('hnt',!!(hnt&&(q==hnt.f||q==hnt.t)));cl.toggle('pmv',!!(pre&&pre.some(x=>q==x.f||q==x.t)));
 cl.toggle('cap',!!g&&!!(p||g[0].ep));cl.toggle('mv',!!g&&!(p||g[0].ep));cl.toggle('can',!over&&!busy&&!!(g||(p&&p[0]==S.t&&S.t!=ai)))})}
function restorePc(){document.querySelectorAll('.pc').forEach(x=>{if(x.style.opacity)x.style.opacity=''})}
function endDrag(){if(dr&&dr.m){dgEl.classList.remove('on');document.body.classList.remove('dgn');if(hov)hov.classList.remove('ho');hov=null;restorePc();sel=-1;tg=new Map;pmc=null;hl()}dr=null}
function pmClick(i,c){const p=pvs(c).b[i];
 if(sel>=0&&pmc&&tg.has(i)){const m=tg.get(i)[0];pre=[...(pre&&pre.length&&pre[0].c==c?pre:[]),{c,f:m.f,t:m.t,pr:m.pr?'Q':undefined}];sel=-1;pmc=null;tg=new Map;draw();return}
 if(p&&p[0]==c&&i!=sel){sel=i;pmc=c;tg=pmT(i,c);if(pre&&pre.length&&pre[0].c!=c)pre=null}
 else{const had=sel>=0;sel=-1;pmc=null;tg=new Map;if(!had)pre=null;draw();return}
 hl()}
function runPre(){const p=pre[0];pre=pre.length>1?pre.slice(1):null;const m=L.find(x=>x.f==p.f&&x.t==p.t&&x.pr==p.pr);if(m)setTimeout(()=>{if(!over&&S.t==p.c&&!busy)play(m);else pre=null},100);else{pre=null;draw()}}
const LS={g:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}},
BOTR=[0,600,1000,1500,2000],ACC=()=>PF.kind!='guest'?1:0,
elo=(r,o,s)=>Math.round(r+32*(s-1/(1+Math.pow(10,(o-r)/400))));
let PF={kind:'guest',id:'',name:'Guest',col:'',r:{},w:0,l:0,d:0,g:[]},USR=null,DBH=null;
function loadPF(s){const d=LS.g('chessPF:'+s.id)||{};PF={kind:s.kind,id:s.id,name:s.name,col:s.col||'',r:d.r||{},w:d.w||0,l:d.l||0,d:d.d||0,g:d.g||[]};homeUI()}
function savePF(){const d={r:PF.r,w:PF.w,l:PF.l,d:PF.d,g:PF.g.slice(0,40)};LS.s('chessPF:'+PF.id,d);
 if(PF.kind=='claude'&&DBH)try{const p=DBH.doc('data/users/'+PF.id.slice(2)+'/chess').set({...d,g:d.g.slice(0,20)});if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function guestS(){let id=LS.g('chessGuest');if(!id){id='x'+rnd(10);LS.s('chessGuest',id)}return{kind:'guest',id,name:'Guest'}}
async function dbSync(){if(!DBH||PF.kind!='claude')return;try{const sn=await DBH.doc('data/users/'+PF.id.slice(2)+'/chess').get();if(sn.exists){const d=sn.data();if(d&&(d.w+d.l+d.d)>(PF.w+PF.l+PF.d)){PF.r=d.r||PF.r;PF.w=d.w;PF.l=d.l;PF.d=d.d;PF.g=d.g||PF.g;LS.s('chessPF:'+PF.id,{r:PF.r,w:PF.w,l:PF.l,d:PF.d,g:PF.g});homeUI()}}}catch(e){}}
async function claudeIn(){if(!USR){toast('Not available here','r');return}try{const me=await USR.me(),id=await USR.id();if(!id){toast('Couldn\u2019t read your account','r');return}
 const s={kind:'claude',id:'c_'+id,name:String(me.name||'Player').slice(0,16),col:me.color||''};LS.s('chessAcct',s);loadPF(s);dbSync();toast('Signed in','y')}catch(e){toast('Sign-in failed','r')}}
function googleIn(){const cid='1090085690993-bh9loo5vuqtr3607rds56p3m44n4070b.apps.googleusercontent.com';
 const go=()=>{google.accounts.id.initialize({client_id:cid,callback:r=>{try{const p=JSON.parse(decodeURIComponent(escape(atob(r.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));const s={kind:'google',id:'g'+p.sub,name:String(p.given_name||p.name||'Player').slice(0,16),col:'#4285f4'};LS.s('chessAcct',s);loadPF(s);toast('Signed in','y')}catch(e){toast('Sign-in failed','r')}}});google.accounts.id.renderButton($('#gbtn'),{theme:'filled_blue',size:'large'})};
 if(window.google&&google.accounts)return go();
 const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.onload=go;sc.onerror=()=>toast('Google sign-in is blocked in this view','r');document.head.append(sc)}
function signOut(){LS.s('chessAcct',null);try{google.accounts.id.disableAutoSelect()}catch(e){}loadPF(guestS());toast('Signed out','y')}
function homeUI(open){const v=cfg.v||'std',av=$('#hav');$('#hnm').textContent=PF.name;av.textContent=(PF.name||'?')[0].toUpperCase();av.style.background=PF.col||'';
 $('#hrt').textContent=PF.kind=='guest'?'Guest \u00b7 unrated \u00b7 plays other guests only':(PF.r.std||1200)+' Elo \u00b7 '+PF.w+'W '+PF.l+'L '+PF.d+'D rated';
 $('#hso').hidden=PF.kind=='guest';
 const hk=PF.kind+(USR?'1':'0');if($('#hsi').dataset.k!=hk){$('#hsi').dataset.k=hk;$('#hsi').innerHTML=PF.kind=='guest'?(USR?'<button class="btn" data-h="cl">Continue with Claude</button>':'')+'<button class="btn" data-h="gg">Continue with Google</button><div id="gbtn"></div><p class="em">Signed-in players get a rating and only play other signed-in players. Guests are unrated and only play other guests. Ratings are saved on this device'+(USR?' and in your Claude account':'')+'.</p>':''}
 const g=$('#hgl');if(!g.hidden)g.innerHTML=PF.g.length?PF.g.map((x,i)=>{const L_=x.c?(x.r=='1/2-1/2'?'d':((x.r=='1-0')==(x.c=='w')?'w':'l')):'d';return`<button class="gr ${L_}" data-g="${i}"><b>${x.c?L_.toUpperCase():'\u00b7'}</b><span>${esc(VN[x.v||'std'])} vs ${esc(x.o)}</span><small>${x.d?(x.d>0?'+':'')+x.d+' \u00b7 ':''}${new Date(x.t).toLocaleDateString()}</small></button>`}).join(''):'<p class="em">No games yet. Finished games show up here.</p>';
 if(open)$('#ovh').classList.add('show')}
function openGame(i){const g=PF.g[i];if(!g)return;netLeave();VR=g.v||'std';SD=g.sd||1;ai=null;fb1=0;clk=null;$('#ovh').classList.remove('show');$('#ovm').classList.remove('show');loadMoves(ucl(g.mv));if(!stack.length)return;spec=1;busy=1;upd();openViewer()}
function saveGame(){if(!sn.length||PF.sv==gid||spec||(net&&net.spec)||RV)return;PF.sv=gid;
 const mine=ai?me:'',res=win=='w'?'1-0':win=='b'?'0-1':'1/2-1/2',v=VR;let d=0;
 const rated=ACC()&&mine&&net&&net.a&&v=='std';if(rated){const or=net.or||1200,r=PF.r.std||1200,sc=win?(win==mine?1:0):.5,nr=elo(r,or,sc);d=nr-r;PF.r.std=nr;if(win==mine)PF.w++;else if(win)PF.l++;else PF.d++;rs+=' \u00b7 Elo '+(d>=0?'+':'')+d+' ('+nr+')'}else if(ACC())rs+=' \u00b7 Not rated ('+(v!='std'?'variant':!mine?'same device':!net?'vs computer':'guest opponent')+')';
 PF.g.unshift({t:Date.now(),v,sd:SD,m:net?'online':ai?'bot':'local',o:net?net.n:ai?'Computer '+LVN[cfg.l]:'Friend',c:mine,r:res,d,mv:hist()});PF.g=PF.g.slice(0,40);savePF();homeUI()}
$('#hsi').onclick=e=>{const b=e.target.closest('button[data-h]');if(!b)return;if(b.dataset.h=='cl')claudeIn();else googleIn()};
$('#hso').onclick=signOut;
$('#hpl').onclick=()=>{$('#ovh').classList.remove('show');syncSeg();$('#ovm').classList.add('show');if(cfg.o=='on')goOnline()};
$('#hpg').onclick=()=>{const g=$('#hgl');g.hidden=!g.hidden;homeUI()};
$('#hst').onclick=()=>{cuUI();$('#bgd').value=cu.dim==null?30:cu.dim;$('#ovs').classList.add('show')};
$('#hgl').onclick=e=>{const b=e.target.closest('button[data-g]');if(b)openGame(+b.dataset.g)};
$('.brand').onclick=()=>homeUI(1);
$('#vs').onchange=e=>{cfg.v=e.target.value;$('#vd').textContent=VD[cfg.v];homeUI()};
$('#zn').onclick=$('#zx').onclick=()=>document.body.classList.toggle('zen');
function setBg(u){document.body.classList.toggle('hasbg',!!u);document.body.style.setProperty('--bgi',u?'url("'+u+'")':'none')}
$('#bgu').onclick=()=>$('#bgf').click();
$('#bgr').onclick=()=>{try{localStorage.removeItem('chessBg')}catch(e){}setBg('')};
$('#bgf').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',.82);try{localStorage.setItem('chessBg',u)}catch(x){toast('That image is too big','r');return}setBg(u)};im.src=r.result};r.readAsDataURL(f)};
$('#bgd').oninput=e=>{cu.dim=+e.target.value;applyCu()};
try{setBg(localStorage.getItem('chessBg'))}catch(e){}
loadPF(LS.g('chessAcct')||guestS());
(window.claude&&claude.use?Promise.all([claude.use('user'),claude.use('db')]):Promise.resolve([null,null])).then(([u,d])=>{USR=u;DBH=d;homeUI();dbSync()}).catch(()=>{});
const SFU='https://cdn.jsdelivr.net/npm/stockfish@8.0.0/src/stockfish.js',SFV={std:'chess','960':'chess',koth:'kingofthehill','3c':'threecheck',atom:'atomic',anti:'giveaway',horde:'horde',race:'racingkings'},
mvUci=m=>VR=='960'&&m.cs?sq(m.f)+sq(m.rs):uci(m),
curMoves=()=>[...stack.slice(1).map(x=>x[1]),last].filter(Boolean).map(mvUci);
function uciMove(S0,u){if(!u||u.length<4)return null;const f=F.indexOf(u[0])+(8-u[1])*8,t=F.indexOf(u[2])+(8-u[3])*8,pr=u[4]?u[4].toUpperCase():undefined,Ls=legal(S0);return Ls.find(x=>x.f==f&&x.t==t&&x.pr==pr)||Ls.find(x=>x.cs&&x.f==f&&x.rs==t)||null}
function fen960(S0){let r='';for(let y=0;y<8;y++){let e=0;for(let x=0;x<8;x++){const p=S0.b[y*8+x];if(!p)e++;else{if(e){r+=e;e=0}r+=p[0]=='w'?p[1]:p[1].toLowerCase()}}if(e)r+=e;if(y<7)r+='/'}
 const A='ABCDEFGH',a='abcdefgh';return r+' w '+A[S0.rf.K]+A[S0.rf.Q]+a[S0.rf.K]+a[S0.rf.Q]+' - 0 1'}
function sfEngine(post){const E={q:Promise.resolve()};let cb=null;
 E.feed=l=>{if(cb)cb(String(l))};
 E.run=(cmds,end,ms)=>E.q=E.q.then(()=>new Promise(ok=>{const L=[],t=setTimeout(()=>{cb=null;ok(L)},ms||15000);cb=l=>{L.push(l);if(end.test(l)){clearTimeout(t);cb=null;ok(L)}};cmds.forEach(post)}));
 return E}
function sfLoad(){if(!cu.sf)return Promise.resolve(null);if(SFp)return SFp;
 return SFp=new Promise(res=>{let mt=0;
  const hs=E=>E.run(['uci'],/uciok/,7000).then(L=>L.some(l=>/uciok/.test(l))?E.run(['setoption name Hash value 16','isready'],/readyok/,7000).then(()=>E):null);
  const mainT=()=>{if(mt)return;mt=1;const go=()=>{try{const g=STOCKFISH(),E=sfEngine(c=>g.postMessage(c,true));g.onmessage=l=>E.feed(l);hs(E).then(res)}catch(x){res(null)}};
   if(window.STOCKFISH)return go();const s=document.createElement('script');s.src=SFU;s.onload=go;s.onerror=()=>res(null);document.head.append(s)};
  try{const w=new Worker(URL.createObjectURL(new Blob(['importScripts("'+SFU+'")'],{type:'text/javascript'}))),E=sfEngine(c=>w.postMessage(c));w.onmessage=e=>E.feed(e.data);w.onerror=()=>{w.terminate();mainT()};
   hs(E).then(r=>{if(r)res(r);else{w.terminate();mainT()}})}catch(x){mainT()}}).then(E=>{if(!E)SFp=null;return E})}
function sfSetup(E){return E.run(['setoption name UCI_Variant value '+SFV[VR],'setoption name UCI_Chess960 value '+(VR=='960'?'true':'false'),'ucinewgame','isready'],/readyok/,7000)}
async function sfPos(E,S0,mv,ms){const vr=VR!='std'&&vres(S0);if(vr)return{v:vr.w?(vr.w==S0.t?1e5:-1e5):0,m:null};
 const Ls=legal(S0);if(!Ls.length)return{v:inChk(S0)?-1e5:(VR=='anti'?1e5:0),m:null};
 const base=VR=='960'?'position fen '+fen960(home())+' moves '+mv.join(' '):'position startpos moves '+mv.join(' ');
 const L=await E.run([base,'go movetime '+ms],/^bestmove/,ms+9000);
 let v=0,bm=null;for(let i=L.length-1;i>=0;i--){const mm=/score (cp|mate) (-?\d+)/.exec(L[i]);if(mm){v=mm[1]=='cp'?+mm[2]:(+mm[2]>0?1:-1)*(1e5-Math.abs(+mm[2]));break}}
 const bl=L.find(l=>/^bestmove/.test(l));if(bl){const u=bl.split(' ')[1];if(u&&u!='(none)')bm=uciMove(S0,u)}
 return{v,m:bm}}
async function sfHint(){if(VR=='sq'||!cu.sf)return null;const E=await sfLoad();if(!E)return null;await sfSetup(E);const r=await sfPos(E,S,curMoves(),700);return r.m}
S=home();last=null;sn=[];stack=[];applyCu();upd();addEventListener('hashchange',onHash);onHash();
