"""Build the static PhysIQ site: python3 build.py SRC_DIR OUT_DIR
SRC_DIR holds the page bodies (*.body.html, first line = <title> text, second = meta description).
Shared header and footer live here so every page matches."""
import sys, pathlib, re

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])

LOGO = ('<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="8" fill="#1F5FAD"/>'
        '<path d="M6 24 C 11 24, 12 10, 17 10 S 23 24, 28 24" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        '<circle cx="17" cy="10" r="3" fill="#F2A65A"/></svg>')

HEAD = """<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="robots" content="noindex, nofollow">
<script src="/gate.js"></script>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top"><div class="wrap">
<a class="logo" href="index.html">{logo}<span class="word">Phys<span>IQ</span></span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" onclick="var o=this.parentNode.classList.toggle('open');this.setAttribute('aria-expanded',o)">Menu</button>
<nav aria-label="Main" id="nav">
<a href="booklets.html">Booklets</a>
<a href="curriculum.html">Curriculum</a>
<a href="free-lessons.html">Free lessons</a>
<a href="simulations.html">Simulations</a>
<a href="departments.html">Prices</a>
<a href="about.html">About</a>
<a href="students.html">Students</a>
<a class="btn" href="departments.html">Founding offer</a>
</nav>
</div></header>
<main>
"""

FOOT = """</main>
<footer><div class="wrap">
<div style="flex:1 1 360px">
<a class="logo" href="index.html">PhysIQ</a>
<p>PhysIQ is an independent resource and is not produced or endorsed by AQA. &copy; 2027 Dan Sint Nicolaas.</p>
</div>
<nav aria-label="Footer">
<a href="privacy.html">Privacy</a>
<a href="departments.html">Invoices and orders</a>
<span>hello@physiq.uk</span>
</nav>
</div></footer>
</body>
</html>
"""

# SIMULATIONS: _src/sims.json is the one list. "free": true puts the page from _src/sims/ on the site and links to it;
# "free": false shows a clip and a plan label only, and no page is published.
import json
SIMS = json.loads((src / "sims.json").read_text(encoding="utf-8"))
# SHORT ADDRESSES: "go" is the word printed in booklets (physiq.uk/go/WORD). Never change or reuse a word once it is printed.
# The address points at the page if the simulation is free, and at the subscriber list if not. Add "to" to point it elsewhere.
GO = [(s["go"], s.get("to") or (f"/{s['id']}.html" if s["free"] else "/simulations.html#more")) for s in SIMS if s.get("go")]
assert len({g for g, _ in GO}) == len(GO), "two simulations share a short address"
(out / "_redirects").write_text("".join(f"/go/{g} {t} 302\n" for g, t in GO) + "/go/* /simulations.html 302\n", encoding="utf-8")
LESSONS = {'newton': 'Newton’s Second Law', 'kinetic': 'Kinetic Energy', 'power': 'Electrical Power', 'terminal': 'Terminal Velocity', 'stars': 'The Life Cycle of Stars', 'circuits': 'Series and Parallel Circuits'}
WORDS = 'no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen'.split()
FREE, SUBS = [s for s in SIMS if s['free']], [s for s in SIMS if not s['free']]
PAIRED, LOOSE = [s for s in FREE if s.get('lesson')], [s for s in FREE if not s.get('lesson')]
pic = lambda s, alt: f'<span class="simpic"><img src="img/kit/sim-{s["id"]}.webp" width="1184" height="{s.get("h", 756)}" alt="{alt}" loading="lazy"></span>'
def free_card(s):
    foot = f'<a class="simles" href="free-lessons.html#{s["lesson"]}"><span>Goes with the free lesson</span><b>{LESSONS[s["lesson"]]}</b></a>' if s.get('lesson') else '<a class="simles" href="booklets.html"><span>Goes with the booklet</span><b>P4 Atomic Structure</b></a>'
    return f'<li class="simc"><a class="simgo" href="{s["id"]}.html">{pic(s, s["name"] + " simulation, part way through")}<span class="simt"><span class="tag"><em>Free</em> {s["tag"]}</span><h3>{s["name"]}</h3><p>{s["text"]}</p></span></a>{foot}</li>'
def sub_card(s):
    v = f'<video muted loop playsinline preload="none" poster="img/kit/simc-{s["id"]}.webp" width="592" height="296" aria-label="{s["name"]} simulation running"><source src="img/kit/sim-{s["id"]}.mp4" type="video/mp4"></video>'
    return f'<li><a class="simsub" id="{s["id"]}" href="departments.html#compare">{v}<span class="simt"><span class="tag">{s["tag"]}</span><h3>{s["name"]}</h3><p>{s["text"]}</p><span class="plan">Department and Partner School plans</span></span></a></li>'
def try_card(lesson):
    for s in FREE:
        if s.get('lesson') == lesson:
            return f'<a class="simtry" href="{s["id"]}.html"><img src="img/kit/sim-{s["id"]}.webp" width="1184" height="756" alt="" loading="lazy"><span><em>Free simulation</em><b>{s["name"]}</b><i>Try it now, no sign-up</i></span></a>'
    return ''
def fill(t):
    t = t.replace('{{sims-paired}}', ''.join(map(free_card, PAIRED))).replace('{{sims-loose}}', ''.join(map(free_card, LOOSE))).replace('{{sims-subs}}', ''.join(map(sub_card, SUBS)))
    t = t.replace('{{sims-home}}', ''.join(f'<a href="{s["id"]}.html">{pic(s, s["name"] + " simulation")}<b>{s["short"]}</b><span>Goes with {LESSONS[s["lesson"]]}</span></a>' for s in PAIRED))
    for k, v in (('all', SIMS), ('free', FREE), ('paired', PAIRED), ('subs', SUBS)):
        t = t.replace('{{n-' + k + '}}', WORDS[len(v)]).replace('{{N-' + k + '}}', WORDS[len(v)].capitalize())
    return re.sub(r'\{\{try-(\w+)\}\}', lambda m: try_card(m[1]), t)
STRIP = '<style>body{overflow-x:clip}.piq{display:flex;flex-wrap:wrap;gap:4px 28px;justify-content:space-between;padding-top:12px;padding-bottom:10px;font-size:16px}.piq a{color:var(--live);text-decoration:none;padding:6px 0}.piq a:hover,.piq a:focus-visible{text-decoration:underline}</style><nav class="wrap piq" aria-label="PhysIQ"><a href="simulations.html">&larr; PhysIQ simulations</a>%s</nav>'
for s in SIMS:
    page = out / (s['id'] + '.html')
    if not s['free']:
        if page.exists(): page.unlink()
        continue
    t = (src / 'sims' / (s['id'] + '.html')).read_text(encoding='utf-8')
    t = t.replace('<head>', '<head><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="robots" content="noindex, nofollow"><script src="/gate.js"></script>', 1)
    more = f'<a href="free-lessons.html#{s["lesson"]}">See the free lesson: {LESSONS[s["lesson"]]} &rarr;</a>' if s.get('lesson') else ''
    page.write_text(t.replace('<body>', '<body>\n' + STRIP % more, 1), encoding='utf-8')
    print('built', page.name)

# SELL: pages using the wide selling layout
SELL = {'index', 'departments', 'students', 'curriculum', 'free-lessons', 'about', 'simulations'}
for f in sorted(src.glob("*.body.html")):
    lines = re.sub(r"<!--.*?-->\n?", "", f.read_text(encoding="utf-8"), flags=re.S).split("\n", 2)
    title, desc, body = fill(lines[0].strip()), fill(lines[1].strip()), fill(lines[2])
    page = HEAD.format(title=title, desc=desc, logo=LOGO) + body + FOOT
    if f.name.split('.')[0] in SELL: page = page.replace('<main>', '<main class="sell">', 1)
    _out = f.name.replace(".body.html", ".html")
    page = page.replace(f'<a href="{_out}">', f'<a href="{_out}" aria-current="page">', 1)
    (out / f.name.replace(".body", "")).write_text(page, encoding="utf-8")
    print("built", f.name.replace(".body", ""))
