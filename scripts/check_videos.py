#!/usr/bin/env python3
"""
Check every YouTube video listed in the dance files.

For each video ID it asks YouTube's oEmbed address (free, no key needed):
  ok                         the video exists and its owner allows embedding
  embedding blocked or private   YouTube answers "Unauthorized" or "Forbidden"
  gone                       the video has been deleted or never existed

How to run it (from the project folder):
  python3 scripts/check_videos.py                 report only
  python3 scripts/check_videos.py --write         also fill in last_checked for "ok" videos
  python3 scripts/check_videos.py --ids ABC DEF   check candidate IDs not yet in any file

It needs one extra package:  pip install pyyaml
It exits with code 1 if anything is not "ok", so the deploy log flags it.
"""

import argparse
import datetime as dt
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DANCES = ROOT / "src" / "content" / "dances"


def check(video_id: str) -> tuple[str, str]:
    """Return (status, title or reason) for one video ID."""
    watch_url = f"https://www.youtube.com/watch?v={video_id}"
    url = "https://www.youtube.com/oembed?" + urllib.parse.urlencode(
        {"url": watch_url, "format": "json"}
    )
    request = urllib.request.Request(url, headers={"User-Agent": "dance-history-video-check"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            data = json.load(response)
            return "ok", f'{data.get("title", "")} ({data.get("author_name", "")})'
    except urllib.error.HTTPError as err:
        if err.code in (401, 403):
            return "embedding blocked or private", f"HTTP {err.code}"
        if err.code in (400, 404):
            return "gone", f"HTTP {err.code}"
        return "error", f"HTTP {err.code}"
    except (urllib.error.URLError, TimeoutError) as err:
        return "error", f"could not reach YouTube: {err}"


def read_front_matter(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---", text, re.DOTALL)
    return yaml.safe_load(match.group(1)) if match else {}


def write_last_checked(path: Path, ok_ids: set[str], today: str) -> None:
    """Fill in last_checked under each ok video, keeping comments and layout."""
    lines = path.read_text(encoding="utf-8").splitlines(keepends=True)
    current = None
    for i, line in enumerate(lines):
        id_match = re.match(r"^\s*-\s*id:\s*([A-Za-z0-9_-]{11})", line)
        if id_match:
            current = id_match.group(1)
            continue
        lc_match = re.match(r"^(\s*last_checked:\s*)(\S+)(.*)$", line.rstrip("\n"))
        if lc_match and current in ok_ids:
            lines[i] = f"{lc_match.group(1)}{today}{lc_match.group(3)}\n"
    path.write_text("".join(lines), encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--write", action="store_true", help="fill in last_checked for ok videos")
    parser.add_argument("--ids", nargs="+", help="check these video IDs instead of the content files")
    args = parser.parse_args()

    if args.ids:
        jobs = [("(candidate)", vid, None) for vid in args.ids]
    else:
        jobs = []
        for path in sorted(DANCES.glob("*.md")):
            for video in read_front_matter(path).get("videos") or []:
                jobs.append((path.name, str(video["id"]), path))

    if not jobs:
        print("No videos found.")
        return 0

    problems = 0
    ok_by_file: dict[Path, set[str]] = {}
    for file_name, vid, path in jobs:
        status, detail = check(vid)
        print(f"{status:<29} {vid}  {file_name:<20} {detail}")
        if status == "ok":
            if path:
                ok_by_file.setdefault(path, set()).add(vid)
        else:
            problems += 1

    if args.write:
        today = dt.date.today().isoformat()
        for path, ids in ok_by_file.items():
            write_last_checked(path, ids, today)

    print(f"\n{len(jobs)} checked, {problems} not ok.")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
