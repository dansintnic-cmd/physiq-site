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

# SELL: pages using the wide selling layout
SELL = {'index', 'departments', 'students', 'curriculum', 'free-lessons', 'about'}
for f in sorted(src.glob("*.body.html")):
    lines = re.sub(r"<!--.*?-->\n?", "", f.read_text(encoding="utf-8"), flags=re.S).split("\n", 2)
    title, desc, body = lines[0].strip(), lines[1].strip(), lines[2]
    page = HEAD.format(title=title, desc=desc, logo=LOGO) + body + FOOT
    if f.name.split('.')[0] in SELL: page = page.replace('<main>', '<main class="sell">', 1)
    _out = f.name.replace(".body.html", ".html")
    page = page.replace(f'<a href="{_out}">', f'<a href="{_out}" aria-current="page">', 1)
    (out / f.name.replace(".body", "")).write_text(page, encoding="utf-8")
    print("built", f.name.replace(".body", ""))
