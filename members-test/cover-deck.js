// A cover lesson as slides: one job at a time, big enough for the back row, answers only when pressed. The same slides with and without a login.
window.CoverDeck = (() => {
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const m = s => esc(s).replace(/\^\{([^}]*)\}_\{([^}]*)\}/g, '<span class="nu"><i>$1</i><i>$2</i></span>').replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/(\d) (?=\d{3}(?!\d)|°C|[kcm]?m[²³]?\b|k?g\b|k?J\b|kPa\b|Pa\b|Bq\b|[VAWs]\b)/g, "$1\u00a0");
const br = s => m(s).replace(/\n/g, "<br>");
const pic = (d, s, light) => s.fig && d.figs[s.fig] ? `<img class="fig" alt="" src="data:image/svg+xml,${encodeURIComponent(d.figs[s.fig][light ? 1 : 0])}">` : "";
const ans = x => `<span class="a">${x}</span>`, letter = i => "ABCDEFGH"[i];

// ---------- one slide ----------
function body(s) { const o = [];
  if (s.lead) o.push(`<p class="lead">${m(s.lead)}</p>`);
  if (s.bank) o.push(`<ul class="bank">${s.bank.map(w => `<li>${m(w)}</li>`).join("")}</ul>`);
  if (s.lines) o.push(`<ul class="ready">${s.lines.map(x => `<li>${m(x)}</li>`).join("")}</ul>`);
  if (s.qs) o.push(`<ol class="qs">${s.qs.map(([q, a], i) => `<li data-show><b>${i + 1}</b><div>${br(q)}${ans(br(a))}</div></li>`).join("")}</ol>`);
  if (s.ex) o.push(`<div class="ex"><p>${br(s.ex.q)}</p><dl>${s.ex.steps.map(([k, t]) => `<div data-show><dt>${m(k)}</dt><dd>${ans(br(t))}</dd></div>`).join("")}</dl></div>`);
  if (s.gap) o.push(`<ol class="qs">${s.gap.map((t, i) => `<li data-show><b>${i + 1}</b><div>${m(t).replace(/\{([^}]*)\}([.,;:²)]*)/g, '<span class="nw"><span class="gap"><i>$1</i></span>$2</span>')}</div></li>`).join("")}</ol>`);
  if (s.table) o.push(`<table><thead><tr>${s.table[0].map(x => `<th>${m(x)}</th>`).join("")}</tr></thead><tbody>${s.table.slice(1).map(r => `<tr data-show><td><b>${m(r[0])}</b></td><td>${m(r[1])}</td><td>${ans(m(r[2]))}</td></tr>`).join("")}</tbody></table>`);
  if (s.tf) o.push(`<ol class="qs tf">${s.tf.map(([t, v, w], i) => `<li data-show><b>${i + 1}</b><div>${m(t)}${w ? ans(m(w)) : ""}</div><em class="${v ? "t" : "f"}">${v ? "True" : "False"}</em></li>`).join("")}</ol>`);
  if (s.order) o.push(`<ol class="qs ord">${s.order.map(([t, k], i) => `<li data-show><b>${letter(i)}</b><div>${m(t)}</div><em class="t">${k}</em></li>`).join("")}</ol>`);
  if (s.choose) o.push(`<ol class="qs">${s.choose.map((t, i) => `<li data-show><b>${i + 1}</b><div>${pick(t)}</div></li>`).join("")}</ol>`);
  if (s.extra) o.push(`<p class="extra">${m(s.extra)}</p>`);
  return o.join(""); }
// The right word is written first in the file, so half of them are swapped round here
const pick = t => { let n = t.length; return m(t).replace(/\{([^|}]*)\|([^}]*)\}/g, (_, a, b) => { const x = [`<i class="yes">${a}</i>`, `<i class="nope">${b}</i>`]; return `<span class="pick">${(n++ % 2 ? x : x.reverse()).join(" / ")}</span>`; }); };
const kelvin = s => s.kelvin ? `<img class="kv" alt="" src="img/kelvin-${s.kelvin}.webp">` : "";
function slide(d, s, i, c) { const foot = `<footer><span>Phys<b>IQ</b></span><span>${esc(d.title)}</span><span>${i ? `Task ${s.n} of ${d.tasks}` : ""}</span></footer>`;
  if (s.k === "title") return `<section class="sl ti${s.h.length > 26 ? " long" : ""}" data-i="${i}"><div class="tx"><p class="unit">${esc(s.unit)}</p><h2>${esc(s.h)}</h2><p class="cl">${c && c.label ? `${esc(c.label)}, period ${esc(c.p)}${c.room ? ", " + esc(c.room) : ""}` : "Cover lesson"}</p>${body(s)}</div>${kelvin(s)}${foot}</section>`;
  const f = pic(d, s); return `<section class="sl ${s.figwhen ? "bot swap" : f && s.figpos === "top" ? "top" : f ? "two" : s.kelvin ? "bot" : ""}${s.qs && s.qs.length < 3 ? " few" : ""}" data-i="${i}"><header><span class="no">${s.n}</span><h2>${m(s.h)}</h2><span class="tag">${esc(s.tag)}</span><button class="clock" type="button" data-dk="clock" data-min="${+s.min}" aria-label="Start the timer, ${+s.min} minutes">${+s.min} min</button></header><div class="in"><div class="tx">${body(s)}</div>${f ? `<div class="fg ${s.figwhen ? "later" : ""}">${f}</div>` : ""}${kelvin(s)}</div>${foot}</section>`; }

// ---------- the player ----------
const icon = {full: "Full screen", sheet: "Student sheet (PDF)", slides: "Slides (PDF)"};
const long = d => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", {weekday: "long", day: "numeric", month: "long", timeZone: "UTC"});
function html(c, o = {}) { const d = c.work.deck; return `<div class="cvh"><p class="mono">${esc(c.label)}. ${long(c.d)}, period ${esc(c.p)}${c.t ? ", " + esc(c.t) : ""}${c.room ? ", " + esc(c.room) : ""}</p><h2>${esc(d.title)}</h2><p class="soft">${o.staff ? "This is exactly what the person covering sees." : "Put this on the board and press Next. There's one job on each slide."}</p></div>${o.before || ""}${c.note ? `<p class="note"><b>From the department:</b> ${esc(c.note)}</p>` : ""}
<div class="dk" data-deck tabindex="-1"><div class="stage">${d.slides.map((s, i) => slide(d, s, i, c)).join("")}</div>
<div class="ctl noprint"><button class="get" type="button" data-dk="prev">Back</button><span class="mono" role="status"></span><button class="get go" type="button" data-dk="next">Next</button><button class="get an" type="button" data-dk="ans" aria-pressed="false">Show answers</button><button class="get fs" type="button" data-dk="full">${icon.full}</button></div></div>
<div class="help noprint"><div class="now"><h3>What to do now</h3>${d.slides.map((s, i) => `<p data-you="${i}" hidden>${m(s.you)}</p>`).join("")}</div>
<div><h3>To print or keep</h3>${c.locked ? `<p>The student sheet and slides come with a subscription.</p>` : `<div class="acts"><button class="get" type="button" data-pdf="sheet">${icon.sheet}</button><button class="get" type="button" data-pdf="slides">${icon.slides}</button></div><p class="small" style="margin-top:10px">Print the sheet double-sided, one each. The slides file is there in case the wifi drops. The answers stay on this page, so neither file has them.</p>`}<p class="small">This was picked from where their teacher last said the class was. If they say they haven't done this work, ask the department for the emergency pack.</p></div></div>`; }
let at = 0, tick;
const root = () => document.querySelector("[data-deck]"), all = r => [...r.querySelectorAll(".sl")];
function show(n) { const r = root(); if (!r) return; const s = all(r); at = Math.max(0, Math.min(s.length - 1, n)); s.forEach((x, i) => { x.classList.toggle("on", i === at); x.inert = i !== at; }); r.querySelector(".ctl .mono").textContent = `${at + 1} of ${s.length}`; r.querySelector('[data-dk="prev"]').disabled = !at; r.querySelector('[data-dk="next"]').disabled = at === s.length - 1; document.querySelectorAll("[data-you]").forEach(p => p.hidden = +p.dataset.you !== at); label(); }
function label() { const r = root(), s = all(r)[at], x = s.querySelectorAll("[data-show]").length, b = r.querySelector('[data-dk="ans"]'), on = x && [...s.querySelectorAll("[data-show]")].every(e => e.classList.contains("shown")); b.disabled = !x; b.textContent = on ? "Hide answers" : "Show answers"; b.setAttribute("aria-pressed", !!on); s.classList.toggle("open", !!on); }
function answers() { const s = all(root())[at], l = [...s.querySelectorAll("[data-show]")], on = !l.every(e => e.classList.contains("shown")); l.forEach(e => e.classList.toggle("shown", on)); label(); }
function clock(b) { if (tick && tick.b === b) { clearInterval(tick.t); tick = null; b.classList.remove("going", "done"); b.textContent = b.dataset.min + " min"; return; } if (tick) { clearInterval(tick.t); tick.b.classList.remove("going", "done"); tick.b.textContent = tick.b.dataset.min + " min"; } const end = Date.now() + b.dataset.min * 6e4, go = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (!s) { b.classList.add("done"); clearInterval(tick.t); } }; b.classList.add("going"); tick = {b, t: setInterval(go, 500)}; go(); }
async function full() { const r = root(); try { if (document.fullscreenElement) await document.exitFullscreen(); else if (r.requestFullscreen) await r.requestFullscreen(); else r.classList.toggle("fake"); } catch { r.classList.toggle("fake"); } }
document.addEventListener("fullscreenchange", () => { const b = document.querySelector('[data-dk="full"]'); if (b) b.textContent = document.fullscreenElement ? "Close full screen" : icon.full; });
document.addEventListener("click", e => { const b = e.target.closest("[data-dk]"), one = !b && e.target.closest("[data-deck] [data-show]"); if (one) { one.classList.toggle("shown"); return label(); } if (!b) return; const k = b.dataset.dk; k === "next" ? show(at + 1) : k === "prev" ? show(at - 1) : k === "ans" ? answers() : k === "clock" ? clock(b) : full(); });
document.addEventListener("keydown", e => { if (!root() || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); show(at + 1); } else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); show(at - 1); } else if (e.key === "a" && !e.ctrlKey && !e.metaKey) answers(); else if (e.key === "Escape") root().classList.remove("fake"); });
new MutationObserver(() => { const r = root(); if (r && !r.dataset.set) { r.dataset.set = 1; at = 0; show(0); } }).observe(document.documentElement, {childList: true, subtree: true});

// ---------- the student sheet, on paper ----------
const lines = n => `<div class="wl">${"<i></i>".repeat(n)}</div>`;
function task(d, s) { const L = {qs: s.qs && `<ol>${s.qs.map(([q, a]) => a.length > 60 || /\n/.test(a) ? `<li>${br(q)}${lines(Math.max(2, a.split("\n").length))}</li>` : `<li><div class="row"><span>${m(q)}</span><u></u></div></li>`).join("")}</ol>`, gap: s.gap && `<ul class="bank">${s.bank.map(w => `<li>${m(w)}</li>`).join("")}</ul><ol>${s.gap.map(t => `<li class="big">${m(t).replace(/\{([^}]*)\}/g, '<span class="hole"></span>')}</li>`).join("")}</ol>`,
  table: s.table && `<table><thead><tr>${s.table[0].map((x, i) => `<th>${m(x)}</th>`).join("")}</tr></thead><tbody>${s.table.slice(1).map(r => `<tr><td><b>${m(r[0])}</b></td><td>${m(r[1])}</td><td></td></tr>`).join("")}</tbody></table>`,
  ex: s.ex && `<p>${br(s.ex.q)}</p><div class="wx">${s.ex.steps.map(([k]) => `<p><b>${m(k)}</b><i></i></p>`).join("")}</div>`,
  tf: s.tf && `<ol>${s.tf.map(([t]) => `<li><div class="row"><span>${m(t)}</span><span class="tf2">True / False</span></div>${lines(1)}</li>`).join("")}</ol>`, order: s.order && `<ol class="let">${s.order.map(([t], i) => `<li><span class="sq"></span><span>${m(t)}</span></li>`).join("")}</ol>`, choose: s.choose && `<ol>${s.choose.map(t => `<li>${pick(t)}</li>`).join("")}</ol>`};
  const f = !s.figwhen && pic(d, s, 1), hint = s.tf ? "Circle one. Rewrite the false ones so they're right." : s.order ? `Number the sentences 1 to ${s.order.length}.` : s.choose ? "Circle the right word." : s.gap ? "Use each word once." : s.lead || ""; return `<section class="${f ? "wf" : ""}"><h3><b>${s.n}</b>${m(s.h)}</h3>${hint ? `<p class="hint">${m(s.lead && hint !== s.lead ? s.lead + " " + hint : hint)}</p>` : ""}${f ? `<div class="pf">${f}</div>` : ""}${Object.values(L).filter(Boolean).join("")}${s.extra ? `<p class="hint">${m(s.extra)}</p>` : ""}</section>`; }
const sheet = d => `<header><div><p>Phys<b>IQ</b></p><h1>${esc(d.title)}</h1></div><p class="nm">Name <i></i> Class <i class="s"></i> Date <i class="s"></i></p></header>${d.slides.slice(1).map(s => task(d, s)).join("")}`;
return {html, slide, sheet};
})();
