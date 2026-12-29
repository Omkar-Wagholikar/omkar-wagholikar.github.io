"""Download shared competition photos from Shantanu Wable's portfolio."""
import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import sys
from urllib.parse import parse_qs, quote, urljoin, urlsplit
from urllib.request import Request, urlopen

from bs4 import BeautifulSoup
from PIL import Image

SITE = "https://shxntanu.vercel.app/"
DATA = "https://raw.githubusercontent.com/shxntanu/portfolio/main/src/data/resume.tsx"
EVENTS = {"nexus-2025": "Nexus 2.0", "impetus-2025": "Impetus and Concepts 2025"}
ROOT = Path(__file__).resolve().parents[1] / "achievement-photos"
FORMATS = {"JPEG": "jpg", "PNG": "png", "WEBP": "webp", "AVIF": "avif"}


def fetch(url):
    request = Request(url, headers={"User-Agent": "PortfolioPhotoImporter/1.0"})
    limit = 25 * 1024 * 1024
    with urlopen(request, timeout=20) as response:
        data = response.read(limit + 1)
    if len(data) > limit:
        raise ValueError("Download exceeds 25 MiB")
    return data


def original_url(src):
    url = urljoin(SITE, src.strip())
    parsed = urlsplit(url)
    if parsed.path == "/_next/image":
        src = parse_qs(parsed.query).get("url", [""])[0]
        url = urljoin(SITE, src)
    if not url.startswith(SITE) or url == SITE:
        return None
    return quote(url, safe="/:?&=%+@,;~")


def card_images(page, title):
    for heading in page.select("h2,h3,h4"):
        if heading.get_text(" ", strip=True) != title:
            continue
        card = heading.find_parent(["li", "article"])
        if not card:
            continue
        for img in card.select("img[src], img[data-src]"):
            width = img.get("width", "")
            if width.isdigit() and int(width) <= 96:
                continue
            yield img.get("data-src") or img["src"]


def gallery_images(source, title):
    # Look only inside this event's data, including galleries mounted on click.
    entries = re.split(r"""["']?\btitle["']?\s*:\s*["']""", source)
    for entry in entries:
        if not entry.startswith((title + '"', title + "'")):
            continue
        for group in re.findall(r"""\b(?:images|photos|gallery|pictures|galleryImages)["']?\s*:\s*\[([^\]]*)\]""", entry):
            yield from re.findall(r"""["'`]([^"'\n`]+?\.(?:jpe?g|webp|png|avif)(?:\?[^"'`]*)?)["'`]""", group, re.I)


def discover(events):
    paths = {name: [] for name in events}
    cards = {}
    try:
        page = BeautifulSoup(fetch(SITE), "html.parser")
        # Next.js also embeds gallery data in its streamed page payload.
        chunks = []
        for script in page.find_all("script", src=False):
            match = re.search(r"self\.__next_f\.push\((\[.*\])\)", script.get_text(), re.S)
            if match:
                try:
                    part = json.loads(match[1])
                    if len(part) > 1 and isinstance(part[1], str):
                        chunks.append(part[1])
                except ValueError:
                    continue
        payload = "".join(chunks)
        for name in events:
            title = EVENTS[name]
            paths[name] = list(gallery_images(payload, title))
            cards[name] = list(card_images(page, title))
    except (OSError, ValueError) as error:
        print(f"Cannot read portfolio: {error}", file=sys.stderr)
    if any(not paths[name] for name in events):
        try:
            source = fetch(DATA).decode()
            for name in events:
                if not paths[name]:
                    paths[name] = list(gallery_images(source, EVENTS[name]))
        except (OSError, ValueError) as error:
            print(f"Cannot read public gallery data: {error}", file=sys.stderr)
    return {name: paths[name] or cards.get(name, []) for name in events}


def download(name, paths, manual=False):
    found = set()
    for url in dict.fromkeys(map(original_url, paths)):
        if not url:
            continue
        try:
            data = fetch(url)
            with Image.open(BytesIO(data)) as photo:
                ext = FORMATS.get(photo.format)
                if not ext or (not manual and (min(photo.size) < 300 or photo.width == photo.height)):
                    print(f"Skipping possible icon or unsupported image: {url}")
                    continue
                photo.load()
            folder = ROOT / name
            folder.mkdir(parents=True, exist_ok=True)
            target = folder / f"shantanu-{sha256(data).hexdigest()[:16]}.{ext}"
            if not target.exists():
                with target.open("xb") as output:
                    output.write(data)
            found.add(target)
            print(f"{url} -> {target}")
        except (OSError, ValueError, Image.DecompressionBombError) as error:
            print(f"Cannot save {url}: {error}", file=sys.stderr)
    return len(found)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--event", choices=EVENTS, help="Limit downloads to one competition")
    parser.add_argument("urls", nargs="*", help="Direct photo URLs from the portfolio, requires --event")
    args = parser.parse_args()
    if args.urls and not args.event:
        parser.error("Specify --event with direct photo URLs")
    events = [args.event] if args.event else list(EVENTS)
    paths = {args.event: args.urls} if args.urls else discover(events)
    missing = False
    for name in events:
        count = download(name, paths[name], manual=bool(args.urls))
        print(f"{EVENTS[name]} — {count} photos")
        if not count:
            missing = True
            print(f"Try npm run photos:download -- --event {name} '<copied image URL>'", file=sys.stderr)
    return int(missing)


if __name__ == "__main__":
    sys.exit(main())
