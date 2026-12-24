from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "index.html"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.anchors = []
        self.refs = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        for name in ("href", "src"):
            value = attrs.get(name)
            if value:
                self.refs.append(value)
                if tag == "a" and value.startswith("#"):
                    self.anchors.append(value[1:])
        if tag == "meta" and attrs.get("property") == "og:image" and attrs.get("content"):
            self.refs.append(attrs["content"])


parser = PageParser()
parser.feed(PAGE.read_text(encoding="utf-8"))
missing_anchors = sorted({anchor for anchor in parser.anchors if anchor not in parser.ids})
missing_files = sorted({
    ref for ref in parser.refs
    if not ref.startswith(("http://", "https://", "mailto:", "#", "//"))
    and not (ROOT / ref).is_file()
})

if missing_anchors or missing_files:
    if missing_anchors:
        print("Missing anchors: " + ", ".join(missing_anchors), file=sys.stderr)
    if missing_files:
        print("Missing files: " + ", ".join(missing_files), file=sys.stderr)
    sys.exit(1)

print(f"HTML references OK: {len(parser.ids)} ids, {len(parser.refs)} references")
