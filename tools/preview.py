"""Build a local, double-clickable preview alongside the original map assets."""
from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
files = [root / "data.json", *sorted((root / "m").glob("*.json"))]
data = {f.relative_to(root).as_posix(): json.loads(f.read_text()) for f in files}
encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
loader = """<script>
{
 const localData = %s;
 const originalFetch = window.fetch.bind(window);
 window.fetch = (url, options) => Object.hasOwn(localData,url)
   ? Promise.resolve(new Response(JSON.stringify(localData[url]),{headers:{"Content-Type":"application/json"}}))
   : originalFetch(url,options);
}
</script>
""" % encoded
html = (root / "index.html").read_text()
entry = '<script src="briefing.js">'
assert entry in html
(root / "preview.html").write_text(html.replace(entry, loader + entry, 1))
