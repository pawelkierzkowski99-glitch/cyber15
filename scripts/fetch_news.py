"""Pobiera kanały RSS i zapisuje site/news.json (tytuł, data, krótka zajawka, link). Tylko biblioteka standardowa."""
import datetime, email.utils, html, json, re, sys, urllib.request, xml.etree.ElementTree as ET

FEEDS = [
    ("CERT Polska", "https://cert.pl/rss.xml"),
    ("Sekurak", "https://sekurak.pl/feed/"),
    ("Niebezpiecznik", "https://niebezpiecznik.pl/feed/"),
    ("Zaufana Trzecia Strona", "https://zaufanatrzeciastrona.pl/feed/"),
]
MAX_BYTES = 3_000_000
ATOM = "{http://www.w3.org/2005/Atom}"

def clean(text, limit):
    text = html.unescape(re.sub(r"<[^>]*>", " ", text or ""))
    text = " ".join(text.split())
    return text if len(text) <= limit else text[:limit].rsplit(" ", 1)[0] + "…"

def when(value):
    value = (value or "").strip()
    for parse in (email.utils.parsedate_to_datetime, datetime.datetime.fromisoformat):
        try:
            d = parse(value)
            return (d if d.tzinfo else d.replace(tzinfo=datetime.timezone.utc)).astimezone(datetime.timezone.utc).isoformat()
        except (TypeError, ValueError, OverflowError):
            pass
    return ""

def parse_feed(source, data):
    if len(data) > MAX_BYTES or b"<!DOCTYPE" in data or b"<!ENTITY" in data:
        raise ValueError("kanał za duży albo zawiera DTD")
    root = ET.fromstring(data)
    out = []
    for item in (root.findall("./channel/item") or root.findall(ATOM + "entry"))[:8]:
        link = item.findtext("link") or ""
        if not link:
            node = item.find(ATOM + "link")
            link = node.get("href", "") if node is not None else ""
        title = clean(item.findtext("title") or item.findtext(ATOM + "title"), 160)
        if not title or not link.strip().startswith("https://"):
            continue
        out.append({
            "source": source, "title": title, "link": link.strip(),
            "date": when(item.findtext("pubDate") or item.findtext(ATOM + "updated")),
            "summary": clean(item.findtext("description") or item.findtext(ATOM + "summary"), 280),
        })
    return out

def main():
    items, failed = [], []
    for source, url in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "cyber15-rss/1.0"})
            with urllib.request.urlopen(req, timeout=20) as res:
                items += parse_feed(source, res.read(MAX_BYTES + 1))
        except Exception as exc:  # jeden zepsuty kanał nie zatrzymuje reszty
            failed.append(source)
            print(f"::warning::{source}: {exc}", file=sys.stderr)
    if not items:
        sys.exit("Nie pobrano żadnego kanału; zostaje poprzednia wersja strony.")
    items.sort(key=lambda i: i["date"], reverse=True)
    with open("site/news.json", "w", encoding="utf-8") as f:
        json.dump({"updated": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                   "failed": failed, "items": items[:20]}, f, ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
