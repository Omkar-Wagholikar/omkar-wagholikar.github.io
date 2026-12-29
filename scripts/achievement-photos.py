"""Build portfolio galleries from local originals in achievement-photos/."""
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]


def prepare(source, output):
    images = sorted(
        path for path in source.iterdir()
        if path.is_file() and not path.name.startswith(".")
        and path.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".avif"}
    )
    if not images:
        return 0

    # Finish all conversions before replacing an existing gallery.
    output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output.parent) as temp:
        staging = Path(temp)
        for index, path in enumerate(images):
            with Image.open(path) as original:
                photo = ImageOps.exif_transpose(original).convert("RGB")
                photo.info.clear()
                photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
                photo.save(staging / f"{index}.webp", quality=84)
                photo.thumbnail((640, 480), Image.Resampling.LANCZOS)
                photo.save(staging / f"{index}-thumb.webp", quality=76)

        output.mkdir(exist_ok=True)
        for file in staging.iterdir():
            file.replace(output / file.name)
        for file in output.glob("*.webp"):
            match = re.fullmatch(r"(\d+)(?:-thumb)?", file.stem)
            if match and int(match[1]) >= len(images):
                file.unlink()
    return len(images)


def main():
    resume = (ROOT / "src/data/resume.tsx").read_text(encoding="utf-8")
    folders = re.findall(r'photoFolder:\s*"([a-z0-9-]+)"', resume)
    if not folders:
        sys.exit("No photoFolder entries found in src/data/resume.tsx")
    failed = False
    for name in folders:
        source = ROOT / "achievement-photos" / name
        source.mkdir(parents=True, exist_ok=True)
        try:
            count = prepare(source, ROOT / "public/achievements" / name)
            print(f"{source.relative_to(ROOT)}/ — {count} processed" if count else
                  f"{source.relative_to(ROOT)}/ — empty, gallery unchanged")
        except (OSError, ValueError, Image.DecompressionBombError) as error:
            print(f"{name}: {error}", file=sys.stderr)
            failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
