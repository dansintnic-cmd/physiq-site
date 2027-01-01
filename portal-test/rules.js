/* The spec breakdown. Titles are our own short names, numbered as in AQA 8463 (Physics).
   Flags: P = GCSE Physics only, H = Higher tier only. Last field: question types that suit the point,
   f facts, c calculations, r rearranging, u unit changes, g graphs and data, p practicals, e short explanations, s 6-mark answers. */
const UNITS=[['P1','Energy',1],['P2','Electricity',1],['P3','Particle model',1],['P4','Atomic structure',1],['P5','Forces',2],['P6','Waves',2],['P7','Magnetism',2],['P8','Space',2]];
const SPEC=[
['4.1.1.1','Energy stores and systems','','fes'],
['4.1.1.2','Kinetic, elastic and gravitational energy','','crue'],
['4.1.1.3','Specific heat capacity','','crugps'],
['4.1.1.4','Power','','crue'],
['4.1.2.1','Wasted energy and insulation','','feps'],
['4.1.2.2','Efficiency','','crue'],
['4.1.3','Energy resources','','fges'],
['4.2.1.1','Circuit symbols','','fp'],
['4.2.1.2','Charge and current','','fcru'],
['4.2.1.3','Current, resistance and p.d.','','crup'],
['4.2.1.4','Resistors and their graphs','','fgpes'],
['4.2.2','Series and parallel circuits','','fcres'],
['4.2.3.1','a.c. and d.c.','','fge'],
['4.2.3.2','Mains wiring and safety','','fes'],
['4.2.4.1','Electrical power','','cru'],
['4.2.4.2','Energy used by appliances','','cru'],
['4.2.4.3','The National Grid','','fce'],
['4.2.5.1','Static charge','P','fe'],
['4.2.5.2','Electric fields','P','fge'],
['4.3.1.1','Density','','crups'],
['4.3.1.2','Changes of state','','fe'],
['4.3.2.1','Internal energy','','fe'],
['4.3.2.2','Heating and temperature change','','crue'],
['4.3.2.3','Specific latent heat','','crug'],
['4.3.3.1','Particle motion in gases','','fe'],
['4.3.3.2','Gas pressure and volume','P','cre'],
['4.3.3.3','Doing work on a gas','PH','fe'],
['4.4.1.1','Structure of the atom','','fc'],
['4.4.1.2','Mass number and isotopes','','fc'],
['4.4.1.3','How the atomic model changed','','fes'],
['4.4.2.1','Decay and types of radiation','','fes'],
['4.4.2.2','Nuclear equations','','fc'],
['4.4.2.3','Half-life','','cge'],
['4.4.2.4','Contamination and irradiation','','fe'],
['4.4.3.1','Background radiation','P','fg'],
['4.4.3.2','Comparing half-lives','P','ge'],
['4.4.3.3','Using radiation in medicine','P','fes'],
['4.4.4.1','Nuclear fission','P','fe'],
['4.4.4.2','Nuclear fusion','P','fe'],
['4.5.1.1','Scalars and vectors','','fg'],
['4.5.1.2','Contact and non-contact forces','','fe'],
['4.5.1.3','Gravity and weight','','fcr'],
['4.5.1.4','Resultant forces','','cge'],
['4.5.2','Work done','','crue'],
['4.5.3','Springs and stretching','','crugps'],
['4.5.4','Moments, levers and gears','P','crue'],
['4.5.5.1.1','Pressure in fluids','P','cru'],
['4.5.5.1.2','Pressure in a column of liquid','PH','cre'],
['4.5.5.2','Atmospheric pressure','P','fe'],
['4.5.6.1.1','Distance and displacement','','fg'],
['4.5.6.1.2','Speed','','fcru'],
['4.5.6.1.3','Velocity','','fe'],
['4.5.6.1.4','Distance–time graphs','','gce'],
['4.5.6.1.5','Acceleration','','crug'],
['4.5.6.2.1',"Newton's first law",'','fe'],
['4.5.6.2.2',"Newton's second law",'','crups'],
['4.5.6.2.3',"Newton's third law",'','fe'],
['4.5.6.3.1','Stopping distance','','fge'],
['4.5.6.3.2','Reaction time','','fpe'],
['4.5.6.3.3','What affects braking distance','','fes'],
['4.5.6.3.4','Braking and energy','','fce'],
['4.5.7.1','Momentum','H','cru'],
['4.5.7.2','Conservation of momentum','H','cre'],
['4.5.7.3','Force and changing momentum','PH','crues'],
['4.6.1.1','Transverse and longitudinal waves','','fe'],
['4.6.1.2','Properties of waves','','crugp'],
['4.6.1.3','Reflection','P','fgp'],
['4.6.1.4','Sound waves','PH','fe'],
['4.6.1.5','Waves for exploring','PH','fce'],
['4.6.2.1','The electromagnetic spectrum','','fe'],
['4.6.2.2','Refraction and infrared','','fgps'],
['4.6.2.3','Radio, gamma and dangers','','fe'],
['4.6.2.4','Using electromagnetic waves','','fes'],
['4.6.2.5','Lenses','P','fcg'],
['4.6.2.6','Visible light and colour','P','fe'],
['4.6.3.1','Emitting and absorbing infrared','P','fe'],
['4.6.3.2','Black bodies and radiation','P','fges'],
['4.7.1.1','Poles of a magnet','','fe'],
['4.7.1.2','Magnetic fields','','fgp'],
['4.7.2.1','Electromagnetism','','fes'],
['4.7.2.2',"Fleming's left-hand rule",'H','fcr'],
['4.7.2.3','Electric motors','H','es'],
['4.7.2.4','Loudspeakers','PH','es'],
['4.7.3.1','Induced potential','PH','fe'],
['4.7.3.2','Generators','PH','fge'],
['4.7.3.3','Microphones','PH','fe'],
['4.7.3.4','Transformers','PH','fcre'],
['4.8.1.1','Our solar system','P','fe'],
['4.8.1.2','Life cycle of a star','P','fes'],
['4.8.1.3','Orbits and satellites','P','fe'],
['4.8.2','Red-shift','P','fges']
].map(([id,name,f,kinds])=>({id,name,P:f.includes('P'),H:f.includes('H'),kinds,unit:'P'+id[2]}));
const PT=Object.fromEntries(SPEC.map(p=>[p.id,p]));
const KINDS={f:'Facts and definitions',c:'Calculations',r:'Rearranging equations',u:'Unit changes',g:'Graphs and data',p:'Practicals',e:'Short explanations',s:'6-mark answers'};
/* The number a student sees: Combined Science uses 6.x and renumbers motion and momentum. */
const code=(id,course)=>course==='P'?id:id.replace(/^4\.5\.6/,'4.5.4').replace(/^4\.5\.7/,'4.5.5').replace(/^4/,'6');
const route=s=>SPEC.filter(p=>(s.course==='P'||!p.P)&&(s.tier==='H'||!p.H));

/* The scoring. No page code in here.
   Results arrive in the shared format, written down in ../../shared/results.js. */
const DAY=864e5;
const RULE={proof:12,oneKind:8,oneDay:8,coreH:6,coreF:9,cards:4,drill:8,memory:21,grow:1.5,longest:90,goodDay:.7,gapDays:3,early:6,secure:.75,work:.55,help:[1,.5,0],soft:.5,
 look:42,days:3,dodge:.5,above:.25};
const DODGE={skipped:1,later:1,off:1,left:.5,done:0};
const dayOf=t=>{const d=new Date(t);return d.getFullYear()*400+d.getMonth()*32+d.getDate()};
const worth=e=>e.end==='done'||(e.end==='left'&&e.got>0)?e.max*(e.soft?RULE.soft:1):0;

/* Mastery of one spec point = how much they get right x how much recent proof there is. */
function mastery(point,log,now,tier){
 const ev=log.filter(e=>e.sp===point.id&&e.t<=now&&worth(e)>0).sort((a,b)=>a.t-b.t);
 const out={id:point.id,n:0,acc:0,proof:0,m:0,state:'new',last:0,H:RULE.memory,byKind:{},capped:''};
 if(!ev.length)return out;
 /* memory: each good return after a gap makes it fade more slowly */
 let H=RULE.memory,prev=0,days={};
 for(const e of ev){const k=dayOf(e.t);(days[k]=days[k]||{t:e.t,g:0,x:0});days[k].g+=e.got*RULE.help[e.help||0];days[k].x+=e.max}
 for(const d of Object.values(days).sort((a,b)=>a.t-b.t)){if(d.g/d.x>=RULE.goodDay){if(prev&&d.t-prev>=RULE.gapDays*DAY)H=Math.min(RULE.longest,H*RULE.grow);prev=d.t}}
 /* Limits are applied by shrinking the extra marks, right and wrong alike, so a wrong answer can never unlock credit. */
 const sum=fresh=>{const it=ev.map(e=>({e,s:e.got/e.max*RULE.help[e.help||0],day:dayOf(e.t),w:worth(e),f:fresh?.5**((now-e.t)/DAY/H):1})),tot=key=>it.reduce((o,i)=>{const k=key(i);o[k]=(o[k]||0)+i.w;return o},{});
  const kd={};for(const i of it){const k=kd[i.e.kind]=kd[i.e.kind]||[0,0];k[0]+=i.w*i.f*i.s;k[1]+=i.w*i.f}
  const hit={},shrink=(name,key,limit)=>{const t=tot(key);for(const i of it){const L=limit(i),x=t[key(i)];if(x>L){i.w*=L/x;hit[name]=1}}};
  shrink('day',i=>i.day,()=>RULE.oneDay);for(const i of it)i.w*=i.f;
  shrink('cards',i=>i.e.src==='cards'?'c':'x',i=>i.e.src==='cards'?RULE.cards:1e9);shrink('drill',i=>i.e.src==='drill'?'d':'x',i=>i.e.src==='drill'?RULE.drill:1e9);
  shrink('kind',i=>i.e.kind,()=>RULE.oneKind);shrink('level',i=>i.e.lvl==='Core'?'c':'x',i=>i.e.lvl==='Core'?(tier==='F'?RULE.coreF:RULE.coreH):1e9);
  const x=it.reduce((a,i)=>a+i.w,0),g=it.reduce((a,i)=>a+i.w*i.s,0),p=Math.min(RULE.proof,x);
  return{acc:g/x,proof:p,kd,capped:p>RULE.proof-1?'':hit.cards?'cards':hit.drill?'drill':hit.level?'level':hit.kind?'kind':hit.day&&dayOf(now)===it[it.length-1].day?'day':''}};
 const a=sum(true),b=sum(false);
 out.n=ev.reduce((a,e)=>a+worth(e),0);out.acc=a.acc;out.proof=a.proof;out.m=a.acc*a.proof/RULE.proof;out.peak=a.acc*b.proof/RULE.proof;out.H=H;out.last=ev[ev.length-1].t;out.byKind=a.kd;out.capped=a.capped;
 out.state=out.n<RULE.early?'early':a.acc<RULE.work?'work':out.m>=RULE.secure?'secure':out.peak>=RULE.secure?'fading':'on';
 return out}

/* How often they say yes. Counted by day, so one bad evening is one day and not ten skips. */
function takeUp(events){const d={};for(const e of events){if(!(e.end in DODGE))continue;const k=dayOf(e.t);(d[k]=d[k]||[]).push(DODGE[e.end])}
 const v=Object.values(d).map(a=>a.reduce((x,y)=>x+y,0)/a.length);return{days:v.length,dodge:v.length?v.reduce((a,b)=>a+b,0)/v.length:0}}
/* Avoiding = offered on 3 or more days in 6 weeks, turned down at least half the time, and clearly more than they turn down other things.
   Topics not yet taught are never counted. */
function avoidance(log,now,taught,pts){
 const inR=new Set(pts.map(p=>p.id)),rec=log.filter(e=>e.t<=now&&now-e.t<=RULE.look*DAY&&(e.sp===''||(inR.has(e.sp)&&taught(PT[e.sp].unit))));
 const test=(key,val)=>{/* a setting that covers no one topic, or no one kind, says nothing about the others */
  const mine=takeUp(rec.filter(e=>key(e)===val)),rest=takeUp(rec.filter(e=>key(e)&&key(e)!==val));
  return{...mine,rest:rest.dodge,avoid:mine.days>=RULE.days&&mine.dodge>=RULE.dodge&&mine.dodge-rest.dodge>=RULE.above}};
 const kind={},point={},unit={};
 for(const k of Object.keys(KINDS))kind[k]=test(e=>e.kind,k);
 for(const u of new Set(pts.map(p=>p.unit)))unit[u]=test(e=>e.sp&&PT[e.sp].unit,u);
 for(const id of new Set(rec.map(e=>e.sp).filter(Boolean)))point[id]=test(e=>e.sp,id);
 return{kind,point,unit}}

/* Everything the screens need. s: {course, tier, status:{P1:'done'|'now'|'next'}} */
function report(log,s,now){
 const pts=route(s),taught=u=>(s.status[u]||'next')!=='next',M={};for(const p of pts)M[p.id]=mastery(p,log,now,s.tier);
 const avg=a=>a.length?a.reduce((x,p)=>x+M[p.id].m,0)/a.length:0;
 const units=UNITS.map(([u,name,paper])=>{const a=pts.filter(p=>p.unit===u);return{u,name,paper,pts:a,m:avg(a),tried:a.filter(p=>M[p.id].n>0).length}}).filter(x=>x.pts.length);
 const av=avoidance(log,now,taught,pts),inR=new Set(pts.map(p=>p.id));
 const kinds=Object.keys(KINDS).map(k=>{const e=log.filter(e=>e.t<=now&&now-e.t<=90*DAY&&e.kind===k&&inR.has(e.sp)&&worth(e)>0),x=e.reduce((a,b)=>a+worth(b),0),g=e.reduce((a,b)=>a+worth(b)*b.got/b.max*RULE.help[b.help||0],0);
  return{k,name:KINDS[k],x,acc:x?g/x:0,...av.kind[k]}});
 const recent=log.filter(e=>e.t<=now&&now-e.t<=21*DAY&&inR.has(e.sp)&&worth(e)>0),tot=recent.reduce((a,e)=>a+e.max,0);
 const comfort=pts.map(p=>({p,x:recent.filter(e=>e.sp===p.id).reduce((a,e)=>a+e.max,0)})).filter(c=>tot>=40&&c.x>=2*RULE.proof&&c.x/tot>=.15&&M[c.p.id].state==='secure').sort((a,b)=>b.x-a.x).map(c=>({...c,share:c.x/tot}));
 /* rest: recently turned down or just practised (a weak spot check isn't practice), so tonight's list doesn't nag or repeat itself */
 const rest={};for(const e of log)if(e.t<=now&&inR.has(e.sp)&&e.src!=='check'){const d=(now-e.t)/DAY;if(d<4&&e.end!=='done')rest[e.sp]=(rest[e.sp]||1)*.8;else if(d<2&&e.end==='done')rest[e.sp]=Math.min(rest[e.sp]||1,.4)}
 return{pts,M,units,av,rest,kinds,comfort,taught,all:avg(pts),papers:[1,2].map(n=>avg(pts.filter(p=>UNITS.find(u=>u[0]===p.unit)[2]===n)))}}

/* Tonight: three small jobs. Something fading, the biggest useful gap, and one thing they keep putting off, made easy to start. */
/* can(p,kind): is there anything built for that? Jobs are only ever made from what can be opened. */
function tonight(r,s,no=new Set(),can=()=>true){
 const {M,av}=r,rs=p=>r.rest[p.id]||1,pool=r.pts.filter(p=>r.taught(p.unit)&&!no.has(p.id)),plan=[],used=new Set();
 const push=(p,why,kind,mins,job)=>{if(p&&!used.has(p.id)){used.add(p.id);plan.push({p,why,kind,mins,job})}};
 const best=(a,f)=>a.map(p=>[f(p),p]).sort((x,y)=>y[0]-x[0]).filter(x=>x[0]>0).map(x=>x[1])[0];
 const dodgedK=r.kinds.filter(k=>k.avoid).sort((a,b)=>b.dodge-a.dodge);
 const ks=p=>{const k=[...p.kinds].filter(k=>can(p,k));return k.length?k:['f']};
 const freshKind=(p,not)=>ks(p).filter(k=>!not.includes(k)).sort((a,b)=>(M[p.id].byKind[a]||[0,0])[1]-(M[p.id].byKind[b]||[0,0])[1])[0]||ks(p)[0];
 const no2=dodgedK.map(k=>k.k);
 push(best(pool,p=>M[p.id].state==='fading'?(M[p.id].peak-M[p.id].m)*rs(p):0),'fading',null,5,'warm');
 const need=p=>{const m=M[p.id];return rs(p)*(1-m.m)*(m.state==='early'&&m.acc<.5?1.3:{work:1.35,early:1.1,new:1,on:1,fading:.7,secure:.2}[m.state])*(s.status[p.unit]==='now'?1.5:1)*(av.point[p.id]?.avoid?1.9:av.unit[p.unit]?.avoid?1.25:1)};
 push(best(pool.filter(p=>!used.has(p.id)),need),'need',null,10,'main');
 let small=null;
 for(const k of dodgedK){const c=best(pool.filter(p=>!used.has(p.id)&&p.kinds.includes(k.k)&&can(p,k.k)&&M[p.id].acc>=.6),p=>M[p.id].m*rs(p));if(c){small=[c,k.k];break}}
 if(small)push(small[0],'putoff',small[1],5,'small');
 else{const c=best(pool.filter(p=>!used.has(p.id)&&av.point[p.id]?.avoid),need);push(c||best(pool.filter(p=>!used.has(p.id)),need),c?'putoffpoint':'need',null,5,'small')}
 while(plan.length<3){const c=best(pool.filter(p=>!used.has(p.id)),need);if(!c)break;push(c,'need',null,5,'small')}
 for(const x of plan)x.kind=x.kind||(x.job==='warm'?ks(x.p).sort((a,b)=>(M[x.p.id].byKind[b]||[0,0])[1]-(M[x.p.id].byKind[a]||[0,0])[1])[0]:freshKind(x.p,no2));
 return plan}

/* ---------- turning results from the drill and the practice lesson into this format ---------- */
const EQSP={Ek:'4.1.1.2',Ep:'4.1.1.2',Ee:'4.1.1.2',shc:'4.1.1.3',PE:'4.1.1.4',PW:'4.1.1.4',effE:'4.1.2.2',effP:'4.1.2.2',QIt:'4.2.1.2',EQV:'4.2.4.2',VIR:'4.2.1.3',PVI:'4.2.4.1',PI2R:'4.2.4.1',EPt:'4.2.4.2',rho:'4.3.1.1',mL:'4.3.2.3',pV:'4.3.3.2',Wmg:'4.5.1.3',WFs:'4.5.2',Fke:'4.5.3',MFd:'4.5.4',pFA:'4.5.5.1.1',phg:'4.5.5.1.2',svt:'4.5.6.1.2',avt:'4.5.6.1.5',suvat:'4.5.6.1.5',Fma:'4.5.6.2.2',pmv:'4.5.7.1',Fmv:'4.5.7.3',T1f:'4.6.1.2',vfl:'4.6.1.2',mag:'4.6.2.5',FBIl:'4.7.2.2',VpVs:'4.7.3.4',VpIp:'4.7.3.4'};
const eqPoint=(id,course)=>id==='VpIp'&&course!=='P'?'4.2.4.3':EQSP[id];
/* One drill question. res is what mark() returned, or null if it was never marked. Marks go to the skill that earned them. */
function fromDrill(q,res,o){
 const of=m=>/rearr/.test(m)?'r':m==='conv'?'u':'c',end=o.end||'done',pts=[...new Set(q.ids.map(i=>eqPoint(i,o.course)))],by={};
 q.marks.forEach((m,i)=>{const k=of(m[0]);by[k]=by[k]||[0,0];by[k][0]+=end==='done'&&res&&res.got[i]?1:0;by[k][1]++});
 return pts.flatMap(sp=>Object.entries(by).map(([kind,[g,x]])=>({t:o.t,src:'drill',sp,kind,lvl:o.lvl||'Stretch',end,got:g/pts.length,max:x/pts.length,help:0,mins:(o.secs||0)/60*x/q.marks.length/pts.length,eq:q.ids.filter(i=>eqPoint(i,o.course)===sp)})))}
/* Equation fluency: how well and how recently each equation has gone in the drill. Kept apart from mastery, which it can only part fill (RULE.drill).
   ids: the equations on their course. An older answer with no equation on it counts for the skill, and for the equation only when its spec point has just one. */
const FLU={look:90,judge:6,fluent:.8,weak:.6,days:2,skill:{c:'Using the equation',r:'Rearranging',u:'Changing units',f:'Symbols and units'}};
function fluency(log,ids,course,now){
 const at={},eq={},skill={};for(const i of ids)(at[eqPoint(i,course)]=at[eqPoint(i,course)]||[]).push(i);
 for(const e of log){if(e.src!=='drill'||e.end!=='done'||!(e.max>0)||e.t>now||now-e.t>FLU.look*DAY||!FLU.skill[e.kind])continue;
  const g=e.got*RULE.help[e.help||0],named=Array.isArray(e.eq)?e.eq.filter(i=>ids.includes(i)):(at[e.sp]||[]).length===1?at[e.sp]:[];if(!named.length&&!at[e.sp])continue;
  const k=skill[e.kind]=skill[e.kind]||{got:0,max:0};k.got+=g;k.max+=e.max;
  for(const i of named){const o=eq[i]=eq[i]||{got:0,max:0,days:{},last:0};o.got+=g/named.length;o.max+=e.max/named.length;o.days[dayOf(e.t)]=1;o.last=Math.max(o.last,e.t)}}
 for(const o of Object.values(eq)){const a=o.got/o.max;o.days=Object.keys(o.days).length;o.state=o.max<FLU.judge-1e-9?'few':a>=FLU.fluent-1e-9?o.days>=FLU.days?'fluent':'nearly':a<FLU.weak?'weak':'nearly'}
 return{eq,skill,fluent:ids.filter(i=>eq[i]&&eq[i].state==='fluent'),weak:ids.filter(i=>eq[i]&&eq[i].state==='weak').sort((a,b)=>eq[a].got/eq[a].max-eq[b].got/eq[b].max),tried:ids.filter(i=>eq[i])}}
/* Settings that dodge: rearranging or unit changes at "None", or an equation switched off. */
function fromDrillSettings(set,allIds,o){
 const ids=allIds.filter(i=>!set.eq.includes(i)),on=[...new Set(set.eq.map(i=>eqPoint(i,o.course)))],out=[],off=(sp,kind)=>out.push({t:o.t,src:'drill',sp,kind,end:'off',got:0,max:0});
 /* a hand-picked short list is choosing what to practise, so it only counts when most equations are on */
 if(set.eq.length>=allIds.length/2)for(const sp of new Set(ids.map(i=>eqPoint(i,o.course))))if(!on.includes(sp))off(sp,'c');
 if(set.re===0&&on[0])off(on[0],'r');if((set.cv===0||!set.conv.length)&&on[0])off(on[0],'u');return out}
/* A finished practice lesson, from its saved state S and its CONTENT. */
function fromLesson(C,S,o){
 const out=[],add=(kind,lvl,got,max,help,src,soft)=>out.push({t:o.t,src:src||'lesson',sp:o.sp,kind,lvl,end:'done',got,max,help,soft:!!soft,mins:1});
 const kindOf=s=>/graph/i.test(s||'')?'g':/meaning|random|definition/i.test(s||'')?'f':'c';
 for(const g of C.guided){const s=S.guided[g.id];if(s&&s.done)add(kindOf(g.skill),'Core',s.ok?1:0,1,s.ok?(s.hint||s.tries?1:0):0)}
 for(const w of C.own){const s=S.own[w.id];if(s&&s.done)add(kindOf(w.skill),w.tier,s.ok?2:0,2,s.ok&&s.tries?1:0)}
 if(S.wr&&S.wr.shown)add('e','Stretch',S.wr.ticks.filter(Boolean).length,C.written.marks,0,'lesson',true);
 for(const c of C.checkpoint){const a=S.cp&&S.cp[c.id];if(a!=null)add(kindOf(c.skill),'Stretch',c.options[a].ok?1:0,1,0,'checkpoint',true)}
 return out}

/* A made-up student. The record is generated, always the same, and dated backwards from today. */
const SAMPLE_STATUS={P1:'done',P2:'done',P3:'done',P4:'done',P5:'now',P6:'next',P7:'done',P8:'next'};
function sampleLog(now){
 let a=20261222;const R=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const pick=l=>l[Math.floor(R()*l.length)],log=[],noon=new Date(now);noon.setHours(17,0,0,0);
 const yes={f:.93,c:.95,r:.42,u:.85,g:.88,p:.85,e:.8,s:.18},skill={f:.88,c:.92,r:.8,u:.84,g:.82,p:.78,e:.68,s:.7};
 const adj={P1:.08,P2:-.08,P3:.04,P4:.03,P5:0,P7:-.3},own={'4.2.2':-.32,'4.2.1.4':-.22,'4.1.1.2':.12,'4.4.2.3':.1,'4.3.2.3':-.2,'4.7.2.1':-.12};
 /* what they were revising, by weeks ago */
 const plan=[[14,['P1']],[13,['P1','P4']],[12,['P4','P1']],[11,['P4']],[10,['P3','P4']],[9,['P3','P2']],[8,['P2','P3']],[7,['P2','P7']],[6,['P2','P1']],[5,['P2','P7','P4']],[4,['P5','P2']],[3,['P5','P2','P1']],[2,['P5','P1','P2']],[1,['P5','P4','P2']],[0,['P5']]];
 for(const [w,us] of plan)for(const d of [6,4,2,1]){if(w===0&&d>4)continue;const day=w*7+d-(w===0?0:0);
  for(let j=0;j<5;j++){const u=us[(j+d)%us.length];let ps=SPEC.filter(p=>p.unit===u&&p.id!=='4.2.5.1'&&!p.id.startsWith('4.4.4')&&!/^4\.5\.(6|7|4|5)/.test(p.id));
   if(w<7&&R()<.3)ps=SPEC.filter(p=>p.id==='4.1.1.2'||p.id==='4.1.1.4');if(w>0&&w<7&&j===4)ps=SPEC.filter(p=>p.id==='4.2.2');
   const p=pick(ps),k=pick([...p.kinds]);let y=yes[k]*(p.id==='4.2.2'?.3:p.unit==='P2'?.85:1)*(p.id==='4.1.1.2'?1.08:1);
   const t=noon-day*DAY+j*6e5,lvl=pick(['Core','Stretch','Stretch','Challenge']),max=k==='s'?6:pick([4,5,6,8]),src=pick(['lesson','drill','lesson','checkpoint']);
   if(R()>y){log.push({t,src,sp:p.id,kind:k,lvl,end:R()<.55?'later':R()<.7?'skipped':'left',got:0,max:0,mins:0});continue}
   const s=Math.max(.05,Math.min(1,skill[k]+(adj[p.unit]||0)+(own[p.id]||0)-(lvl==='Challenge'?.08:0)+(R()-.5)*.3));
   log.push({t,src,sp:p.id,kind:k,lvl,end:'done',got:Math.round(max*s),max,help:R()<.1?1:0,soft:src==='checkpoint',mins:Math.round(max*1.2)})}}
 return log.sort((x,y)=>x.t-y.t)}

/* Made by makewhere.js. Don't edit. {course+tier: {tool: {spec point: kinds of question it has there}}} */
const WHERE={"CF":{"drill":{"4.1.1.2":"cru","4.1.1.3":"cru","4.1.1.4":"cru","4.1.2.2":"cru","4.2.1.2":"cru","4.2.4.2":"cru","4.2.1.3":"cru","4.2.4.1":"cru","4.3.1.1":"cru","4.3.2.3":"cru","4.5.1.3":"cru","4.5.2":"cru","4.5.3":"cru","4.5.6.1.2":"cru","4.5.6.1.5":"cru","4.5.6.2.2":"cru","4.6.1.2":"cru"},"graph":{"4.1.1.2":"g","4.1.1.3":"g","4.1.1.4":"g","4.2.1.2":"g","4.2.1.3":"g","4.2.1.4":"g","4.3.1.1":"g","4.3.2.3":"g","4.4.2.3":"g","4.5.1.3":"g","4.5.2":"g","4.5.3":"g","4.5.6.1.4":"g","4.5.6.1.5":"g","4.5.6.2.2":"g","4.6.1.2":"g"},"spot":{"4.1.1.2":"cu","4.1.1.4":"cue","4.1.2.2":"c","4.1.1.3":"cg","4.1.2.1":"eg","4.1.3":"e","4.1.1.1":"e","4.3.1.1":"uceg","4.3.2.3":"ceg","4.3.3.1":"e","4.3.1.2":"e","4.3.2.2":"g","4.4.1.2":"ce","4.4.2.3":"ceg","4.4.2.2":"c","4.4.2.4":"e","4.4.1.1":"e","4.4.2.1":"e"},"cards":{"4.4.1.1":"fce","4.4.1.2":"fce","4.4.1.3":"fe","4.4.2.1":"fec","4.4.2.2":"fce","4.4.2.3":"ecfg","4.4.2.4":"fe","4.3.1.1":"fce","4.3.1.2":"fce","4.3.2.1":"ef","4.3.2.2":"fec","4.3.2.3":"efcg","4.3.3.1":"fe","4.1.1.1":"fe","4.1.1.2":"fc","4.1.1.3":"fce","4.1.1.4":"efc","4.1.2.1":"fge","4.1.2.2":"fce","4.1.3":"fe","4.2.1.1":"f","4.2.1.2":"efc","4.2.1.3":"fcge","4.2.1.4":"egfc","4.2.2":"fce","4.2.3.1":"fgc","4.2.3.2":"fe","4.2.4.1":"fc","4.2.4.2":"fc","4.2.4.3":"fec","4.7.1.1":"f","4.7.1.2":"efg","4.7.2.1":"fge","4.5.1.1":"fg","4.5.1.2":"f","4.5.1.3":"fc","4.5.1.4":"ecf","4.5.2":"efc","4.5.3":"fcge","4.5.6.1.1":"fec","4.5.6.1.2":"fce","4.5.6.1.3":"fe","4.5.6.1.4":"g","4.5.6.1.5":"fcge","4.5.6.2.1":"e","4.5.6.2.2":"fce","4.5.6.2.3":"fe","4.5.6.3.1":"fce","4.5.6.3.2":"fce","4.5.6.3.3":"fe","4.5.6.3.4":"e","4.6.1.1":"fe","4.6.1.2":"fce","4.6.2.1":"fe","4.6.2.2":"fe","4.6.2.3":"fc","4.6.2.4":"f"},"prac":{"4.1.1.3":"p","4.1.2.1":"p","4.2.1.3":"p","4.2.2":"p","4.2.1.4":"p","4.3.1.1":"p","4.5.3":"p","4.5.6.2.2":"p","4.6.1.2":"p","4.6.2.2":"p"},"exam":{"4.1.1.1": "fe", "4.1.2.1": "feg", "4.1.1.2": "cer", "4.1.1.4": "cferu", "4.1.1.3": "crfpse", "4.1.2.2": "cer", "4.1.3": "fegs", "4.2.2": "fcesrp", "4.2.1.2": "fcu", "4.2.1.4": "epgf", "4.2.1.3": "crep", "4.2.4.1": "crf", "4.2.4.2": "ucef", "4.2.3.2": "fe", "4.2.1.1": "pf", "4.2.4.3": "feu", "4.2.3.1": "f", "4.3.1.1": "cefsupgr", "4.3.1.2": "fe", "4.3.2.1": "f", "4.3.2.2": "ecfr", "4.3.2.3": "cfegs", "4.3.3.1": "fe", "4.4.1.1": "fcu", "4.4.1.2": "cfe", "4.4.1.3": "fes", "4.4.2.1": "fgeps", "4.4.2.2": "cef", "4.4.2.3": "fcge", "4.4.2.4": "ef", "4.5.1.1": "fg", "4.5.1.2": "fe", "4.5.1.3": "cfr", "4.5.1.4": "fce", "4.5.2": "cfeur", "4.5.3": "cfepgus", "4.5.6.1.1": "fg", "4.5.6.1.2": "cfure", "4.5.6.1.4": "cg", "4.5.6.1.5": "cfg", "4.5.6.2.1": "fe", "4.5.6.2.2": "cfrs", "4.5.6.2.3": "fe", "4.5.6.3.1": "cf", "4.5.6.3.2": "fpc", "4.5.6.3.3": "fs", "4.6.1.1": "fe", "4.6.1.2": "cfurspeg", "4.6.2.1": "f", "4.6.2.4": "fs", "4.6.2.3": "feu", "4.6.2.2": "fgep", "4.7.1.1": "fep", "4.7.1.2": "fpeg", "4.7.2.1": "efsgp"}},"CH":{"drill":{"4.1.1.2":"cru","4.1.1.3":"cru","4.1.1.4":"cru","4.1.2.2":"cru","4.2.1.2":"cru","4.2.4.2":"cru","4.2.1.3":"cru","4.2.4.1":"cru","4.3.1.1":"cru","4.3.2.3":"cru","4.5.1.3":"cru","4.5.2":"cru","4.5.3":"cru","4.5.6.1.2":"cru","4.5.6.1.5":"cru","4.5.6.2.2":"cru","4.5.7.1":"cru","4.6.1.2":"cru","4.7.2.2":"cru","4.2.4.3":"cru"},"graph":{"4.1.1.2":"g","4.1.1.3":"g","4.1.1.4":"g","4.2.1.2":"g","4.2.1.3":"g","4.2.1.4":"g","4.3.1.1":"g","4.3.2.3":"g","4.4.2.3":"g","4.5.1.3":"g","4.5.2":"g","4.5.3":"g","4.5.6.1.4":"g","4.5.6.1.5":"g","4.5.6.2.2":"g","4.5.7.1":"g","4.6.1.2":"g","4.7.2.2":"g"},"spot":{"4.1.1.2":"cu","4.1.1.4":"cueg","4.1.2.2":"c","4.1.1.3":"cg","4.1.2.1":"eg","4.1.3":"e","4.1.1.1":"e","4.3.1.1":"uceg","4.3.2.3":"ceg","4.3.2.2":"cg","4.3.3.1":"e","4.3.1.2":"e","4.3.2.1":"e","4.4.1.2":"ce","4.4.2.3":"ceg","4.4.2.2":"c","4.4.2.4":"e","4.4.1.1":"e","4.4.2.1":"e"},"cards":{"4.4.1.1":"fce","4.4.1.2":"fce","4.4.1.3":"fe","4.4.2.1":"fec","4.4.2.2":"fce","4.4.2.3":"ecfg","4.4.2.4":"fe","4.3.1.1":"fce","4.3.1.2":"fce","4.3.2.1":"ef","4.3.2.2":"fec","4.3.2.3":"efcg","4.3.3.1":"fe","4.1.1.1":"fe","4.1.1.2":"fc","4.1.1.3":"fce","4.1.1.4":"efc","4.1.2.1":"fge","4.1.2.2":"fce","4.1.3":"fe","4.2.1.1":"f","4.2.1.2":"efc","4.2.1.3":"fcge","4.2.1.4":"egfc","4.2.2":"fce","4.2.3.1":"fgc","4.2.3.2":"fe","4.2.4.1":"fc","4.2.4.2":"fc","4.2.4.3":"fec","4.7.1.1":"f","4.7.1.2":"efg","4.7.2.1":"fge","4.7.2.2":"fc","4.7.2.3":"e","4.5.1.1":"fg","4.5.1.2":"f","4.5.1.3":"fc","4.5.1.4":"ecfg","4.5.2":"efc","4.5.3":"fcge","4.5.6.1.1":"fec","4.5.6.1.2":"fce","4.5.6.1.3":"fe","4.5.6.1.4":"g","4.5.6.1.5":"fcge","4.5.6.2.1":"ef","4.5.6.2.2":"fce","4.5.6.2.3":"fe","4.5.6.3.1":"fce","4.5.6.3.2":"fce","4.5.6.3.3":"fe","4.5.6.3.4":"ec","4.5.7.1":"fc","4.5.7.2":"fce","4.6.1.1":"fe","4.6.1.2":"fce","4.6.2.1":"fe","4.6.2.2":"fe","4.6.2.3":"fec","4.6.2.4":"fe"},"prac":{"4.1.1.3":"p","4.1.2.1":"p","4.2.1.3":"p","4.2.2":"p","4.2.1.4":"p","4.3.1.1":"p","4.5.3":"p","4.5.6.2.2":"p","4.6.1.2":"p","4.6.2.2":"p"},"exam":{"4.1.1.1": "fe", "4.1.2.1": "feg", "4.1.1.2": "ceur", "4.1.1.4": "cferu", "4.1.1.3": "crgpfse", "4.1.2.2": "ceru", "4.1.3": "fegs", "4.2.2": "fcesrp", "4.2.1.2": "fcu", "4.2.1.4": "epgfs", "4.2.1.3": "creup", "4.2.4.1": "crfu", "4.2.4.2": "ucefr", "4.2.3.2": "fe", "4.2.1.1": "pf", "4.2.4.3": "feurc", "4.2.3.1": "f", "4.3.1.1": "cefsuprg", "4.3.1.2": "fe", "4.3.2.1": "fe", "4.3.2.2": "ecfr", "4.3.2.3": "cfeurgs", "4.3.3.1": "fe", "4.4.1.1": "fcu", "4.4.1.2": "cfe", "4.4.1.3": "fes", "4.4.2.1": "fgeps", "4.4.2.2": "cef", "4.4.2.3": "fcge", "4.4.2.4": "ef", "4.5.1.1": "fg", "4.5.1.2": "fe", "4.5.1.3": "cfr", "4.5.1.4": "fceg", "4.5.2": "cefur", "4.5.3": "cfepgusr", "4.5.6.1.1": "fg", "4.5.6.1.2": "cfure", "4.5.6.1.3": "fe", "4.5.6.1.4": "cge", "4.5.6.1.5": "cfgr", "4.5.6.2.1": "fe", "4.5.6.2.2": "cfrsgpe", "4.5.6.2.3": "fe", "4.5.6.3.1": "cfg", "4.5.6.3.2": "fpc", "4.5.6.3.3": "fs", "4.5.6.3.4": "ecrf", "4.5.7.1": "cer", "4.5.7.2": "fe", "4.6.1.1": "fe", "4.6.1.2": "cfurspeg", "4.6.2.1": "f", "4.6.2.4": "fes", "4.6.2.3": "feu", "4.6.2.2": "fegp", "4.7.1.1": "fep", "4.7.1.2": "fpeg", "4.7.2.1": "efsgp", "4.7.2.2": "fecrug", "4.7.2.3": "efs"}},"PF":{"drill":{"4.1.1.2":"cru","4.1.1.3":"cru","4.1.1.4":"cru","4.1.2.2":"cru","4.2.1.2":"cru","4.2.4.2":"cru","4.2.1.3":"cru","4.2.4.1":"cru","4.3.1.1":"cru","4.3.2.3":"cru","4.3.3.2":"cru","4.5.1.3":"cru","4.5.2":"cru","4.5.3":"cru","4.5.4":"cru","4.5.5.1.1":"cru","4.5.6.1.2":"cru","4.5.6.1.5":"cru","4.5.6.2.2":"cru","4.6.1.2":"cru","4.6.2.5":"cru"},"graph":{"4.1.1.2":"g","4.1.1.3":"g","4.1.1.4":"g","4.1.2.1":"g","4.2.1.2":"g","4.2.1.3":"g","4.2.1.4":"g","4.3.1.1":"g","4.3.2.3":"g","4.3.3.2":"g","4.4.2.3":"g","4.5.1.3":"g","4.5.2":"g","4.5.3":"g","4.5.6.1.4":"g","4.5.6.1.5":"g","4.5.6.2.2":"g","4.6.1.2":"g","4.8.2":"g"},"spot":{"4.1.1.2":"cu","4.1.1.4":"cue","4.1.2.2":"c","4.1.1.3":"cg","4.1.2.1":"eg","4.1.3":"e","4.1.1.1":"e","4.3.1.1":"uceg","4.3.2.3":"ceg","4.3.3.2":"c","4.3.3.1":"e","4.3.1.2":"e","4.3.2.2":"g","4.4.1.2":"ce","4.4.2.3":"ceg","4.4.2.2":"c","4.4.2.4":"e","4.4.1.1":"e","4.4.2.1":"e"},"cards":{"4.4.1.1":"fce","4.4.1.2":"fce","4.4.1.3":"fe","4.4.2.1":"fec","4.4.2.2":"fce","4.4.2.3":"ecfg","4.4.2.4":"fe","4.4.3.1":"fce","4.4.3.2":"fec","4.4.3.3":"fe","4.4.4.1":"ef","4.4.4.2":"ef","4.3.1.1":"fce","4.3.1.2":"fce","4.3.2.1":"ef","4.3.2.2":"fec","4.3.2.3":"efcg","4.3.3.1":"fe","4.3.3.2":"fce","4.1.1.1":"fe","4.1.1.2":"fc","4.1.1.3":"fce","4.1.1.4":"efc","4.1.2.1":"fge","4.1.2.2":"fce","4.1.3":"fe","4.2.1.1":"f","4.2.1.2":"efc","4.2.1.3":"fcge","4.2.1.4":"egfc","4.2.2":"fce","4.2.3.1":"fgc","4.2.3.2":"fe","4.2.4.1":"fc","4.2.4.2":"fc","4.2.4.3":"fec","4.2.5.1":"fe","4.2.5.2":"ef","4.7.1.1":"f","4.7.1.2":"efg","4.7.2.1":"fge","4.5.1.1":"fg","4.5.1.2":"f","4.5.1.3":"fc","4.5.1.4":"ecf","4.5.2":"efc","4.5.3":"fcge","4.5.4":"fce","4.5.5.1.1":"fce","4.5.5.2":"fe","4.5.6.1.1":"fec","4.5.6.1.2":"fce","4.5.6.1.3":"fe","4.5.6.1.4":"g","4.5.6.1.5":"fcge","4.5.6.2.1":"e","4.5.6.2.2":"fce","4.5.6.2.3":"fe","4.5.6.3.1":"fce","4.5.6.3.2":"fce","4.5.6.3.3":"fe","4.5.6.3.4":"e","4.6.1.1":"fe","4.6.1.2":"fce","4.6.1.3":"fce","4.6.2.1":"fe","4.6.2.2":"fe","4.6.2.3":"fc","4.6.2.4":"f","4.6.2.5":"fce","4.6.2.6":"fe","4.6.3.1":"fe","4.6.3.2":"fe","4.8.1.1":"fe","4.8.1.2":"fe","4.8.1.3":"fe","4.8.2":"feg"},"prac":{"4.1.1.3":"p","4.1.2.1":"p","4.2.1.3":"p","4.2.2":"p","4.2.1.4":"p","4.3.1.1":"p","4.5.3":"p","4.5.6.2.2":"p","4.6.1.2":"p","4.6.1.3":"p","4.6.2.2":"p"},"exam":{"4.1.1.1": "fe", "4.1.2.1": "fegp", "4.1.1.2": "cer", "4.1.1.4": "cferu", "4.1.1.3": "crfpse", "4.1.2.2": "cer", "4.1.3": "fegs", "4.2.2": "fcesrp", "4.2.1.2": "fcu", "4.2.1.4": "epgf", "4.2.1.3": "crep", "4.2.4.1": "crf", "4.2.4.2": "ucef", "4.2.3.2": "fe", "4.2.1.1": "pf", "4.2.4.3": "feu", "4.2.3.1": "f", "4.2.5.1": "ef", "4.3.1.1": "cefsupgr", "4.3.1.2": "fe", "4.3.2.1": "f", "4.3.2.2": "ecfr", "4.3.2.3": "cfegs", "4.3.3.1": "fe", "4.3.3.2": "ref", "4.4.1.1": "fcu", "4.4.1.2": "cfe", "4.4.1.3": "fes", "4.4.2.1": "fgeps", "4.4.2.2": "cef", "4.4.2.3": "fcge", "4.4.2.4": "ef", "4.4.3.1": "feuc", "4.4.3.3": "sfe", "4.4.4.1": "fe", "4.4.4.2": "fe", "4.5.1.1": "fg", "4.5.1.2": "fe", "4.5.1.3": "cfr", "4.5.1.4": "fce", "4.5.2": "cfeur", "4.5.3": "cfepgus", "4.5.4": "cref", "4.5.5.1.1": "cfe", "4.5.5.2": "ef", "4.5.6.1.1": "fg", "4.5.6.1.2": "cfure", "4.5.6.1.4": "cg", "4.5.6.1.5": "cfge", "4.5.6.2.1": "fe", "4.5.6.2.2": "cfrs", "4.5.6.2.3": "fe", "4.5.6.3.1": "cf", "4.5.6.3.2": "fpc", "4.5.6.3.3": "fs", "4.6.1.1": "fe", "4.6.1.2": "cfurspeg", "4.6.2.1": "f", "4.6.1.3": "fpg", "4.6.2.6": "fe", "4.6.2.4": "fs", "4.6.2.3": "feu", "4.6.2.2": "fgep", "4.6.2.5": "cf", "4.6.3.1": "fe", "4.7.1.1": "fep", "4.7.1.2": "fpeg", "4.7.2.1": "efsgp", "4.8.1.1": "fge", "4.8.1.3": "feg", "4.8.1.2": "fe", "4.8.2": "fegs"}},"PH":{"drill":{"4.1.1.2":"cru","4.1.1.3":"cru","4.1.1.4":"cru","4.1.2.2":"cru","4.2.1.2":"cru","4.2.4.2":"cru","4.2.1.3":"cru","4.2.4.1":"cru","4.3.1.1":"cru","4.3.2.3":"cru","4.3.3.2":"cru","4.5.1.3":"cru","4.5.2":"cru","4.5.3":"cru","4.5.4":"cru","4.5.5.1.1":"cru","4.5.5.1.2":"cru","4.5.6.1.2":"cru","4.5.6.1.5":"cru","4.5.6.2.2":"cru","4.5.7.1":"cru","4.5.7.3":"cru","4.6.1.2":"cru","4.6.2.5":"cru","4.7.2.2":"cru","4.7.3.4":"cru"},"graph":{"4.1.1.2":"g","4.1.1.3":"g","4.1.1.4":"g","4.1.2.1":"g","4.2.1.2":"g","4.2.1.3":"g","4.2.1.4":"g","4.3.1.1":"g","4.3.2.3":"g","4.3.3.2":"g","4.4.2.3":"g","4.5.1.3":"g","4.5.2":"g","4.5.3":"g","4.5.6.1.4":"g","4.5.6.1.5":"g","4.5.6.2.2":"g","4.5.7.1":"g","4.6.1.2":"g","4.7.2.2":"g","4.8.2":"g"},"spot":{"4.1.1.2":"cu","4.1.1.4":"cueg","4.1.2.2":"c","4.1.1.3":"cg","4.1.2.1":"eg","4.1.3":"e","4.1.1.1":"e","4.3.1.1":"uceg","4.3.2.3":"ceg","4.3.3.2":"c","4.3.2.2":"cg","4.3.3.1":"e","4.3.1.2":"e","4.3.3.3":"e","4.3.2.1":"e","4.4.1.2":"ce","4.4.2.3":"ceg","4.4.2.2":"c","4.4.3.1":"cg","4.4.2.4":"e","4.4.1.1":"e","4.4.2.1":"e","4.4.4.1":"e"},"cards":{"4.4.1.1":"fce","4.4.1.2":"fce","4.4.1.3":"fe","4.4.2.1":"fec","4.4.2.2":"fce","4.4.2.3":"ecfg","4.4.2.4":"fe","4.4.3.1":"fce","4.4.3.2":"fec","4.4.3.3":"fe","4.4.4.1":"ef","4.4.4.2":"ef","4.3.1.1":"fce","4.3.1.2":"fce","4.3.2.1":"ef","4.3.2.2":"fec","4.3.2.3":"efcg","4.3.3.1":"fe","4.3.3.2":"fce","4.3.3.3":"fe","4.1.1.1":"fe","4.1.1.2":"fc","4.1.1.3":"fce","4.1.1.4":"efc","4.1.2.1":"fge","4.1.2.2":"fce","4.1.3":"fe","4.2.1.1":"f","4.2.1.2":"efc","4.2.1.3":"fcge","4.2.1.4":"egfc","4.2.2":"fce","4.2.3.1":"fgc","4.2.3.2":"fe","4.2.4.1":"fc","4.2.4.2":"fc","4.2.4.3":"fec","4.2.5.1":"fe","4.2.5.2":"ef","4.7.1.1":"f","4.7.1.2":"efg","4.7.2.1":"fge","4.7.2.2":"fc","4.7.2.3":"e","4.7.2.4":"e","4.7.3.1":"ef","4.7.3.2":"fge","4.7.3.3":"fe","4.7.3.4":"fec","4.5.1.1":"fg","4.5.1.2":"f","4.5.1.3":"fc","4.5.1.4":"ecfg","4.5.2":"efc","4.5.3":"fcge","4.5.4":"fce","4.5.5.1.1":"fce","4.5.5.1.2":"fce","4.5.5.2":"fe","4.5.6.1.1":"fec","4.5.6.1.2":"fce","4.5.6.1.3":"fe","4.5.6.1.4":"g","4.5.6.1.5":"fcge","4.5.6.2.1":"ef","4.5.6.2.2":"fce","4.5.6.2.3":"fe","4.5.6.3.1":"fce","4.5.6.3.2":"fce","4.5.6.3.3":"fe","4.5.6.3.4":"ec","4.5.7.1":"fc","4.5.7.2":"fce","4.5.7.3":"fce","4.6.1.1":"fe","4.6.1.2":"fce","4.6.1.3":"fce","4.6.1.4":"fe","4.6.1.5":"fec","4.6.2.1":"fe","4.6.2.2":"fe","4.6.2.3":"fec","4.6.2.4":"fe","4.6.2.5":"fce","4.6.2.6":"fe","4.6.3.1":"fe","4.6.3.2":"fe","4.8.1.1":"fe","4.8.1.2":"fe","4.8.1.3":"fe","4.8.2":"feg"},"prac":{"4.1.1.3":"p","4.1.2.1":"p","4.2.1.3":"p","4.2.2":"p","4.2.1.4":"p","4.3.1.1":"p","4.5.3":"p","4.5.6.2.2":"p","4.6.1.2":"p","4.6.1.3":"p","4.6.2.2":"p"},"exam":{"4.1.1.1": "fe", "4.1.2.1": "fegp", "4.1.1.2": "ceur", "4.1.1.4": "cferu", "4.1.1.3": "crgpfse", "4.1.2.2": "ceru", "4.1.3": "fegs", "4.2.2": "fcesrp", "4.2.1.2": "fcu", "4.2.1.4": "epgfs", "4.2.1.3": "creup", "4.2.4.1": "crfu", "4.2.4.2": "ucefr", "4.2.3.2": "fe", "4.2.1.1": "pf", "4.2.4.3": "feurc", "4.2.3.1": "f", "4.2.5.1": "ef", "4.2.5.2": "fge", "4.3.1.1": "cefsuprg", "4.3.1.2": "fe", "4.3.2.1": "fe", "4.3.2.2": "ecfr", "4.3.2.3": "cfeurgs", "4.3.3.1": "fe", "4.3.3.2": "ref", "4.3.3.3": "e", "4.4.1.1": "fcu", "4.4.1.2": "cfe", "4.4.1.3": "fes", "4.4.2.1": "fgeps", "4.4.2.2": "cef", "4.4.2.3": "fcge", "4.4.2.4": "ef", "4.4.3.1": "feuc", "4.4.3.2": "e", "4.4.3.3": "sfe", "4.4.4.1": "fe", "4.4.4.2": "fe", "4.5.1.1": "fg", "4.5.1.2": "fe", "4.5.1.3": "cfr", "4.5.1.4": "fceg", "4.5.2": "cefur", "4.5.3": "cfepgusr", "4.5.4": "cref", "4.5.5.1.1": "cfeur", "4.5.5.1.2": "cerf", "4.5.5.2": "ef", "4.5.6.1.1": "fg", "4.5.6.1.2": "cfure", "4.5.6.1.3": "fe", "4.5.6.1.4": "cge", "4.5.6.1.5": "cfgre", "4.5.6.2.1": "fe", "4.5.6.2.2": "cfrsgpe", "4.5.6.2.3": "fe", "4.5.6.3.1": "cfg", "4.5.6.3.2": "fpc", "4.5.6.3.3": "fs", "4.5.6.3.4": "ecrf", "4.5.7.1": "cer", "4.5.7.2": "fre", "4.5.7.3": "cfs", "4.6.1.1": "fe", "4.6.1.2": "cfurspeg", "4.6.2.1": "f", "4.6.1.4": "ef", "4.6.1.3": "fpg", "4.6.2.6": "fe", "4.6.1.5": "fce", "4.6.2.4": "fes", "4.6.2.3": "feu", "4.6.2.2": "fegp", "4.6.2.5": "cfre", "4.6.3.1": "fe", "4.6.3.2": "e", "4.7.1.1": "fep", "4.7.1.2": "fpeg", "4.7.2.1": "efsgp", "4.7.2.2": "fecrug", "4.7.2.3": "efs", "4.7.2.4": "ef", "4.7.3.1": "fec", "4.7.3.2": "fge", "4.7.3.3": "e", "4.7.3.4": "frecs", "4.8.1.1": "fge", "4.8.1.3": "fegc", "4.8.1.2": "fes", "4.8.2": "fegs"}}};
const RPS={"4.1.1.3":["shc","Specific heat capacity"],"4.1.2.1":["insulation","Thermal insulation"],"4.2.1.3":["wire","Resistance of a wire"],"4.2.2":["resistors","Resistors in series and parallel"],"4.2.1.4":["iv","I–V characteristics"],"4.3.1.1":["density","Density"],"4.5.3":["spring","Force and extension"],"4.5.6.2.2":["acceleration","Acceleration"],"4.6.1.2":["waves","Waves"],"4.6.1.3":["light","Reflection and refraction"],"4.6.2.2":["infrared","Infrared radiation"]};
/* how many exam-style marks a sub-topic needs before it's judged, and the lines for strong and weak: exam practice's own numbers */
const EXJ={"judge":6,"strong":0.75,"weak":0.5};

const BANK={"recall": {"4.4.1.1": {"ask": "Write down everything you remember about the structure and size of an atom.", "points": ["An atom has a radius of about 1 × 10⁻¹⁰ m.", "The nucleus is tiny. Its radius is less than 1/10 000 of the atom's radius.", "Nearly all of an atom's mass is in its nucleus.", "An electron can absorb electromagnetic radiation and jump to a higher energy level."]}, "4.4.1.2": {"ask": "Write down everything you remember about atomic number, mass number, isotopes and ions.", "points": ["The atomic number tells you how many protons there are.", "The mass number is protons plus neutrons.", "Isotopes of an element have the same number of protons but different numbers of neutrons.", "Losing one or more outer electrons turns an atom into a positive ion."]}, "4.4.1.3": {"ask": "Write down everything you remember about how the model of the atom has changed over time.", "points": ["In the plum pudding model, negative electrons were dotted through a ball of positive charge.", "Alpha scattering showed that an atom has a tiny, charged nucleus holding most of its mass.", "Bohr's model put the electrons in orbits at set distances from the nucleus.", "Chadwick's work showed that the nucleus contains neutrons."]}, "4.4.2.1": {"ask": "Write down everything you remember about radioactive decay and alpha, beta and gamma radiation.", "points": ["Radioactive decay is a random process in which an unstable nucleus gives out radiation.", "An alpha particle is two protons and two neutrons, the same as a helium nucleus.", "A beta particle is a high speed electron emitted from the nucleus.", "A gamma ray is electromagnetic radiation from the nucleus."]}, "4.4.2.2": {"ask": "Write down everything you remember about how alpha, beta and gamma emission change a nucleus in a nuclear equation.", "points": ["Alpha decay decreases the mass number by 4 and the atomic number by 2.", "Beta decay leaves the mass number unchanged and increases the atomic number by 1.", "Emitting a gamma ray does not change the mass number or the atomic number.", "In beta decay a neutron in the nucleus turns into a proton and an electron."]}, "4.4.2.3": {"ask": "Write down everything you remember about half-life.", "points": ["Half-life is how long it takes for half of the unstable nuclei in a sample to decay.", "It is also how long the activity, or the count rate from the sample, takes to halve.", "Radioactive decay is random, so we cannot predict which nucleus will decay next.", "After two half-lives, one quarter of the original radioactive nuclei remain."]}, "4.4.2.4": {"ask": "Write down everything you remember about the difference between radioactive contamination and irradiation.", "points": ["Contamination means radioactive atoms have got onto or inside something where they aren't wanted.", "Irradiation means nuclear radiation from a source reaches an object.", "An irradiated object does not become radioactive.", "Contamination stays dangerous because the unwanted atoms keep decaying and giving out radiation."]}, "4.4.3.1": {"ask": "Write down everything you remember about background radiation.", "points": ["There is always some radiation around us, wherever we are.", "Rocks and cosmic rays from space are natural sources.", "Nuclear weapons tests and nuclear accidents are man-made sources.", "Your job and where you live both change the dose you get."]}, "4.4.3.2": {"ask": "Write down everything you remember about how the half-life of a radioactive isotope affects the hazard it presents.", "points": ["Half-lives vary hugely, from tiny fractions of a second to billions of years.", "An isotope with a short half-life decays quickly, so its activity falls quickly.", "An isotope with a long half-life stays radioactive for a long time.", "With a long half-life the hazard lasts longer, but for the same number of nuclei the activity is lower."]}, "4.4.3.3": {"ask": "Write down everything you remember about how nuclear radiation is used in medicine.", "points": ["A radioactive tracer lets doctors see how an organ inside the body is working.", "Radiation can kill cancer cells or stop them growing.", "A medical tracer should have a short half-life so the dose to the patient is small.", "A tracer should emit gamma rays because they can pass out of the body to a detector."]}, "4.4.4.1": {"ask": "Write down everything you remember about nuclear fission.", "points": ["Fission is when a large, unstable nucleus, such as uranium, splits.", "The nucleus usually has to absorb a neutron first.", "It makes two smaller nuclei, two or three neutrons and gamma rays.", "Those neutrons can go on to split more nuclei, which is a chain reaction."]}, "4.4.4.2": {"ask": "Write down everything you remember about nuclear fusion.", "points": ["Fusion is when two light nuclei join to make a heavier one.", "Some of the mass can turn into energy, carried away by radiation.", "Stars such as the Sun release energy by nuclear fusion.", "Fusion joins small nuclei together, whereas fission splits a large nucleus apart."]}}, "choice": [], "plan": [{"id": "S5", "sp": "4.4.2.1", "lvl": "Stretch", "q": "Compare alpha particles, beta particles and gamma rays. Your answer should include what each type of radiation is, how far it travels in air, what stops it and how ionising it is. (6 marks)", "points": ["An alpha particle is two protons and two neutrons, the same as a helium nucleus.", "A beta particle is a high speed electron emitted from the nucleus, and a gamma ray is an electromagnetic wave.", "Alpha particles travel only a few centimetres in air and are stopped by a sheet of paper.", "Beta particles travel about a metre in air and are stopped by a few millimetres of aluminium.", "Gamma rays travel a very long way in air and need thick lead or concrete to absorb most of them.", "Alpha is the most strongly ionising, beta is moderately ionising and gamma is the least ionising."]}]};
/* Today's jobs, for any page that shows them. No page code in here. Needs spec.js, tracker.js, where.js and bank.json (BANK).
   Any tool can get the same list the tracker shows:
     const raw=readRecord(), s=studentSettings(raw), t=todayJobs(raw,s,Date.now());
     t.first  true when there's no record yet, so the one job is the weak spot check
     t.jobs   [{p, kind, why, job, mins, tool, done}]  p is the spec point, tool is 'drill'|'graph'|'spot'|'cards'|'prac'|'here'|'exam'
   The list is worked out from what was on record when the day began, so it stays the same all day. "Not tonight" (end 'later') swaps a job,
   and an answer on that spec point ticks it off. 'here' means a few questions on the tracker page itself. */
const TRACKER_KEY='physiq-mastery-v2';
const getKey=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
/* only well-formed results count: anything can write to browser storage */
const cleanRecord=a=>(Array.isArray(a)?a:[]).filter(e=>e&&typeof e.t==='number'&&isFinite(e.t)&&e.end in{...DODGE,timeout:1}&&(e.sp===''||PT[e.sp])&&(e.kind===''||KINDS[e.kind])&&(e.end!=='done'||(e.max>0&&e.got>=0&&e.got<=e.max+1e-9)))
 .map(e=>({...e,got:+e.got||0,max:+e.max||0,mins:+e.mins||0,help:[0,1,2].includes(e.help)?e.help:0})).sort((a,b)=>a.t-b.t);
const readRecord=()=>cleanRecord(getKey('physiq-results-v1'));
/* Course, tier and topics: what they set on the tracker, or else what they told the weak spot check or a paper diagnostic, or else what they've answered questions on. */
function studentSettings(log){
 const own=(getKey(TRACKER_KEY)||{}).own||{},said=['physiq-check-v1','physiq-paper1-v1','physiq-paper2-v1'].map(getKey).filter(x=>x&&'CP'.includes(x.course||'?')),status={};
 const units=new Set([...said.flatMap(x=>Array.isArray(x.units)?x.units:[]),...log.filter(e=>e.sp&&e.end==='done').map(e=>PT[e.sp].unit)]);
 for(const [u] of UNITS)status[u]=(own.status||{})[u]||(units.has(u)?'done':'next');
 return{course:own.course||(said[0]||{}).course||'C',tier:own.tier||(said.find(x=>x.tier==='F'||x.tier==='H')||{}).tier||'H',status,known:!!(own.course||said.length)}}
/* Exam-style marks for each sub-topic, from exam practice (src 'test'). Shown beside mastery and never mixed into it on screen.
   Judged only from EXJ.judge marks, by the same lines exam practice uses. */
const EXAMJOB={gap:3,mins:15};
function examStats(log,now){const sp={};let got=0,max=0;for(const e of log)if(e.src==='test'&&e.end==='done'&&e.sp&&e.t<=now){const o=sp[e.sp]=sp[e.sp]||{got:0,max:0,last:0,lost:{}};o.got+=e.got;o.max+=e.max;got+=e.got;max+=e.max;o.last=Math.max(o.last,e.t);o.lost[e.kind]=(o.lost[e.kind]||0)+e.max-e.got}
 for(const k in sp){const o=sp[k],a=o.got/o.max;o.state=o.max<EXJ.judge?'few':a>=EXJ.strong?'strong':a<EXJ.weak?'weak':'mid'}return{sp,got,max}}
/* The grade range exam practice worked out, or null. share: the student has said a parent can see it. */
function examRange(){const x=getKey('physiq-exam-summary-v1'),r=x&&x.v===1&&x.range,n=v=>Number.isInteger(v)&&v>=0&&v<=9;return{range:r&&n(r.lo)&&n(r.hi)&&r.lo<=r.hi&&r.marks>0?{lo:r.lo,hi:r.hi,marks:r.marks}:null,share:!!(x&&x.shareRange===true)}}
/* One exam job a night at most: the sub-topic going worst in exam questions, once there's been a gap to work on it, and not one they've just practised or turned down. */
function examJob(log,r,s,now,no){const X=examStats(log,now).sp,W=WHERE[s.course+s.tier].exam||{},c=r.pts.filter(p=>X[p.id]&&X[p.id].state==='weak'&&W[p.id]&&r.taught(p.unit)&&!no.has(p.id)&&!r.rest[p.id]&&now-X[p.id].last>=EXAMJOB.gap*DAY).sort((a,b)=>X[a.id].got/X[a.id].max-X[b.id].got/X[b.id].max||X[b.id].max-X[a.id].max)[0];
 return c?{p:c,why:'exam',kind:Object.entries(X[c.id].lost).sort((a,b)=>b[1]-a[1])[0][0],mins:EXAMJOB.mins,job:'main',tool:'exam'}:null}
/* The three jobs. An exam job takes the main place. */
function planFor(log,r,s,now,no=new Set()){const can=(p,k)=>!!toolFor(p,k,s),x=examJob(log,r,s,now,no),plan=tonight(r,s,x?new Set([...no,x.p.id]):no,can);if(!x)return plan;const i=plan.findIndex(j=>j.job==='main');if(i<0)plan.push(x);else plan[i]=x;return plan}
/* Which tool to open for a kind of question on a point. '' when nothing built has it. */
const ORDER={c:['drill','spot','cards'],r:['drill'],u:['drill','spot'],g:['graph','spot','cards'],p:['prac'],f:['cards','here'],e:['spot','cards','here'],s:['here']};
const here=(p,k,s)=>k==='f'?!!BANK.recall[p.id]:k==='s'?BANK.plan.some(b=>b.sp===p.id):BANK.choice.some(c=>c.sp===p.id&&c.kind===k&&(s.tier==='H'||(!c.H&&c.lvl!=='Challenge')));
const toolFor=(p,k,s)=>ORDER[k].find(t=>t==='here'?here(p,k,s):(WHERE[s.course+s.tier][t][p.id]||'').includes(k))||'';
function todayJobs(log,s,now){
 const m=new Date(now);m.setHours(0,0,0,0);const dawn=+m,day=log.filter(e=>e.t>=dawn&&e.t<=now);let base=log.filter(e=>e.t<dawn);
 if(!base.some(e=>worth(e)>0))base=day.filter(e=>e.src==='check');
 if(!base.some(e=>worth(e)>0))return{first:true,jobs:[]};
 const r=report(base,s,now),no=new Set(),plan=planFor(base,r,s,now,no),from=base[0].t>=dawn?Math.max(...base.map(e=>e.t)):dawn-1;
 for(const e of day)if(e.end==='later'&&e.sp&&!no.has(e.sp)){const i=plan.findIndex(j=>j.p.id===e.sp);if(i<0)continue;no.add(e.sp);const j=plan[i],alt=planFor(base,r,s,now,new Set([...no,...plan.map(x=>x.p.id)])),n=alt.find(x=>x.job===j.job)||alt.find(x=>x.tool!=='exam');
  plan.splice(i,1,...(n?[{...n,job:j.job,mins:n.tool?n.mins:j.tool?10:j.mins}]:[]))}
 return{first:false,jobs:plan.map(j=>({...j,tool:j.tool||toolFor(j.p,j.kind,s),done:day.some(e=>e.sp===j.p.id&&e.end==='done'&&e.src!=='check'&&e.t>from)}))}}
/* What to add to a tool's address so that it opens on this job: the practical's own page, or a short set on the one spec point. */
const openOn=(tool,sp)=>tool==='prac'?'#'+RPS[sp][0]:['drill','graph','spot','cards','exam'].includes(tool)?'#sp-'+sp.replace(/\./g,'-'):'';

const KEL={"sine": "<svg class=\"k k-sine\" viewBox=\"0 -100 260 282\" aria-hidden=\"true\"><rect x=\"177\" y=\"-8\" width=\"18\" height=\"10\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><polyline points=\"186,0 190,-34 176,-52 194,-80\" fill=\"none\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><circle cx=\"194\" cy=\"-84\" r=\"7\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><polygon points=\"34,0 226,0 250,24 250,152 226,176 34,176 10,152 10,24\" fill=\"var(--k-body)\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><rect x=\"32\" y=\"24\" width=\"150\" height=\"112\" rx=\"0\" fill=\"var(--k-screen)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"62.0\" y1=\"27\" x2=\"62.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"27\" x2=\"92.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"122.0\" y1=\"27\" x2=\"122.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"27\" x2=\"152.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"52.0\" x2=\"179\" y2=\"52.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"80.0\" x2=\"179\" y2=\"80.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"108.0\" x2=\"179\" y2=\"108.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><path d=\"M40.0,80.0 L41.3,76.5 L42.7,73.0 L44.0,69.7 L45.4,66.5 L46.7,63.5 L48.0,60.8 L49.4,58.4 L50.7,56.4 L52.1,54.7 L53.4,53.4 L54.7,52.5 L56.1,52.1 L57.4,52.1 L58.8,52.5 L60.1,53.4 L61.4,54.7 L62.8,56.4 L64.1,58.4 L65.5,60.8 L66.8,63.5 L68.1,66.5 L69.5,69.7 L70.8,73.0 L72.2,76.5 L73.5,80.0 L74.8,83.5 L76.2,87.0 L77.5,90.3 L78.9,93.5 L80.2,96.5 L81.5,99.2 L82.9,101.6 L84.2,103.6 L85.6,105.3 L86.9,106.6 L88.2,107.5 L89.6,107.9 L90.9,107.9 L92.3,107.5 L93.6,106.6 L94.9,105.3 L96.3,103.6 L97.6,101.6 L99.0,99.2 L100.3,96.5 L101.6,93.5 L103.0,90.3 L104.3,87.0 L105.7,83.5 L107.0,80.0 L108.3,76.5 L109.7,73.0 L111.0,69.7 L112.4,66.5 L113.7,63.5 L115.0,60.8 L116.4,58.4 L117.7,56.4 L119.1,54.7 L120.4,53.4 L121.7,52.5 L123.1,52.1 L124.4,52.1 L125.8,52.5 L127.1,53.4 L128.4,54.7 L129.8,56.4 L131.1,58.4 L132.5,60.8 L133.8,63.5 L135.1,66.5 L136.5,69.7 L137.8,73.0 L139.2,76.5 L140.5,80.0 L141.8,83.5 L143.2,87.0 L144.5,90.3 L145.9,93.5 L147.2,96.5 L148.5,99.2 L149.9,101.6 L151.2,103.6 L152.6,105.3 L153.9,106.6 L155.2,107.5 L156.6,107.9 L157.9,107.9 L159.3,107.5 L160.6,106.6 L161.9,105.3 L163.3,103.6 L164.6,101.6 L166.0,99.2 L167.3,96.5 L168.6,93.5 L170.0,90.3 L171.3,87.0 L172.7,83.5 L174.0,80.0\" fill=\"none\" stroke=\"var(--k-trace)\" stroke-width=\"4.3076923076923075\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"218\" cy=\"50\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"50\" x2=\"209.6\" y2=\"41.6\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><circle cx=\"218\" cy=\"98\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"98\" x2=\"224.8\" y2=\"88.3\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><rect x=\"210\" y=\"128\" width=\"16\" height=\"10\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"32\" y1=\"154\" x2=\"182\" y2=\"154\" stroke=\"var(--k-line)\" stroke-width=\"3\"/></svg>", "spiky": "<svg class=\"k k-spiky\" viewBox=\"0 -100 260 282\" aria-hidden=\"true\"><rect x=\"177\" y=\"-8\" width=\"18\" height=\"10\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><polyline points=\"186,0 186,-46 189,-82\" fill=\"none\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><circle cx=\"189\" cy=\"-88\" r=\"7\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><polygon points=\"34,0 226,0 250,24 250,152 226,176 34,176 10,152 10,24\" fill=\"var(--k-body)\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><rect x=\"32\" y=\"24\" width=\"150\" height=\"112\" rx=\"0\" fill=\"var(--k-screen)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"62.0\" y1=\"27\" x2=\"62.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"27\" x2=\"92.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"122.0\" y1=\"27\" x2=\"122.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"27\" x2=\"152.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"52.0\" x2=\"179\" y2=\"52.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"80.0\" x2=\"179\" y2=\"80.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"108.0\" x2=\"179\" y2=\"108.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><path d=\"M40.0,80.0 L47.4,76.2 L54.9,100.9 L62.3,49.6 L69.8,91.4 L77.2,43.9 L84.7,114.2 L92.1,72.4 L99.6,57.2 L107.0,108.5 L114.4,64.8 L121.9,87.6 L129.3,47.7 L136.8,102.8 L144.2,76.2 L151.7,61.0 L159.1,116.1 L166.6,68.6 L174.0,80.0\" fill=\"none\" stroke=\"var(--k-trace)\" stroke-width=\"4.3076923076923075\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"218\" cy=\"50\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"50\" x2=\"209.6\" y2=\"41.6\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><circle cx=\"218\" cy=\"98\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"98\" x2=\"224.8\" y2=\"88.3\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><rect x=\"210\" y=\"128\" width=\"16\" height=\"10\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"32\" y1=\"154\" x2=\"182\" y2=\"154\" stroke=\"var(--k-line)\" stroke-width=\"3\"/></svg>", "flat": "<svg class=\"k k-flat\" viewBox=\"0 -100 260 282\" aria-hidden=\"true\"><rect x=\"177\" y=\"-8\" width=\"18\" height=\"10\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><polyline points=\"186,0 190,-34 176,-52 194,-80\" fill=\"none\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><circle cx=\"194\" cy=\"-84\" r=\"7\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><polygon points=\"34,0 226,0 250,24 250,152 226,176 34,176 10,152 10,24\" fill=\"var(--k-body)\" stroke=\"var(--k-line)\" stroke-width=\"4\" stroke-linejoin=\"miter\"/><rect x=\"32\" y=\"24\" width=\"150\" height=\"112\" rx=\"0\" fill=\"var(--k-screen)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"62.0\" y1=\"27\" x2=\"62.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"92.0\" y1=\"27\" x2=\"92.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"122.0\" y1=\"27\" x2=\"122.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"152.0\" y1=\"27\" x2=\"152.0\" y2=\"133\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"52.0\" x2=\"179\" y2=\"52.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"80.0\" x2=\"179\" y2=\"80.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><line x1=\"35\" y1=\"108.0\" x2=\"179\" y2=\"108.0\" stroke=\"var(--k-grid)\" stroke-width=\"1\"/><path d=\"M40.0,80.0 L174.0,80.0\" fill=\"none\" stroke=\"var(--k-trace)\" stroke-width=\"4.3076923076923075\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"218\" cy=\"50\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"50\" x2=\"209.6\" y2=\"41.6\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><circle cx=\"218\" cy=\"98\" r=\"14\" fill=\"var(--k-fill)\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><line x1=\"218\" y1=\"98\" x2=\"224.8\" y2=\"88.3\" stroke=\"var(--k-line)\" stroke-width=\"3\"/><rect x=\"210\" y=\"128\" width=\"16\" height=\"10\" fill=\"var(--k-tip)\" stroke=\"var(--k-line)\" stroke-width=\"2.5\"/><line x1=\"32\" y1=\"154\" x2=\"182\" y2=\"154\" stroke=\"var(--k-line)\" stroke-width=\"3\"/></svg>"};
