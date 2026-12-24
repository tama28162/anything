from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "index.html"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.anchors = []
        self.refs = []
        self.label_refs = []
        self.aria_controls = []
        self.field_names = set()
        self.choice_fields = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for name in ("href", "src"):
            value = attrs.get(name)
            if value:
                self.refs.append(value)
                if tag == "a" and value.startswith("#"):
                    self.anchors.append(value[1:])
        if tag == "label" and attrs.get("for"):
            self.label_refs.append(attrs["for"])
        if attrs.get("aria-controls"):
            self.aria_controls.extend(attrs["aria-controls"].split())
        if tag in ("input", "select", "textarea") and attrs.get("name"):
            self.field_names.add(attrs["name"])
        if attrs.get("data-choice-set"):
            self.choice_fields.append(attrs["data-choice-set"].split(":", 1)[0])
        if tag == "meta" and attrs.get("property") == "og:image" and attrs.get("content"):
            self.refs.append(attrs["content"])


parser = PageParser()
parser.feed(PAGE.read_text(encoding="utf-8"))
id_set = set(parser.ids)
duplicate_ids = sorted(item for item, count in Counter(parser.ids).items() if count > 1)
missing_anchors = sorted({anchor for anchor in parser.anchors if anchor not in id_set})
missing_labels = sorted({target for target in parser.label_refs if target not in id_set})
missing_aria_controls = sorted({target for target in parser.aria_controls if target not in id_set})
missing_choice_fields = sorted({name for name in parser.choice_fields if name not in parser.field_names})
missing_files = sorted({
    ref for ref in parser.refs
    if not ref.startswith(("http://", "https://", "mailto:", "#", "//"))
    and not (ROOT / ref).is_file()
})

checks = {
    "Duplicate ids": duplicate_ids,
    "Missing anchors": missing_anchors,
    "Missing label targets": missing_labels,
    "Missing aria-controls targets": missing_aria_controls,
    "Missing choice fields": missing_choice_fields,
    "Missing files": missing_files,
}

if any(checks.values()):
    for label, values in checks.items():
        if values:
            print(f"{label}: {', '.join(values)}", file=sys.stderr)
    sys.exit(1)

print(f"HTML references OK: {len(id_set)} ids, {len(parser.refs)} references")
