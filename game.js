{
const $=i=>document.getElementById(i),B=document.body,Q=new URLSearchParams(location.search),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOME='https://convobrains.github.io/zinda-ya-dead/';
let en=Q.get('lang')==='en',snd=true,pk='edu',i=0,res=[],timers=[],mood='idle',busy=false,left=3,heard=false,deck=[],plays=0;
const inr=n=>{const f=(x,u)=>'₹'+(x>=100?Math.round(x):Math.round(x*10)/10).toLocaleString('en-IN')+u;return n>=1e7?f(n/1e7,' crore'):n>=1e5?f(n/1e5,' lakh'):'₹'+Math.round(n).toLocaleString('en-IN')};

/* Anonymous counts only: random id per page load, no cookies, off for Do Not Track and local use. */
const sid='zyd_'+Math.random().toString(36).slice(2);
const utm={};['utm_source','utm_medium','utm_campaign','utm_content'].forEach(k=>{const v=Q.get(k);if(v)utm[k]=v.slice(0,60)});
const track=(event,p={})=>{if(location.hostname!=='convobrains.github.io'&&!location.hostname.endsWith('convobrains.com'))return;if(navigator.doNotTrack==='1')return;
 fetch('https://us.i.posthog.com/capture/',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({api_key:'phc_CadRXbdVrQD9LTNZYPEg6gnFDZdN7PLzqMK3bphS3xhg',event,distinct_id:sid,properties:{...utm,...p,site:'zinda-ya-dead',$process_person_profile:false}})}).catch(()=>{})};

/* sound */
let ac;const tone=(f,t,d,type='sine',g=.14)=>{if(!snd||!ac)return;const o=ac.createOscillator(),v=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(g,s);v.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(v).connect(ac.destination);o.start(s);o.stop(s+d)};
const wake=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()};
const sfx={line:()=>tone(520,0,.05,'triangle',.06),stamp:()=>{tone(90,0,.18,'square',.2);tone(55,.02,.25,'sine',.3)},alive:()=>[0,.22,.44,.66].forEach(t=>tone(980,t,.1)),dead:()=>tone(440,0,1.5,'sine',.1),drawer:()=>{tone(140,0,.25,'sawtooth',.05);tone(80,.2,.12,'square',.1)}};

/* heart monitor */
const cv=$('ecg'),cx=cv.getContext('2d');let ph=0,last=0;
const wave=(x,m)=>{if(m==='dead')return 0;const p=((x%1)+1)%1,b=(c,w,h)=>h*Math.exp(-(((p-c)/w)**2));return b(.3,.03,.14)-b(.4,.011,.2)+b(.43,.013,1)-b(.465,.013,.34)+b(.6,.045,.2)};
const draw=t=>{const w=cv.clientWidth,h=70,r=devicePixelRatio||1;if(cv.width!==Math.round(w*r)){cv.width=w*r;cv.height=h*r}
 cx.setTransform(r,0,0,r,0,0);cx.clearRect(0,0,w,h);const sp=mood==='alive'?1.9:mood==='idle'?.75:.75;ph+=Math.min(.05,(t-last)/1000||0)*sp;last=t;
 cx.beginPath();const per=mood==='alive'?150:260;for(let x=0;x<=w;x+=2){const y=46-wave(x/per+ph,mood)*(mood==='alive'?36:25);x?cx.lineTo(x,y):cx.moveTo(x,y)}
 cx.strokeStyle=mood==='dead'?'#ff6a57':mood==='alive'?'#7dffb2':'#cfe6e0';cx.lineWidth=3;cx.lineJoin='round';cx.stroke();
 if(!still&&B.dataset.s!=='end')requestAnimationFrame(draw)};
const setMood=m=>{mood=m;if(still)draw(0);$('scene').classList.toggle('alive',m==='alive')};

const show=s=>{B.dataset.s=s;scrollTo(0,0);if(s!=='end')requestAnimationFrame(draw)};
const later=(f,ms)=>timers.push(setTimeout(f,still?0:ms));
const setTag=(n,w,v,st,z)=>{$('tn').textContent=n;$('tw').textContent=w;$('tv').textContent=v;const e=$('tc');e.textContent=st;e.className=z?'z':st==='Hot'?'h':''};
const lineEl=l=>{const p=document.createElement('p'),s=document.createElement('span');p.className=l[0];s.textContent=l[0]==='r'?'Your rep':deck[i].n;p.append(s,en?l[2]:l[1]);return p};

function lead(){timers.forEach(clearTimeout);timers=[];busy=false;const c=deck[i];setMood('idle');
 $('slots').innerHTML=deck.map((_,k)=>`<li class="${k===i?'now':res[k]===undefined?'':res[k]?'ok':'no'}"></li>`).join('');
 $('cnt').textContent=`Lead ${i+1} of 8`;$('crm').textContent=c.crm;setTag(c.n,c.w,inr(c.v),c.hot?'Hot':'Lost');
 $('call').textContent='';$('ver').className='ver';$('ask').hidden=false;const bs=[...$('ask').children];bs.forEach(b=>b.disabled=true);
 heard=false;const n=c.l.findIndex(l=>l[0]==='c')+1,L=$('lis');L.hidden=false;L.disabled=true;L.textContent=left?`Open the full call (${left} left)`:'No calls left to open. Trust your gut.';
 c.l.slice(0,n).forEach((l,k)=>later(()=>{$('call').append(lineEl(l));sfx.line();if(k===n-1){bs.forEach(b=>b.disabled=false);L.disabled=!left}},250+k*750));}
const rest=gap=>deck[i].l.slice($('call').children.length).forEach((l,k)=>gap?later(()=>{$('call').append(lineEl(l));sfx.line()},k*gap):$('call').append(lineEl(l)));
$('lis').onclick=()=>{if(busy||heard||!left)return;left--;heard=true;$('lis').disabled=true;$('lis').textContent=i<7?`${left} left to open, ${7-i} more ${7-i===1?'lead':'leads'}`:'Last lead. Make it count.';rest(700);track('zyd_listen',{pack:pk,n:i+1})};
function answer(a){if(busy)return;busy=true;const c=deck[i],ok=a===c.z;res[i]=ok;sfx.stamp();timers.forEach(clearTimeout);timers=[];rest(0);$('lis').hidden=true;
 $('ask').hidden=true;setTag(c.n,c.w,inr(c.v),c.z?'Zinda':'Dead',c.z);$('tc').classList.add('slam');setMood(c.z?'alive':'dead');later(c.z?sfx.alive:sfx.dead,200);
 $('slots').children[i].className=ok?'ok':'no';
 $('vh').textContent=ok?(c.z?'Zinda hai!':'Dead. Good call.'):(c.z?`You buried ${inr(c.v)} alive`:'You called a ghost');
 $('vy').textContent=c.y;$('vd').textContent=c.d;$('next').textContent=i<7?'Next lead':'See the damage';$('ver').className='ver on '+(ok?'ok':'no');
 $('next').focus({preventScroll:true});$('next').scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'});
 track('zyd_answer',{pack:pk,lead:c.n,correct:ok,heard,n:i+1})}
function start(p){pk=p;i=0;res=[];left=3;plays++;deck=[...CASES[p].items];for(let k=7;k;k--){const j=Math.floor(Math.random()*(k+1));[deck[k],deck[j]]=[deck[j],deck[k]]}wake();sfx.drawer();show('play');lead();track('zyd_start',{pack:p})}

const RANK=[[8,'Sanjeevani','You could revive a wrong number.'],[6,'Lead Doctor','Steady hands. A few funerals too many.'],[4,'Compounder','Knows the clinic. Should not operate alone.'],[0,'Yamraj, Sales Division','No lead leaves your desk alive.']];
let R;const BEAT=/^[0-8]$/.test(Q.get('beat')||'')?+Q.get('beat'):null,ghosts=n=>`${n} ${n>1?'ghosts':'ghost'}`;
const miss=()=>{const m=$('missed');m.textContent='';R.bur.forEach(c=>{const d=document.createElement('div'),b=document.createElement('b'),l=c.l.filter(x=>x[0]==='c').pop();b.textContent=`${c.n} said: “${en?l[2]:l[1]}”`;d.append(b,c.d);m.append(d)})};
function finish(){const it=deck,score=res.filter(Boolean).length,bur=it.filter((c,k)=>c.z&&!res[k]),gh=it.filter((c,k)=>!c.z&&!res[k]).length,rank=RANK.find(r=>score>=r[0]);
 R={score,rank,lost:bur.reduce((s,c)=>s+c.v,0),saved:it.filter((c,k)=>c.z&&res[k]).reduce((s,c)=>s+c.v,0),bn:bur.length,gh};
 $('rh').textContent=rank[1];const vs=plays===1&&BEAT!==null&&(!CASES[Q.get('pack')]||Q.get('pack')===pk);
 $('rp').textContent=`${score} out of 8. ${rank[2]}`+(vs?(score>BEAT?` You beat the ${BEAT} you were sent.`:score===BEAT?' Same as the friend who sent you.':` Your friend got ${BEAT}. Awkward.`):'');
 $('rb').textContent=R.lost?inr(R.lost):gh?ghosts(gh):inr(R.saved);$('rb').style.color=R.lost||gh?'':'var(--green)';
 $('rbs').textContent=R.lost?`buried alive across ${bur.length} ${bur.length>1?'leads':'lead'}.`:gh?'still on your call list. They will never buy, and your team will keep dialling.':'saved. Every lead judged right.';
 if(gh&&R.lost)$('rbs').textContent+=` You also chased ${ghosts(gh)}.`;
 R.bur=bur;const F=$('find');F.hidden=!bur.length;if(bur.length)F.textContent=`Find leads like ${bur[0].n} in your CRM`;miss();
 $('msg').textContent='';links();show('end');(document.fonts?document.fonts.ready:Promise.resolve()).then(cert);$('rh').focus({preventScroll:true});track('zyd_finish',{pack:pk,score,buried:bur.length})}

/* certificate */
function cert(){const c=$('cv'),x=c.getContext('2d'),T=(s,y,f,col='#10201f')=>{x.font=f;x.fillStyle=col;let z=+f.match(/(\d+)px/)[1];while(x.measureText(s).width>900&&z>20){z-=4;x.font=f.replace(/\d+px/,z+'px')}x.fillText(s,540,y)};
 x.fillStyle='#f2d28c';x.fillRect(0,0,1080,1350);x.strokeStyle='#10201f';x.lineWidth=6;x.strokeRect(40,40,1000,1270);x.lineWidth=2;x.strokeRect(56,56,968,1238);x.textAlign='center';
 const t='Teko,Impact,sans-serif',m='Mukta,sans-serif';
 T(R.lost?'Lead Death Certificate':R.gh?'Ghost Calling Licence':'Lead Birth Certificate',180,'700 104px '+t);T('This certifies that the bearer is officially',250,'400 36px '+m);
 T(R.rank[1],400,'700 150px '+t,'#c4271a');T(`${R.score} out of 8 leads judged correctly`,466,'600 40px '+m);
 const w=104,g=12,x0=(1080-8*w-7*g)/2;res.forEach((ok,k)=>{x.fillStyle=ok?'#0d6b45':'#c4271a';x.fillRect(x0+k*(w+g),520,w,w);x.strokeStyle='#fff';x.lineWidth=9;x.beginPath();const a=x0+k*(w+g);if(ok){x.moveTo(a+26,574);x.lineTo(a+46,596);x.lineTo(a+80,548)}else{x.moveTo(a+32,552);x.lineTo(a+72,592);x.moveTo(a+72,552);x.lineTo(a+32,592)}x.stroke()});
 T(R.lost?'Buried alive':R.gh?'Still on your call list':'Brought back to life',730,'600 44px '+m);T(R.lost?inr(R.lost):R.gh?ghosts(R.gh):inr(R.saved),900,'700 200px '+t);
 T(R.lost?(left===3?'Cause of death: nobody opened the call':'Cause of death: a strong gut feeling'):R.gh?'Valid until somebody opens the call':'Cause of survival: somebody was paying attention',968,'600 38px '+m);
 x.strokeStyle='#10201f';x.lineWidth=6;x.beginPath();x.moveTo(90,1070);x.lineTo(380,1070);if(!R.lost||R.score>3){x.lineTo(410,1050);x.lineTo(430,1090);x.lineTo(470,1000);x.lineTo(500,1120);x.lineTo(525,1070)}x.lineTo(990,1070);x.stroke();
 T('Zinda ya Dead?',1190,'700 92px '+t);T('convobrains.github.io/zinda-ya-dead',1248,'600 34px '+m)}
const link=()=>`${HOME}?pack=${pk}&beat=${R.score}&utm_source=share&utm_medium=challenge&utm_campaign=zinda_ya_dead`;
const text=()=>`Zinda ya Dead? ${R.score}/8\n${res.map(r=>r?'🟩':'🟥').join('')}\n8 leads, and you can open only 3 of the calls. Beat me:\n${link()}`;
const blob=()=>new Promise(r=>$('cv').toBlob(r,'image/png'));
$('share').onclick=async()=>{track('zyd_share',{pack:pk,score:R.score});const t=text();
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{const f=new File([await blob()],'zinda-ya-dead.png',{type:'image/png'});await navigator.share(navigator.canShare&&navigator.canShare({files:[f]})?{text:t,files:[f]}:{text:t});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t);$('msg').textContent='Copied. Paste it in your team group.'}catch{$('msg').textContent=t}};
$('save').onclick=async()=>{const u=URL.createObjectURL(await blob()),a=document.createElement('a');a.href=u;a.download='zinda-ya-dead.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),5e3);track('zyd_save')};
$('again').onclick=()=>{show('home');setMood('idle');setTag('Your lead','Last seen in your CRM','','Lost')};

/* calculator */
const nice=(v,lo,hi)=>{const n=lo*(hi/lo)**(v/100),p=10**Math.floor(Math.log10(n));return Math.round(n/p*2)/2*p};
const calc=()=>{const a=nice(+$('a').value,50,5000),b=nice(+$('b').value,5000,5e6),c=+$('c').value;$('ao').textContent=a.toLocaleString('en-IN');$('bo').textContent=inr(b);$('co').textContent=c;$('so').textContent=inr(a*c/100*b)};
let ct;['a','b','c'].forEach(k=>$(k).oninput=()=>{calc();clearTimeout(ct);ct=setTimeout(()=>track('zyd_calc'),1500)});

/* links carry the source through to the main site */
function links(){for(const id of ['book','how','find']){const a=$(id),u=new URL(a.href);u.search='';u.searchParams.set('utm_source',utm.utm_source||'zinda_ya_dead');u.searchParams.set('utm_medium','game');u.searchParams.set('utm_campaign','zinda_ya_dead');u.searchParams.set('utm_content',R?`${pk}_${R.score}`:'no_play');a.href=u}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-cta]');if(a)track('zyd_cta',{cta:a.dataset.cta,score:R?R.score:null})});

$('packs').innerHTML=Object.entries(CASES).map(([k,p])=>`<button data-p="${k}">${p.label}</button>`).join('');
$('packs').onclick=e=>{const p=e.target.dataset.p;if(p)start(p)};
$('ask').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)answer(+b.dataset.a)};
$('next').onclick=()=>{if(++i<8){sfx.drawer();lead();$('stage').scrollIntoView({block:'start'})}else finish()};
const setLang=()=>{$('lang').textContent=en?'Hinglish':'English';$('lang').setAttribute('aria-pressed',en);if(B.dataset.s==='play'){const c=deck[i];[...$('call').children].forEach((p,k)=>p.lastChild.textContent=en?c.l[k][2]:c.l[k][1])}if(B.dataset.s==='end')miss()};
$('lang').onclick=()=>{en=!en;setLang()};$('snd').onclick=()=>{snd=!snd;$('snd').textContent=snd?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',snd)};
addEventListener('keydown',e=>{if(B.dataset.s!=='play'||$('ask').hidden||$('ask').children[0].disabled)return;if(e.key==='ArrowLeft')answer(0);if(e.key==='ArrowRight')answer(1)});
if(BEAT!==null)$('intro').textContent=(BEAT>3?`Someone sent you this after scoring ${BEAT} out of 8. See if you can beat it.`:`Someone scored ${BEAT} out of 8 and still sent you this. Show them how it is done.`)+' Some of these CRM labels are wrong, and you can open only 3 calls.';
const pp=Q.get('pack');if(CASES[pp]){const b=document.querySelector(`[data-p="${pp}"]`);b.style.background='var(--green)';$('packs').prepend(b)}
setLang();calc();links();requestAnimationFrame(draw);track('zyd_view',{beat:BEAT,pack:pp||null});
}
