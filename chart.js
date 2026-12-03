(()=>{
const $=s=>document.querySelector(s),esc=CX.esc,sym=(new URLSearchParams(location.search).get('s')||'').toUpperCase();const MK={SPY:['S&P 500','S&P 500 (SPY fund)'],QQQ:['NASDAQ','NASDAQ 100 (QQQ fund)'],DIA:['Dow','Dow Jones (DIA fund)']};CX.chrome(MK[sym]?'markets':'screener','Chart');
document.title=sym+' | Codex Analytics';$('#sym').textContent=sym;$('#symname').textContent=MK[sym]?MK[sym][1]:'';
$('#mk').innerHTML=Object.keys(MK).map(k=>`<a class="mkb ${k===sym?'on':''}" href="chart.html?s=${k}" title="${MK[k][1]}. Tracked with the fund because it trades like a stock. If your Twelve Data plan includes index symbols, type them in the ticker box.">${MK[k][0]}</a>`).join('')+'<input id="tk" placeholder="Ticker" size="7" style="width:84px;padding:5px 8px;font-size:12px"><button class="b sm ghost" id="tkgo">Go</button>';
const goT=()=>{const v=($('#tk').value||'').trim().toUpperCase();if(v)location.href='chart.html?s='+encodeURIComponent(v)};$('#tkgo').onclick=goT;$('#tk').onkeydown=e=>{if(e.key==='Enter')goT()};
const TF={'1M':['1month',600],'1W':['1week',600],'1D':['1day',600],'4H':['4h',600],'2H':['2h',600],'1H':['1h',600],'15 Min':['15min',600]};
const DEF={vol:1,kc:1,fib:0,fibLen:265,ich:0,ma20:1,ma50:1,ma200:1,sr:1,paper:1,gd:1,pb:1,pr:1,gap:0,fm:1,ff:0,ffSel:'recent',rsi:1,macd:1,rsiMa:'SMA',rsiLen:14,bb:2,div:0};
const P=Object.assign({},DEF,CX.get('chartPrefs',{}));
const UP='#26a69a',DN='#ef5350',BG='#0e1726',GRID='#121f31',BLUE='#2962FF',GOLD='#FFD700',MAC={20:'#f5a623',50:'#ba68c8',200:'#90caf9'},BULLC='#006400',BEARC='#800000';
const GOLDSVG='<svg viewBox="0 0 24 24"><polygon points="5,17 8,9 16,9 19,17" fill="#FFD54F" stroke="#B8860B" stroke-width="1"/><rect x="5" y="17" width="14" height="3.2" fill="#F9A825" stroke="#B8860B" stroke-width="1"/></svg>';
const SKULLSVG='<svg viewBox="0 0 24 24"><path d="M12 3C7.6 3 5 6 5 10c0 2.4 1 4 2.5 5V20h2v-1.6h1.2V20h2.6v-1.6h1.2V20h2v-5c1.5-1 2.5-2.6 2.5-5 0-4-2.6-7-7-7z" fill="#e6e6e6"/><circle cx="9" cy="10.5" r="1.9" fill="#111"/><circle cx="15" cy="10.5" r="1.9" fill="#111"/><path d="M12 12.8l-1.1 2.2h2.2z" fill="#111"/></svg>';
const CANDLESVG=c=>`<svg viewBox="0 0 24 24"><line x1="12" y1="3" x2="12" y2="21" stroke="${c}" stroke-width="2"/><rect x="7.5" y="7" width="9" height="10" rx="1" fill="${c}"/></svg>`;
const FORMSVG=c=>`<svg viewBox="0 0 24 24"><polyline points="3,17 8,8 12,15 16,6 21,12" fill="none" stroke="${c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
let cur=CX.get('chartTf','1D'),EX=[],D=null,chart=null,lastPx=null,keepRange=false,icons=[],ro=null,C=null,E=[],popI=null;
/* ---------- controls ---------- */
$('#tf').innerHTML=Object.keys(TF).map(k=>`<button data-k="${k}">${k}</button>`).join('');
$('#tf').onclick=e=>{if(e.target.dataset.k)load(e.target.dataset.k)};
const GROUPS=[['Overlays',[['vol','Volume'],['kc','Keltner Channels'],['fib','AutoFib'],['ich','Ichimoku Cloud']]],['Averages',[['ma20','MA 20'],['ma50','MA 50'],['ma200','MA 200']]],['Levels',[['sr','Support / Resistance'],['paper','Paper trade lines']]],['Signals',[['gd','Golden / Death Cross'],['pb','Bullish candles'],['pr','Bearish candles'],['gap','Gap windows'],['fm','Chart formations'],['ff','Detected Formation']]],['Panes',[['rsi','RSI'],['macd','MACD']]]];
const FTF=new Set(['1M','1W','1D','4H','2H']),KEYS=GROUPS.flatMap(g=>g[1].map(x=>x[0])),save=()=>CX.set('chartPrefs',P);
function drawToggles(){$('#tg').innerHTML=`<div class="tgrp"><button class="b sm ghost" id="tgAll">Select all</button><button class="b sm ghost" id="tgNone">Unselect all</button></div>`+GROUPS.map(g=>`<div class="tgrp"><span class="gname">${g[0]}</span>${g[1].map(t=>{const k=t[0],dis=(k==='fm'||k==='ff')&&!FTF.has(cur);return`<label class="tgl ${P[k]&&!dis?'on':''} ${dis?'dis':''}" ${dis?'title="Formations are only available on the 1M, 1W, 1D, 4H and 2H charts"':''}><input type="checkbox" data-k="${k}" ${P[k]?'checked':''} ${dis?'disabled':''}>${t[1]}${k==='fib'&&P.fib?`<input type="number" id="fibLen" min="2" value="${P.fibLen}" style="width:58px" title="AutoFib length">`:''}${k==='ff'&&P.ff&&!dis?`<select id="ffSel"><option value="recent" ${P.ffSel==='recent'?'selected':''}>Most recent</option><option value="prev" ${P.ffSel==='prev'?'selected':''}>Previous</option></select>`:''}</label>`}).join('')}</div>`).join('');
$('#tgAll').onclick=()=>{KEYS.forEach(k=>P[k]=1);save();drawToggles();drawRs();redraw()};$('#tgNone').onclick=()=>{KEYS.forEach(k=>P[k]=0);save();drawToggles();drawRs();redraw()};
if($('#ffSel'))$('#ffSel').onchange=e=>{P.ffSel=e.target.value;save();redraw()};
if(!FTF.has(cur))$('#tg').insertAdjacentHTML('beforeend','<div class="muted" style="align-self:center;font-size:12px">Chart formations need the 1M, 1W, 1D, 4H or 2H chart.</div>');
if($('#fibLen'))$('#fibLen').onchange=e=>{P.fibLen=Math.max(2,+e.target.value||265);save();redraw()};
$('#tg').querySelectorAll('input[type=checkbox]').forEach(i=>i.onchange=e=>{P[e.target.dataset.k]=e.target.checked?1:0;save();drawToggles();drawRs();redraw()})}
function drawRs(){const r=$('#rs');if(!P.rsi){r.innerHTML='';return}
r.innerHTML=`<div class="tgrp"><span class="gname">RSI settings</span><label class="tgl">Smoothing&nbsp;<select id="rsM">${['None','SMA','SMA + Bollinger Bands','EMA','SMMA (RMA)','WMA','VWMA'].map(o=>`<option ${o===P.rsiMa?'selected':''}>${o}</option>`).join('')}</select></label><label class="tgl">Length&nbsp;<input id="rsL" type="number" min="1" value="${P.rsiLen}" style="width:56px"></label>${P.rsiMa==='SMA + Bollinger Bands'?`<label class="tgl">BB StdDev&nbsp;<input id="rsB" type="number" min="0.001" step="0.5" value="${P.bb}" style="width:56px"></label>`:''}<label class="tgl ${P.div?'on':''}"><input type="checkbox" id="rsD" ${P.div?'checked':''}>Calculate divergence</label></div>`;
$('#rsM').onchange=e=>{P.rsiMa=e.target.value;save();drawRs();redraw()};$('#rsL').onchange=e=>{P.rsiLen=Math.max(1,+e.target.value||14);save();redraw()};
if($('#rsB'))$('#rsB').onchange=e=>{P.bb=+e.target.value||2;save();redraw()};$('#rsD').onchange=e=>{P.div=e.target.checked?1:0;save();drawRs();redraw()}}
const upd=()=>{const on=CX.get('watch',[]).some(x=>x.t===sym);$('#w').textContent=on?'Remove from Watch List':'Add to Watch List'};upd();
$('#w').onclick=()=>{CX.toggleWatch(sym,'',lastPx);upd()};
/* ---------- calculations ---------- */
const sma=(a,n)=>{const o=Array(a.length).fill(null);let s=0;for(let i=0;i<a.length;i++){s+=a[i];if(i>=n)s-=a[i-n];if(i>=n-1)o[i]=s/n}return o};
function maOn(a,len,type,vol){const s=a.findIndex(x=>x!=null),o=Array(a.length).fill(null);if(s<0)return o;
const sm=i=>{if(i-s+1<len)return null;let t=0;for(let k=i-len+1;k<=i;k++)t+=a[k];return t/len};
if(type==='SMA'||type==='SMA + Bollinger Bands'){for(let i=0;i<a.length;i++)o[i]=sm(i);return o}
if(type==='EMA'||type==='SMMA (RMA)'){const al=type==='EMA'?2/(len+1):1/len;let p=null;for(let i=0;i<a.length;i++){if(i-s+1<len)continue;p=p==null?sm(i):al*a[i]+(1-al)*p;o[i]=p}return o}
if(type==='WMA'){const den=len*(len+1)/2;for(let i=s+len-1;i<a.length;i++){let t=0;for(let k=0;k<len;k++)t+=a[i-len+1+k]*(k+1);o[i]=t/den}return o}
if(type==='VWMA'){for(let i=s+len-1;i<a.length;i++){let n=0,d=0;for(let k=i-len+1;k<=i;k++){n+=a[k]*vol[k];d+=vol[k]}o[i]=d?n/d:null}return o}return o}
function pivots(a,cmp,L=5,R=5){const o=[];for(let i=L;i<a.length-R;i++){const v=a[i];if(v==null)continue;let ok=true;for(let k=i-L;k<=i+R&&ok;k++){if(k!==i&&(a[k]==null||!cmp(v,a[k])))ok=false}if(ok)o.push(i)}return o}
function diverge(rs,b){const bull=[],bear=[],pl=pivots(rs,(v,w)=>v<=w),ph=pivots(rs,(v,w)=>v>=w);
for(let k=1;k<pl.length;k++){const a=pl[k-1],c=pl[k],g=c-a;if(g>=5&&g<=60&&rs[c]>rs[a]&&b[c].l<b[a].l)bull.push(c)}
for(let k=1;k<ph.length;k++){const a=ph[k-1],c=ph[k],g=c-a;if(g>=5&&g<=60&&rs[c]<rs[a]&&b[c].h>b[a].h)bear.push(c)}return{bull,bear}}
const hh=(b,i,k)=>{let m=-1e18;for(let j=Math.max(0,i-k+1);j<=i;j++)if(b[j].h>m)m=b[j].h;return m},ll=(b,i,k)=>{let m=1e18;for(let j=Math.max(0,i-k+1);j<=i;j++)if(b[j].l<m)m=b[j].l;return m};
function compute(b){const c=b.map(x=>x.c),vol=b.map(x=>x.v),n=c.length,o={c,vol};o.kc=CX.I.kc(b);o.s20=sma(c,20);o.s50=sma(c,50);o.s200=sma(c,200);
o.rsi=CX.I.rsi(c,14);o.rma=P.rsiMa==='None'?null:maOn(o.rsi,P.rsiLen,P.rsiMa,vol);
if(P.rsiMa==='SMA + Bollinger Bands'&&o.rma){o.bbu=[];o.bbl=[];for(let i=0;i<n;i++){const m=o.rma[i];if(m==null){o.bbu.push(null);o.bbl.push(null);continue}let v=0;for(let k=i-P.rsiLen+1;k<=i;k++)v+=(o.rsi[k]-m)**2;const sd=Math.sqrt(v/P.rsiLen)*P.bb;o.bbu.push(m+sd);o.bbl.push(m-sd)}}
o.mc=CX.I.macd(c);o.ev=Array(n).fill(null);let g=0,d=0;
for(let i=200;i<n;i++){const x=o.s50[i]-o.s200[i],y=o.s50[i-1]-o.s200[i-1];if(x>0&&y<=0){o.ev[i]='g';g++}else if(x<0&&y>=0){o.ev[i]='d';d++}}o.g=g;o.d=d;
o.div=P.div?diverge(o.rsi,b):null;
if(P.fib&&n>=P.fibLen){const L=P.fibLen,mx=[],mn=[];for(let i=0;i<n;i++){if(i<L-1){mx.push(null);mn.push(null);continue}let a=-1e18,z=1e18;for(let j=i-L+1;j<=i;j++){if(c[j]>a)a=c[j];if(c[j]<z)z=c[j]}mx.push(a);mn.push(z)}
const f=(fn)=>mx.map((a,i)=>a==null?null:fn(a,mn[i],a-mn[i]));o.fib=[['1','#d1d4dc',f(a=>a)],['0.764','#3399FF',f((a,z,r)=>a-.236*r)],['0.618','#3d5afe',f((a,z,r)=>a-.382*r)],['0.5','#00e640',f((a,z,r)=>a-.5*r)],['0.382','#1fa51f',f((a,z,r)=>z+.382*r)],['0.236','#ff3b3b',f((a,z,r)=>z+.236*r)],['0','#d1d4dc',f((a,z)=>z)]]}
if(P.ich&&n>=60){o.tk=[];o.kj=[];o.sa=[];o.sb=[];for(let i=0;i<n;i++){const t=i>=8?(hh(b,i,9)+ll(b,i,9))/2:null,k=i>=25?(hh(b,i,26)+ll(b,i,26))/2:null;o.tk.push(t);o.kj.push(k);o.sa.push(t!=null&&k!=null?(t+k)/2:null);o.sb.push(i>=51?(hh(b,i,52)+ll(b,i,52))/2:null)}}
return o}
/* ---------- helpers: future times, band fills, events ---------- */
function futureTimes(T,n,kind){const out=[],day=86400,last=T[T.length-1];if(kind==='W'){let t=last;while(out.length<n){t+=7*day;out.push(t)}return out}if(kind==='M'){const d0=new Date(last*1000);let y=d0.getUTCFullYear(),m=d0.getUTCMonth();const dd=d0.getUTCDate();while(out.length<n){m++;if(m>11){m=0;y++}out.push(Date.UTC(y,m,dd)/1000)}return out}if(kind==='D'){let t=last;while(out.length<n){t+=day;const w=new Date(t*1000).getUTCDay();if(w!==0&&w!==6)out.push(t)}return out}
const ld=Math.floor(last/day),offs=[...new Set(T.filter(t=>Math.floor(t/day)>=ld-4).map(t=>t%day))].sort((a,b)=>a-b);let d=ld;while(out.length<n&&d<ld+60){const w=new Date(d*day*1000).getUTCDay();if(w!==0&&w!==6)offs.forEach(o=>{const t=d*day+o;if(t>last)out.push(t)});d++}return out.slice(0,n)}
class Band{constructor(ch,ser,T,u,l,col){this.ch=ch;this.s=ser;this.T=T;this.u=u;this.l=l;this.col=col}
attached(p){this.req=p.requestUpdate}detached(){}updateAllViews(){}
paneViews(){const me=this;return[{zOrder:()=>'bottom',renderer:()=>({draw:t=>me.draw(t)})}]}
draw(t){const me=this;t.useBitmapCoordinateSpace(({context:x,horizontalPixelRatio:hr,verticalPixelRatio:vr})=>{const ts=me.ch.timeScale(),polys={};let px=null,pu=null,pl=null;
for(let i=0;i<me.T.length;i++){const u=me.u[i],l=me.l[i];if(u==null||l==null){px=null;continue}const X=ts.timeToCoordinate(me.T[i]),U=me.s.priceToCoordinate(u),Lc=me.s.priceToCoordinate(l);if(X==null||U==null||Lc==null){px=null;continue}
if(px!=null){const col=typeof me.col==='function'?me.col(i):me.col;(polys[col]=polys[col]||[]).push([px,pu,X,U,Lc,pl])}px=X;pu=U;pl=Lc}
for(const col in polys){x.fillStyle=col;x.beginPath();polys[col].forEach(q=>{x.moveTo(q[0]*hr,q[1]*vr);x.lineTo(q[2]*hr,q[3]*vr);x.lineTo(q[2]*hr,q[4]*vr);x.lineTo(q[0]*hr,q[5]*vr);x.closePath()});x.fill()}})}}
const fmtD=t=>t.slice(0,D&&D.daily?10:16);
function buildEvents(b,pick,fOK){const E=Array.from({length:b.length},()=>[]);EX=Array.from({length:b.length},()=>[]);
const expl=g=>g?'The 50 period average crossed above the 200 period average. This is a long-term bullish signal, but it lags price and often arrives after the move has started.':'The 50 period average crossed below the 200 period average. This is a long-term bearish signal, so treat it as a warning to avoid new entries.';
const scoreLines=x=>x?['#H Stage and score',`${x.name} \u00b7 ${x.score} of 100 \u00b7 ${x.label}`,x.desc,'#H Score breakdown',...x.parts.map(p=>`\u2022 ${p.n}: ${p.pts} of ${p.max}. ${p.note}`)]:['A score needs at least 215 candles of history before this point.'];
C.ev.forEach((e,i)=>{if(!e||!P.gd)return;const g=e==='g',x=CX.I.crossScore(b,g?'golden':'death',i),weak=g&&(x?x.weak:C.c[i]<Math.min(C.s50[i],C.s200[i]));
E[i].push({type:'cross',dir:g?'bull':'bear',i,idx:[i],w:g?95:100,title:(g?'Golden Cross':'Death Cross')+(x?` (${x.score}/100)`:''),msg:[expl(g),...scoreLines(x)].join('\n'),warn:weak?'This Golden Cross formed while price was below both the 50 and 200 period averages. It came from the 50 average rising to meet a falling 200 average, not from price strength, so treat it with caution.':null})});
if(P.gd){const nl=b.length-1;if(!E[nl].some(e=>e.type==='cross'))['golden','death'].forEach(dr=>{const x=CX.I.crossScore(b,dr);if(x&&x.stage==='early'&&x.score>=35){const g=dr==='golden';E[nl].push({type:'early',dir:g?'bull':'bear',i:nl,idx:[nl],w:70,title:x.name+` (${x.score}/100)`,msg:[g?'The 50 period average is still below the 200 period average but closing in. This is an early look at a possible golden cross, before it has happened.':'The 50 period average is still above the 200 period average but closing in. This is an early warning of a possible death cross, before it has happened.',...scoreLines(x)].join('\n'),warn:null})}})}
const cache=new Map(),mk=e=>{if(cache.has(e))return cache.get(e);const note='';const ev={type:e.k,dir:e.dr,i:e.i,idx:e.idx,w:e.w,title:e.nm,msg:e.msg+note,warn:null,status:e.k==='formation'?e.status:null};cache.set(e,ev);return ev};
if(window.CXP&&D.pat)D.pat.forEach(e=>{if(e.k==='candle'&&!(e.dr==='bull'?P.pb:P.pr))return;if(e.k==='gap'&&!P.gap)return;if(e.k==='formation'&&!(P.fm&&fOK))return;const ev=mk(e);e.idx.forEach(j=>{if(E[j]&&!E[j].includes(ev))E[j].push(ev)})});
if(pick){const ev=mk(pick);if(!E[pick.i].includes(ev))E[pick.i].push(ev);pick.g.pts.forEach(p=>{if(E[p[0]]&&!E[p[0]].includes(ev)&&!EX[p[0]].includes(ev))EX[p[0]].push(ev)})}
E.forEach(l=>l.sort((x,y)=>y.w-x.w));return E}
/* ---------- loading ---------- */
async function load(k){cur=k;CX.set('chartTf',k);keepRange=false;drawToggles();[...$('#tf').children].forEach(b=>b.classList.toggle('on',b.dataset.k===k));$('#msg').textContent='Loading '+k+' candles (1 Twelve Data credit, cached for 10 minutes)...';
try{const[iv,size]=TF[k];const d=await CX.td(sym,iv,size,{cache:true});D={bars:d.bars,meta:d.meta,daily:/^1(day|week|month)$/.test(iv),kind:iv==='1day'?'D':iv==='1week'?'W':iv==='1month'?'M':'I'};D.pat=window.CXP?CXP.scan(D.bars,{formations:FTF.has(k)}):[];
const last=D.bars[D.bars.length-1],prev=D.bars[D.bars.length-2]||last;lastPx=last.c;$('#px').textContent='$'+last.c.toFixed(2);const ch=(last.c/prev.c-1)*100;$('#chg').textContent=(ch>=0?'+':'')+ch.toFixed(2)+'%';$('#chg').className=ch>=0?'up':'dn';
redraw();$('#msg').textContent=`${D.bars.length} candles${D.meta&&D.meta.exchange?', '+D.meta.exchange:''}. Golden crosses: ${C?C.g:0}. Death crosses: ${C?C.d:0}.${D.bars.length<201?' Not enough candles for the 200 average.':''}`}
catch(e){$('#msg').innerHTML='<span class="bad">'+esc(e.message)+'</span>'}}
/* ---------- drawing ---------- */
const fmtV=v=>v>=1e9?(v/1e9).toFixed(2)+'B':v>=1e6?(v/1e6).toFixed(2)+'M':v>=1e3?(v/1e3).toFixed(2)+'K':String(Math.round(v));
const f2=x=>x==null?'-':(+x).toFixed(2);
const sp=(c,t)=>`<span style="color:${c}">${t}</span>`;
function redraw(){if(!D)return;if(typeof LightweightCharts==='undefined'){$('#msg').innerHTML='<span class="bad">The chart library did not load. It needs an internet connection.</span>';return}
const L=LightweightCharts,b=D.bars,daily=D.daily,drawErrs=[],guard=(nm,f)=>{try{f()}catch(e){drawErrs.push(nm+': '+e.message)}};let prevRange=null;
if(chart){if(keepRange)try{prevRange=chart.timeScale().getVisibleLogicalRange()}catch(e){}chart.remove();chart=null}
keepRange=true;const fOK=FTF.has(cur),ffOn=!!(P.ff&&fOK),fl=(D.pat||[]).filter(e=>e.k==='formation'),pick=ffOn?(fl[fl.length-1-(P.ffSel==='prev'?1:0)]||null):null;C=compute(b);E=buildEvents(b,pick,fOK);popI=null;$('#ov').innerHTML='';icons=[];
const T=b.map(x=>Math.floor(Date.parse(daily?x.t.slice(0,10)+'T00:00:00Z':x.t.replace(' ','T')+'Z')/1000)),idx=new Map(T.map((t,i)=>[t,i]));
const ok=T.map((t,i)=>i===0||t>T[i-1]),FUTN=P.ich?26:(pick?10:0),FUT=FUTN?futureTimes(T,FUTN,D.kind):[],Te=T.concat(FUT);
chart=L.createChart($('#cw'),{autoSize:true,layout:{background:{type:'solid',color:BG},textColor:'#b2b5be',fontSize:12,panes:{separatorColor:'#2a3547',separatorHoverColor:'rgba(178,181,189,.2)',enableResize:true}},grid:{vertLines:{color:GRID},horzLines:{color:GRID}},rightPriceScale:{borderVisible:false,scaleMargins:{top:.1,bottom:.08}},timeScale:{borderVisible:false,timeVisible:!daily,secondsVisible:false,rightOffset:8,barSpacing:9},crosshair:{mode:L.CrosshairMode.Normal,vertLine:{color:'#758696',width:1,style:3,labelBackgroundColor:'#2a3547'},horzLine:{color:'#758696',width:1,style:3,labelBackgroundColor:'#2a3547'}}});
const pt=(i,v)=>v==null||!ok[i]?null:{time:T[i],value:v},series=(arr,fn)=>arr.map((v,i)=>fn(i,v)).filter(Boolean);
/* candle colors: crosses first, then the strongest pattern */
const colr=Array(b.length).fill(null);E.forEach((l,i)=>{const cr=l.find(e=>e.type==='cross');if(cr){colr[i]=cr.dir==='bull'?{c:GOLD,b:GOLD,w:GOLD}:{c:'#000000',b:'#cfd8dc',w:'#cfd8dc'};return}const e=l.find(z=>z.type!=='early');if(e)colr[i]=e.dir==='bull'?{c:BULLC,b:'#2e8b57',w:'#2e8b57'}:{c:BEARC,b:'#b22222',w:'#b22222'}});
const cs=chart.addSeries(L.CandlestickSeries,{upColor:UP,downColor:DN,borderUpColor:UP,borderDownColor:DN,wickUpColor:UP,wickDownColor:DN,priceLineVisible:true,lastValueVisible:true},0);
const cd=b.map((x,i)=>{if(!ok[i])return null;const p={time:T[i],open:x.o,high:x.h,low:x.l,close:x.c},k=colr[i];if(k)Object.assign(p,{color:k.c,borderColor:k.b,wickColor:k.w});return p}).filter(Boolean);
cs.setData(cd.concat(FUT.map(t=>({time:t}))));
if(P.vol){const vs=chart.addSeries(L.HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'vol',lastValueVisible:false,priceLineVisible:false},0);vs.priceScale().applyOptions({scaleMargins:{top:.82,bottom:0}});vs.setData(b.map((x,i)=>ok[i]?{time:T[i],value:x.v,color:x.c>=x.o?'rgba(38,166,154,.5)':'rgba(239,83,80,.5)'}:null).filter(Boolean))}
const ln=(arr,col,w,from=0,tm=T,extra={})=>{const s=chart.addSeries(L.LineSeries,Object.assign({color:col,lineWidth:w,priceLineVisible:false,lastValueVisible:false,crosshairMarkerVisible:false},extra),0);s.setData(arr.map((v,i)=>v==null||i<from?null:{time:tm[i],value:v}).filter(Boolean));return s};
guard('Keltner and averages',()=>{if(P.kc){cs.attachPrimitive(new Band(chart,cs,T,C.kc.u.map((v,i)=>i<20?null:v),C.kc.l.map((v,i)=>i<20?null:v),'rgba(41,98,255,.10)'));ln(C.kc.u,BLUE,1,20);ln(C.kc.m,BLUE,1,20);ln(C.kc.l,BLUE,1,20)}
if(P.ma20)ln(C.s20,MAC[20],1);if(P.ma50)ln(C.s50,MAC[50],1);if(P.ma200)ln(C.s200,MAC[200],1);});
guard('AutoFib',()=>{if(C.fib){const F=C.fib,fc=['rgba(255,59,59,.12)','rgba(51,153,255,.12)','rgba(0,230,64,.12)','rgba(0,230,64,.12)','rgba(51,153,255,.12)','rgba(255,59,59,.12)'];for(let k=0;k<6;k++)cs.attachPrimitive(new Band(chart,cs,T,F[k][2],F[k+1][2],fc[k]));F.forEach(f=>ln(f[2],f[1],1,0,T,{title:f[0],lastValueVisible:true}))}});
guard('Ichimoku',()=>{if(C.tk){const A2=Te.map((_,k)=>k>=26?C.sa[k-26]:null),B2=Te.map((_,k)=>k>=26?C.sb[k-26]:null);cs.attachPrimitive(new Band(chart,cs,Te,A2,B2,i=>A2[i]>=B2[i]?'rgba(67,160,71,.20)':'rgba(244,67,54,.20)'));
ln(C.tk,'#2962FF',1);ln(C.kj,'#B71C1C',1);ln(A2,'#A5D6A7',1,0,Te);ln(B2,'#EF9A9A',1,0,Te);ln(b.map((x,i)=>i+26<b.length?b[i+26].c:null),'#43A047',1)}});
guard('Detected formation',()=>{if(pick){const g=pick.g,xe=b.length-1+Math.min(10,FUT.length),atl=(l,x)=>l[2]===l[0]?l[1]:l[1]+(l[3]-l[1])*(x-l[0])/(l[2]-l[0]),CY='#4dd0e1',GR='#66bb6a',RD='#e57373';
g.lines.forEach(l=>{const xl=pick.status==='forming'?xe:Math.min(xe,(pick.end||xe)+2),ext=l[5]&&xl>l[2],x2=ext?xl:l[2];if(x2<=l[0]||Te[x2]==null||Te[l[0]]==null)return;const role=l[4],s2=chart.addSeries(L.LineSeries,{color:role==='trig'?GR:role==='fail'?RD:CY,lineWidth:1,lineStyle:role==='edge'?0:2,priceLineVisible:false,lastValueVisible:role!=='edge',title:role==='trig'?'Breakout':role==='fail'?'Failure':'',crosshairMarkerVisible:false},0);s2.setData([{time:Te[l[0]],value:l[1]},{time:Te[x2],value:ext?atl(l,x2):l[3]}])});
if(g.curve){const s2=chart.addSeries(L.LineSeries,{color:CY,lineWidth:2,priceLineVisible:false,lastValueVisible:false,crosshairMarkerVisible:false},0);s2.setData(g.curve.map(p=>({time:Te[p[0]],value:p[1]})))}
L.createSeriesMarkers(cs,g.pts.filter(p=>Te[p[0]]!=null).map(p=>({time:Te[p[0]],position:p[3]==='h'?'aboveBar':'belowBar',color:CY,shape:'circle',text:p[2]||''})).sort((x,y)=>x.time-y.time))}});
guard('Support and resistance',()=>{if(P.sr){const last=b[b.length-1].c;CX.I.levels(b,4,Math.min(b.length,200)).filter(x=>x.n>=2&&Math.abs(x.p/last-1)<.2).sort((x,y)=>Math.abs(x.p-last)-Math.abs(y.p-last)).slice(0,6).forEach(x=>cs.createPriceLine({price:x.p,color:x.p<last?UP:DN,lineWidth:1,lineStyle:2,axisLabelVisible:true,title:x.p<last?'Support':'Resistance'}))}});
guard('Paper trade lines',()=>{if(P.paper)CX.get('paper',[]).filter(t=>t.t===sym&&t.exit==null).forEach(t=>{cs.createPriceLine({price:t.entry,color:BLUE,lineWidth:1,lineStyle:0,axisLabelVisible:true,title:`Entry ${t.opened.slice(5).replace('-','/')} @ $${t.entry.toFixed(2)}/share`});cs.createPriceLine({price:t.stop,color:DN,lineWidth:1,lineStyle:2,axisLabelVisible:true,title:'Stop -5%'})});});
/* RSI pane (matches the RSI indicator pine script) */
let np=1,rp=-1,mp=-1,rsiLine=null;const fix={autoscaleInfoProvider:()=>({priceRange:{minValue:0,maxValue:100}})},none={priceLineVisible:false,lastValueVisible:false,crosshairMarkerVisible:false};
const base=(price,o)=>chart.addSeries(L.BaselineSeries,Object.assign({baseValue:{type:'price',price},topLineColor:'transparent',bottomLineColor:'transparent',topFillColor1:'transparent',topFillColor2:'transparent',bottomFillColor1:'transparent',bottomFillColor2:'transparent',relativeGradient:true,lineVisible:false},none,fix,o),rp);
guard('RSI pane',()=>{if(P.rsi){rp=np++;
base(30,{topFillColor1:'rgba(126,87,194,.10)',topFillColor2:'rgba(126,87,194,.10)',relativeGradient:false}).setData(b.map((x,i)=>ok[i]?{time:T[i],value:70}:null).filter(Boolean));
const rv=series(C.rsi,pt);base(70,{topFillColor1:'rgba(76,175,80,.85)',topFillColor2:'rgba(76,175,80,0)'}).setData(rv);base(30,{bottomFillColor1:'rgba(239,83,80,0)',bottomFillColor2:'rgba(239,83,80,.85)'}).setData(rv);
if(C.rma){const m=chart.addSeries(L.LineSeries,Object.assign({color:'#FFEB3B',lineWidth:1},none,fix),rp);m.setData(series(C.rma,pt))}
if(C.bbu){[C.bbu,C.bbl].forEach(a=>{const s=chart.addSeries(L.LineSeries,Object.assign({color:'#4CAF50',lineWidth:1},none,fix),rp);s.setData(series(a,pt))})}
rsiLine=chart.addSeries(L.LineSeries,Object.assign({color:'#7E57C2',lineWidth:1,priceLineVisible:false,lastValueVisible:true,crosshairMarkerVisible:true},fix),rp);rsiLine.setData(rv);
if(C.bbu)rsiLine.attachPrimitive(new Band(chart,rsiLine,T,C.bbu,C.bbl,'rgba(76,175,80,.10)'));
[[70,1],[50,.5],[30,1]].forEach(([v,a])=>rsiLine.createPriceLine({price:v,color:`rgba(120,123,134,${a})`,lineWidth:1,lineStyle:2,axisLabelVisible:true,title:''}));
if(C.div){const mk=[...C.div.bull.map(i=>({time:T[i],position:'belowBar',color:'#4CAF50',shape:'arrowUp',text:'Bull'})),...C.div.bear.map(i=>({time:T[i],position:'aboveBar',color:'#F23645',shape:'arrowDown',text:'Bear'}))].sort((x,y)=>x.time-y.time);L.createSeriesMarkers(rsiLine,mk)}}});
guard('MACD pane',()=>{if(P.macd){mp=np++;const h=chart.addSeries(L.HistogramSeries,{priceLineVisible:false,lastValueVisible:false},mp),hs=C.mc.h;
h.setData(series(hs,(i,v)=>i<26||!ok[i]?null:{time:T[i],value:v,color:v>=0?(v>=hs[i-1]?'#26A69A':'#B2DFDB'):(v<=hs[i-1]?'#FF5252':'#FFCDD2')}));
[[C.mc.m,BLUE],[C.mc.s,'#FF6D00']].forEach(([a,col])=>{const s=chart.addSeries(L.LineSeries,{color:col,lineWidth:1,priceLineVisible:false,lastValueVisible:true,crosshairMarkerVisible:false},mp);s.setData(series(a,(i,v)=>i<26?null:pt(i,v)))})}});
try{const ps=chart.panes(),w=[3.2,1.1,1.1];ps.forEach((p,i)=>p.setStretchFactor(np===1?1:w[i]))}catch(e){}
/* overlays: legends, icons, popup */
const lg=cls=>{const d=document.createElement('div');d.className='lg'+(cls?' '+cls:'');$('#ov').appendChild(d);return d},lP=lg(),lR=P.rsi?lg():null,lM=P.macd?lg():null;
const pop=document.createElement('div');pop.className='pop';pop.hidden=true;$('#ov').appendChild(pop);
function legend(i){const x=b[i],pv=b[i-1]||x,up=x.c>=x.o,col=up?UP:DN,ch=x.c-pv.c;
let h=`<div><span class="t"><b>${sym}</b> · ${cur} · ${D.meta&&D.meta.exchange||''}</span> &nbsp;${sp(col,(ch>=0?'+':'')+f2(ch)+' ('+(ch>=0?'+':'')+f2(ch/pv.c*100)+'%)')}</div>`;
if(P.kc)h+=`<div>${sp(BLUE,'KC 20 2 close')} ${sp(BLUE,f2(C.kc.u[i]))} ${sp(BLUE,f2(C.kc.m[i]))} ${sp(BLUE,f2(C.kc.l[i]))}</div>`;
const m=[[20,P.ma20,C.s20],[50,P.ma50,C.s50],[200,P.ma200,C.s200]].filter(z=>z[1]).map(z=>sp(MAC[z[0]],`MA ${z[0]} ${f2(z[2][i])}`)).join(' &nbsp;');if(m)h+=`<div>${m}</div>`;
if(C.fib&&C.fib[0][2][i]!=null)h+=`<div>${sp('#d1d4dc','AutoFib '+P.fibLen)} ${sp('#d1d4dc',f2(C.fib[0][2][i]))} ${sp('#d1d4dc',f2(C.fib[6][2][i]))}</div>`;
if(C.tk)h+=`<div>${sp('#2962FF','Ichimoku')} ${sp('#2962FF',f2(C.tk[i]))} ${sp('#B71C1C',f2(C.kj[i]))}</div>`;
if(ffOn)h+=`<div>${sp('#4dd0e1','Detected formation ('+(P.ffSel==='prev'?'previous':'most recent')+')')} ${pick?sp('#d1d4dc',esc(pick.nm)+', '+pick.status)+' '+sp('#66bb6a','Breakout $'+f2(pick.tNow))+' '+sp('#e57373','Failure $'+f2(pick.fNow)):sp('#9aa0a6','none found on this chart')}</div>`;
const e=P.gd&&C.ev[i];if(e)h+=`<div>${e==='g'?sp(GOLD,'Golden Cross: 50 crossed above 200'):sp('#cfd8dc','Death Cross: 50 crossed below 200')}</div>`;lP.innerHTML=h;
$('#ohlc').innerHTML=`<div>O ${sp(col,f2(x.o))} &nbsp;H ${sp(col,f2(x.h))} &nbsp;L ${sp(col,f2(x.l))} &nbsp;C ${sp(col,f2(x.c))}</div>`+(P.vol?`<div>Vol ${sp(col,fmtV(x.v))}</div>`:'');
if(lR)lR.innerHTML=`${sp('#d1d4dc','RSI 14 close')} ${sp('#7E57C2',f2(C.rsi[i]))}${C.rma?' '+sp('#FFEB3B',f2(C.rma[i])):''}${C.bbu?' '+sp('#4CAF50',f2(C.bbu[i])+' '+f2(C.bbl[i])):''}`;
if(lM)lM.innerHTML=`${sp('#d1d4dc','MACD 12 26 close 9')} ${sp(C.mc.h[i]>=0?'#26A69A':'#FF5252',f2(C.mc.h[i]))} ${sp(BLUE,f2(C.mc.m[i]))} ${sp('#FF6D00',f2(C.mc.s[i]))}`}
const lastI=b.length-1;try{legend(lastI)}catch(e){drawErrs.push('legend: '+e.message)}chart.subscribeCrosshairMove(p=>{try{const i=p&&p.time!=null?idx.get(p.time):undefined;legend(i==null?lastI:i)}catch(e){}});
function hidePop(){pop.hidden=true;popI=null}
const allEv=i=>{const a=E[i].slice();(EX[i]||[]).forEach(e=>{if(!a.includes(e))a.push(e)});return a};
const rmsg=m=>String(m).split('\n').map(l=>{if(!l.trim())return'';if(l.startsWith('#H '))return`<div class="ph2">${esc(l.slice(3))}</div>`;if(l.startsWith('#G '))return`<div class="lvl g">${esc(l.slice(3))}</div>`;if(l.startsWith('#R '))return`<div class="lvl r">${esc(l.slice(3))}</div>`;if(l.startsWith('\u2022 ')){const t=l.slice(2),k=t.indexOf(': ');return k>0&&k<40?`<div class="bl"><b>${esc(t.slice(0,k))}</b>${esc(t.slice(k))}</div>`:`<div class="bl">${esc(t)}</div>`}return`<div class="pp">${esc(l)}</div>`}).join('');
function showPop(i,x){const l=allEv(i);if(!l.length){hidePop();return}popI=i;const colr2=e=>e.type==='cross'||e.type==='early'?(e.dir==='bull'?GOLD:'#cfd8dc'):(e.dir==='bull'?'#4caf50':'#e57373'),tag=e=>e.type==='early'?'Early crossover signal':e.type==='cross'?'Moving average cross':e.type==='formation'?((e.dir==='bull'?'Bullish chart formation':'Bearish chart formation')+(e.status?' · '+e.status:'')):e.type==='gap'?(e.dir==='bull'?'Bullish gap':'Bearish gap'):(e.dir==='bull'?'Bullish candlestick pattern':'Bearish candlestick pattern');
pop.innerHTML=`<div class="ph"><span>${esc(fmtD(b[i].t))}</span><button class="x" title="Close">&times;</button></div>`+l.map(e=>`<div class="pi"><div class="pt" style="color:${colr2(e)}">${esc(e.title)} <span class="muted" style="font-weight:400;font-size:11px">${tag(e)}</span></div><div class="pm">${rmsg(e.msg)}</div>${e.warn?`<div class="pw">&#9888; ${esc(e.warn)}</div>`:''}</div>`).join('');
pop.querySelector('.x').onclick=hidePop;pop.hidden=false;const w=$('#wrap').clientWidth;pop.style.left=Math.max(8,Math.min(w-336,x+16))+'px';pop.style.top='46px'}
chart.subscribeClick(p=>{if(p.time==null||!p.point){hidePop();return}const i=idx.get(p.time);if(i==null||!allEv(i).length){hidePop();return}const y1=cs.priceToCoordinate(b[i].h),y2=cs.priceToCoordinate(b[i].l);if(y1==null||y2==null||p.point.y<y1-10||p.point.y>y2+10){hidePop();return}showPop(i,p.point.x)});
const slots={};E.forEach((l,i)=>{const own=l.filter(e=>e.i===i);if(!own.length)return;const arr=[];
const cr=own.find(e=>e.type==='cross'||e.type==='early');if(cr)arr.push({svg:cr.dir==='bull'?GOLDSVG:SKULLSVG,bc:cr.dir==='bull'?GOLD:'#9aa0a6',warn:!!cr.warn,early:cr.type==='early',title:cr.title+(cr.warn?' (warning)':'')});
const pc=own.filter(e=>e.type==='candle'||e.type==='gap');if(pc.length){const e=pc[0],c=e.dir==='bull'?'#66bb6a':'#e57373';arr.push({svg:CANDLESVG(c),bc:e.dir==='bull'?BULLC:BEARC,title:pc.map(x=>x.title).join(', ')})}
const fm=own.filter(e=>e.type==='formation');if(fm.length){const e=fm[0],c=e.dir==='bull'?'#66bb6a':'#e57373';arr.push({svg:FORMSVG(c),bc:e.dir==='bull'?BULLC:BEARC,title:fm.map(x=>x.title).join(', ')})}
arr.forEach((a,k)=>{const el=document.createElement('div');el.className='ic';el.style.borderColor=a.bc;el.innerHTML=a.svg+(a.warn?'<span class="wb">!</span>':a.early?'<span class="wb" style="background:#4dd0e1">E</span>':'');el.title=a.title+' (click for details)';el.onclick=ev=>{ev.stopPropagation();showPop(i,parseFloat(el.style.left)||200)};$('#ov').appendChild(el);icons.push({el,t:T[i],k,n:arr.length})})});
function place(){if(!chart)return;let hs;try{hs=chart.panes().map(p=>p.getHeight())}catch(e){return}let acc=0;const tops=hs.map(h=>{const t=acc;acc+=h+1;return t});
lP.style.top='6px';if(lR)lR.style.top=(tops[rp]+4)+'px';if(lM)lM.style.top=(tops[mp]+4)+'px';
const w=$('#wrap').clientWidth;icons.forEach(ic=>{const x=chart.timeScale().timeToCoordinate(ic.t);if(x==null||x<0||x>w-70){ic.el.style.display='none';return}ic.el.style.display='flex';ic.el.style.left=(x-11+(ic.k-(ic.n-1)/2)*24)+'px';ic.el.style.top=(hs[0]-30)+'px'})}
chart.timeScale().subscribeVisibleLogicalRangeChange(place);
if(prevRange)chart.timeScale().setVisibleLogicalRange(prevRange);else chart.timeScale().setVisibleLogicalRange({from:Math.max(0,b.length-130),to:b.length+(P.ich?30:pick?14:8)});
if(!ro){ro=new ResizeObserver(()=>place());ro.observe($('#wrap'))}
$('#derr').textContent=drawErrs.length?' Chart notice: '+drawErrs.join(' | '):'';requestAnimationFrame(place);setTimeout(place,150)}
drawToggles();drawRs();
if(!sym)$('#msg').textContent='Open this page from the screener or a list so a ticker is selected.';else load(TF[cur]?cur:'1D');
})();
