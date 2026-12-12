(()=>{const C=window.C,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const tags=s=>s.split(',').map(t=>`<i>${t}</i>`).join(''),B=(t,h,c='')=>`<div class="${c}" data-b="${t}">${h}</div>`,
W=s=>s.split(/( |<br>)/).map((x,i)=>x.trim()&&x!='<br>'?`<span class="w" style="--d:${i*90}ms">${x}</span>`:x).join(''),H=(t,a,b)=>B(t,`<h2>${W(a)}<em>${W(b)}</em></h2>`),tick=t=>B(t,`<p>${[1,2].map(()=>C.ticker.map(x=>x+' <em>◆</em> ').join('')).join('')}</p>`,'tick');
let w=0;const about=C.about.split('*').map((p,i)=>p.split(' ').filter(Boolean).map(x=>`<span class="w ${i%2?'r':''}" style="--d:${w++*45}ms">${x}</span>`).join(' ')).join(' ');
const sec=(id,h)=>`<section id="${id}">${h}</section>`,first=C.name.split(' ');
$('main').innerHTML=
sec('home',B(1.6,'<h1>PORTFOLIO</h1>','big')+B(2.6,'<img src="images/portrait.png" onerror="this.onerror=null;this.src=\'images/portrait.svg\'" alt="Portrait">','man')+
`<div class="who">${B(2,`<small>Hello, I'm</small><h3>${first.join('<br>')}</h3>`,'box')}${B(2.3,`<em>SOFTWARE ENGINEER &amp; AI BUILDER</em><p>${C.intro}</p>`)}${B(3,`<a class="btn" href="mailto:${C.email}">Say hello</a> <a href="#contact">Get in touch</a>`)}</div>`+
`<aside>${B(3.3,`<small>CURRENTLY · ${C.city}</small><h3>Building AI copilots for Indian small businesses</h3><p>Voice-first, Hindi + English, runs smoothly on an 8GB Android phone.</p>`,'card')}<div class="g3">${C.stats.map((s,i)=>B(3.8+i*.2,`<strong data-n="${s[0]}" data-s="${s[1]}">${s[0]+s[1]}</strong><small>${s[2]}</small>`,'card')).join('')}</div></aside>`+tick(4.6))+
sec('about',`<div class="two"><div>${H(8,'Background &amp;','Philosophy')}${B(8.5,'<small>01 / ABOUT</small>'+C.meta.map(m=>`<p class="row"><small>${m[0]}</small>${m[1]}</p>`).join(''))}</div>${B(9,about,'para')}</div><div class="g3">${C.principles.map((p,i)=>B(12.5+i,`<em>0${i+1}</em><h3>${p[0]}</h3><p>${p[1]}</p>`,'card')).join('')}</div>`)+
sec('work',H(16,"THINGS I'VE",'SHIPPED.')+B(17,'<p>Production systems used by real people every day - each one measured, monitored and still running.</p>','side')+C.projects.map((p,i)=>B(19+i*1.3,`<h3>${p[0]}</h3><div><p>${p[1]}</p>${tags(p[2])}</div><div><strong>${p[3]}</strong><small>${p[4]} · ${p[5]}</small> <u>↗</u></div>`,'proj')).join(''))+
sec('exp',`<div class="two"><div>${H(24.5,'FAST HANDS.','REAL RESULTS.')}${B(25.5,'<div class="forty"><strong data-n="40" data-s="">40</strong>%</div><p>Faster checkout after rebuilding a payments flow used by 300k merchants.</p>')}</div><div>${C.jobs.map((j,i)=>B(26+i*.7,`<div><h3>${j[0]}</h3><small>${j[1]}</small></div><strong>${j[2]}</strong>`,'job')).join('')}</div></div>`)+
sec('credo',`<div class="two"><div>${H(31,'LESS TALK.','MORE<br>DEPLOYS.')}${B(33,'<p>Like small teams, short feedback loops and owning a problem end-to-end - from the first sketch to the on-call rota. Give me a messy problem and a staging environment.</p>')}</div>${B(32.5,`<small>RULE #1</small><h2>IF IT ISN'T IN PRODUCTION, IT'S JUST A RUMOUR.</h2><small>${first[0]}'S HOUSE RULE</small>`,'rule')}</div>`)+
sec('stack',H(36.5,'THE','TOOLKIT.')+B(37,"<p>Full-stack by trade, product engineer by temperament. Here's where I spend most of my hours.</p>",'side')+`<div class="g3">${C.stack.map((s,i)=>B(37.5+i*.5,`<em>0${i+1}</em><h3>${s[0]}</h3><p>${s[1]}</p>${tags(s[2])}`,'card')).join('')}</div>`+tick(40.5))+
sec('contact',`<div class="two"><div>${H(42,"LET'S BUILD",'SOMETHING<br>BOLD.')}${B(43,`<p>Open to senior engineering roles, founding-team conversations and the occasional ambitious side project. I usually reply within a day.</p><button id="cp">${C.email}</button> <a class="btn" href="mailto:${C.email}">Say hello</a><p>${C.links.map(l=>`<a class="chip" href="${l[1]}">${l[0]} ↗</a>`).join(' ')}</p>`)}</div>${B(43.5,'<canvas id="ball" width="440" height="440"></canvas><small>THE WHOLE TEAM IS ALREADY HERE</small>','sph')}</div>${B(45.8,`<div class="name">${C.name}</div><footer><small>BENGALURU · IST</small><small>© ${new Date().getFullYear()} · Built by Sahil Jadhav</small><small>BUILT WITH CARE</small></footer>`)}`);
$('nav').innerHTML='<b></b>'+[['home','Home'],['about','About'],['work','Work'],['stack','Stack'],['contact','Contact']].map(a=>`<a href="#${a[0]}">${a[1]}</a>`).join('');
$('#load b').textContent=C.initials;$('#cp').onclick=()=>navigator.clipboard.writeText(C.email);

const items=$$('[data-b]'),mob=innerWidth<700,COL=['#ffd21f','#ff8a1f','#5dff6a','#3fa9ff','#b267ff','#ff3b2f','#ff4fc3'],ROLE=['LAYOUT','COPY','UI','MOTION','BUILD','TYPE'];
const agents=Array.from({length:mob?7:16},(_,i)=>{const e=document.createElement('div');e.className='cur';e.style.color=COL[i%7];e.innerHTML='<s></s><span></span>';$('#fx').append(e);return{e,x:innerWidth/2,y:innerHeight/2,free:0,job:null,i}});
const STOPS=[[0,'home'],[6,'home'],[9,'about'],[13,'about',.45],[17,'work'],[23,'work',.55],[26,'exp'],[31,'credo'],[36.5,'stack'],[42,'contact'],[48,'end']];
const tc=document.createElement('canvas'),tx2=tc.getContext('2d');tc.id='trail';$('#fx').prepend(tc);const size=()=>{tc.width=innerWidth;tc.height=innerHeight};size();addEventListener('resize',size);
const ripple=a=>{const d=document.createElement('div');d.className='rip';d.style.cssText=`left:${a.x}px;top:${a.y}px;color:${a.e.style.color}`;$('#fx').append(d);setTimeout(()=>d.remove(),600)};
let T=0,last,on=false,paused=false,snd=false,ac;
const stopY=s=>s[1]=='end'?root.scrollHeight-innerHeight:$('#'+s[1]).offsetTop+$('#'+s[1]).offsetHeight*(s[2]||0);
function click(){if(!snd)return;ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();g.gain.value=.02;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.02)}
function done(el){if(el.classList.contains('on'))return;el.classList.add('on');el.box?.remove();el.box=null;click();
el.querySelectorAll('[data-n]').forEach(n=>{const v=+n.dataset.n,t0=T,d=String(v).includes('.')?1:0;(function f(){const k=on?Math.min(1,(T-t0)/1.4):1;n.textContent=(v*k).toFixed(d)+n.dataset.s;if(k<1)requestAnimationFrame(f)})()})}
function finish(){on=false;root.classList.remove('intro');items.forEach(done);agents.forEach(a=>a.job=null);$('#load').hidden=true;localStorage.setItem('seen',1)}
function start(){items.forEach(e=>{e.classList.remove('on');e.box?.remove();e.box=null;e.taken=0});agents.forEach(a=>{a.free=0;a.job=null;a.x=innerWidth/2;a.y=innerHeight/2});T=0;paused=false;on=true;root.classList.add('intro');$('#load').hidden=false;scrollTo(0,0)}
function step(dt){T+=dt;$('#load').hidden=T>1.5;
for(const el of items){const b=+el.dataset.b,t=b>6?b-1.2:b;
 if(!el.taken&&T>t-1.3){const a=agents.filter(a=>!a.job).sort((p,q)=>p.free-q.free)[0];if(a){el.taken=1;a.job=el;a.from=T;a.to=Math.max(t,T+.5);a.e.lastChild.textContent=ROLE[a.i%6]+' · sizing'}}
 if(T>t+3)done(el)}
let i=STOPS.findIndex(s=>s[0]>T);if(i>0){const a=STOPS[i-1],b=STOPS[i],k=(T-a[0])/(b[0]-a[0]),y=stopY(a);scrollTo(0,y+(Math.max(y,stopY(b))-y)*(k*.6+k*k*(3-2*k)*.4))}
if(T>=48)finish()}
function draw(a,t){let tx,ty;const el=a.job;
 if(el){const r=el.getBoundingClientRect(),k=(T-a.from)/(a.to-a.from);
  if(k<.45){tx=r.left;ty=r.top}else{if(!el.box){el.box=document.createElement('div');el.box.className='wire';el.box.innerHTML='<b>Frame</b>';$('#fx').append(el.box);a.e.lastChild.textContent=ROLE[a.i%6]+' · building'}
   const g=Math.min(1,(k-.45)/.4),W=r.width*g,h=r.height*g;Object.assign(el.box.style,{left:r.left+'px',top:r.top+'px',width:W+'px',height:h+'px'});el.box.dataset.s=Math.round(W)+' × '+Math.round(h);tx=r.left+W;ty=r.top+h}
  if(k>=1){done(el);ripple(a);a.job=null;a.free=T;const n=agents.find(b=>b!==a&&!b.job);if(n){n.x+=(a.x-n.x)*.6;n.y+=(a.y-n.y)*.6;n.e.lastChild.textContent=ROLE[n.i%6]+' · polishing'}}}
 else{tx=innerWidth*(.5+.44*Math.sin(t*.23+a.i*2.4));ty=innerHeight*(.5+.4*Math.cos(t*.31+a.i*1.7))}
 const px=a.x,py=a.y;a.x+=(tx-a.x)*.14+(ty-a.y)*.03;a.y+=(ty-a.y)*.14-(tx-a.x)*.03;tx2.strokeStyle=a.e.style.color;tx2.lineWidth=2;tx2.beginPath();tx2.moveTo(px,py);tx2.lineTo(a.x,a.y);tx2.stroke();a.e.style.transform=`translate(${a.x}px,${a.y}px)`}
const cv=$('#ball').getContext('2d');
function ball(t){cv.clearRect(0,0,440,440);for(let i=0;i<70;i++){const y=1-i/34.5,r=Math.sqrt(1-y*y),p=i*2.4+t*.35,z=Math.sin(p)*r,s=7+5*z;const X=220+Math.cos(p)*r*200,Y=220+y*200;cv.globalAlpha=.6+.4*z;cv.fillStyle=cv.shadowColor=COL[i%7];cv.shadowBlur=10;cv.beginPath();cv.moveTo(X,Y);cv.lineTo(X+s*2,Y+s*.7);cv.lineTo(X+s*.7,Y+s*2);cv.fill()}}
function loop(ms){const dt=Math.min(.1,(ms-(last??ms))/1000);last=ms;try{if(!paused){if(on)step(dt);tx2.globalCompositeOperation='destination-out';tx2.fillStyle='#0003';tx2.fillRect(0,0,tc.width,tc.height);tx2.globalCompositeOperation='source-over';agents.forEach(a=>draw(a,ms/1000))}ball(ms/1000)}catch(e){console.error(e);finish();return}
 let cur='home';$$('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id=='exp'||s.id=='credo'?'work':s.id});$$('nav a').forEach(a=>a.className=a.hash=='#'+cur?'act':'');$('#pa').textContent=paused?'Resume':'Pause';root.classList.toggle('live',on);requestAnimationFrame(loop)}
$('#re').onclick=start;$('#sk').onclick=()=>{paused=false;finish()};$('#pa').onclick=()=>paused=!paused;$('#cu').onclick=()=>$('#fx').classList.toggle('off');$('#so').onclick=e=>{snd=!snd;e.target.textContent=snd?'Sound on':'Sound off'};
matchMedia('(prefers-reduced-motion:reduce)').matches||localStorage.getItem('seen')?finish():start();requestAnimationFrame(loop)})();
