// The page a cover link opens. No login: it knows one key, asks for one lesson, and can send one answer back.
(() => {
const $ = s => document.querySelector(s), C = window.PIQ, V = CoverView, key = location.hash.slice(1), main = $("#main");
const call = b => fetch(C.url + "/functions/v1/members", {method: "POST", headers: {"content-type": "application/json", apikey: C.key}, body: JSON.stringify({key, ...b})});
const today = () => new Date().toLocaleDateString("en-CA", {timeZone: "Europe/London"});
const msg = (h, p, retry) => { main.innerHTML = `<div class="wrap cvp"><h2>${h}</h2><p class="soft" style="margin:12px 0 20px">${p}</p>${retry ? `<button class="btn" type="button" data-retry>Try again</button>` : ""}</div>`; };
const word = c => c.work.deck ? "task" : "question";
const said = c => c.result === "finished" ? "You said the class finished it." : c.result === "part" ? `You said they got to ${word(c)} ${+c.got}.` : c.result === "none" ? "You said they didn't do it." : "";
const back = c => c.d > today() ? `<p class="soft">Come back to this page at the end of the lesson to say how far the class got.</p>` : `<p class="soft">One tick, so their teacher knows where to start. Please don't write students' names anywhere here.</p>
<div class="acts" style="margin-top:14px"><button class="btn" type="button" data-r="finished">We finished it</button><form id="part"><label for="got">We got to ${word(c)}<input id="got" type="number" inputmode="numeric" min="1" max="${+c.work.count || 60}" required value="${c.got ? +c.got : ""}"></label><button class="get">Send</button></form><button class="get" type="button" data-r="none">We didn't do it</button></div><p id="said" role="status">${said(c)}</p>`;
async function load() {
  if (!/^[0-9a-f]{64}$/.test(key)) return msg("This link isn't complete", "Copy the whole link from the message you were sent, or ask the department to send it again.");
  try { const r = await call({do: "cover"}); if (r.status === 404 || r.status === 400) return msg("This link has closed", "A cover link opens one lesson and stops at the end of that day. Ask the department for a new one, or for the emergency pack."); if (!r.ok) throw 0;
    const c = await r.json(); main.innerHTML = `<div class="wrap cvp${c.work.deck ? " cvw" : ""}">${V.html(c)}<section class="back noprint tch"><h2>How did it go?</h2>${c.work.few ? "" : back(c)}</section></div>`;
  } catch { msg("We can't open the lesson just now", "Check your connection, then try again. If it still doesn't open, ask the department for the emergency pack.", true); }
}
async function send(b) { const s = $("#said"); s.textContent = "Sending…"; try { const r = await call({do: "cover-back", ...b}); s.textContent = r.ok ? "Thank you. Their teacher will see that. You can change it until the end of today." : r.status === 404 ? "This link has closed, so that didn't send. Please tell the department." : "That didn't send. Please try again."; } catch { s.textContent = "That didn't send. Check your connection and try again."; } }
async function pdf(b) { const was = b.textContent; b.disabled = true; b.textContent = "Getting it…"; try { const r = await call({do: "cover", file: b.dataset.pdf}); if (!r.ok) throw 0; const a = document.createElement("a"); a.href = URL.createObjectURL(await r.blob()); a.download = decodeURIComponent(r.headers.get("x-filename")); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); b.textContent = was; } catch { b.textContent = "That didn't work. Try again"; } b.disabled = false; }
document.addEventListener("click", e => { const p = e.target.closest("[data-pdf]"); if (p) return pdf(p); const r = e.target.closest("[data-r]"); if (r) send({result: r.dataset.r}); else if (e.target.closest("[data-retry]")) load(); });
document.addEventListener("submit", e => { e.preventDefault(); send({result: "part", got: +$("#got").value}); });
addEventListener("hashchange", () => location.reload());
load();
})();
