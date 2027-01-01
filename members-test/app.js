(() => {
const $ = (s, r = document) => r.querySelector(s), main = $("#main"), C = window.PIQ;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const day = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", {day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London"});
const later = (d, n) => new Date(Date.parse(d + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const store = {get: k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} }};
const sb = supabase.createClient(C.url, C.key, {auth: {storageKey: "physiq-staff", detectSessionInUrl: false}});

const TOPICS = [["P1","Energy"],["P2","Electricity"],["P3","Particle Model of Matter"],["P4","Atomic Structure and Radiation"],["P5.1","Forces"],["P5.2","Forces: Motion"],["P6","Waves"],["P7","Magnetism and Electromagnetism"],["P8","Space Physics (Triple)"]];
const LESSONS = {P4: ["Atomic Basics","Isotopes","Nature of Decay","Half-Life Theory","Half-Life Modelling Practical","Half-Life Graphs","Half-Life Calculations","Structure of Radiation","Properties of Radiation","Development of the Model of the Atom","Rutherford Scattering","Nuclear Equations","Hazards, Contamination and Safety","Uses of Radiation","Nuclear Fission","Nuclear Fusion"]};
const MADEUP = [["s.okafor@oakfield.example","Head of department, paid up"],["p.nair@oakfield.example","Teacher, paid up"],["c.bell@oakfield.example","Technician, paid up"],["m.rowe@oakfield.example","Teacher and Radiation Protection Supervisor"],["j.hart@elm.example","Head, in the 30 days after the year ends"],["l.marsh@birchwood.example","Head, stopped subscribing"],["a.ruiz@cedar.example","Head, bought Booklets only"]];
const S = {me: null, step: "email", email: "", code: "", staff: null, err: ""};
const st = (f, css) => `<img class="st" src="img/${f}.svg" alt="" style="${css}">`;

async function call(body) {                                       // our own server function
  const {data: {session}} = await sb.auth.getSession();
  return fetch(C.url + "/functions/v1/members", {method: "POST", headers: {"content-type": "application/json", apikey: C.key, ...(session ? {authorization: "Bearer " + session.access_token} : {})}, body: JSON.stringify(body)});
}
const ask = async (f, a) => { const {data, error} = await sb.rpc(f, a); if (error) throw error; return data; };

// ---------- pieces ----------
const row = i => `<li><div><b>${esc(i.title)}</b><small>${esc(i.note)}</small></div><div class="files" style="flex:none">${i.files.map(f => f.read
  ? `<a class="get" style="display:inline-flex;align-items:center;text-decoration:none" href="#read/${f.id}" aria-label="Open ${esc(i.title)}">Open</a>`
  : `<button class="get" type="button" data-file="${f.id}" aria-label="Download ${esc(i.title)}, ${esc(f.label)}">${esc(f.label || "Download")}</button>`).join("")}</div></li>`;
const list = a => `<ul class="list">${a.map(row).join("")}</ul>`;
const top = (h, sub, img = "", crumbs = "") => `<section class="head">${img}<div class="wrap">${crumbs}<h1 style="max-width:800px">${h}</h1><p class="sub">${sub}</p></div></section>`;
const bodySection = (h, inner) => `<section><div class="wrap"><h2 style="margin-bottom:20px">${h}</h2>${inner}</div></section>`;
const ROLE = {head: "Head of department", lead: "Head of physics", teacher: "Teacher", tech: "Technician"};
const prac = Prac({esc, st, top, S, ask, say, reload: () => show(true)}), cover = Cover({esc, day, st, top, S, TOPICS, ask, say, call, reload: () => show(true)}), dash = Dash({esc, day, st, top, S, TOPICS, prac, cover});
const heads = () => S.me.heads.map(esc).join(" and ");

const views = {
signin: () => `<div class="sign">${st("st-orbit","width:620px;right:-160px;top:-120px;transform:rotate(-6deg)")}${st("v-hero-decay","width:380px;left:-60px;bottom:6%;transform:rotate(-7deg)")}
<div class="wrap"><div><h1>Your whole department, one place.</h1><p class="soft" style="margin-top:20px;font-size:19px;max-width:480px">Booklets, answers, slides, lesson plans and tests for PhysIQ lessons.</p></div>
${S.step === "email" ? `<form class="panel" id="f-email"><h2>Sign in</h2>
<label for="email">School email<input id="email" type="email" autocomplete="email" maxlength="120" required value="${esc(S.email)}"></label>
<button class="btn">Email me a code</button><p class="err" role="alert">${esc(S.err)}</p>
<p class="small">No password to remember. Staff accounts only: students don't need one.</p>
${C.test ? `<div class="testkey"><label for="key">Test key<input id="key" autocomplete="off" value="${esc(store.get("physiq-test-key"))}"></label><p class="small">Then pick someone to be:</p><div class="who">${MADEUP.map(([e, t]) => `<button class="get" type="button" data-be="${e}">${t}</button>`).join("")}</div></div>` : ""}</form>`
: `<form class="panel" id="f-code"><h2>Check your email</h2><p class="soft">If <b>${esc(S.email)}</b> is on your school's list, we've sent it a six-digit code. It lasts ten minutes.</p>
${S.code ? `<p class="note small">No email goes to a made-up school. The code is <b>${esc(S.code)}</b>.</p>` : ""}
<label for="code">Code<input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required value="${esc(S.code)}"></label>
<button class="btn">Sign in</button><p class="err" role="alert">${esc(S.err)}</p>
<p class="small">Nothing after a few minutes? Look in your junk folder, then ask your head of physics to check that you're on the list.</p>
<button class="link" type="button" id="back">Use a different email</button></form>`}
</div></div>`,

nobody: () => top("You're not on a school's list", "Your head of department may have removed this login, or it's been 30 days since your last code. Sign in again, and if that doesn't work, ask them to add you.") + `<section><div class="wrap"><button class="btn" type="button" data-again>Sign in again</button></div></section>`,

home: () => { const m = S.me, hi = `Hello, ${esc(m.name.split(" ")[0])}`, own = m.items.filter(i => i.own), all = m.items.filter(i => i.unit === "all" && !i.own);
if (!m.live) return views.kept();
return top(hi, m.grace ? `${esc(m.school)}. Your subscription year ended on ${day(m.paid_to)}.` : `${esc(m.school)}. ${m.plan === "partner" ? "Partner School" : "Department"} subscription, paid up to ${day(m.paid_to)}.`, st("v-decay-chain","width:400px;right:2%;top:-10px;transform:rotate(5deg)"))
+ (m.grace ? `<section><div class="wrap"><p class="note">Everything stays open until ${day(later(m.paid_to, 30))} while the invoice is paid. After that you keep the booklets released up to ${day(m.paid_to)}, and the rest closes.</p></div></section>` : "")
+ `<section><div class="wrap"><div class="row"><h2>Topics</h2><p class="soft">Teach them in any order that suits your school. New topics appear here as they're finished.</p></div>
<ul class="grid">${TOPICS.map(([c, n]) => { const k = m.items.some(i => i.unit === c); return `<li>${k ? `<a class="card" href="#topic/${c}">` : `<div class="card off">`}<b>${c}</b><span>${n}</span><em class="tag${k ? " on" : ""}" style="font-style:normal">${k ? "Open topic" : "To come"}</em>${k ? "</a>" : "</div>"}</li>`; }).join("")}</ul></div></section>`
+ (own.length ? bodySection("Just for your school", list(own)) : "") + (all.length ? bodySection("For the whole course", list(all)) : ""); },

kept: () => { const m = S.me, b = m.items;
if (!b.length) return top(m.paid_to ? "Your school's subscription has ended" : "Nothing is open yet", m.paid_to ? `${esc(m.school)}'s year ended on ${day(m.paid_to)}.` : `${esc(m.school)}'s access hasn't started.`) + `<section><div class="wrap"><p class="soft">Email <a href="mailto:hello@physiq.uk">hello@physiq.uk</a> and we'll sort it out.</p></div></section>`;
return top("Your booklets", m.paid_to ? `${esc(m.school)}'s subscription ended on ${day(m.paid_to)}. Every booklet released while you were paying is yours to keep, print and edit.` : `${esc(m.school)} gets the first edition of every booklet as it comes out, yours to keep, print and edit.`, st("v-hero-decay","width:420px;right:3%;top:30px;transform:rotate(-6deg)"))
+ `<section><div class="wrap">${list(b)}</div></section><section><div class="wrap two"><div><h2>${m.paid_to && !m.pack ? "What has closed" : "What comes next"}</h2><p class="soft" style="margin-top:12px">${m.paid_to && !m.pack ? "Answers, slides, lesson plans, tests, tools and new topics. They open again as soon as your school renews, and your staff list is kept." : "There are nine booklets in all. Each new one appears here when it's finished, and so do corrections if we find a mistake."}</p></div>
<div><h2>${m.paid_to ? "Renewing" : "Want the answers and slides too?"}</h2><p class="soft" style="margin-top:12px">${m.paid_to ? "Email" : "They come with a Department subscription. Email"} <a href="mailto:hello@physiq.uk">hello@physiq.uk</a> with your school's name.</p></div></div></section>`; },

topic: u => { const t = TOPICS.find(x => x[0] === u), a = S.me.items.filter(i => i.unit === u); if (!t || !a.length) return views.missing();
const whole = a.filter(i => !i.lesson), by = [...new Set(a.filter(i => i.lesson).map(i => i.lesson))].sort((x, y) => x - y), names = LESSONS[u] || [];
return top(t[1], `${u}, for AQA GCSE Physics and Combined Science: Trilogy.`, st("x-rutherford","width:390px;right:3%;top:6px;transform:rotate(-5deg)"), `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a></nav>`)
+ bodySection("Teaching the topic", list(whole)) + (by.length ? bodySection("Lessons", `<ol class="lessons">${by.map(n => `<li><a href="#lesson/${u}/${n}"><b>${n}</b><div>${esc(names[n - 1] || "Lesson " + n)}</div><span class="tag on">Open</span></a></li>`).join("")}</ol>`) : ""); },

lesson: (u, n) => { const a = S.me.items.filter(i => i.unit === u && i.lesson === +n); if (!a.length) return views.missing();
return top(esc((LESSONS[u] || [])[n - 1] || "Lesson " + n), `Lesson ${+n} of ${u}.`, st("x-halflife","width:420px;right:2%;top:14px;transform:rotate(-4deg)"), `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span style="align-self:center">/</span><a href="#topic/${u}">${u}</a></nav>`) + `<section><div class="wrap">${list(a)}</div></section>`; },

missing: () => top("That page isn't here", "It may have closed, or the address may be wrong.") + `<section><div class="wrap"><a class="btn" href="#home">Go to your home page</a></div></section>`,

department: () => { const m = S.me, d = S.staff;
if (m.role !== "head") return top("Staff and subscription", `Only the head of department can add staff or see invoices. For ${esc(m.school)} that's ${heads()}.`);
return top("Staff and subscription", "Add colleagues and remove leavers. A leaver's login stops the moment you remove it.") + `<section><div class="wrap two"><div><h2 style="margin-bottom:20px">Staff with access</h2><ul class="list">${d.staff.map(p => `<li><div><b>${esc(p.name)}${p.you ? " (you)" : ""}</b><small>${esc(p.email)}<br>${ROLE[p.role]}${p.joined ? "" : ", hasn't signed in yet"}</small></div>${p.you ? "" : `<div class="files" style="flex:none"><select data-setrole="${p.id}" aria-label="Role for ${esc(p.name)}">${Object.entries(ROLE).map(([k, t]) => `<option value="${k}" ${k === p.role ? "selected" : ""}>${t}</option>`).join("")}</select><button class="get" type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></div>`}</li>`).join("")}</ul>
<form class="add" id="f-add"><label for="newname">Name<input id="newname" required maxlength="60" autocomplete="off"></label><label for="newmail">School email<input id="newmail" type="email" maxlength="120" required autocomplete="off" placeholder="name@${esc(d.domains[0])}"></label><button class="btn">Add colleague</button></form><p class="err" id="adderr" role="alert" style="margin-top:10px"></p>
<p class="small" style="margin-top:8px">Only addresses ending in ${d.domains.map(x => "@" + esc(x)).join(" or ")}. There's no charge for extra staff. Tell your colleague to go to the sign-in page and type their school email: we don't send an invitation.</p><p class="small" style="margin-top:8px">A head of physics sees the overview and sets the plan, but not staff or invoices. You don't need one. A technician sees practicals, kit and which lesson each class is on, but no answers, files, staff list or invoices. Add them as a colleague, then change their role.</p></div>
<div><h2 style="margin-bottom:20px">What your school has</h2><dl class="facts">${d.years.map(y => `<div><dt>${y.plan === "partner" ? "Partner School" : "Department"}</dt><dd>${day(y.starts)} to ${day(y.ends)}</dd></div>${y.po ? `<div><dt>Your purchase order</dt><dd>${esc(y.po)}</dd></div>` : ""}${y.invoice ? `<div><dt>Our invoice</dt><dd>${esc(y.invoice)}</dd></div>` : ""}`).join("")}${m.pack ? "<div><dt>Booklets</dt><dd>First editions, yours to keep</dd></div>" : ""}</dl>
${d.years.length ? `<p class="soft" style="margin-top:18px">A subscription doesn't renew on its own. We email an invoice 30 days before the year ends, and everything stays open for 30 days after it.</p>` : ""}</div></div></section>`; }
};

// ---------- moving about ----------
let turn = 0;
function paint(name, html) {
  const out = name === "signin";
  main.innerHTML = html; $("#top").hidden = $("#foot").hidden = out;
  document.querySelectorAll(".top nav a").forEach(a => { a.hidden = !S.me || "any" in a.dataset && S.me.role === "tech" || a.dataset.for && !(S.me.live && a.dataset.for.split(" ").includes(S.me.role)); (a.getAttribute("href") === location.hash || a.getAttribute("href") === "#cover" && /^#cover/.test(location.hash)) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
}
const held = d => (d.closest("article[id],.prac[id],li[id]") || {}).id + d.querySelector("summary").textContent.replace(/\W*\d.*/, "").replace("Add a comment", "Comments").trim().slice(0, 8);
function swap(name, html, keep) { const y = scrollY, f = document.activeElement?.id, was = keep ? [...main.querySelectorAll("details[open]")].map(held) : []; paint(name, html); if (!keep) return; main.querySelectorAll("details").forEach(d => { if (was.includes(held(d))) d.open = true; }); if (f) document.getElementById(f)?.focus({preventScroll: true}); scrollTo(0, y); }
async function show(keep) {
  const n = ++turn, [name, a, b] = location.hash.slice(1).split("/");
  try {
    const {data: {session}} = await sb.auth.getSession();
    if (n !== turn) return;
    if (!session) { S.me = S.staff = null; paint("signin", views.signin()); return; }
    const me = await ask("members_home");                        // asked again on every page, so a removed login stops at once
    if (n !== turn) return;
    S.me = me;
    if (!me) paint("nobody", views.nobody());
    else if (name === "department") { if (me.role === "head") S.staff = await ask("members_staff"); if (n !== turn) return; paint(name, views.department()); }
    else if (me.role === "tech" ? me.live && (!name || name === "home" || prac.has(name, "tech")) : prac.has(name, me.role)) { if (!me.live) return paint(name, views.kept()); prac.load(await ask("members_practicals")); if (n !== turn) return; const v = prac.has(name, me.role) ? name : "practicals"; if (v !== name) history.replaceState(null, "", "#practicals"); swap(v, prac.view(v), keep); }
    else if (me.role === "tech") paint("home", me.live ? views.missing() : views.kept());
    else if (cover.has(name)) { if (!me.live) return paint(name, views.kept()); if (name === "cover") cover.load(await ask("members_cover", {p_staff: b || null, p_d: /^\d{4}-\d\d-\d\d$/.test(a || "") ? a : null})); else await cover.one(name, a); if (n !== turn) return; swap(name, cover.view(name), keep); }
    else if (name === "classes" || name === "overview" && me.role !== "teacher") { if (!me.live) return paint(name, views.kept()); const [a1, b1, c1] = await Promise.all([ask("members_" + name), name === "classes" ? ask("members_practicals") : null, name === "classes" ? ask("members_cover", {p_staff: null, p_d: null}) : null]); if (n !== turn) return; S.dash = a1; if (b1) prac.load(b1); if (c1) cover.load(c1); swap(name, dash[name](), keep); }
    else if (name === "read") await read(a, n);
    else if (name === "topic") paint(name, me.live ? views.topic(a) : views.kept());
    else if (name === "lesson") paint(name, me.live ? views.lesson(a, b) : views.kept());
    else paint("home", views.home());
    if (!keep) scrollTo(0, 0);
  } catch (e) {
    if (n !== turn) return;
    if (e && (e.status === 401 || /jwt/i.test(e.message || ""))) { await sb.auth.signOut({scope: "local"}); return show(); }
    paint("trouble", top("We can't reach PhysIQ just now", "Check your connection, then try again.") + `<section><div class="wrap"><button class="btn" type="button" data-retry>Try again</button></div></section>`);
  }
}
async function read(id, n) {
  const i = S.me.items.find(x => x.files.some(f => f.id === id && f.read)); if (!i) return paint("read", S.me.live ? views.missing() : views.kept());
  const r = await ask("members_read", {p_version: id}); if (n !== turn) return;
  const back = i.lesson ? `#lesson/${i.unit}/${i.lesson}` : `#topic/${i.unit}`, tool = r.kind === "tool";
  paint("read", top(esc(r.title), tool ? "Opens on this page. Nothing to install." : `${i.lesson ? `Lesson ${i.lesson}, ${esc((LESSONS[i.unit] || [])[i.lesson - 1] || "")}. ` : ""}To read here or show on the board. This page isn't a download.`, "", `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span style="align-self:center">/</span><a href="${back}">Back</a></nav>`)
    + `<section><div class="wrap"><p class="lic">${esc(r.mark)}</p>${tool ? `<iframe class="tool" title="${esc(r.title)}" sandbox="allow-scripts" src="tool.html"></iframe>` : `<article class="read">${r.body}</article><p class="lic">${esc(r.mark)}</p>`}</div></section>`);
  if (tool) { const f = $("iframe.tool"), hear = e => { if (e.source === f.contentWindow && e.data === "ready") { removeEventListener("message", hear); f.contentWindow.postMessage(r.body, "*"); } }; addEventListener("message", hear); }
}
let timer; function say(t) { const b = $("#toast"); b.textContent = t; b.hidden = false; clearTimeout(timer); timer = setTimeout(() => b.hidden = true, 6000); }

async function sendCode(email) {
  S.email = email.trim().toLowerCase(); S.err = ""; S.code = "";
  const key = $("#key"); if (key) store.set("physiq-test-key", key.value.trim());
  const r = await call({do: "code", email: S.email, ...(C.test ? {test: store.get("physiq-test-key")} : {})}), b = await r.json().catch(() => ({}));
  if (r.ok) { S.step = "code"; S.code = b.code || ""; }
  else S.err = r.status === 429 ? "You've just asked for a code. Wait a minute, then try again." : r.status === 503 ? (C.test ? "The test key isn't right. Real emails aren't switched on yet." : "We can't send codes just now. Please try later.") : r.status === 400 ? "That doesn't look like an email address." : "Something went wrong. Please try again.";
  paint("signin", views.signin()); $(S.step === "code" ? "#code" : "#email").focus();
}
async function enter(code) {
  const r = await call({do: "enter", email: S.email, code}), b = await r.json().catch(() => ({}));
  if (r.ok) { const {error} = await sb.auth.verifyOtp({token_hash: b.pass, type: "magiclink"}); if (!error) { S.step = "email"; S.code = S.err = ""; if (location.hash === "#home") return show(); location.hash = "home"; return; } }
  S.code = ""; S.err = r.status === 403 ? "That code isn't right, or it's run out. After five wrong tries you'll need a new one." : "Something went wrong. Please ask for a new code.";
  paint("signin", views.signin()); $("#code").focus();
}
async function get(b) {
  b.classList.add("busy"); say("Putting your school's name on it…");
  try {
    const r = await call({do: "get", file: b.dataset.file});
    if (!r.ok) { say(r.status === 429 ? "That's a lot of downloads for one day. Email hello@physiq.uk if you need more." : r.status === 403 || r.status === 401 ? "That file isn't open to you any more." : "That didn't download. Please try again."); if (r.status === 403 || r.status === 401) show(true); return; }
    const u = URL.createObjectURL(await r.blob()), a = document.createElement("a"); a.href = u; a.download = decodeURIComponent(r.headers.get("x-filename") || "PhysIQ file"); a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000);
    say(`Downloaded "${a.download}".`);
  } catch { say("That didn't download. Check your connection and try again."); } finally { b.classList.remove("busy"); }
}
const why = e => /wrong domain/.test(e.message) ? `Use an address ending in ${S.staff.domains.map(d => "@" + d).join(" or ")}.` : /already has/.test(e.message) ? "That address already has access." : /already a class/.test(e.message) ? "Your school already has a class with that name." : /classes_label_check/.test(e.message) ? "Use letters and numbers only, such as 10A or 9X/2." : /not allowed: date|classes_per|breaks_/.test(e.message) ? "Check the dates and the number of lessons." : /one head/.test(e.message) ? "There has to be at least one head of department." : /too many/.test(e.message) ? "That's 100 today. Please add the rest tomorrow." : "That didn't work. Please try again.";

addEventListener("hashchange", () => { $("#toast").hidden = true; show(); main.focus({preventScroll: true}); });
$("#out").addEventListener("click", async () => { await sb.auth.signOut({scope: "local"}); S.step = "email"; S.err = S.code = S.email = ""; if (location.hash) location.hash = ""; else show(); });
document.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; if (f.classList.contains("busy")) return; f.classList.add("busy");
  try {
    if (f.id === "f-email") await sendCode($("#email").value);
    else if (f.id === "f-code") await enter($("#code").value);
    else if (await cover.submit(f)) ;
    else if (await prac.submit(f)) ;
    else if (f.id === "f-break") { try { await ask("members_break", {p_starts: $("#b1").value, p_ends: $("#b2").value, p_keep: true}); await show(true); say("Added. The plan skips those days."); } catch (x) { say(why(x)); } }
    else if (f.dataset.class !== undefined) { const v = n => f.elements[n]; try { await ask("members_save_class", {p_class: f.dataset.class || null, p_label: v("label").value, p_course: v("course").value, p_unit: v("unit").value, p_starts: v("starts").value, p_per: +v("per").value, ...(v("teacher") ? {p_teacher: v("teacher").value} : {})}); await show(true); say(f.dataset.class ? "Saved." : "Class added."); } catch (x) { say(why(x)); } }
    else if (f.id === "f-add") { const n = $("#newname").value; try { await ask("members_add_staff", {p_name: n, p_email: $("#newmail").value}); await show(true); say(`${n} can now sign in.`); } catch (x) { $("#adderr").textContent = why(x); } }
  } catch { say("We can't reach PhysIQ just now. Check your connection and try again."); }
  f.classList.remove("busy");
});
document.addEventListener("change", async e => { const t = e.target, id = t.dataset.setrole; if (!id) { try { await cover.change(t) || await prac.change(t); } catch { say("We can't reach PhysIQ just now. Check your connection and try again."); } return; } t.disabled = true; try { await ask("members_set_role", {p_staff: id, p_role: t.value}); say("Role changed."); } catch (x) { say(why(x)); } await show(true); });
const sure = t => { if (t.dataset.sure) return true; t.dataset.sure = 1; const was = t.textContent; t.textContent = "Sure? Press again"; setTimeout(() => { if (t.isConnected) { delete t.dataset.sure; t.textContent = was; } }, 4000); return false; };
document.addEventListener("click", async e => {
  const ct = e.target.closest(cover.SEL), pt = ct || e.target.closest(prac.SEL); if (pt) { if (pt.classList.contains("busy")) return; if (pt.dataset.goneown || pt.dataset.dropstock || pt.dataset.cstop || pt.dataset.cdrop) { if (!sure(pt)) return; } pt.classList.add("busy"); try { await (ct ? cover : prac).click(pt); } catch { say("We can't reach PhysIQ just now. Check your connection and try again."); } pt.classList.remove("busy"); return; }
  const t = e.target.closest("[data-file],[data-be],[data-remove],[data-step],[data-unshare],[data-drop],[data-see],[data-copy],[data-unbreak],[data-again],[data-retry],#back"); if (!t || t.classList.contains("busy")) return; const d = t.dataset;
  if (t.id === "back") { S.step = "email"; S.err = S.code = ""; show(); }
  else if ("retry" in d) show();
  else if ("again" in d) $("#out").click();
  else if (d.file) get(t);
  else if (d.see) { const c = document.getElementById("c-" + d.see); c.scrollIntoView({block: "center"}); c.focus({preventScroll: true}); }
  else if (d.copy) { const m = `Hi ${d.copy.split(" ")[0]}, your PhysIQ login is ready. Go to the PhysIQ sign-in page, type your school email and you'll be sent a code. Shout if you'd like me to show you round.`; try { await navigator.clipboard.writeText(m); say("Copied, ready to paste into an email."); } catch { say(m); } }
  else if (d.step || d.unshare || d.unbreak) { t.classList.add("busy"); try { d.step ? await ask("members_step", {p_class: d.id, p_step: d.step, p_done: !!d.on}) : d.unshare ? await ask("members_unshare", {p_class: d.id, p_test: d.unshare}) : await ask("members_break", {p_starts: d.unbreak, p_ends: d.unbreak, p_keep: false}); await show(true); say(d.step ? d.on ? "Done. The next lesson is ready." : "Undone." : d.unshare ? "Not shared any more." : "Removed."); } catch (x) { say(why(x)); t.classList.remove("busy"); } }
  else if (d.be) { t.classList.add("busy"); await sendCode(d.be).catch(() => say("We can't reach PhysIQ just now.")); t.classList.remove("busy"); }
  else {
    if (!sure(t)) return;
    t.classList.add("busy");
    try { d.remove ? await ask("members_remove_staff", {p_staff: d.remove}) : await ask("members_drop_class", {p_class: d.drop}); await show(true); say(d.remove ? "Removed. Their login has stopped." : "Class deleted."); } catch (x) { say(why(x)); t.classList.remove("busy"); }
  }
});
show();
})();
