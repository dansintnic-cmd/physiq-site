{
const $=s=>document.querySelector(s),main=$('#main'),frame=$('#frame'),RES='physiq-results-v1',CARDS='physiq-sets-trial-v1',EXAMS='physiq-exam-practice-v1',EXSUM='physiq-exam-summary-v1',LOCAL='pp-local-',SES='pp-session';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
/* free: opens without paying. hide: only reached from a job or a link inside a tool. */
const TOOLS=[
 ['flashcard-sets','Flashcard sets','Lettered sets with a plan up to your exams.',1,'Atomic Structure free'],
 ['weak-spot-check','Quick check','Ten questions that find where to start.',1],
 ['equation-drill','Equation drill','New numbers every time, marked at once.',1],
 ['half-life-lesson','Half-life lesson','A short lesson with practice.',1],
 ['class-helper','Class helper','Notes and questions on what you did in class.',1],
 ['exam-practice','Exam practice','Exam-style questions with mark schemes, picked for your grades.',1,'A few questions free'],
 ['mastery-tracker','Mastery tracker','Every spec point, and what to do next.',0,'',1],
 ['countdown-planner','Exam planner','Week by week up to your papers.',0],
 ['graph-gym','Graph gym','Scales, best-fit lines and gradients.',0],
 ['spot-the-mistake','Spot the mistake','Find the slip in somebody else\u2019s answer.',0],
 ['practicals-hub','Practicals','The required practicals, step by step.',0],
 ['paper-1-diagnostic','Paper 1 check','30 questions on common mix-ups.',0],
 ['paper-2-diagnostic','Paper 2 check','30 questions on common mix-ups.',0]].map(([f,name,text,free,tag,score,hide])=>({f,name,text,free,tag,score,hide}));
const JOB={drill:'equation-drill',graph:'graph-gym',spot:'spot-the-mistake',cards:'flashcard-sets',prac:'practicals-hub',here:'mastery-tracker',exam:'exam-practice'};
const PLANS={month:['£7.99','a month','Renews every month until you cancel.',31],year:['£49.99','a year','Renews once a year. We write to you first.',365]};
let FAMS=[],F=null,ST=null,role='',view='',tmp={},timer=0,busy=null,V={},H={},sent=new Set(),state='';

/* ---------- plan ---------- */
const plan$=f=>f.plan==='trial'?'Free trial':f.plan==='month'?(f.offer==='early'?'Full plan, £5 a month for three months, then £7.99':'Full plan, £7.99 a month'):f.offer==='school'?'Full plan, £39.99 a year with your school’s code':'Full plan, £49.99 a year';
const live=f=>f.plan!=='free'&&f.until>Date.now(),full=()=>!!F&&live(F);
const date=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),clock=()=>new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});

/* ---------- saving ----------
   Every tool writes to this browser. While a tool is open the portal copies what is new to the account.
   Answers are only ever added, so two devices can't undo each other. Each tool's own place (flashcard boxes, planner dates) carries a version
   number, so a device that has been away can't put an old copy over a newer one. */
const keys=()=>Object.keys(localStorage).filter(k=>k.startsWith('physiq-')&&k!==RES);
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(36)+(a>>>0).toString(36)};
function withIds(list){const n={};return list.map(e=>{const k=hash([e.t,e.src,e.sp,e.kind,e.lvl,e.end,+(+e.got).toFixed(6),+(+e.max).toFixed(6),e.help,e.set||''].join('|'));n[k]=(n[k]||0)+1;return[k+'-'+n[k],e]})}
const localLog=()=>{const a=get(RES);return Array.isArray(a)?a.filter(e=>e&&typeof e.t==='number'):[]};
const clearLocal=()=>{for(const k of[...keys(),RES])localStorage.removeItem(k)};
const skips=e=>!['done','timeout'].includes(e.end);
const say=t=>{state=t;$('#state').textContent=t};

async function pull(){
 const [bs,ps]=await Promise.all([STORE.results(ST.id),STORE.progress(ST.id)]),have=new Map(withIds(bs.flatMap(b=>b.items)));
 const mine=withIds(localLog()),gone=new Set(get('pp-gone')||[]);sent=new Set(have.keys());for(const[k,e]of mine)have.set(k,e);for(const k of gone)have.delete(k);
 put(RES,[...have.values()].sort((a,b)=>a.t-b.t).slice(-5000));
 const base=get('pp-base')||{};V={};H={};
 for(const p of ps){const here=localStorage.getItem(p.key),b=base[p.key]||{};V[p.key]=p.version;
  if(MERGE[p.key]&&here!==null&&b.v&&b.v!==p.version&&hash(here)!==b.h){localStorage.setItem(p.key,MERGE[p.key](p.body,here));H[p.key]=hash(p.body)}
  else if(here===null||b.v!==p.version||hash(here)===b.h){localStorage.setItem(p.key,p.body);H[p.key]=hash(p.body)}else H[p.key]=b.h}
 put('pp-base',Object.fromEntries(Object.keys(V).map(k=>[k,{v:V[k],h:H[k]}])))}

/* Exam practice on two devices at once: keep every marked set from both. The set in progress is the account's copy. The tool works its summary out again the next time it saves. */
function mergeExams(theirs,mine){try{const a=JSON.parse(theirs),b=JSON.parse(mine);if(!b||b.v!==1||!Array.isArray(b.hist))return theirs;if(!a||a.v!==1||!Array.isArray(a.hist))return mine;const have=new Set(a.hist.map(h=>h.t));a.hist=[...a.hist,...b.hist.filter(h=>!have.has(h.t))].sort((x,y)=>x.t-y.t);a.n=Math.max(a.n||0,b.n||0);return JSON.stringify(a)}catch(e){return theirs}}
const MERGE={[CARDS]:(a,b)=>mergeCards(a,b),[EXAMS]:mergeExams};

/* Flashcards changed on two devices at once: start from the account's copy and add what only this one has, so a card somebody wrote is never lost. */
function mergeCards(theirs,mine){try{const a=JSON.parse(theirs),b=JSON.parse(mine);if(!a||!b||a.v!==1||b.v!==1||!b.ready)return theirs;if(!a.ready)return mine;
 const moved={};for(const set in b.extra||{})for(const x of b.extra[set]){const l=(a.extra=a.extra||{})[set]=a.extra[set]||[],at=l.find(y=>y.n===x.n);if(!at)l.push(x);else if(at.q!==x.q||at.a!==x.a){const n=[1,2,3].find(n=>!l.some(y=>y.n===n));moved[set+'-Y'+x.n]=1;if(n&&!l.some(y=>y.q===x.q&&y.a===x.a))l.push({...x,n})}l.sort((x,y)=>x.n-y.n)}
 a.own=a.own||{};for(const id in b.own||{})if(!a.own[id]||b.own[id].day>a.own[id].day)a.own[id]=b.own[id];
 a.cards=a.cards||{};a.pack=a.pack||{};a.sets=a.sets||{};
 for(const id in b.cards||{}){const x=a.cards[id],y=b.cards[id];if(!moved[id]&&(!x||y.n>x.n||(y.n===x.n&&y.last>x.last))){a.cards[id]=y;if((b.pack||{})[id])a.pack[id]=b.pack[id];else delete a.pack[id]}}
 for(const id in b.sets||{}){const x=a.sets[id];if(!x||b.sets[id].looks>x.looks)a.sets[id]=b.sets[id]}
 for(const d in b.days||{}){a.days=a.days||{};if(!a.days[d]||b.days[d].cards>a.days[d].cards)a.days[d]=b.days[d]}
 return JSON.stringify(a)}catch(e){return theirs}}

async function push(){
 if(!ST||!full()||role!=='student')return true;if(busy)return busy.then(push);
 let again=false;
 busy=(async()=>{await null;try{
  let log=localLog();if(!ST.avoid&&log.some(skips)){log=log.filter(e=>!skips(e));put(RES,log)}
  const ids=withIds(log),now=new Set(ids.map(x=>x[0])),fresh=ids.filter(([k])=>!sent.has(k)).map(x=>x[1]);
  for(const k in V)if(localStorage.getItem(k)===null)localStorage.setItem(k,'null'); /* started again inside a tool */
  const changed=keys().filter(k=>hash(localStorage.getItem(k))!==H[k]);
  const dropped=log.length<5000?[...sent].filter(k=>!now.has(k)):[];
  if(!fresh.length&&!changed.length&&!dropped.length)return true;
  say('Saving…');
  /* A quick check taken again replaces the last one. Nothing else that is missing here is ever removed from the account. */
  if(dropped.length){const d=new Set(dropped),bs=await STORE.results(ST.id),n={};put('pp-gone',dropped);
   for(const b of bs){const keep=[];let hit=0;for(const e of b.items){const k0=withIds([e])[0][0].replace(/-1$/,'');n[k0]=(n[k0]||0)+1;if(e.src==='check'&&d.has(k0+'-'+n[k0]))hit=1;else keep.push(e)}if(hit)await STORE.setBatch(b,keep)}
   localStorage.removeItem('pp-gone');for(const k of dropped)sent.delete(k)}
  for(let i=0;i<fresh.length;i+=400)await STORE.addResults(ST.id,fresh.slice(i,i+400));
  if(STORE.saveTopics&&ST.mastery&&(fresh.length||dropped.length))await STORE.saveTopics(Object.fromEntries(report(cleanRecord(log).filter(e=>e.end==='done'),{course:ST.course,tier:ST.tier,status:{}},Date.now()).units.map(u=>[u.u,+u.m.toFixed(4)])));
  for(const[k]of ids)sent.add(k);
  for(const k of changed){const body=localStorage.getItem(k);if(body===null)continue;const r=await STORE.saveProgress(ST.id,k,body,V[k]||0);
   V[k]=r.version;if(!r.saved){if(r.body!==null&&r.body!==body){const m=MERGE[k]?MERGE[k](r.body,body):r.body;localStorage.setItem(k,m);tmp.newer=MERGE[k]||tmp.newer==='so the two were put together'?'so the two were put together':'so that copy was kept';if(m!==r.body)again=true}H[k]=hash(r.body||'')}else H[k]=hash(body)}
  put('pp-base',Object.fromEntries(Object.keys(V).map(k=>[k,{v:V[k],h:H[k]}])));
  say('Saved to your account, '+clock());
  if(tmp.newer){note('Another device had newer work in this tool, '+tmp.newer+'. Your answers from both are saved.');tmp.newer='';if(!$('#tool').hidden)frame.contentWindow.location.reload()}
  return true}catch(e){say('Not saved yet. Trying again.');return false}finally{busy=null;if(again)setTimeout(push,0)}})();
 return busy}

/* Free: the work stays on this device, set aside while somebody else uses it, and comes along if a plan starts. */
const stash=()=>{const o={};for(const k of[...keys(),RES]){const v=localStorage.getItem(k);if(v!==null)o[k]=v}put(LOCAL+ST.id,o)};
const unstash=()=>{const o=get(LOCAL+ST.id);if(o)for(const k in o)localStorage.setItem(k,o[k])};

/* The real sign-in decides who somebody is. A student's login only ever opens their own page. */
async function resume(){const me=STORE.me();if(!me)return go('door');FAMS=await STORE.families();const f=FAMS[0];if(!f){await STORE.signOut();go('door');return note('That login has no family account.')}await enter(f,me.student?f.students[0]:null)}
async function enter(fam,student){
 F=fam;ST=student;role=student?'student':'parent';tmp={};forget();const bank=loadBank();
 if(student){const s=get(SES);
  if(!s||s.id!==student.id){clearLocal();for(const k of['pp-base','pp-gone'])localStorage.removeItem(k);unstash()}
  put(SES,{fam:fam.id,id:student.id});sent=new Set();V={};H={};
  if(full()){await pull();await push();localStorage.removeItem(LOCAL+student.id)}settings()}
 else{localStorage.removeItem(SES)}
 await bank;
 go(student?(student.met?'home':'meet'):live(fam)?'report':'family')}
/* The tools ask for course and tier themselves. The portal already knows, so it fills them in. */
function settings(){
 const t=get('physiq-mastery-v2')||{};if(!t.own||!t.own.course){put('physiq-mastery-v2',{mode:'own',...t,own:{status:{},past:[],...(t.own||{}),course:ST.course,tier:ST.tier},eg:t.eg||{ex:true,course:'C',tier:'H',status:{},t0:Date.now(),skip:0,add:[],mail:{student:true,parent:true,teacher:false},put:false,past:[]}})}
 const c=get(CARDS),want=full()?'all':'free';
 if(!c)put(CARDS,{v:1,deck:1,set:{course:ST.course,tier:ST.tier,version:want,premium:full()}});
 else if(c.set&&c.set.version!==want){if(c.set.version==='all')c.set.listAll=c.set.list;c.set.version=want;c.set.premium=full();c.set.whole=false;c.set.list=want==='all'?c.set.listAll||null:null;put(CARDS,c)}}
async function leave(){
 if(ST&&role==='student'){if(full()){if(!await push())return note('Your last answers aren\u2019t saved yet. Check the connection and try again.')}else stash();clearLocal();for(const k of['pp-base','pp-gone'])localStorage.removeItem(k)}
 forget();localStorage.removeItem(SES);F=ST=null;role='';if(STORE.signOut)await STORE.signOut();go('door')}

/* ---------- opening a tool ---------- */
/* Paid tools that aren't in the public files (build.py fills this in for the real login). They come from the account, which only sends them while a plan is live. They are kept in memory, never on the device. */
const LOCKED=["mastery-tracker", "countdown-planner", "graph-gym", "spot-the-mistake", "practicals-hub", "paper-1-diagnostic", "paper-2-diagnostic", "flashcard-sets", "exam-practice"];
const got=new Map(),FREEBANK={...BANK};let url='',cur='';
async function fetchLocked(id){if(!got.has(id)){const b=await STORE.content(id);if(b)got.set(id,b);else return null}return got.get(id)}
async function loadBank(){Object.assign(BANK,FREEBANK);if(LOCKED.length&&full())try{Object.assign(BANK,await fetchLocked('bank')||{})}catch(e){}}
const forget=()=>{got.clear();Object.assign(BANK,FREEBANK)};
/* The tools ask these before they offer a link: can this student open it, and are there jobs waiting on the home page? */
window.physiqOpen=f=>allowed(f)==='yes';window.physiqJobs=()=>!full()?'plan':ST.mastery?'yes':'off';
const allowed=f=>{const t=TOOLS.find(x=>x.f===f);return!t?'':t.free||full()?(t.score&&!ST.mastery?'score':'yes'):'pay'};
async function openTool(f,hashTo=''){const a=allowed(f);if(a==='pay')return go('locked',{t:f});if(a==='score')return go('data',{ask:1});
 say(full()?state||'Everything here saves to your account':'Free version: saved on this device only');
 $('#tool').hidden=false;document.body.style.overflow='hidden';clearInterval(timer);$('#back').focus();cur=f;if(url)URL.revokeObjectURL(url);url='';
 if(LOCKED.includes(f)&&full()){const was=$('#state').textContent;frame.src='about:blank';say('Opening\u2026');let b=null,bad=false;try{b=await fetchLocked(f)}catch(e){bad=true}
  if(cur!==f)return;if(!b){shut();if(bad)return note('That didn\u2019t open. Check the connection and try again.');FAMS=await STORE.families().catch(()=>FAMS);F=FAMS.find(x=>x.id===F.id)||F;return go('locked',{t:f})}
  say(was);url=URL.createObjectURL(new Blob([b],{type:'text/html'}));frame.src=url+hashTo}
 else frame.src=f+'.html'+hashTo;
 timer=setInterval(push,2500)}
/* A link from one tool to another goes through here, so it opens the right copy, or says what the full plan is. */
frame.addEventListener('load',()=>{const d=frame.contentDocument;if(!cur||!d)return;d.addEventListener('click',async e=>{const l=e.target.closest('a[href]'),m=l&&l.getAttribute('href').match(/^([a-z0-9-]+)\.html(#.*)?$/);if(!m)return;const f=m[1]==='flashcards'?'flashcard-sets':m[1];
 if(f==='index'){e.preventDefault();$('#back').click()}else if(TOOLS.some(t=>t.f===f)){e.preventDefault();await push();if(allowed(f)!=='yes')shut();openTool(f,m[2]||'')}},true)});
function shut(){clearInterval(timer);cur='';$('#tool').hidden=true;document.body.style.overflow='';frame.src='about:blank';if(url){URL.revokeObjectURL(url);url=''}}
$('#back').onclick=async()=>{const ok=await push();shut();go('home');if(!ok)note('Your last answers aren\u2019t saved yet. The portal will keep trying while it\u2019s open.')};
document.addEventListener('visibilitychange',()=>{if(document.hidden)push()});setInterval(()=>{if($('#tool').hidden)push()},8000);

const face=k=>KEL[k],btn=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`;
/* ---------- what a parent sees ---------- */
/* On the real site a parent's device is never sent the answers. Both sides ask the server for the finished summary. */
const rangeOf=b=>{try{const x=JSON.parse(b);return x&&x.shareRange===true?x.range:null}catch(e){return null}};
const logOf=async st=>STORE.summary?{sum:await STORE.summary(st.id,tmp.back||0)}:st===ST&&role==='student'?Object.assign(localLog(),{range:rangeOf(localStorage.getItem(EXSUM))}):Object.assign((await STORE.results(st.id)).flatMap(b=>b.items),{range:rangeOf(((await STORE.progress(st.id)).find(p=>p.key===EXSUM)||{}).body)});
const plural=(n,w)=>n+' '+w+(n===1?'':'s'),short=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
/* Exam practice in the report. The grade range is only here if the student shares it. */
const examView=(x,st)=>{const nick=esc(st.nick),n=v=>+v.toFixed(1);
 return`<section><h2>Exam-style questions</h2><p>${n(x.got)} of ${n(x.max)} marks over the last 12 weeks, from practice on ${plural(x.days,'day')}. ${nick} marks these against our mark schemes.</p>
 ${x.range?`<div class="gr"><span><b>${x.range.lo?`${x.range.lo}\u2013${x.range.hi}`:`Up to ${x.range.hi}`}</b>Working towards${st.course==='C'?', on the physics papers':''}</span></div><p class="soft small">Based on the ${x.range.marks} marks at ${st.tier==='F'?'Foundation':'Higher'} paper level, from ${plural(x.range.sets,'day')} of practice, compared with AQA\u2019s grade boundaries for June 2023 and June 2024. It\u2019s an estimate that moves with practice, and it isn\u2019t a predicted grade. ${nick} chose to share it.</p>`:''}
 ${x.units.map(u=>`<details${x.units.length===1?' open':''}><summary>${esc(u.name)}: ${n(u.got)} of ${n(u.max)} marks</summary>${u.pts.length?`<div class="bars">${u.pts.map(p=>`<div class="topic"><span>${esc(p.name)}</span><i><u style="width:${pc(p.got/p.max)}"></u></i><span>${n(p.got)} of ${n(p.max)}, ${p.word}</span></div>`).join('')}</div>`:''}${u.few?`<p class="soft small">${plural(u.few,u.pts.length?'more sub-topic':'sub-topic')} ${u.few===1?'has':'have'} too few marks to judge yet.</p>`:''}</details>`).join('')}</section>`};
/* The student and the parent are shown the output of this one function, so the two can never differ. */
function showReport(o,st){const nick=esc(st.nick),top=Math.max(...o.weeks,1),usual=o.weeks.slice(3,7).reduce((a,b)=>a+b,0)/4;
 const lead=!o.n?`A quiet week for ${nick}`:`${nick} practised on ${plural(o.days,'day')} this week`;
 return`<section><h1>${lead}</h1><p class="soft">The seven days up to ${date(o.now)}</p>${o.n?`<div class="nums"><span><b>${o.mins}</b>${o.mins===1?'minute':'minutes'}</span><span><b>${o.n}</b>${o.n===1?'question':'questions'}</span><span><b>${o.days}</b>${o.days===1?'day':'days'} out of 7</span></div><p>Worked on: ${o.units.map(esc).join(', ')||'mixed skills'}.</p>`:'<p>Nothing was recorded. Quiet weeks happen, and five minutes on one topic is an easy way back in.</p>'}</section>
 ${o.good.length?`<section><h2>Worth a mention</h2><ul>${o.good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></section>`:''}
 ${o.weeks.some(Boolean)?`<section><h2>Minutes each week</h2><ol class="weeks">${o.weeks.map((m,i)=>`<li><b>${m}</b><i style="height:${Math.round(100*m/top)}%"></i><span>${i===7?'Now':short(o.now-(7-i)*7*DAY)}</span></li>`).join('')}</ol>${usual>=1?`<p class="soft small">The four weeks before averaged ${plural(Math.round(usual),'minute')}.</p>`:''}</section>`:''}
 ${o.topics?`<section><h2>How each topic is coming along</h2><div class="bars">${o.topics.map(t=>`<div class="topic"><span>${t.name}</span><i><u style="width:${pc(t.m)}"></u>${t.was>.01?`<s style="left:${pc(t.was)}"></s>`:''}</i><span>${t.word}${t.move==='up'?', moving up':t.move==='refresh'?', due a refresh':''}</span></div>`).join('')}</div><p class="soft small">A bar fills as more of the topic is practised and remembered, and slips back slowly if it’s left. ${o.topics.some(t=>t.was>.01)?'The white line is four weeks earlier. ':''}It’s an estimate from practice here, and it isn’t a predicted grade.</p>${o.next?`<p>The topic with most to gain next is <b>${o.next}</b>.</p>`:''}</section>`:`<section><h2>How each topic is coming along</h2><p>This part appears if ${nick} turns on their mastery score. It’s their choice.</p></section>`}
 ${o.exam?examView(o.exam,st):''}
 ${o.grades?`<section><h2>The grades ${nick} is working towards</h2><div class="gr">${o.grades.target?`<span><b>${o.grades.target}</b>Target</span>`:''}${o.grades.aim?`<span><b>${o.grades.aim}</b>Aspirational</span>`:''}</div><p>${o.grades.step?`The next step towards ${o.grades.g} is ${o.grades.step} questions.`:`Practice is on track at the question levels a ${o.grades.g} usually needs.`}</p><p class="soft small">${nick} chose these and chose to share them.</p></section>`:''}
 ${o.ask?`<section><h2>Five minutes together</h2><p>Try asking: “${esc(o.ask.q)}”</p><p>Any of these is a good answer, in their own words:</p><ul>${o.ask.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}
 ${o.exams&&o.exams.length?`<section><h2>Exam dates</h2><dl>${o.exams.map(x=>`<dt>${x.n}</dt><dd>${date(new Date(x.d+'T09:00'))}, ${x.days<14?plural(x.days,'day'):Math.floor(x.days/7)+' weeks'} away</dd>`).join('')}</dl></section>`:''}`}
const reportView=st=>{const l=tmp.logs&&tmp.logs[st.id];if(!l)return'<p>Loading…</p>';const back=tmp.back||0,more=l.sum?back<12:back<12&&Math.min(...l.map(e=>e.t),Date.now())<Date.now()-(back+1)*7*DAY,at=Date.now()-back*7*DAY;
 return`<div class="rep">${showReport(l.sum?serverReport(l.sum,st,at):weekReport(l,st,at,back?null:l.range),st)}</div>${more||back?`<div class="row">${more?btn('back:'+(back+1),'Week before'):''}${back?btn('back:'+(back-1),back===1?'This week':'Week after'):''}</div>`:''}`};
/* ---------- grades ---------- */
const ladderView=()=>{const lad=ladder(readRecord(),ST,Date.now()),flags=i=>[ST.target&&level(ST.target)===i?'Your target, '+ST.target:'',ST.aim&&level(ST.aim)===i?'Your aspiration, '+ST.aim:''].filter(Boolean).join('. '),top=ST.tier==='F'?2:3;
 const g=ST.target&&nextStep(lad,ST.target)?ST.target:ST.aim||ST.target,s=g&&nextStep(lad,g);
 return`<ol class="lad">${lad.slice(0,top).map((l,i)=>`<li><p><b>${l.name}</b><span>${l.m===null?'Not enough questions yet':pc(l.m)+' right'}</span></p><i><u style="width:${pc(l.m||0)}"></u><s style="left:70%"></s></i><span class="tag">${flags(i)}</span></li>`).join('')}</ol>${g?`<p>${!s?`You’re past the 70% line at every level a ${g} usually needs. Keep it topped up.`:s.m===null?`Next step towards ${g}: try some ${s.name} questions, so there’s enough to go on.`:`Next step towards ${g}: get ${s.name} questions from ${pc(s.m)} to 70%.`}</p>`:''}<p class="soft small">From your last six weeks. The white line is 70%. Core is roughly grades 3 to 4, Stretch 5 to 6 and Challenge 7 to 9. It shows what to practise, and it isn’t a predicted grade.</p>`};
const opts=(v)=>`<option value="">Not sure yet</option>${GRADES(ST.course).map(g=>`<option ${g===v?'selected':''}>${g}</option>`).join('')}`;

/* ---------- pages ---------- */
const PAGES={
door(){if(STORE.signIn)return`<div class="top"><div><h1>One account that remembers all your physics</h1><p class="soft">Sign in to carry on where you left off.</p></div>${face('sine')}</div><section><form id="si"><label>Username, or a parent’s email<input id="who" autocomplete="username" autocapitalize="none" spellcheck="false" required></label><label>Password<input id="pw" type="password" autocomplete="current-password" required></label><div class="row"><button class="go">Sign in</button></div><p class="soft small">Forgotten your password? A parent can set a new one from their account page.</p></form></section>`;const l=FAMS.map(f=>`<section><h2>${esc(f.name)}</h2><p class="soft">${live(f)?`${f.plan==='trial'?'Free trial':'Full plan'} until ${date(f.until)}`:f.plan==='free'?'Free version':'Plan ended '+date(f.until)}</p><div class="grid">${f.students.map(s=>`<button class="card" data-a="in" data-f="${f.id}" data-s="${s.id}"><h3>${esc(s.nick)}</h3><span class="soft">Student, Year ${s.year}, ${s.course==='P'?'Triple':'Combined'} ${s.tier==='F'?'Foundation':'Higher'}</span></button>`).join('')}<button class="card" data-a="in" data-f="${f.id}"><h3>Parent</h3><span class="soft">Weekly report, plan, deleting</span></button></div></section>`).join('');
 return`<div class="top"><div><h1>One account that remembers all your physics</h1><p class="soft">Choose who you are. On the real site a parent signs in with a code sent to their email, and a student with a username and password.</p></div>${face('sine')}</div>${l}<section><h2>${FAMS.length?'Add another family':'Start here'}</h2><div class="row">${btn('eg','Open an example with 14 weeks of practice',FAMS.length?'':'go')}${btn('new','Make a new family')}</div></section>`},
new(){const n=tmp.nick=tmp.nick||pickName();return`<section><h1>Make a family account</h1><p>The parent does this part. This is everything the account asks about the student.</p><form id="nf"><label>Student’s nickname<input id="nick" maxlength="24" value="${esc(n)}" autocomplete="off" required></label><div class="two"><label>Year group<select id="yr"><option>9</option><option>10</option><option selected>11</option></select></label><label>Course<select id="co"><option value="C">Combined Science</option><option value="P">Triple Physics</option></select></label><label>Tier<select id="ti"><option value="H">Higher</option><option value="F">Foundation</option></select></label></div><p class="soft small">No surname, school, date of birth or student email.</p><div class="row"><button class="go">Make the account</button>${btn('door','Cancel')}</div></form></section>`},
meet(){return`<div class="top"><div><h1>Hello, ${esc(ST.nick)}</h1><p>Before you start, two things are your choice. Both are off until you turn them on, and you can change your mind whenever you like.</p></div>${face('sine')}</div><section>${switches()}</section><section><h2>What your parent can see</h2><p>A weekly report: how long you practised, which topics, what went well and a question they could ask you. If you turn on your mastery score, it also shows how each topic is coming along. If you do exam practice, it shows your marks for each sub-topic. They never see your answers or anything you skipped.</p><div class="row">${btn('met','Start','go')}</div></section>`},
home(){const log=readRecord(),s=set1(),r=report(log,s,Date.now()),t=todayJobs(log,s,Date.now()),fullOn=full(),tried=log.some(e=>e.end==='done');
 const jobs=t.first?`<div class="card"><h3>Take the quick check</h3><p class="soft">Ten questions, about five minutes. It tells the portal where you should start.</p>${btn('open:weak-spot-check','Start','go')}</div>`:!t.jobs.length?'<p class="soft">Nothing is waiting tonight. Pick any tool below.</p>':t.jobs.map((j,i)=>`<div class="card job ${j.done?'did':''}"><h3>${j.done?'Done: ':''}${esc(j.p.name)}</h3><p class="soft">${{fading:'You knew this. A few questions will bring it back.',need:'This is one of your biggest gaps.',putoff:'You’ve been putting this kind off, so here’s a small one.',putoffpoint:'You’ve been putting this off, so here’s a small one.'}[j.why]||(j.tool==='exam'?'You dropped exam marks here, so try a short set on it.':'Worth doing next.')} About ${j.mins} minutes.</p>${j.done?'':btn('job:'+i,'Start',i===0?'go':'')}</div>`).join('');tmp.jobs=t.jobs;
 const lead=!tried?'Let’s find out where you are':ST.mastery&&fullOn?`You’ve mastered ${pc(r.all)} of the course so far`:'Welcome back, '+esc(ST.nick);
 return`<div class="top"><div><h1>${lead}</h1><p class="soft">${fullOn?`Everything you do is saved to your account, so you can carry on from any device.`:F.plan==='free'?'You’re on the free version. Your work is saved on this device only.':'Your plan has ended. Everything you did is still kept, and nothing new is being saved to the account.'}</p></div>${face(!tried?'spiky':r.all>.3?'sine':'spiky')}</div>
 ${fullOn&&ST.mastery?`<section><h2>Tonight</h2><div class="grid">${jobs}</div></section>`:fullOn?`<div class="see"><span>Turn on your mastery score to get three jobs a night picked for you.</span>${btn('data','Choose')}</div>`:''}
 <section><h2>Your tools</h2><div class="grid">${TOOLS.filter(x=>!x.hide).map(x=>{const a=allowed(x.f);return`<button class="card ${a==='yes'?'':'shut'}" data-a="open:${x.f}"><h3>${x.name}</h3><span class="soft">${x.text}</span>${a==='pay'?'<span class="tag">Full plan</span>':a==='score'?'<span class="tag">Turn on your mastery score first</span>':!fullOn&&x.tag?`<span class="tag">${x.tag}</span>`:''}</button>`}).join('')}</div></section>
 ${fullOn?`<section><h2>Your grades</h2>${ST.target||ST.aim?ladderView()+`<div class="row">${btn('grades','Change my grades')}</div>`:`<p>Add your target grade and the grade you’d love to get, and see which questions to practise for each.</p><div class="row">${btn('grades','Add my grades')}</div>`}</section>`:''}
 ${fullOn&&ST.mastery&&tried?`<section><h2>Your topics</h2><div class="bars">${r.units.map(u=>`<div class="bar"><span>${u.name}</span><i><u style="width:${pc(u.m)}"></u></i><b>${pc(u.m)}</b></div>`).join('')}</div><p class="soft small">A topic you haven’t tried yet counts as nought. Scores fade slowly if you don’t come back to something.</p></section>`:''}
 <div class="see"><span>Your parent can see a weekly report.</span>${btn('report','See exactly what they see')}</div>`},
locked(){const t=TOOLS.find(x=>x.f===tmp.t);return`<section><h1>${t.name} is part of the full plan</h1><p>${t.text} A parent or carer can start the plan from their side of the account. You can’t be charged from here.</p><div class="row">${btn('home','Back to my tools','go')}</div></section>`},
report(){const list=role==='student'?[ST]:F.students;return(role==='student'?`<div class="see"><span>This is exactly what your parent sees, word for word.</span>${btn('data','Change what’s shared')}</div>${full()?'':'<p>On the free version nothing is sent to your parent. This is what the report would say.</p>'}`:'')+(role==='parent'&&!live(F)?`<section><h1>The weekly report comes with the full plan</h1><p>On the free version, work stays on the student’s own device.</p><div class="row">${btn('buy','See the full plan','go')}</div></section>`:list.map(reportView).join(''))+(role==='parent'&&live(F)?`<p class="soft small">${F.students.map(s=>esc(s.nick)).join(' and ')} can see this same report. Answers and anything skipped stay private to them.</p>`:'')},
grades(){return`<section><h1>Your grades</h1><p>Both are up to you, and you can change them whenever you like. Leave either one blank if you don’t know it.</p><form id="gf"><label>Target grade<select id="tg">${opts(ST.target)}</select><span class="soft small">The one your school gave you, or one you think is realistic.</span></label><label>Aspirational grade<select id="ag">${opts(ST.aim)}</select><span class="soft small">The one you’d love to get.</span></label>${ST.course==='C'?'<p class="soft small">Combined Science counts as two GCSEs, so its grades come in pairs.</p>':''}<div class="row"><button class="go">Save my grades</button>${btn('home','Back')}</div></form></section>${ST.target||ST.aim?`<section><h2>What to practise for them</h2>${[ST.target,ST.aim].some(g=>needsHigher(g,ST.tier))?'<div class="card"><p>Foundation papers stop at grade 5. To get higher than that you’d sit the Higher papers, so it’s worth talking to your teacher about which is right for you.</p></div>':''}${ladderView()}</section>`:''}<section>${shareG()}</section>`},
data(){return`<section><h1>Your data</h1>${tmp.ask?'<p><b>The mastery tracker needs your mastery score turned on.</b></p>':''}${switches()}${shareG()}</section><section><h2>What your parent sees</h2><p>One weekly report. Your answers and anything you skip are never on it. Exam practice shows as marks for each sub-topic, and the grade range from it only if you switch that on in the tool\u2019s Settings.</p><div class="row">${btn('report','See the whole report')}</div></section><section><h2>Take it or wipe it</h2><p>${localLog().length} answers are on record${full()?' in your account':' on this device'}.</p><div class="row">${btn('copy','Copy everything we hold')}${btn('wipe',tmp.sure?'Yes, delete every answer':'Delete my record')}</div>${tmp.sure?'<p>This deletes your answers, your grades and your place in every tool, on every device. It can’t be undone.</p>':''}</section>`},
family(){const on=live(F);return`<section><h1>${esc(F.name)}</h1><dl><dt>Plan</dt><dd>${on?plan$(F):F.plan==='free'?'Free version':'Ended'}</dd>${F.plan!=='free'?`<dt>${on?(F.cancelled||F.plan==='trial'?'Ends':'Renews'):'Ended'}</dt><dd>${date(F.until)}</dd>`:''}</dl><div class="row">${on&&F.plan==='trial'?btn('buy','See the full plan','go'):on?(F.cancelled?btn('keep','Keep the plan going'):btn('cancel','Cancel the plan')):btn('buy','See the full plan','go')+(F.trialUsed||F.plan!=='free'?'':btn('try','Try everything free for 7 days'))}</div>${on&&F.plan==='trial'?'<p class="soft">It ends by itself and there’s no card to cancel. Work done in the trial is kept for 60 days in case you carry on.</p>':''}${F.cancelled&&on?'<p class="soft">Cancelled. Everything stays open until the date above.</p>':''}</section>
 ${STORE.setPassword?F.students.map(s=>`<section><h2>${esc(s.nick)}’s password</h2><form id="np" data-s="${s.id}"><label>New password<input id="npw" type="text" autocomplete="off" minlength="10" required></label><div class="row"><button>Set new password</button></div><p class="soft small">Their username is ${esc(s.user||'')}.</p></form></section>`).join(''):''}
 <section><h2>Delete the account</h2><p>This removes the family, the student and every answer straight away.</p><div class="row">${btn('del',tmp.sure?'Yes, delete everything':'Delete this account')}${tmp.sure?btn('family','Keep it'):''}</div></section>`},
buy(){const p=tmp.p||'year',[now$,,then$]=price(p);return`<section><h1>Everything open, saved on every device</h1><ul><li>All nine units of flashcards, and every practice tool</li><li>A mastery score for each topic and three jobs a night</li><li>One record on the phone, tablet and laptop</li><li>A weekly report for you, with one way to help</li></ul></section><section><div class="pick">${Object.entries(PLANS).map(([k,v])=>`<button class="card" data-a="p:${k}" aria-pressed="${k===p}"><b>${k===p||k==='month'?price(k)[0]:v[0]}</b><span>${k==='month'?price(k)[1]:v[1]}</span><span class="soft">${v[2]}</span></button>`).join('')}</div><dl><dt>You pay today</dt><dd>${now$}</dd><dt>Then</dt><dd>${then$}</dd><dt>Next payment</dt><dd>${date(Date.now()+PLANS[p][3]*DAY)}</dd><dt>Changing your mind</dt><dd>14 days to cancel for a refund</dd><dt>Cancelling</dt><dd>One button on your account page, any time</dd></dl>${p==='year'?`<form id="cf"><label>School code, if your child’s school sent you one<input id="code" value="${esc(tmp.code||'')}" autocomplete="off" autocapitalize="characters"></label><div class="row"><button>Use code</button><span class="soft small">Made-up code to try: OAKFIELD27</span></div></form>`:'<p class="soft">The £5 offer is for the first 1,000 students and closes on 31 October 2027. We write to you before the first £7.99 payment.</p>'}<div class="row">${btn('pay','Pretend to pay '+now$,'go')}${btn('family','Not now')}</div><p class="soft small">Trial only: no card is asked for and nothing is charged. On the real site you’d pay on the payment company’s own page. The wording here is a draft for a solicitor.</p></section>`},
ctl(){return`<section><h1>Trial controls</h1><p>These aren’t part of the portal. They let you see what happens over time.</p><div class="row">${F?btn('end','End this family’s plan now')+btn('start','Give this family a year'):'<p class="soft">Choose a student or parent first to change their plan.</p>'}${btn('backhome','Back','go')}</div></section><section><h2>Things to try</h2><ul><li>Answer a few questions as a student, then open this page on your phone and choose the same student.</li><li>Sign in as the parent and read the weekly report, then step back through earlier weeks.</li><li>As the student, add a target and an aspirational grade.</li><li>Practise on the free version, start a plan as the parent, then go back to the student. The free work comes along.</li><li>End the plan and see what locks and what stays.</li></ul></section><section><h2>What’s real and what isn’t</h2><ul><li>Saving, moving between devices, the mastery score and deleting all really happen.</li><li>Sign-in and payment are pretend.</li><li>The paid tools are only hidden here. On the real site the questions stay on our server until the plan is checked.</li></ul></section>`}};
/* first payment, wording, what follows. Offers agreed 30 Dec 2026 for September 2027; the server decides at payment (take_offer in db/01_schema.sql). */
const price=p=>p==='month'?F.offer?['£7.99','a month','£7.99 every month until you cancel']:['£5','a month for three months, then £7.99','£5 for two more months, then £7.99 every month until you cancel']:tmp.ok&&!F.offer?['£39.99','a year','£49.99 every year until you cancel, or the school price if your school is still a member']:['£49.99','a year','£49.99 every year until you cancel'];
const pc=x=>Math.round(100*x)+'%',set1=()=>{const s=studentSettings(readRecord());return{...s,course:ST.course,tier:ST.tier}};
const shareG=()=>sw('shareGrades','Show my grades to my parent','It’s off unless you turn it on. They’d see your target and aspirational grades, and which level of question comes next.');
const sw=(k,h,t)=>`<div class="sw"><div><h3 id="l-${k}">${h}</h3><p class="soft">${t}</p></div><button role="switch" data-a="sw:${k}" aria-checked="${!!ST[k]}" aria-labelledby="l-${k}">${ST[k]?'On':'Off'}</button></div>`;
const switches=()=>sw('mastery','Work out my mastery score','It uses your answers to estimate how secure you are on each topic, and picks three jobs a night. Your parent’s report then shows how each topic is coming along. It’s an estimate, never a predicted grade.')+sw('avoid','Notice what I skip','It spots what you keep putting off, and gently brings it back. Nobody else can see it. If it’s off, skips aren’t kept at all.');
const pickName=()=>{const r=a=>a[Math.floor(Math.random()*a.length)];return r(['Quiet','Bold','Curious','Bright','Steady','Swift'])+' '+r(['Comet','Quark','Photon','Orbit','Boson','Nebula'])};
function draw(focus){const signed=!!F&&view!=='meet';$('#head').hidden=!signed;$('#nav').innerHTML=signed?(role==='student'?[['home','Home'],['grades','Grades'],['data','My data']]:[['report','Report'],['family','Account']]).map(([k,t])=>`<button data-a="${k}" ${view===k?'aria-current="page"':''}>${t}</button>`).join('')+'<button data-a="out">Sign out</button>':'';main.innerHTML=PAGES[view]();if(focus){scrollTo(0,0);main.focus({preventScroll:true})}}
function go(v,o={}){$('#msg').hidden=true;view=v;tmp={nick:tmp.nick,...o};draw(true);
 if(v==='report'&&!tmp.logs&&(role==='student'||live(F)))Promise.all((role==='student'?[ST]:F.students).map(async s=>[s.id,await logOf(s)])).then(a=>{if(view===v){tmp.logs=Object.fromEntries(a);draw()}}).catch(()=>note('The report could not be loaded. Try again in a moment.'))}
let mt;function note(t){const m=$('#msg');m.textContent=t;m.hidden=false;clearTimeout(mt);mt=setTimeout(()=>m.hidden=true,6000)}
const saveF=()=>STORE.saveFamily(F),mk=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
async function example(){const s={id:mk('s'),nick:'Curious Comet',course:'C',tier:'H',year:11,mastery:true,avoid:true,met:true,target:'6-5',aim:'7-7',shareGrades:true},f={id:mk('f'),name:'Example family '+(FAMS.length+1),plan:'year',until:Date.now()+300*DAY,created:Date.now(),students:[s]};
 const l=sampleLog(Date.now()).filter(e=>e.t<Date.now()).map(e=>({v:1,...e}));for(let i=0;i<l.length;i+=400)await STORE.addResults(s.id,l.slice(i,i+400));
 await STORE.saveProgress(s.id,'physiq-mastery-v2',JSON.stringify({mode:'own',own:{course:'C',tier:'H',status:SAMPLE_STATUS,past:[]},eg:{ex:true,course:'C',tier:'H',status:SAMPLE_STATUS,t0:Date.now(),skip:0,add:[],mail:{student:true,parent:true,teacher:false},put:false,past:[]}}),0);
 await STORE.saveFamily(f);FAMS.push(f);await enter(f,s)}
async function setPlan(p,until){F.plan=p;F.until=until;F.cancelled=false;await saveF();if(ST&&role==='student'){if(full()){await pull();await push();localStorage.removeItem(LOCAL+ST.id)}settings()}}
const DO={
 door:()=>go('door'),home:()=>go('home'),data:()=>go('data'),grades:()=>go('grades'),report:()=>go('report'),back:(b,n)=>go('report',{back:+n,logs:STORE.summary?null:tmp.logs}),family:()=>go('family'),new:()=>go('new'),buy:()=>go('buy'),out:leave,eg:example,
 in:async b=>{FAMS=await STORE.families();FAMS.sort((a,b)=>a.created-b.created);const f=FAMS.find(x=>x.id===b.dataset.f);if(!f){go('door');return note('That family has been deleted on another device.')}await enter(f,b.dataset.s?f.students.find(s=>s.id===b.dataset.s):null)},
 met:async()=>{ST.met=true;await saveF();go('home')},
 open:(b,f)=>openTool(f),job:(b,i)=>{const j=tmp.jobs[i];openTool(JOB[j.tool],j.tool==='here'?'':openOn(j.tool,j.p.id))},
 sw:async(b,k)=>{ST[k]=!ST[k];await saveF();if(k==='avoid'&&!ST.avoid){for(const x of await STORE.results(ST.id)){const keep=x.items.filter(e=>!skips(e));if(keep.length<x.items.length)await STORE.setBatch(x,keep)}put(RES,localLog().filter(e=>!skips(e)));sent=new Set(withIds((await STORE.results(ST.id)).flatMap(x=>x.items)).map(x=>x[0]));note('Turned off. The skips we had kept are deleted.')}draw();$(`[data-a="sw:${k}"]`)?.focus()},
 copy:async()=>{const o={student:{nickname:ST.nick,year:ST.year,course:ST.course,tier:ST.tier},choices:{mastery:!!ST.mastery,avoidance:!!ST.avoid,targetGrade:ST.target||'',aspirationalGrade:ST.aim||'',gradesShared:!!ST.shareGrades},answers:localLog(),tools:Object.fromEntries(keys().map(k=>[k,get(k)]))};try{await navigator.clipboard.writeText(JSON.stringify(o,null,1));note('Copied. Paste it anywhere to read it.')}catch(e){note('Your browser wouldn\u2019t allow copying.')}},
 wipe:async()=>{if(!tmp.sure){tmp.sure=1;return draw()}if(busy)await busy;await STORE.wipe(ST.id);ST.target=ST.aim='';ST.shareGrades=false;await saveF();clearLocal();for(const k of['pp-base','pp-gone',LOCAL+ST.id])localStorage.removeItem(k);sent=new Set();V={};H={};settings();go('data');note('Deleted.')},
 del:async()=>{if(!tmp.sure){tmp.sure=1;return draw()}await STORE.removeFamily(F);for(const s of F.students)localStorage.removeItem(LOCAL+s.id);FAMS=FAMS.filter(x=>x!==F);F=ST=null;role='';if(STORE.signOut)await STORE.signOut();go('door');note('The account and everything in it is deleted.')},
 p:(b,k)=>{tmp.p=k;draw();$(`[data-a="p:${k}"]`).focus()},pay:async()=>{if(STORE.signIn)return note('Payments aren\u2019t connected in this test.');const p=tmp.p||'year';if(!F.offer)F.offer=p==='month'?'early':tmp.ok?'school':'';await setPlan(p,Date.now()+PLANS[p][3]*DAY);go('family');note('The plan is on. Sign in as the student to see everything open.')},
 try:async()=>{if(STORE.startTrial){F.until=await STORE.startTrial();F.plan='trial';F.trialUsed=true}else{F.trialUsed=true;await setPlan('trial',Date.now()+7*DAY)}await loadBank();go('family');note('Everything is open for seven days.')},
 cancel:async()=>{F.cancelled=true;await saveF();draw()},keep:async()=>{F.cancelled=false;await saveF();draw()},
 end:async()=>{if(ST&&role==='student')await push();if(F.plan==='free')return note('This family is already on the free version.');F.until=Date.now()-1000;await saveF();if(ST&&role==='student')settings();go(role==='student'?'home':'family');note('The plan has ended.')},
 start:async()=>{await setPlan('year',Date.now()+365*DAY);go(role==='student'?'home':'family');note('Full plan for a year.')},
 backhome:()=>go(!F?'door':role==='student'?'home':'family')};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const[a,...r]=b.dataset.a.split(':');b.disabled=true;try{await DO[a](b,r.join(':'))}catch(x){console.error(x);note('That didn\u2019t work. Check the connection and try again.')}finally{b.disabled=false}});
$('#ctl').onclick=()=>{if(!$('#tool').hidden)shut();go('ctl')};
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='si'){const b=e.target.querySelector('.go');b.disabled=true;try{const r=await STORE.signIn($('#who').value,$('#pw').value);if(r!=='ok'){note(r==='wrong'?'That username and password don\u2019t match.':r==='wait'?'Too many tries. Wait a few minutes, then try again.':'That didn\u2019t work. Check the connection and try again.');return}await resume()}catch(x){console.error(x);note('That didn\u2019t work. Check the connection and try again.')}finally{b.disabled=false}return}
 if(e.target.id==='np'){try{const r=await STORE.setPassword(e.target.dataset.s,$('#npw').value);note(r==='ok'?'New password set. They\u2019ll need it next time they sign in.':r==='weak'?'Use at least ten characters.':'That didn\u2019t work. Try again.');if(r==='ok')$('#npw').value=''}catch(x){note('That didn\u2019t work. Try again.')}return}
 if(e.target.id==='gf'){const t=$('#tg').value,a=$('#ag').value;if(t&&a&&gnum(a)<gnum(t))return note('Your aspirational grade is lower than your target. Did you mean them the other way round?');ST.target=t;ST.aim=a;try{await saveF();go('grades');note('Saved.')}catch(x){note('That didn\u2019t save. Try again.')}return}if(e.target.id==='cf'){tmp.code=$('#code').value;tmp.ok=tmp.code.replace(/\s/g,'').toUpperCase()==='OAKFIELD27'&&!F.offer;note(tmp.ok?'Code accepted. A year is now £39.99.':F.offer?'This family has already used an offer.':'That code isn\u2019t one we know. Check it with the school.');return draw()}if(!$('#nick'))return;const n=$('#nick').value.trim();if(!n)return;const s={id:mk('s'),nick:n,course:$('#co').value,tier:$('#ti').value,year:+$('#yr').value,mastery:false,avoid:false,met:false},f={id:mk('f'),name:n.split(' ').pop()+' family',plan:'free',until:0,created:Date.now(),students:[s]};
 const b=e.target.querySelector('.go');b.disabled=true;try{await STORE.saveFamily(f);FAMS.push(f);await enter(f,null)}catch(x){b.disabled=false;note('That didn\u2019t save. Try again.')}});
(async()=>{try{localStorage.setItem('pp-test','1');localStorage.removeItem('pp-test')}catch(e){main.innerHTML='<h1>This browser won\u2019t let the page remember anything</h1><p>Open the page in a normal window, outside private browsing.</p>';return}
 if(await STORE.open()==='off'){main.innerHTML='<h1>The saved record can\u2019t be reached</h1><p>Check the connection and reload the page.</p>';return}
 if(STORE.signIn){try{await resume()}catch(e){console.error(e);main.innerHTML='<h1>The saved record can\u2019t be reached</h1><p>Check the connection and reload the page.</p>'}return}
 try{FAMS=(await STORE.families()).sort((a,b)=>a.created-b.created);const s=get(SES),f=s&&FAMS.find(x=>x.id===s.fam),st=f&&f.students.find(x=>x.id===s.id);if(st)await enter(f,st);else go('door')}
 catch(e){console.error(e);main.innerHTML='<h1>The saved record can\u2019t be reached</h1><p>Check the connection and reload the page.</p>'}})();
}
