import re, hashlib, base64, pathlib, sys
d = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
html = (d/'index.html').read_text(encoding='utf-8')
html = re.sub(r'\s*<img id="logo"[^>]*>', '', html).replace("img-src 'self' blob:", 'img-src blob:')
hh = lambda s: "'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"
css = (d/'style.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>'+css+'</style>')
hs = []
def rep(m):
    js = (d/m.group(1)).read_text(encoding='utf-8'); assert '</script' not in js
    hs.append(hh(js)); return '<script>'+js+'</script>'
html = re.sub(r'<script src="([^"]+)"></script>', rep, html)
html = html.replace("script-src 'self'", 'script-src '+' '.join(hs)).replace("style-src 'self'", 'style-src '+hh(css))
out.write_text(html, encoding='utf-8')
