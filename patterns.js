window.CXP=(()=>{
const MSG=`Bullish Engulfing - watch for upside follow-through above the engulfing bar's high
Hammer - watch for a green confirmation bar breaking above the hammer's high
Inverted Hammer - watch for buyers to hold above the high on the next candle
Morning Star - watch for continued buying after the third candle closes strong
Morning Doji Star - watch for a bullish candle breaking above the star/doji zone
Piercing Line - watch for buyers to push past the midpoint of the prior red candle
Three White Soldiers - watch for pullbacks or steady continuation as buyers stay in control
Bullish Harami - watch for a breakout above the prior large red candle's high
Bullish Harami Cross - watch for upside confirmation after the doji pauses selling
Dragonfly Doji - watch for buyers to push above the doji's high on the next bar
Tweezer Bottom - watch for a bounce off the shared low floor
Bullish Marubozu - watch for upside continuation or a shallow retest of the candle's body
Three Inside Up - watch for continued upward momentum after the three-bar confirmation
Three Outside Up - watch for follow-through buying above the confirmation candle
Rising Three Methods - watch for a strong green breakout past the range highs
Bullish Mat Hold - watch for trend continuation above the pullback candles
Bullish Abandoned Baby - watch for an upward push after the gapped reversal candle
Bullish Counterattack - watch for buyers to follow through after matching the prior drop
Bullish Kicker - watch for strong upward momentum as the gap holds
Bullish Belt Hold - watch for follow-through higher above the belt hold's top
Concealing Baby Swallow - watch for upside reaction after heavy selling finishes
Bullish Tri-Star - watch for a directional breakout from the three-doji cluster
Bullish Neckline / Bullish Separating Lines - watch for upside continuation from the shared open level
Bullish Side-by-Side White Lines - watch for buyers to extend gains above the two white candles
Bullish Tasuki Gap - watch for upside continuation without filling the gap
Bullish Thrusting - watch for a stronger push higher since this bounce is often weak
Bullish Windows (Gaps) - watch for price to hold above the gap support zone
Bearish Engulfing - watch for downside follow-through below the engulfing bar's low
Hanging Man - watch for a red confirmation bar breaking below the hanging man's low
Shooting Star - watch for sellers to press below the shooting star's low next
Evening Star - watch for continued selling after the third candle closes weak
Evening Doji Star - watch for a bearish candle breaking below the star/doji zone
Dark Cloud Cover - watch for sellers to push below the midpoint of the prior green candle
Three Black Crows - watch for bounces or steady continuation as sellers stay in control
Bearish Harami - watch for a breakdown below the prior large green candle's low
Bearish Harami Cross - watch for downside confirmation after the doji pauses buying
Gravestone Doji - watch for sellers to push below the doji's low on the next bar
Tweezer Top - watch for rejection off the shared high ceiling
Bearish Marubozu - watch for downside continuation or a shallow retest of the candle's body
Three Inside Down - watch for continued downward momentum after the three-bar confirmation
Three Outside Down - watch for follow-through selling below the confirmation candle
Falling Three Methods - watch for a strong red breakdown past the range lows
Bearish Mat Hold - watch for trend continuation below the bounce candles
Bearish Abandoned Baby - watch for a downward push after the gapped reversal candle
Bearish Counterattack - watch for sellers to follow through after matching the prior rise
Bearish Kicker - watch for strong downward momentum as the gap holds
Bearish Belt Hold - watch for follow-through lower below the belt hold's bottom
Bearish Tri-Star - watch for a directional breakdown from the three-doji cluster
Bearish Separating Lines - sellers resume trend from a matching open
Bearish Side-by-Side White Lines - watch for sellers to press lower after the two white candles
Bearish Tasuki Gap - watch for downside continuation without filling the gap
Bearish Thrusting - watch for a stronger drop lower since this dip is often weak
Bearish Windows (Gaps) - watch for price to stay below the gap resistance zone
Advance Block - watch for buying momentum to fade and sellers to test lower
Deliberation (Stalled Pattern) - watch for a stall or pullback as small candles form
Cup and Handle - watch for a breakout above the handle's upper resistance line
Ascending Triangle - watch for price to push through the flat top resistance
Bullish Flag - watch for a breakout above the downward-sloping flag channel
Bullish Pennant - watch for price to break out of the tightening triangle
Falling Wedge - watch for a move above the upper falling trendline
Double Bottom - watch for a push above the neckline between the two troughs
Triple Bottom - watch for a breakout above the highest swing point between lows
Inverse Head and Shoulders - watch for price to clear the neckline above the right shoulder
Rounding Bottom - watch for a breakout above the rim resistance level
Bump and Run Reversal - watch for price to break above the steep lead-in trendline
Bullish Rectangle - watch for a breakout above the top of the trading range
Diamond Bottom - watch for price to break out of the widening-then-narrowing boundary
Descending Triangle - watch for price to break below the flat bottom support
Bearish Flag - watch for a breakdown below the upward-sloping flag channel
Bearish Pennant - watch for price to break down out of the tightening triangle
Rising Wedge - watch for a move below the lower rising trendline
Double Top - watch for a drop below the neckline between the two peaks
Triple Top - watch for a breakdown below the lowest swing point between highs
Head and Shoulders - watch for price to break below the neckline under the right shoulder
Rounding Top - watch for a breakdown below the base support level
Bearish Bump and Run Reversal - watch for price to break below the steep lead-in trendline
Bearish Rectangle - watch for a breakdown below the bottom of the trading range
Diamond Top - watch for price to break down out of the widening-then-narrowing boundary`;
const M={};MSG.split('\n').forEach(l=>{const k=l.indexOf(' - ');if(k>0){const m=l.slice(k+3).trim();M[l.slice(0,k).trim()]=m[0].toUpperCase()+m.slice(1)+'.'}});
const avg=a=>a.reduce((s,x)=>s+x,0)/(a.length||1);
/* ---------- candlestick patterns ---------- */
function candles(b){const n=b.length,out=[];if(n<12)return out;const o=b.map(x=>x.o),h=b.map(x=>x.h),l=b.map(x=>x.l),c=b.map(x=>x.c),B=c.map((v,i)=>Math.abs(v-o[i])),R=h.map((v,i)=>v-l[i]),aB=[],aR=[];
for(let i=0;i<n;i++){const s=Math.max(0,i-10),e=Math.max(s+1,i);aB.push(avg(B.slice(s,e))||B[i]);aR.push(avg(R.slice(s,e))||R[i])}
const up=i=>c[i]>o[i],dn=i=>c[i]<o[i],bd=i=>B[i],rg=i=>R[i],us=i=>h[i]-Math.max(o[i],c[i]),ls=i=>Math.min(o[i],c[i])-l[i],mx=i=>Math.max(o[i],c[i]),mn=i=>Math.min(o[i],c[i]),mid=i=>(o[i]+c[i])/2;
const Lg=i=>bd(i)>=aB[i]&&bd(i)>=.5*rg(i)&&rg(i)>0,Sm=i=>bd(i)<=.5*aB[i],Dj=i=>rg(i)>0&&bd(i)<=.1*rg(i)&&rg(i)>=.3*aR[i],Mz=i=>rg(i)>0&&bd(i)>=.95*rg(i);
const T=j=>{if(j<6)return 0;const d=c[j-1]-c[j-6];return d>aR[j]?1:d<-aR[j]?-1:0};
const D=[],add=(nm,dr,w,f,k)=>D.push({nm,dr,w,f,k:k||'candle'});
const hammerShape=i=>bd(i)>0&&ls(i)>=2*bd(i)&&us(i)<=.15*rg(i),invShape=i=>bd(i)>0&&us(i)>=2*bd(i)&&ls(i)<=.15*rg(i);
/* bullish */
add('Bullish Engulfing','bull',65,i=>i>=1&&T(i-1)<0&&dn(i-1)&&up(i)&&o[i]<=c[i-1]&&c[i]>=o[i-1]&&bd(i)>bd(i-1)?[i-1,i]:null);
add('Hammer','bull',50,i=>T(i)<0&&hammerShape(i)?[i]:null);
add('Inverted Hammer','bull',45,i=>T(i)<0&&invShape(i)?[i]:null);
add('Morning Star','bull',70,i=>i>=2&&T(i-2)<0&&dn(i-2)&&Lg(i-2)&&Sm(i-1)&&!Dj(i-1)&&mx(i-1)<c[i-2]&&up(i)&&c[i]>mid(i-2)?[i-2,i-1,i]:null);
add('Morning Doji Star','bull',70,i=>i>=2&&T(i-2)<0&&dn(i-2)&&Lg(i-2)&&Dj(i-1)&&mx(i-1)<c[i-2]&&up(i)&&c[i]>mid(i-2)?[i-2,i-1,i]:null);
add('Piercing Line','bull',60,i=>i>=1&&T(i-1)<0&&dn(i-1)&&Lg(i-1)&&up(i)&&o[i]<c[i-1]&&c[i]>mid(i-1)&&c[i]<o[i-1]?[i-1,i]:null);
add('Three White Soldiers','bull',75,i=>i>=2&&T(i-2)<=0&&[i-2,i-1,i].every(j=>up(j)&&bd(j)>=.5*rg(j)&&us(j)<=.3*bd(j))&&c[i-2]<c[i-1]&&c[i-1]<c[i]&&o[i-1]>o[i-2]&&o[i-1]<=c[i-2]&&o[i]>o[i-1]&&o[i]<=c[i-1]?[i-2,i-1,i]:null);
add('Bullish Harami','bull',55,i=>i>=1&&T(i-1)<0&&dn(i-1)&&Lg(i-1)&&up(i)&&!Dj(i)&&o[i]>=c[i-1]&&c[i]<=o[i-1]&&bd(i)<.7*bd(i-1)?[i-1,i]:null);
add('Bullish Harami Cross','bull',60,i=>i>=1&&T(i-1)<0&&dn(i-1)&&Lg(i-1)&&Dj(i)&&mn(i)>=c[i-1]&&mx(i)<=o[i-1]?[i-1,i]:null);
add('Dragonfly Doji','bull',50,i=>T(i)<0&&Dj(i)&&us(i)<=.1*rg(i)&&ls(i)>=.6*rg(i)?[i]:null);
add('Tweezer Bottom','bull',55,i=>i>=1&&T(i-1)<0&&dn(i-1)&&up(i)&&Math.abs(l[i]-l[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bullish Marubozu','bull',50,i=>up(i)&&Mz(i)&&Lg(i)?[i]:null);
add('Three Inside Up','bull',70,i=>i>=2&&T(i-2)<0&&dn(i-2)&&Lg(i-2)&&up(i-1)&&o[i-1]>=c[i-2]&&c[i-1]<=o[i-2]&&bd(i-1)<bd(i-2)&&up(i)&&c[i]>c[i-1]&&c[i]>o[i-2]?[i-2,i-1,i]:null);
add('Three Outside Up','bull',70,i=>i>=2&&T(i-2)<0&&dn(i-2)&&up(i-1)&&o[i-1]<=c[i-2]&&c[i-1]>=o[i-2]&&bd(i-1)>bd(i-2)&&up(i)&&c[i]>c[i-1]?[i-2,i-1,i]:null);
const ctn=(i,dir)=>{if(i<4)return false;const f=i-4;if(dir>0?!(up(f)&&Lg(f)):!(dn(f)&&Lg(f)))return false;for(let k=f+1;k<i;k++){if(bd(k)>.6*bd(f)||h[k]>h[f]||l[k]<l[f])return false}return dir>0?up(i)&&Lg(i)&&c[i]>c[f]&&T(f)>0:dn(i)&&Lg(i)&&c[i]<c[f]&&T(f)<0};
add('Rising Three Methods','bull',55,i=>ctn(i,1)?[i-4,i-3,i-2,i-1,i]:null);
add('Bullish Mat Hold','bull',55,i=>i>=4&&T(i-4)>0&&up(i-4)&&Lg(i-4)&&dn(i-3)&&o[i-3]>c[i-4]&&bd(i-2)<=.6*bd(i-4)&&bd(i-1)<=.6*bd(i-4)&&l[i-2]>mid(i-4)&&l[i-1]>mid(i-4)&&up(i)&&c[i]>Math.max(h[i-4],h[i-3],h[i-2],h[i-1])?[i-4,i-3,i-2,i-1,i]:null);
add('Bullish Abandoned Baby','bull',75,i=>i>=2&&T(i-2)<0&&dn(i-2)&&Lg(i-2)&&Dj(i-1)&&h[i-1]<l[i-2]&&up(i)&&l[i]>h[i-1]?[i-2,i-1,i]:null);
add('Bullish Counterattack','bull',55,i=>i>=1&&T(i-1)<0&&dn(i-1)&&Lg(i-1)&&up(i)&&Lg(i)&&o[i]<c[i-1]&&Math.abs(c[i]-c[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bullish Kicker','bull',75,i=>i>=1&&dn(i-1)&&up(i)&&Lg(i)&&o[i]>o[i-1]&&l[i]>h[i-1]?[i-1,i]:null);
add('Bullish Belt Hold','bull',50,i=>T(i)<0&&up(i)&&Lg(i)&&ls(i)<=.05*rg(i)&&us(i)<=.3*bd(i)&&o[i]<c[i-1]?[i]:null);
add('Concealing Baby Swallow','bull',70,i=>i>=3&&T(i-3)<0&&dn(i-3)&&Mz(i-3)&&dn(i-2)&&Mz(i-2)&&dn(i-1)&&o[i-1]<c[i-2]&&h[i-1]>c[i-2]&&dn(i)&&o[i]>h[i-1]&&c[i]<l[i-1]?[i-3,i-2,i-1,i]:null);
add('Bullish Tri-Star','bull',70,i=>i>=2&&T(i-2)<0&&Dj(i-2)&&Dj(i-1)&&Dj(i)&&mx(i-1)<mn(i-2)&&mx(i-1)<mn(i)?[i-2,i-1,i]:null);
add('Bullish Neckline / Bullish Separating Lines','bull',50,i=>i>=1&&T(i-1)>0&&dn(i-1)&&up(i)&&Lg(i)&&Math.abs(o[i]-o[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bullish Side-by-Side White Lines','bull',50,i=>i>=2&&T(i-2)>0&&up(i-2)&&up(i-1)&&up(i)&&o[i-1]>h[i-2]&&Math.abs(o[i]-o[i-1])<=.15*aR[i]&&bd(i)/(bd(i-1)||1e-9)>=.6&&bd(i)/(bd(i-1)||1e-9)<=1.6?[i-2,i-1,i]:null);
add('Bullish Tasuki Gap','bull',50,i=>i>=2&&T(i-2)>0&&up(i-2)&&up(i-1)&&l[i-1]>h[i-2]&&dn(i)&&o[i]>=o[i-1]&&o[i]<=c[i-1]&&c[i]<o[i-1]&&c[i]>h[i-2]?[i-2,i-1,i]:null);
add('Bullish Thrusting','bull',45,i=>i>=1&&T(i-1)<0&&dn(i-1)&&Lg(i-1)&&up(i)&&o[i]<c[i-1]&&c[i]>c[i-1]&&c[i]<mid(i-1)?[i-1,i]:null);
add('Bullish Windows (Gaps)','bull',35,i=>i>=1&&l[i]>h[i-1]&&l[i]-h[i-1]>=.5*aR[i]?[i-1,i]:null,'gap');
/* bearish */
add('Bearish Engulfing','bear',65,i=>i>=1&&T(i-1)>0&&up(i-1)&&dn(i)&&o[i]>=c[i-1]&&c[i]<=o[i-1]&&bd(i)>bd(i-1)?[i-1,i]:null);
add('Hanging Man','bear',50,i=>T(i)>0&&hammerShape(i)?[i]:null);
add('Shooting Star','bear',50,i=>T(i)>0&&invShape(i)?[i]:null);
add('Evening Star','bear',70,i=>i>=2&&T(i-2)>0&&up(i-2)&&Lg(i-2)&&Sm(i-1)&&!Dj(i-1)&&mn(i-1)>c[i-2]&&dn(i)&&c[i]<mid(i-2)?[i-2,i-1,i]:null);
add('Evening Doji Star','bear',70,i=>i>=2&&T(i-2)>0&&up(i-2)&&Lg(i-2)&&Dj(i-1)&&mn(i-1)>c[i-2]&&dn(i)&&c[i]<mid(i-2)?[i-2,i-1,i]:null);
add('Dark Cloud Cover','bear',60,i=>i>=1&&T(i-1)>0&&up(i-1)&&Lg(i-1)&&dn(i)&&o[i]>c[i-1]&&c[i]<mid(i-1)&&c[i]>o[i-1]?[i-1,i]:null);
add('Three Black Crows','bear',75,i=>i>=2&&T(i-2)>=0&&[i-2,i-1,i].every(j=>dn(j)&&bd(j)>=.5*rg(j)&&ls(j)<=.3*bd(j))&&c[i-2]>c[i-1]&&c[i-1]>c[i]&&o[i-1]<o[i-2]&&o[i-1]>=c[i-2]&&o[i]<o[i-1]&&o[i]>=c[i-1]?[i-2,i-1,i]:null);
add('Bearish Harami','bear',55,i=>i>=1&&T(i-1)>0&&up(i-1)&&Lg(i-1)&&dn(i)&&!Dj(i)&&o[i]<=c[i-1]&&c[i]>=o[i-1]&&bd(i)<.7*bd(i-1)?[i-1,i]:null);
add('Bearish Harami Cross','bear',60,i=>i>=1&&T(i-1)>0&&up(i-1)&&Lg(i-1)&&Dj(i)&&mx(i)<=c[i-1]&&mn(i)>=o[i-1]?[i-1,i]:null);
add('Gravestone Doji','bear',50,i=>T(i)>0&&Dj(i)&&ls(i)<=.1*rg(i)&&us(i)>=.6*rg(i)?[i]:null);
add('Tweezer Top','bear',55,i=>i>=1&&T(i-1)>0&&up(i-1)&&dn(i)&&Math.abs(h[i]-h[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bearish Marubozu','bear',50,i=>dn(i)&&Mz(i)&&Lg(i)?[i]:null);
add('Three Inside Down','bear',70,i=>i>=2&&T(i-2)>0&&up(i-2)&&Lg(i-2)&&dn(i-1)&&o[i-1]<=c[i-2]&&c[i-1]>=o[i-2]&&bd(i-1)<bd(i-2)&&dn(i)&&c[i]<c[i-1]&&c[i]<o[i-2]?[i-2,i-1,i]:null);
add('Three Outside Down','bear',70,i=>i>=2&&T(i-2)>0&&up(i-2)&&dn(i-1)&&o[i-1]>=c[i-2]&&c[i-1]<=o[i-2]&&bd(i-1)>bd(i-2)&&dn(i)&&c[i]<c[i-1]?[i-2,i-1,i]:null);
add('Falling Three Methods','bear',55,i=>ctn(i,-1)?[i-4,i-3,i-2,i-1,i]:null);
add('Bearish Mat Hold','bear',55,i=>i>=4&&T(i-4)<0&&dn(i-4)&&Lg(i-4)&&up(i-3)&&o[i-3]<c[i-4]&&bd(i-2)<=.6*bd(i-4)&&bd(i-1)<=.6*bd(i-4)&&h[i-2]<mid(i-4)&&h[i-1]<mid(i-4)&&dn(i)&&c[i]<Math.min(l[i-4],l[i-3],l[i-2],l[i-1])?[i-4,i-3,i-2,i-1,i]:null);
add('Bearish Abandoned Baby','bear',75,i=>i>=2&&T(i-2)>0&&up(i-2)&&Lg(i-2)&&Dj(i-1)&&l[i-1]>h[i-2]&&dn(i)&&h[i]<l[i-1]?[i-2,i-1,i]:null);
add('Bearish Counterattack','bear',55,i=>i>=1&&T(i-1)>0&&up(i-1)&&Lg(i-1)&&dn(i)&&Lg(i)&&o[i]>c[i-1]&&Math.abs(c[i]-c[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bearish Kicker','bear',75,i=>i>=1&&up(i-1)&&dn(i)&&Lg(i)&&o[i]<o[i-1]&&h[i]<l[i-1]?[i-1,i]:null);
add('Bearish Belt Hold','bear',50,i=>T(i)>0&&dn(i)&&Lg(i)&&us(i)<=.05*rg(i)&&ls(i)<=.3*bd(i)&&o[i]>c[i-1]?[i]:null);
add('Bearish Tri-Star','bear',70,i=>i>=2&&T(i-2)>0&&Dj(i-2)&&Dj(i-1)&&Dj(i)&&mn(i-1)>mx(i-2)&&mn(i-1)>mx(i)?[i-2,i-1,i]:null);
add('Bearish Separating Lines','bear',50,i=>i>=1&&T(i-1)<0&&up(i-1)&&dn(i)&&Lg(i)&&Math.abs(o[i]-o[i-1])<=.1*aR[i]?[i-1,i]:null);
add('Bearish Side-by-Side White Lines','bear',50,i=>i>=2&&T(i-2)<0&&dn(i-2)&&up(i-1)&&up(i)&&h[i-1]<l[i-2]&&Math.abs(o[i]-o[i-1])<=.15*aR[i]&&bd(i)/(bd(i-1)||1e-9)>=.6&&bd(i)/(bd(i-1)||1e-9)<=1.6?[i-2,i-1,i]:null);
add('Bearish Tasuki Gap','bear',50,i=>i>=2&&T(i-2)<0&&dn(i-2)&&dn(i-1)&&h[i-1]<l[i-2]&&up(i)&&o[i]<=o[i-1]&&o[i]>=c[i-1]&&c[i]>o[i-1]&&c[i]<l[i-2]?[i-2,i-1,i]:null);
add('Bearish Thrusting','bear',45,i=>i>=1&&T(i-1)>0&&up(i-1)&&Lg(i-1)&&dn(i)&&o[i]>c[i-1]&&c[i]<c[i-1]&&c[i]>mid(i-1)?[i-1,i]:null);
add('Bearish Windows (Gaps)','bear',35,i=>i>=1&&h[i]<l[i-1]&&l[i-1]-h[i]>=.5*aR[i]?[i-1,i]:null,'gap');
add('Advance Block','bear',60,i=>i>=2&&T(i-2)>0&&[i-2,i-1,i].every(up)&&c[i-2]<c[i-1]&&c[i-1]<c[i]&&o[i-1]>o[i-2]&&o[i-1]<=c[i-2]&&o[i]>o[i-1]&&o[i]<=c[i-1]&&bd(i-1)<bd(i-2)&&bd(i)<bd(i-1)&&us(i)>us(i-2)?[i-2,i-1,i]:null);
add('Deliberation (Stalled Pattern)','bear',55,i=>i>=2&&T(i-2)>0&&up(i-2)&&up(i-1)&&Lg(i-2)&&Lg(i-1)&&c[i-1]>c[i-2]&&up(i)&&Sm(i)&&Math.abs(o[i]-c[i-1])<=.3*aR[i]&&c[i]>=c[i-1]?[i-2,i-1,i]:null);
const usd=x=>'$'+x.toFixed(2);
function lvl(d,r,i){const bull=d.dr==='bull',hi=Math.max(...r.map(j=>h[j])),lo=Math.min(...r.map(j=>l[j]));let bo,fl,bn,fn;
if(d.k==='gap'){if(bull){bo=h[i];fl=h[i-1];bn="the gap candle's high";fn='the bottom edge of the gap, because a close back below it fills the gap'}else{bo=l[i];fl=l[i-1];bn="the gap candle's low";fn='the top edge of the gap, because a close back above it fills the gap'}}
else if(/Tasuki/.test(d.nm)){if(bull){bo=Math.max(h[i-1],h[i]);fl=h[i-2];bn='the high of the gap-up candle';fn='the high before the gap, because a close below it fills the gap'}else{bo=Math.min(l[i-1],l[i]);fl=l[i-2];bn='the low of the gap-down candle';fn='the low before the gap, because a close above it fills the gap'}}
else if(/Harami/.test(d.nm)){bo=bull?h[r[0]]:l[r[0]];fl=bull?lo:hi;bn=`the first candle's ${bull?'high':'low'}`;fn=`the ${bull?'lowest low':'highest high'} of the pattern`}
else if(/Three Methods|Mat Hold/.test(d.nm)){bo=bull?hi:lo;fl=bull?lo:hi;bn=`the ${bull?'highest high':'lowest low'} of the pattern`;fn=`the ${bull?'lowest low':'highest high'} of the pattern`}
else if(/Tweezer/.test(d.nm)){bo=bull?Math.max(h[r[0]],h[i]):Math.min(l[r[0]],l[i]);fl=bull?lo:hi;bn=`the ${bull?'higher':'lower'} of the two candles' ${bull?'highs':'lows'}`;fn=`the shared ${bull?'low':'high'}`}
else if(r.length===1){bo=bull?h[i]:l[i];fl=bull?l[i]:h[i];bn=`the candle's ${bull?'high':'low'}`;fn=`the candle's ${bull?'low':'high'}`}
else{bo=bull?h[i]:l[i];fl=bull?lo:hi;bn=`the ${bull?'high':'low'} of the last candle`;fn=`the ${bull?'lowest low':'highest high'} of the pattern`}
return{bo,fl,t:[`#H Levels to watch`,`#G Breakout level ${usd(bo)} (${bn}). A close ${bull?'above':'below'} it would confirm the follow-through.`,`#R Failure level ${usd(fl)} (${fn}). A close ${bull?'below':'above'} it would mean the pattern failed.`].join('\n')}}
for(let i=6;i<n;i++)for(const d of D){let r=null;try{r=d.f(i)}catch(e){}if(r){const note=r.length>1&&d.k!=='gap'?` This is a ${r.length}-candle pattern. All of its candles are highlighted on the chart.`:'';let lv='',bo=null,fl=null;try{const q=lvl(d,r,i);lv='\n'+q.t;bo=q.bo;fl=q.fl}catch(e){}out.push({nm:d.nm,dr:d.dr,w:d.w,k:d.k,i,idx:r,bo,fl,msg:(M[d.nm]||'')+note+lv})}}
return out}
/* ---------- chart formations ---------- */
const GD={
'Cup and Handle':['the handle high (rim resistance)','the handle low (support)','Look for the breakout at the handle. If price closes below the handle low (the support level) instead, the pattern has failed.'],
'Ascending Triangle':['the flat top resistance','the rising support line','A breakout on rising volume is more convincing. A close below the rising support line fails the pattern.'],
'Bullish Flag':['the upper flag line','the lower flag line','The flag should be a brief, shallow pause after a sharp rise. A close below the lower flag line fails it.'],
'Bullish Pennant':['the upper pennant line','the lower pennant line','The pennant should tighten quickly after a sharp rise. A close below the lower line fails it.'],
'Falling Wedge':['the upper falling trendline','the lower falling trendline','Wedges often break out near the apex. A close below the lower trendline fails the pattern.'],
'Double Bottom':['the neckline (the peak between the two lows)','the lower of the two lows','The second low should hold above or near the first. A close below the lower low fails the pattern.'],
'Triple Bottom':['the highest peak between the lows','the lowest of the three lows','Three tests of the same floor make it important. A close below the lowest low fails the pattern.'],
'Inverse Head and Shoulders':['the neckline','the head low','The right shoulder should hold above the head. A close below the head low fails the pattern.'],
'Rounding Bottom':['the rim','the lowest point of the saucer','These form slowly, so patience matters. A close below the saucer low fails the pattern.'],
'Bump and Run Reversal':['the lead-in trendline (already broken)','the low of the bump','The break of the trendline is the signal. A close below the low of the bump fails the reversal.'],
'Bullish Rectangle':['the top of the range','the bottom of the range','Price has been moving sideways between two levels. A close below the bottom of the range fails the bullish read.'],
'Diamond Bottom':['the upper boundary','the lower boundary','Look for a break out of the narrowing second half. A close below the lower boundary fails the bullish read.'],
'Descending Triangle':['the flat bottom support','the falling resistance line','A breakdown on rising volume is more convincing. A close above the falling resistance line fails the pattern.'],
'Bearish Flag':['the lower flag line','the upper flag line','The flag should be a brief, shallow bounce after a sharp drop. A close above the upper flag line fails it.'],
'Bearish Pennant':['the lower pennant line','the upper pennant line','The pennant should tighten quickly after a sharp drop. A close above the upper line fails it.'],
'Rising Wedge':['the lower rising trendline','the upper rising trendline','Wedges often break near the apex. A close above the upper trendline fails the pattern.'],
'Double Top':['the neckline (the low between the two peaks)','the higher of the two peaks','The second peak should stall near the first. A close above the higher peak fails the pattern.'],
'Triple Top':['the lowest trough between the peaks','the highest of the three peaks','Three failed attempts at the same ceiling make it important. A close above the highest peak fails the pattern.'],
'Head and Shoulders':['the neckline','the head high','The right shoulder should stay below the head. A close above the head high fails the pattern.'],
'Rounding Top':['the base support level','the highest point of the dome','These form slowly, so patience matters. A close above the dome high fails the pattern.'],
'Bearish Bump and Run Reversal':['the lead-in trendline (already broken)','the high of the bump','The break of the trendline is the signal. A close above the high of the bump fails the reversal.'],
'Bearish Rectangle':['the bottom of the range','the top of the range','Price has been moving sideways between two levels. A close above the top of the range fails the bearish read.'],
'Diamond Top':['the lower boundary','the upper boundary','Look for a break out of the narrowing second half. A close above the upper boundary fails the bearish read.']};
function formations(b){const n=b.length,out=[];if(n<45)return out;const H=b.map(x=>x.h),Lw=b.map(x=>x.l),C=b.map(x=>x.c),K=4,ph=[],pl=[];
for(let i=K;i<n-K;i++){let a=true,z=true;for(let k=1;k<=K;k++){if(H[i]<H[i-k]||H[i]<=H[i+k])a=false;if(Lw[i]>Lw[i-k]||Lw[i]>=Lw[i+k])z=false}if(a)ph.push(i);if(z)pl.push(i)}
const near=(a,c,t)=>Math.abs(a-c)/((a+c)/2)<=t,minL=(a,c)=>{let m=a;for(let i=a;i<=c;i++)if(Lw[i]<Lw[m])m=i;return m},maxH=(a,c)=>{let m=a;for(let i=a;i<=c;i++)if(H[i]>H[m])m=i;return m};
const reg=(pts)=>{const sx=avg(pts.map(p=>p[0])),sy=avg(pts.map(p=>p[1]));let nu=0,de=0;pts.forEach(p=>{nu+=(p[0]-sx)*(p[1]-sy);de+=(p[0]-sx)**2});const s=de?nu/de:0;return{s,a:sy-s*sx}};
const prior=(a,dir,look=30,pct=.07)=>{const s=Math.max(0,a-look);return dir>0?Math.min(...C.slice(s,a+1))<=C[a]/(1+pct):Math.max(...C.slice(s,a+1))>=C[a]/(1-pct)};
const at=(l,x)=>l[2]===l[0]?l[1]:l[1]+(l[3]-l[1])*(x-l[0])/(l[2]-l[0]),f2=x=>x.toFixed(2),dt=i=>b[i].t.slice(0,10);
function post(ev){const g=ev.g,bull=ev.dr==='bull',t=g.lines.find(l=>l[4]==='trig'),f=g.lines.find(l=>l[4]==='fail'),e=ev.i,gd=GD[ev.nm]||['the breakout level','the failure level',''];
let conf=g.conf!=null?g.conf:-1,fl=-1;for(let i=e+1;i<n;i++){const c=C[i];if(conf<0&&(bull?c>at(t,i):c<at(t,i)))conf=i;if(fl<0&&(bull?c<at(f,i):c>at(f,i)))fl=i}
let st=fl>=0&&(conf<0||fl<conf)?'failed':conf>=0&&fl>=0?'confirmed, then failed':conf>=0?'confirmed':'forming';
const sl0=l=>l[2]===l[0]?0:(l[3]-l[1])/(l[2]-l[0]);let ax=null;const sd=sl0(t)-sl0(f);if(sd!==0){const x=-(at(t,0)-at(f,0))/sd;if(x>e)ax=Math.round(x)}
if(st==='forming'&&ax!=null&&ax<=n-1)st='expired';
ev.status=st;ev.conf=conf;ev.fail=fl;ev.lvl=at(t,e);
const rT=conf>=0?conf:st==='forming'?n-1:st==='expired'?ax:fl,rF=st==='forming'?n-1:st==='expired'?ax:fl>=0&&st!=='confirmed'?fl:conf;
ev.end=st==='forming'?n-1:Math.max(e,conf,fl,st==='expired'?ax:0);
const tp=at(t,e),fp=at(f,e),tn=at(t,rT),fn=at(f,rF),last=C[n-1];ev.tNow=tn;ev.fNow=fn;
const dir=bull?['above','below']:['below','above'],usd=x=>'$'+f2(x),pct=x=>{const d=(x/last-1)*100;return `${Math.abs(d).toFixed(1)}% ${d>=0?'above':'below'} the last close`},on=i=>st==='forming'?'':` on ${dt(i)}`;
const s1=st==='forming'?'Forming. Price has not closed beyond either level yet.':st==='expired'?`Expired. Price ran past the point where the two lines meet (${dt(ax)}) without a clean breakout or failure, so this is no longer an actionable setup.`:st==='confirmed'?`Breakout confirmed on ${dt(conf)}. Price closed ${dir[0]} ${gd[0]}.`:st==='failed'?`Failed on ${dt(fl)}. Price closed ${dir[1]} ${gd[1]} before any breakout.`:`Broke out on ${dt(conf)}, then failed on ${dt(fl)} when price closed ${dir[1]} ${gd[1]}.`;
const sl=(a,b2)=>Math.abs(a-b2)>.005*b2?` The line was ${usd(b2)} when the formation completed.`:'';
const L=[M[ev.nm]||'','#H Status',s1,'#H Levels to watch',`#G Breakout level ${usd(tn)}${on(rT)}${st==='forming'?' ('+pct(tn)+')':''}. This is ${gd[0]}. A close ${dir[0]} it is the trigger.${sl(tn,tp)}`,`#R Failure level ${usd(fn)}${on(rF)}${st==='forming'?' ('+pct(fn)+')':''}. This is ${gd[1]}. A close ${dir[1]} it means the formation has failed.${sl(fn,fp)}`];
if(g.target!=null)L.push('#H Rough target',`${usd(g.target)}. This adds the pattern height to the breakout level. Use it only as a reference, not a promise.`);if(gd[2])L.push('#H What to look for',gd[2]);ev.msg=L.join('\n')}
const push=(nm,dr,w,end,g)=>{const ev={nm,dr,w,k:'formation',i:end,idx:[end],g};post(ev);out.push(ev)};
/* double and triple tops and bottoms */
for(const bottom of [true,false]){const P=bottom?pl:ph,V=i=>bottom?Lw[i]:H[i],X=i=>bottom?H[i]:Lw[i],ex=(a,c)=>bottom?maxH(a,c):minL(a,c),tri=new Set(),lo=bottom?'l':'h',hi=bottom?'h':'l',dr=bottom?'bull':'bear';
for(let j=2;j<P.length;j++){const a=P[j-2],m=P[j-1],c=P[j];if(c-a<15||c-a>140||!near(V(a),V(c),.03)||!near(V(a),V(m),.03)||!near(V(m),V(c),.03))continue;
 const e1=ex(a,m),e2=ex(m,c),lv=bottom?Math.max(X(e1),X(e2)):Math.min(X(e1),X(e2));if(Math.abs(lv/V(m)-1)<.05)continue;if(!(bottom?prior(a,-1):prior(a,1)))continue;
 const xt=bottom?Math.min(V(a),V(m),V(c)):Math.max(V(a),V(m),V(c));tri.add(c);
 push(bottom?'Triple Bottom':'Triple Top',dr,70,c,{pts:[[a,V(a),'1',lo],[m,V(m),'2',lo],[c,V(c),'3',lo],[e1,X(e1),'',hi],[e2,X(e2),'',hi]],lines:[[a,V(a),e1,X(e1),'edge'],[e1,X(e1),m,V(m),'edge'],[m,V(m),e2,X(e2),'edge'],[e2,X(e2),c,V(c),'edge'],[a,lv,c,lv,'trig',1],[a,xt,c,xt,'fail',1]],target:bottom?lv+(lv-xt):lv-(xt-lv)})}
for(let j=1;j<P.length;j++){const a=P[j-1],c=P[j];if(c-a<8||c-a>80||!near(V(a),V(c),.03)||tri.has(c))continue;
 const e1=ex(a,c),lv=X(e1);if(Math.abs(lv/V(a)-1)<.05)continue;if(!(bottom?prior(a,-1):prior(a,1)))continue;
 let clean=true;for(let i=a;i<=c;i++)if(bottom?Lw[i]<Math.min(Lw[a],Lw[c])*.985:H[i]>Math.max(H[a],H[c])*1.015)clean=false;if(!clean)continue;
 const xt=bottom?Math.min(V(a),V(c)):Math.max(V(a),V(c));
 push(bottom?'Double Bottom':'Double Top',dr,65,c,{pts:[[a,V(a),bottom?'Low 1':'High 1',lo],[e1,lv,bottom?'Peak':'Trough',hi],[c,V(c),bottom?'Low 2':'High 2',lo]],lines:[[a,V(a),e1,lv,'edge'],[e1,lv,c,V(c),'edge'],[a,lv,c,lv,'trig',1],[a,xt,c,xt,'fail',1]],target:bottom?lv+(lv-xt):lv-(xt-lv)})}}
/* head and shoulders and inverse */
for(const bottom of [false,true]){const P=bottom?pl:ph,V=i=>bottom?Lw[i]:H[i],lo=bottom?'l':'h',hi=bottom?'h':'l',dr=bottom?'bull':'bear';
for(let j=2;j<P.length;j++){const a=P[j-2],m=P[j-1],c=P[j];if(m-a<5||c-m<5||c-a>130)continue;const hd=bottom?V(m)<V(a)*.97&&V(m)<V(c)*.97:V(m)>V(a)*1.03&&V(m)>V(c)*1.03;if(!hd||!near(V(a),V(c),.06))continue;
 const t1=bottom?maxH(a,m):minL(a,m),t2=bottom?maxH(m,c):minL(m,c),v1=bottom?H[t1]:Lw[t1],v2=bottom?H[t2]:Lw[t2];if(!near(v1,v2,.06)||!(bottom?prior(a,-1,40,.06):prior(a,1,40,.06)))continue;
 const neck=[t1,v1,t2,v2],nh=Math.abs(at(neck,m)-V(m)),tg=bottom?at(neck,c)+nh:at(neck,c)-nh;
 push(bottom?'Inverse Head and Shoulders':'Head and Shoulders',dr,80,c,{pts:[[a,V(a),'Left shoulder',lo],[m,V(m),'Head',lo],[c,V(c),'Right shoulder',lo],[t1,v1,'',hi],[t2,v2,'',hi]],lines:[[a,V(a),t1,v1,'edge'],[t1,v1,m,V(m),'edge'],[m,V(m),t2,v2,'edge'],[t2,v2,c,V(c),'edge'],[t1,v1,t2,v2,'trig',1],[m,V(m),c,V(m),'fail',1]],target:tg})}}
/* triangles, rectangles, wedges */
const seen=new Set();
for(const e of [...ph,...pl].sort((x,y)=>x-y)){for(const len of [45,80]){const s=Math.max(0,e-len),hs=ph.filter(i=>i>=s&&i<=e).slice(-4),ls=pl.filter(i=>i>=s&&i<=e).slice(-4);if(hs.length<2||ls.length<2)continue;
 const f=Math.min(hs[0],ls[0]),span=e-f;if(span<15)continue;const hv=hs.map(i=>H[i]),lv=ls.map(i=>Lw[i]),mh=avg(hv),ml=avg(lv),tH=(hv[hv.length-1]-hv[0])/mh,tL=(lv[lv.length-1]-lv[0])/ml;
 const flatH=hv.every(v=>near(v,mh,.015))&&Math.abs(tH)<=.015,flatL=lv.every(v=>near(v,ml,.015))&&Math.abs(tL)<=.015,inc=a=>a.every((v,i)=>!i||v>a[i-1]),dec=a=>a.every((v,i)=>!i||v<a[i-1]),key=k=>k+':'+Math.floor(e/6);
 const rH=reg(hs.map(i=>[i,H[i]])),rL=reg(ls.map(i=>[i,Lw[i]])),w0=(rH.a+rH.s*f)-(rL.a+rL.s*f),w1=(rH.a+rH.s*e)-(rL.a+rL.s*e),conv=w0>0&&w1>0&&w1<.75*w0,last=C[Math.min(n-1,e)];
 const pts=[...hs.map(i=>[i,H[i],'','h']),...ls.map(i=>[i,Lw[i],'','l'])],up=x=>rH.a+rH.s*x,dn=x=>rL.a+rL.s*x;
 if(flatH&&ls.length>=3&&tL>=.04&&inc(lv)&&last<=mh*1.01&&last>=mh*.9&&!seen.has(key('at'))){seen.add(key('at'));push('Ascending Triangle','bull',60,e,{pts,lines:[[hs[0],mh,e,mh,'trig',1],[ls[0],dn(ls[0]),e,dn(e),'fail',1]],target:mh+(mh-lv[0])})}
 else if(flatL&&hs.length>=3&&tH<=-.04&&dec(hv)&&last>=ml*.99&&last<=ml*1.1&&!seen.has(key('dt'))){seen.add(key('dt'));push('Descending Triangle','bear',60,e,{pts,lines:[[ls[0],ml,e,ml,'trig',1],[hs[0],up(hs[0]),e,up(e),'fail',1]],target:ml-(hv[0]-ml)})}
 else if(flatH&&flatL&&span>=20&&(mh-ml)/ml>=.03&&(mh-ml)/ml<=.25&&!seen.has(key('rc'))){const pre=C[Math.max(0,f-20)],dir=C[f]>pre*1.05?1:C[f]<pre*.95?-1:0;if(dir){seen.add(key('rc'));const ht=mh-ml;push(dir>0?'Bullish Rectangle':'Bearish Rectangle',dir>0?'bull':'bear',55,e,{pts,lines:dir>0?[[f,mh,e,mh,'trig',1],[f,ml,e,ml,'fail',1]]:[[f,ml,e,ml,'trig',1],[f,mh,e,mh,'fail',1]],target:dir>0?mh+ht:ml-ht})}}
 else if(conv&&hs.length>=3&&ls.length>=3&&dec(hv)&&dec(lv)&&tH<=-.03&&tL<=-.015&&!seen.has(key('fw'))){seen.add(key('fw'));push('Falling Wedge','bull',65,e,{pts,lines:[[hs[0],up(hs[0]),e,up(e),'trig',1],[ls[0],dn(ls[0]),e,dn(e),'fail',1]],target:null})}
 else if(conv&&hs.length>=3&&ls.length>=3&&inc(hv)&&inc(lv)&&tH>=.015&&tL>=.03&&!seen.has(key('rw'))){seen.add(key('rw'));push('Rising Wedge','bear',65,e,{pts,lines:[[ls[0],dn(ls[0]),e,dn(e),'trig',1],[hs[0],up(hs[0]),e,up(e),'fail',1]],target:null})}}}
/* flags and pennants */
for(const dir of [1,-1]){const P=dir>0?ph:pl;for(const p of P){const s0=Math.max(0,p-15);let st=p;for(let i=s0;i<p;i++)if(dir>0?Lw[i]<Lw[st]:H[i]>H[st])st=i;const pole=dir>0?H[p]/Lw[st]-1:1-Lw[p]/H[st];if(pole<.1||p-st<3)continue;
 const e=Math.min(p+12,n-1);if(e-p<5)continue;let ok=true;const ht=dir>0?H[p]-Lw[st]:H[st]-Lw[p];for(let i=p+1;i<=e;i++){if(dir>0?(H[i]>H[p]*1.01||Lw[i]<H[p]-ht*.5):(Lw[i]<Lw[p]*.99||H[i]>Lw[p]+ht*.5))ok=false}if(!ok)continue;
 const hs=[],ls=[];for(let i=p+1;i<=e;i++){hs.push([i,H[i]]);ls.push([i,Lw[i]])}const rH=reg(hs),rL=reg(ls),w0=(rH.a+rH.s*(p+1))-(rL.a+rL.s*(p+1)),w1=(rH.a+rH.s*e)-(rL.a+rL.s*e),up=x=>rH.a+rH.s*x,dn=x=>rL.a+rL.s*x;
 const poleL=dir>0?[st,Lw[st],p,H[p],'edge']:[st,H[st],p,Lw[p],'edge'],pts=[[st,dir>0?Lw[st]:H[st],'Pole start',dir>0?'l':'h'],[p,dir>0?H[p]:Lw[p],'Pole end',dir>0?'h':'l']],bu=dir>0,U=[p+1,up(p+1),e,up(e)],Lo=[p+1,dn(p+1),e,dn(e)];
 const mkl=bu?[poleL,[...U,'trig',1],[...Lo,'fail',1]]:[poleL,[...Lo,'trig',1],[...U,'fail',1]],tg=bu?up(e)+ht:dn(e)-ht;
 if(dir>0){if(rH.s<0&&rL.s>0&&w1<.7*w0)push('Bullish Pennant','bull',60,e,{pts,lines:mkl,target:tg});else if(rH.s<0&&rL.s<0&&w1>.6*w0&&w1<1.5*w0)push('Bullish Flag','bull',60,e,{pts,lines:mkl,target:tg})}
 else{if(rH.s<0&&rL.s>0&&w1<.7*w0)push('Bearish Pennant','bear',60,e,{pts,lines:mkl,target:tg});else if(rH.s>0&&rL.s>0&&w1>.6*w0&&w1<1.5*w0)push('Bearish Flag','bear',60,e,{pts,lines:mkl,target:tg})}}}
/* cup and handle */
for(let j=0;j<ph.length;j++)for(let k=j+1;k<ph.length;k++){const r1=ph[j],r2=ph[k],w=r2-r1;if(w<30||w>130||!near(H[r1],H[r2],.05))continue;const bt=minL(r1,r2),depth=1-Lw[bt]/Math.min(H[r1],H[r2]);if(depth<.12||depth>.5)continue;const pos=(bt-r1)/w;if(pos<.3||pos>.7)continue;
 const q1=C[r1+Math.round(w*.25)],q3=C[r1+Math.round(w*.75)],top=Math.min(H[r1],H[r2]),thr=Lw[bt]+(top-Lw[bt])*.42;if(q1>thr||q3>thr)continue;
 const hEnd=Math.min(n-1,r2+25);if(hEnd-r2<5)continue;const hl=minL(r2,hEnd),pull=1-Lw[hl]/H[r2];if(pull<.03||pull>.15||Lw[hl]<Lw[bt]+(top-Lw[bt])*.5)continue;let hOK=true;for(let i=r2;i<=hl;i++)if(H[i]>H[r2]*1.02)hOK=false;if(!hOK)continue;
 const y0=H[r1],y1=Lw[bt],y2=H[r2],par=x=>y0*(x-bt)*(x-r2)/((r1-bt)*(r1-r2))+y1*(x-r1)*(x-r2)/((bt-r1)*(bt-r2))+y2*(x-r1)*(x-bt)/((r2-r1)*(r2-bt)),curve=[];
 for(let q=0;q<=24;q++){const x=Math.round(r1+(r2-r1)*q/24);if(!curve.length||curve[curve.length-1][0]!==x)curve.push([x,par(x)])}
 push('Cup and Handle','bull',75,hl,{pts:[[r1,H[r1],'Left rim','h'],[bt,Lw[bt],'Cup bottom','l'],[r2,H[r2],'Right rim','h'],[hl,Lw[hl],'Handle low','l']],curve,lines:[[r2,H[r2],hl,Lw[hl],'edge'],[r1,H[r2],hl,H[r2],'trig',1],[r2,Lw[hl],hl,Lw[hl],'fail',1]],target:H[r2]+(H[r2]-Lw[bt])})}
/* rounding bottom / top */
const rb=[];
for(const len of [40,60,90]){for(let e=len;e<n;e+=4){const s=e-len,pts=[];for(let i=s;i<=e;i++)pts.push([(i-s)/len,C[i]]);const m=pts.length,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 let S=[[0,0,0],[0,0,0],[0,0,0]],T=[0,0,0];for(let i=0;i<m;i++){const x=xs[i],y=ys[i],r=[1,x,x*x];for(let a=0;a<3;a++){T[a]+=r[a]*y;for(let z=0;z<3;z++)S[a][z]+=r[a]*r[z]}}
 const det=M3=>M3[0][0]*(M3[1][1]*M3[2][2]-M3[1][2]*M3[2][1])-M3[0][1]*(M3[1][0]*M3[2][2]-M3[1][2]*M3[2][0])+M3[0][2]*(M3[1][0]*M3[2][1]-M3[1][1]*M3[2][0]),d=det(S);if(!d)continue;
 const col=(c0)=>{const X=S.map((r,i)=>r.map((v,j)=>j===c0?T[i]:v));return det(X)/d},c0=col(0),c1=col(1),c2=col(2),my=avg(ys);let ssr=0,sst=0;for(let i=0;i<m;i++){const f=c0+c1*xs[i]+c2*xs[i]**2;ssr+=(ys[i]-f)**2;sst+=(ys[i]-my)**2}const r2=1-ssr/(sst||1);if(r2<.7)continue;
 const vx=-c1/(2*c2);if(vx<.3||vx>.7)continue;const rim=Math.min(ys[0],ys[m-1]),extreme=c0+c1*vx+c2*vx*vx,bottom=c2>0,depth=bottom?(rim-extreme)/rim:(extreme-rim)/rim;if(depth<.08)continue;
 if(bottom&&ys[m-1]<ys[0]*.9)continue;if(!bottom&&ys[m-1]>ys[0]*1.1)continue;const nm=bottom?'Rounding Bottom':'Rounding Top';if(rb.some(o=>o.nm===nm&&Math.abs(o.e-e)<len/2))continue;rb.push({nm,e});
 const lvl=bottom?Math.max(ys[0],ys[m-1]):Math.min(ys[0],ys[m-1]),curve=[];for(let q=0;q<=24;q++){const x=s+Math.round(len*q/24),xn=(x-s)/len;if(!curve.length||curve[curve.length-1][0]!==x)curve.push([x,c0+c1*xn+c2*xn*xn])}
 const vi=Math.round(s+vx*len),dep=Math.abs(lvl-extreme);
 push(nm,bottom?'bull':'bear',60,e,{pts:[[s,ys[0],'Start',bottom?'h':'l'],[vi,extreme,bottom?'Saucer low':'Dome high',bottom?'l':'h'],[e,ys[m-1],'',bottom?'h':'l']],curve,lines:[[s,lvl,e,lvl,'trig',1],[vi,extreme,e,extreme,'fail',1]],target:bottom?lvl+dep:lvl-dep})}}
/* diamond tops and bottoms */
const dm=[];
for(const len of [40,64]){for(let e=len;e<n;e+=4){const s=e-len,q=len/4,rs=[0,1,2,3].map(k=>{const a=Math.round(s+k*q),z=Math.round(s+(k+1)*q);return Math.max(...H.slice(a,z+1))-Math.min(...Lw.slice(a,z+1))});
 const hiQ=[0,1,2,3].map(k=>Math.max(...H.slice(Math.round(s+k*q),Math.round(s+(k+1)*q)+1))),loQ=[0,1,2,3].map(k=>Math.min(...Lw.slice(Math.round(s+k*q),Math.round(s+(k+1)*q)+1))),widest=Math.max(rs[1],rs[2]);if(!(widest>=1.6*rs[0]&&widest>=1.6*rs[3]&&(hiQ[1]>hiQ[0]||hiQ[2]>hiQ[0])&&(loQ[1]<loQ[0]||loQ[2]<loQ[0])&&hiQ[3]<Math.max(hiQ[1],hiQ[2])&&loQ[3]>Math.min(loQ[1],loQ[2])))continue;const pre=C[Math.max(0,s-20)],dir=C[s]>pre*1.05?1:C[s]<pre*.95?-1:0;if(!dir)continue;
 const nm=dir>0?'Diamond Top':'Diamond Bottom';if(dm.some(o=>o.nm===nm&&Math.abs(o.e-e)<len/2))continue;dm.push({nm,e});const m2=Math.round(s+2*q),hi=Math.max(...H.slice(m2,e+1)),lo=Math.min(...Lw.slice(m2,e+1)),a1=Math.round(s+q),a2=Math.round(s+3*q),ti=maxH(a1,a2),bi2=minL(a1,a2),lm=(H[s]+Lw[s])/2,rm=(H[e]+Lw[e])/2;
 push(nm,dir>0?'bear':'bull',60,e,{pts:[[ti,H[ti],'Widest high','h'],[bi2,Lw[bi2],'Widest low','l']],lines:[[s,lm,ti,H[ti],'edge'],[ti,H[ti],e,rm,'edge'],[s,lm,bi2,Lw[bi2],'edge'],[bi2,Lw[bi2],e,rm,'edge'],dir>0?[m2,lo,e,lo,'trig',1]:[m2,hi,e,hi,'trig',1],dir>0?[m2,hi,e,hi,'fail',1]:[m2,lo,e,lo,'fail',1]],target:null})}}
/* bump and run reversal */
for(const top of [true,false]){const P=top?ph:pl;for(const p of P){if(p<60||p>=n-1)continue;const lead=[],bump=[];for(let i=p-60;i<p-20;i++)lead.push([i,C[i]]);for(let i=p-20;i<=p;i++)bump.push([i,C[i]]);const rl=reg(lead),rb2=reg(bump);
 if(top?!(rl.s>0&&rb2.s>=2*rl.s):!(rl.s<0&&rb2.s<=2*rl.s))continue;const tl=x=>rl.a+rl.s*x;if(top?H[p]<tl(p)*1.2:Lw[p]>tl(p)*.8)continue;
 let bi=-1;for(let i=p+1;i<n&&i<=p+40;i++)if(top?C[i]<tl(i):C[i]>tl(i)){bi=i;break}if(bi<0)continue;const pk=top?H[p]:Lw[p];
 push(top?'Bearish Bump and Run Reversal':'Bump and Run Reversal',top?'bear':'bull',65,bi,{conf:bi,pts:[[p,pk,'Bump peak',top?'h':'l']],lines:[[p-60,tl(p-60),bi,tl(bi),'trig'],[p,pk,bi,pk,'fail',1]],target:null})}}
const res=[];out.sort((x,y)=>x.i-y.i).forEach(o=>{if(!res.some(r=>r.nm===o.nm&&Math.abs(r.i-o.i)<8))res.push(o)});return res.slice(-80)}
const scan=(b,o={})=>{const r=candles(b);return o.formations===false?r:r.concat(formations(b))};
const last=b=>{const n=b.length;return candles(b).filter(e=>e.i===n-1&&e.k!=='gap')};
return{M,candles,formations,scan,last}})();
