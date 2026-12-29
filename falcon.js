// شاهين: بطل الموقع. يطير بين الأقسام، يحط على العناصر، ويشغّل جزيرة الموقع معه.
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'),col={b:'#a87445',d:'#5e3d22',w:'#fbf3e4',y:'#f4be3b',e:'#181412',k:'#7d5230',B:'#4c9dff',g:'#dfe7f3',G:'#97a6bd'};
const art={
body:['.......bbbbbb.......','.....bbbbbbbbbb.....','....bbbbbbbbbbbb....','....bbbwwwwwwbbb....','....bbwwwwwEEwyyy...','....bbwwwwwEEwyyyy..','....bbbwwwwddwwydd..','....bbbwwwwddwwy....','....bbbbwwwdwwww....','...bbbbbwwwwwwww....','..bbbbbbwwdwwdwww...','..bbbbbbbwwwwwwww...','..bbbbbbbwdwwdwww...','..bbbbbbbbwwwwwww...','..dbbbbbbbwwdwwdw...','..ddbbbbbbwwwwww....','.dddbbbbbbwwwww.....'],
tail:['.ddd.dddb...........','ddd..dd.............','dd..................'],
legs:['...........y..y.....','...........y..y.....','..........yy.yy.....'],
fold:['..kbbb','.kbbbb','kbbbbk','kbbbkd','kkbkkb','ddkkb.','.dd...'],
wing:['bb............','kbbb..........','kkbbbb........','.kkbbbbbb.....','..dkkbbbbbbb..','...ddkkbbbbbbb','.....dddkkbbbb','........dddkkb'],
file:['ggggggg..','gBBBggggg','ggggggggg','gBBBBBBgg','ggggggggg','gBBBBgggg','ggggggggg'],
mail:['ggggggggggg','gGgggggggGg','ggGgggggGgg','gggGgggGggg','ggggGGGgggg','ggggggggggg','ggggggggggg'],
star:['...y...','...y...','.yyyyy.','yyyyyyy','.yyyyy.','.yy.yy.','y.....y'],
lock:['..GGGG..','.G....G.','.G....G.','yyyyyyyy','yyyeeyyy','yyyeeyyy','yyyyyyyy']};
const make=(a,f=c=>c)=>{const c=document.createElement('canvas');c.width=a[0].length;c.height=a.length;const g=c.getContext('2d');a.forEach((r,y)=>[...r].forEach((k,x)=>{k=f(k);if(k!=='.'){g.fillStyle=col[k];g.fillRect(x,y,1,1)}}));return c};
const sp={};for(const k in art)sp[k]=make(art[k],c=>c==='E'?'e':c);sp.shut=make(art.body,c=>c==='E'?'k':c);sp.far=make(art.wing,c=>c==='b'?'k':c==='k'?'d':c);
// الجزيرة أعلى الصفحة
const isl=$('#isl'),mid=$('#mid'),end=$('#end');let restT;
const say=(m,e='')=>{if(mid.textContent!==m){mid.textContent=m;mid.classList.remove('in');void mid.offsetWidth;mid.classList.add('in')}end.textContent=e};
const toast=(m,e)=>{isl.classList.add('toast');say(m,e);clearTimeout(restT);restT=setTimeout(()=>{isl.classList.remove('toast');status()},2300)};
const menu=o=>{isl.classList.toggle('open',o);$('#ib').setAttribute('aria-expanded',o)};
$('#ib').onclick=()=>menu(!isl.classList.contains('open'));if(matchMedia('(hover:hover)').matches){isl.onmouseenter=()=>menu(true);isl.onmouseleave=()=>menu(false)}
$$('nav a',isl).forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// الصقر
const el=$('#fal'),cv=$('canvas',el),bub=$('#bub'),g=cv.getContext('2d');const W=48,H=46;let S,dpr;
const size=()=>{S=innerWidth<700?2.1:3;dpr=Math.min(3,devicePixelRatio||1);cv.width=W*S*dpr;cv.height=H*S*dpr;cv.style.width=W*S+'px';cv.style.height=H*S+'px'};size();addEventListener('resize',size);
let asked=false,x=innerWidth/2,y=40,face=-1,fly=null,at=null,prop='',sec='',step=0,stepAt=0,squash=0,hop=0,blink=0,nextBlink=2,spin=0,last=performance.now(),mouse={x:0,y:0},moved=last,still=false,bubT,shown=new Set(),act=null;
addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY};moved=performance.now()},{passive:true});for(const t of['scroll','keydown','pointerdown'])addEventListener(t,()=>moved=performance.now(),{passive:true});
const talk=t=>{if(asked)return;bub.textContent=t;bub.classList.add('on');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('on'),3000)};
const P=(e,fx,fy=0,o={})=>e&&{e,fx,fy,...o},pos=p=>{const r=p.e.getBoundingClientRect();return[r.left+r.width*p.fx+(p.dx||0),r.top+r.height*p.fy+(p.dy||0)]};
const near=a=>{let b=a[0],d=1e9;for(const e of a){const r=e.getBoundingClientRect(),v=Math.abs(r.top+r.height/2-innerHeight*.52);if(v<d){d=v;b=e}}return b};
const mark=(l,e,c='on')=>l.forEach(i=>i.classList.toggle(c,i===e));
const steps=$$('ol.st>li'),arts=$$('.show article'),figs=$$('.six figure'),rows=$$('.keys div'),hits=$$('.hit'),qs=$$('#help details');let hov=null,used=false,gift=null,took=false;addEventListener('addon',e=>{if(e.detail.on){gift=e.detail.b;took=false}else gift=null;toast((e.detail.on?'انضافت: ':'انشالت: ')+e.detail.n,'')});
arts.forEach(a=>{a.onpointerenter=()=>hov=a;a.onpointerleave=()=>hov=null});qs.forEach(d=>d.addEventListener('toggle',()=>{if(d.open){act=d;stepAt=0}}));
$('#scr').addEventListener('click',e=>{if(e.isTrusted)used=true});
const names=[['x-notch','notch'],['x-wave','wave'],['x-tilt','tilt'],['x-square','square'],['r-glass','pill'],['r-line','line']];
// كل قسم: وين يحط، وكم يجلس، ووش يسوي إذا وصل
const acts={
top:{say:()=>['شاهين','حيّاك'],hi:'أنا شاهين، انزل وأوريك',wait:3600,at:()=>P($('.mon'),.5,0),land(){if(!used&&step){hop=1;setTimeout(()=>{if(!used&&sec==='top')$('#scr').click()},180)}}},
install:{say:()=>{const i=steps.indexOf(near(steps));return['التثبيت',`خطوة ${i+1} من 4`]},wait:2300,at(){const i=steps.indexOf(near(steps));if(i===0)return P($('.file'),.86,0,{prop:'file'});if(i===1){const h=hits[step%2];return P(h,0,1,{dx:-34,dy:6})}if(i===2)return P($('.r',steps[2]),.46,.9);return P($('.r',steps[3]),.5,.33)},land(){const i=steps.indexOf(near(steps));mark(hits,i===1?hits[step%2]:null,'now');if(i===0)talk('هذا الملف، خذه');if(i===1)talk(step%2?'وبعدها هذا الزر':'اضغط هنا أول');if(i===2){hop=1;if(!shown.has('i2')){shown.add('i2');talk('اضغط تثبيت، وانتهينا')}}if(i===3&&!shown.has('i3')){shown.add('i3');talk('وهنا مكاني على شاشتك')}}},
features:{say:()=>{const a=hov||near(arts);return[$('h3',a).textContent,`${arts.indexOf(a)+1}/${arts.length}`]},wait:1e9,at:()=>P($('.pic',hov||near(arts)),.1,0),land(){mark(arts,hov||near(arts))},leave(){mark(arts,null)}},
library:{say:()=>['إضافاتي',document.querySelectorAll('#bar span').length+' صفحات'],hi:'اختر أي صفحة وأجيبها لك',wait:1e9,at(){if(gift&&!took)return P(gift,.12,0);const l=$$('#bar span');return P(l[l.length-1],.5,0,{prop:gift?'star':''})},land(){if(gift&&!took){took=true;at=null}else if(gift){gift=null;prop='';hop=1}}},
shapes:{say:()=>['أغيّر شكلي',$('b',figs[step%6]).textContent],hi:'كل شكل أجربه تشوفه فوق',wait:1700,at:()=>P($('img',figs[step%6]),.86,0),land(){const f=figs[step%6];mark(figs,f);isl.dataset.shape=names[step%6][1]},leave(){mark(figs,null);isl.dataset.shape=''}},
phone:{say:()=>['ربط الجوال',''],wait:2600,at:()=>P($$('#phone h3')[step%2],innerWidth<821?.12:.3,0,{prop:'mail'}),land(){toast('رسالة جديدة، «وصلت البيت»',step%2?'أندرويد':'آيفون')}},
keys:{say:()=>[$('dt',rows[step%rows.length]).textContent,$('kbd',rows[step%rows.length]).textContent],wait:1500,at:()=>P($('kbd',rows[step%rows.length]),.5,0),land(){hop=.5;mark(rows,rows[step%rows.length])},leave(){mark(rows,null)}},
privacy:{say:()=>['بياناتك على جهازك','مقفول'],hi:'هذا كل اللي يطلع، والباقي عندك',wait:1e9,at:()=>P($('#privacy table'),.08,0,{prop:'lock'})},
help:{say:()=>['حل المشاكل','اسأل'],hi:'علّقت؟ افتح السؤال وأجيك',wait:1e9,at:()=>P(act&&act.open?act:qs[0],.08,0)}};
const ids=Object.keys(acts),secs=ids.map(i=>document.getElementById(i));
function status(){if(isl.classList.contains('toast')||!acts[sec])return;const[m,e]=acts[sec].say();say(m,e)}
const seen=()=>{let r=ids[0];secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.52)r=ids[i]});return r};
const go=(t,now)=>{const[tx,ty]=pos(t),d=Math.hypot(tx-x,ty-y);at=t;if(still||d<10){fly=null;x=tx;y=ty;prop=t.prop||'';acts[sec].land?.();stepAt=now;return}prop=t.prop||'';fly={x,y,t:0,d:Math.min(1.25,Math.max(.42,d/820)),lift:Math.min(130,24+d*.2)};if(!asked)bub.classList.remove('on')};
function draw(now,v,t){const d=S*dpr;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;const f=!!fly,up=Math.max(0,Math.sin(hop*Math.PI))*7;
g.setTransform(d*face,0,0,d,24*d,44*d);g.translate(0,-up);if(f){const a=.18+Math.min(.42,v/1900);g.translate(0,-10);g.rotate(a+spin);g.translate(0,10)}else g.scale(1+squash*.16,1-squash*.2);g.translate(-12,-20);
const flap=f?Math.sin(now/1000*(v>650?17:23)):0,open=f||hop>.05,wing=(i,ox,oy,s)=>{g.save();g.translate(ox,oy);g.scale(1.25,s);g.drawImage(sp[i],-13,-7);g.restore()};
if(open)wing('far',11,10,(f?flap:.8)*.9);g.drawImage(sp.tail,0,17);if(!f)g.drawImage(sp.legs,0,17);const zz=now-moved>16000&&!f;g.drawImage(blink>0||zz?sp.shut:sp.body,0,zz?1:0);if(open)wing('wing',9,11,f?flap:.8);else g.drawImage(sp.fold,2,9+(zz?1:0));
if(sp[prop]){const q=sp[prop];if(f)g.drawImage(q,8,19);else{g.save();g.translate(21,20);if(face<0){g.scale(-1,1);g.translate(-q.width,0)}g.drawImage(q,0,-q.height);g.restore()}}
if(zz){g.setTransform(d,0,0,d,0,0);g.fillStyle='#74b3ff';g.font='bold 7px sans-serif';const k=now/1400%1;g.globalAlpha=1-k;g.fillText('z',24+face*13,20-k*10);g.globalAlpha=1}}
function tick(now){const dt=Math.min(.2,(now-last)/1000);last=now;const s=seen();
if(s!==sec){acts[sec]?.leave?.();mark(hits,null,'now');sec=s;step=0;act=null;stepAt=0;isl.classList.remove('toast');at=null;if(acts[s].hi&&!shown.has(s)&&!(s==='top'&&innerWidth<700)){shown.add(s);setTimeout(()=>{if(sec===s)talk(acts[s].hi)},still?0:1100)}}
const A=acts[sec];if(!fly&&at&&!still&&now-stepAt>A.wait){step++;at=null}
const want=A.at();if(want&&(!at||at.e!==want.e))go(want,now);status();
let v=0;if(at){let[tx,ty]=pos(at);const hi=innerWidth<700?104:128;ty=Math.min(innerHeight-8,Math.max(hi,ty));tx=Math.min(innerWidth-34,Math.max(34,tx));
if(fly){fly.t=Math.min(1,fly.t+dt/fly.d);const p=fly.t,e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,nx=fly.x+(tx-fly.x)*e,ny=fly.y+(ty-fly.y)*e-Math.sin(Math.PI*p)*fly.lift;v=Math.hypot(nx-x,ny-y)/Math.max(dt,.001);if(Math.abs(nx-x)>.6)face=nx>x?1:-1;x=nx;y=ny;if(p===1){fly=null;squash=1;stepAt=now;face=mouse.x?mouse.x>x?1:-1:-1;A.land?.()}}
else{x=tx;y=ty;if(mouse.x&&Math.abs(mouse.x-x)>40)face=mouse.x>x?1:-1}}
squash*=Math.pow(.002,dt);hop=Math.max(0,hop-dt*2.4);spin=spin>.02?spin-dt*9:0;nextBlink-=dt;if(nextBlink<0){blink=.13;nextBlink=2+Math.random()*4}blink-=dt;
el.style.transform=`translate(${x-24*S}px,${y-44*S}px)`;const bw=bub.offsetWidth/2+10,m=innerWidth<700,by=y-(m?52:72),bh=bub.offsetHeight,side=by-bh<58;const bx=side?(x-bw*2-(m?20:34)>0?x-bw-(m?20:34):x+bw+(m?20:34)):x;bub.style.transform=`translate(${Math.min(innerWidth-bw,Math.max(bw,bx))}px,${side?y-(m?18:26)+bh/2:by}px) translate(-50%,-100%)`;draw(now,v);requestAnimationFrame(tick)}
el.onclick=()=>{hop=1;if(asked){asked=false;pick(false);talk('يلا، انزل معي');return}asked=false;moved=performance.now();talk(['أفتح لك بتمريرة ماوس','جرّب Ctrl + Alt + L بعد التثبيت','تقدر تبدّلني بقطة أو جمل','ما آخذ من شاشتك إلا شريط صغير'][Math.floor(Math.random()*4)])};
const mv=$('#mv'),setStill=v=>{still=v;mv.textContent=v?'شغّل الحركة':'أوقف الحركة';mv.setAttribute('aria-pressed',v);document.documentElement.classList.toggle('still',v);if(!v)at=null},pick=v=>{setStill(v);try{localStorage.setItem('lamha-still',v?1:0)}catch{}};mv.onclick=()=>pick(!still);let sv=null;try{sv=localStorage.getItem('lamha-still')}catch{}setStill(sv===null?calm.matches:sv==='1');if(still&&sv===null){asked=true;bub.textContent='حركتي موقوفة من إعدادات جهازك. اضغط عليّ وأطير';bub.classList.add('on')}
document.documentElement.classList.add('js');requestAnimationFrame(tick);
}
