/* The parent report and the grade ladder. No page code in here. Needs the tracker's scoring files (rules.js).
   Never put in: answers, skips, avoided topics, or a predicted grade. Marks appear for exam practice only, by sub-topic (Dan, 31 Dec 2026). db/01_schema.sql has the matching server rule, parent_summary(). */
const LV=['Core','Stretch','Challenge'],AIM=.7,ENOUGH=12;
const PAPERS=[['Paper 1','2027-05-25'],['Paper 2','2027-06-18']];
/* Combined Science is two GCSEs, so its grades come in pairs: 5-4 sits between 5-5 and 4-4. */
const GRADES=c=>c==='P'?['9','8','7','6','5','4','3','2','1']:Array.from({length:17},(_,i)=>{const n=18-i;return Math.ceil(n/2)+'-'+Math.floor(n/2)});
const gnum=g=>{const a=String(g).split('-').map(Number);return a.reduce((x,y)=>x+y,0)/a.length};
/* Dan's question levels: Core is about grades 3 to 4, Stretch 5 to 6, Challenge 7 to 9. */
const level=g=>gnum(g)<=4?0:gnum(g)<=6?1:2;
const needsHigher=(g,tier)=>!!g&&tier==='F'&&gnum(g)>5;
/* How much they get right at each level, over the last six weeks. m is null until there's enough to go on. */
function ladder(log,st,now){const ids=new Set(route(st).map(p=>p.id));
 return LV.map(name=>{let x=0,g=0;for(const e of log)if(e.lvl===name&&ids.has(e.sp)&&e.t<=now&&now-e.t<=42*DAY){const w=worth(e);x+=w;if(w)g+=w*e.got/e.max*RULE.help[e.help||0]}return{name,x,m:x>=ENOUGH?g/x:null}})}
/* The first level on the way to a grade that isn't there yet, or null when they all are. */
const nextStep=(lad,g)=>lad.slice(0,level(g)+1).find(l=>l.m===null||l.m<AIM)||null;
const word=m=>m>=RULE.secure?'Secure':m>=.4?'Coming together':m>0?'Under way':'Not started';
/* Exam practice, kept apart from drills and flashcards: marks for each sub-topic over the last 12 weeks. A sub-topic is judged from 6 marks, the same rule as the tool. */
const EXAM={look:84,judge:6,strong:.75,weak:.5};
function examFrom(log,now){const l=log.filter(e=>e.src==='test'&&e.end==='done'&&e.sp&&e.max>0&&e.t<=now&&now-e.t<EXAM.look*DAY);if(!l.length)return null;const sp={};let got=0,max=0;for(const e of l){const a=sp[e.sp]=sp[e.sp]||[0,0];a[0]+=e.got;a[1]+=e.max;got+=e.got;max+=e.max}return{got,max,days:new Set(l.map(e=>dayOf(e.t))).size,sp}}
const goodRange=r=>r&&[r.lo,r.hi,r.marks,r.sets].every(Number.isInteger)&&r.lo>=0&&r.lo<=r.hi&&r.hi>0&&r.hi<=9?{lo:r.lo,hi:r.hi,marks:r.marks,sets:r.sets}:null;
function examPart(x,range){if(!x)return null;const o={got:+x.got,max:+x.max,days:+x.days,units:[]};
 for(const id of Object.keys(x.sp).filter(k=>PT[k]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))){const[got,max]=x.sp[id].map(Number),name=nmU(PT[id].unit);let u=o.units.find(v=>v.name===name);if(!u)o.units.push(u={name,got:0,max:0,few:0,pts:[]});u.got+=got;u.max+=max;
  if(max<EXAM.judge)u.few++;else u.pts.push({name:PT[id].name,got,max,word:got/max>=EXAM.strong?'strong':got/max<EXAM.weak?'needs work':'getting there'})}
 const r=goodRange(range);if(r)o.range=r;return o}
const nmU=u=>UNITS.find(x=>x[0]===u)[1];
function weekReport(raw,st,now,range){
 const log=cleanRecord(raw).filter(e=>e.t<=now),done=log.filter(e=>e.end==='done'),within=(a,b)=>done.filter(e=>e.t>now-b*DAY&&e.t<=now-a*DAY),wk=within(0,7);
 const mins=a=>Math.round(a.reduce((s,e)=>s+e.mins,0)),nm=u=>UNITS.find(x=>x[0]===u)[1],o={now,mins:mins(wk),n:wk.length,days:new Set(wk.map(e=>dayOf(e.t))).size};
 o.weeks=Array.from({length:8},(_,i)=>mins(within((7-i)*7,(8-i)*7)));
 const by={},pt={};for(const e of wk)if(e.sp){const u=PT[e.sp].unit,b=by[u]=by[u]||[0,0];b[0]+=e.got;b[1]+=e.max;pt[e.sp]=(pt[e.sp]||0)+e.max}
 o.units=Object.keys(by).sort().map(nm);o.good=[];
 if(st.mastery){const s={course:st.course,tier:st.tier,status:{}},a=report(done,s,now),b=report(done.filter(e=>e.t<=now-28*DAY),s,now-28*DAY),w=report(done.filter(e=>e.t<=now-7*DAY),s,now-7*DAY);
  o.topics=a.units.map((u,i)=>{const was=b.units[i].m,d=u.m-was;return{name:u.name,m:u.m,was,word:word(u.m),move:d>=.05?'up':d<=-.05?'refresh':''}});
  const fresh=a.pts.filter(p=>a.M[p.id].state==='secure'&&w.M[p.id].state!=='secure'&&pt[p.id]);if(fresh.length)o.good.push(`Now secure: ${fresh.slice(0,2).map(p=>p.name).join(', ')}.`);
  const up=o.topics.map((t,i)=>({t,d:a.units[i].m-w.units[i].m})).filter(x=>x.d>=.02).sort((x,y)=>y.d-x.d)[0];if(up)o.good.push(`${up.t.name} moved forward the most this week.`);
  const next=a.units.filter(u=>u.tried&&u.m<RULE.secure).sort((x,y)=>x.m-y.m)[0];if(next)o.next=next.name}
 o.exam=examPart(examFrom(done,now),range);
 const best=Object.entries(by).filter(([,v])=>v[1]>=8&&v[0]/v[1]>=AIM).sort((x,y)=>y[1][0]/y[1][1]-x[1][0]/x[1][1])[0];if(best)o.good.push(`${nm(best[0])} questions went well.`);
 if(o.days>=3)o.good.push(`Practice was spread over ${o.days} days, which helps it stick.`);o.good=o.good.slice(0,2);
 /* Something to ask about: what they practised most this week, so it's fresh and never a surprise test of a weak spot. */
 const ask=Object.entries(pt).filter(([id])=>BANK.recall[id]).sort((x,y)=>y[1]-x[1]||(x[0]<y[0]?-1:1))[0];
 if(ask)o.ask={q:BANK.recall[ask[0]].ask.replace('Write down everything you remember about','Tell me what you remember about'),points:BANK.recall[ask[0]].points};
 if(st.year===11)o.exams=PAPERS.map(([n,d])=>({n,d,days:Math.ceil((new Date(d+'T09:00')-now)/DAY)})).filter(x=>x.days>0);
 if(st.shareGrades&&(st.target||st.aim)){const L=ladder(done,st,now),g=st.target&&nextStep(L,st.target)?st.target:st.aim||st.target,s=nextStep(L,g);o.grades={target:st.target||'',aim:st.aim||'',step:s&&s.name,g}}
 return o}
/* The same report built from what the server hands a parent, parent_summary(), and nothing else. On the real site student and parent both get this one. */
function serverReport(s,st,now){
 const nm=n=>UNITS[+n-1][1],mon=t=>{const d=new Date(t);d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toLocaleDateString('sv')},o={now,mins:+s.minutes,n:s.answers,days:s.days_active,weeks:s.weeks.map(Number),units:s.units.map(nm),good:[]};
 if(s.topics){const T=s.topics,ks=Object.keys(T).sort(),upto=t=>T[ks.filter(k=>k<=mon(t)).pop()]||{},a=upto(now),w=upto(now-7*DAY),b=upto(now-28*DAY),us=UNITS.filter(u=>route({course:st.course,tier:st.tier}).some(p=>p.unit===u[0]));
  o.topics=us.map(([u,name])=>{const m=a[u]||0,was=b[u]||0,d=m-was;return{name,m,was,word:word(m),move:!ks.some(k=>k<=mon(now-28*DAY))?'':d>=.05?'up':d<=-.05?'refresh':''}});
  const up=us.map(([u,name])=>({name,d:(a[u]||0)-(w[u]||0)})).filter(x=>x.d>=.02).sort((x,y)=>y.d-x.d)[0];if(up)o.good.push(`${up.name} moved forward the most this week.`);
  const next=o.topics.filter(t=>t.m>0&&t.m<RULE.secure).sort((x,y)=>x.m-y.m)[0];if(next)o.next=next.name}
 o.exam=examPart(s.exam,s.range);
 if(s.went_well)o.good.push(`${nm(s.went_well)} questions went well.`);if(o.days>=3)o.good.push(`Practice was spread over ${o.days} days, which helps it stick.`);o.good=o.good.slice(0,2);
 const q=BANK.recall[s.most_practised];if(q)o.ask={q:q.ask.replace('Write down everything you remember about','Tell me what you remember about'),points:q.points};
 if(st.year===11)o.exams=PAPERS.map(([n,d])=>({n,d,days:Math.ceil((new Date(d+'T09:00')-now)/DAY)})).filter(x=>x.days>0);
 if(s.grades&&(s.grades.target||s.grades.aspiration)){const{target,aspiration:aim,levels}=s.grades,L=LV.map(name=>({name,m:levels[name]==null?null:+levels[name]})),g=target&&nextStep(L,target)?target:aim||target,x=nextStep(L,g);o.grades={target:target||'',aim:aim||'',step:x&&x.name,g}}
 return o}
if(typeof module!=='undefined')module.exports={weekReport,serverReport,ladder,nextStep,examPart,GRADES,gnum,level,needsHigher,LV};
