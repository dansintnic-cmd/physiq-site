/* The same STORE as store.js, kept in Supabase. Only the public address and public key are in here: every rule about who may see what is in the database.
   window.PORTAL={url,key} is set by the page before this file loads. */
const STORE=(()=>{
 const T='@login.physiq.uk'; /* a student has a username. The login system wants an address, so one is made up from it, and nothing is ever sent there. */
 const sb=supabase.createClient(PORTAL.url,PORTAL.key,{auth:{storageKey:'pp-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 let me=null;const rid=new WeakMap(),must=r=>{if(r.error)throw r.error;return r.data};
 const who=s=>s?{id:s.user.id,student:String(s.user.email||'').endsWith(T)}:null;
 sb.auth.onAuthStateChange((ev,s)=>{me=who(s)});
 const idOf=e=>{let a=0xdeadbeef,b=0x41c6ce57;const s=[e.t,e.src,e.sp,e.kind,e.lvl,e.end,+(+e.got).toFixed(6),+(+e.max).toFixed(6),e.help,e.set||''].join('|');for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(36)+(a>>>0).toString(36)};
 const num=new Map(); /* identical answers in the same millisecond get -1, -2 and so on */
 return{open:async()=>{me=who(must(await sb.auth.getSession()).session);return'on'},me:()=>me,
  signIn:async(name,pw)=>{name=name.trim().toLowerCase();const r=await sb.auth.signInWithPassword({email:name.includes('@')?name:name+T,password:pw});if(r.error)return r.error.status===400?'wrong':r.error.status===429?'wait':'down';me=who(r.data.session);return'ok'},
  signOut:async()=>{num.clear();await sb.auth.signOut({scope:'local'});me=null},
  setPassword:async(student,password)=>{if(password.length<10)return'weak';const r=await sb.functions.invoke('student',{body:{do:'password',student,password}});return r.error?'no':'ok'},
  startTrial:async()=>+new Date(must(await sb.rpc('start_trial'))),
  families:async()=>{const[f,s,p,c]=await Promise.all([sb.from('families').select('id,created_at'),sb.from('students').select('id,family_id,nickname,username,course,tier,year_group').order('created_at'),sb.from('plans').select('*'),me.student?sb.from('choices').select('*'):{data:[]}]);
   const ch=must(c)[0]||{},pl=must(p)[0]||{},st=must(s).map(x=>({id:x.id,nick:x.nickname,user:x.username,course:x.course,tier:x.tier,year:x.year_group,...(me.student?{mastery:ch.mastery,avoid:ch.avoidance,met:ch.met,target:ch.target||'',aim:ch.aspiration||'',shareGrades:ch.share_grades}:{})}));
   const fams=must(f);const id=fams[0]?fams[0].id:s.data[0]&&s.data[0].family_id;return id?[{id,name:'Your account',created:fams[0]?+new Date(fams[0].created_at):0,plan:pl.plan==='full'?'year':pl.plan||'free',until:pl.paid_until?+new Date(pl.paid_until):0,trialUsed:!!pl.trial_used,students:st}]:[]},
  /* A student can change their own choices. The plan is changed by the payment server and by nobody here. */
  saveFamily:async f=>{if(!me.student)return;const s=f.students[0];must(await sb.from('choices').update({mastery:!!s.mastery,avoidance:!!s.avoid,met:!!s.met,target:s.target||null,aspiration:s.aim||null,share_grades:!!s.shareGrades}).eq('student_id',me.id))},
  results:async()=>{const out=[];num.clear();for(let i=0;;i+=1000){const a=must(await sb.from('results').select('*').order('t').order('rid').range(i,i+999));for(const r of a){const e={v:1,t:Math.round(+new Date(r.t)),src:r.src,sp:r.sp,kind:r.kind,lvl:r.lvl,end:r.ending,got:r.got,max:r.max,help:r.help,soft:r.soft,mins:r.mins,...(r.setting?{set:r.setting}:{}),...(r.eq?{eq:r.eq}:{})};rid.set(e,r.rid);const k=idOf(e);num.set(k,(num.get(k)||0)+1);out.push(e)}if(a.length<1000)break}return out.length?[{id:'all',items:out}]:[]},
  addResults:async(sid,items)=>{const send=items.map(e=>{const k=idOf(e),n=(num.get(k)||0)+1;num.set(k,n);return{...e,rid:k+'-'+n}});
   try{for(let i=0;i<send.length;i+=400)must(await sb.rpc('save_results',{items:send.slice(i,i+400)}))}catch(x){for(const s of send){const k=s.rid.replace(/-\d+$/,'');num.set(k,num.get(k)-1)}throw x}},
  setBatch:async(b,keep)=>{const k=new Set(keep),r=b.items.filter(e=>!k.has(e)).map(e=>rid.get(e));for(let i=0;i<r.length;i+=500)must(await sb.rpc('drop_checks',{rids:r.slice(i,i+500)}))},
  /* Kept as a piece of text, exactly as the tool wrote it. */
  progress:async()=>must(await sb.from('progress').select('tool,body,version')).map(p=>({key:p.tool,body:p.body,version:p.version})),
  saveProgress:async(sid,key,body,base)=>{const r=must(await sb.rpc('save_progress',{p_tool:key,p_body:body,p_base:base}));return{saved:r.saved,version:r.version,body:r.saved?undefined:r.body}},
  saveTopics:async t=>{must(await sb.rpc('save_topics',{p_scores:t}))},
  summary:async(sid,back)=>must(await sb.rpc('parent_summary',{p_student:sid,p_days:7,p_back:back})),
  /* A paid tool or question bank. The database answers with nothing at all unless this login has a live plan. */
  content:async id=>{const r=must(await sb.from('content').select('body').eq('id',id).maybeSingle());return r&&r.body},
  wipe:async()=>{must(await sb.rpc('wipe_my_record'))},removeFamily:async()=>{must(await sb.rpc('delete_family'))}}})();
