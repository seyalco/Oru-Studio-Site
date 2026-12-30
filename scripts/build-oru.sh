#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT/site"
ORU_OUT_DIR="$SITE_DIR/oru"
BASE_URL="${ORU_PUBLIC_BASE_URL:-https://seyalco.github.io/Oru-Studio-Site}"

mkdir -p "$ORU_OUT_DIR"

python3 - <<PY
import datetime, hashlib, json, os, zipfile

site_dir = r"$SITE_DIR"
out_dir = r"$ORU_OUT_DIR"
base_url = r"$BASE_URL".rstrip("/")
now_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
edition = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")

# 1. Collect all site files (excluding site/oru/ to prevent recursion)
collected = []
for root, dirs, files in os.walk(site_dir):
    dirs.sort()
    rel_root = os.path.relpath(root, site_dir)
    if rel_root == "oru" or rel_root.startswith("oru" + os.sep):
        continue
    for f in sorted(files):
        full = os.path.join(root, f)
        arc = f if rel_root == "." else os.path.join(rel_root, f).replace(os.sep, "/")
        collected.append((full, arc))

# 2. Portable static .zip (can be uploaded directly via Oru Studio -> Upload .zip)
out_zip = os.path.join(out_dir, "oru-studio-site.zip")
with zipfile.ZipFile(out_zip, "w", zipfile.ZIP_DEFLATED) as zf:
    for full, arc in collected:
        zf.write(full, arc)

# 3. Native .oru v1 archive (manifest + site/ tree)
manifest = {
    "oru_version": "1.0",
    "id": "org.oru.studio-site",
    "title": "Oru Studio — Docs, Story & AI Guides",
    "subtitle": "Calm Independent Web, Personal Topic Wiki & Zero-PC Static Sites",
    "description": "Official bilingual guide, origin story, AI static-site recipes, and zero-PC Android tutorials for Oru Studio.",
    "authors": [
        {"name": "Oru Ecosystem", "url": "https://github.com/seyalco/Oru-Studio"}
    ],
    "license": "Apache-2.0",
    "edition": edition,
    "published_at": now_iso,
    "default_locale": "en",
    "reading_mode": "continuous",
    "entry": "site/index.html",
    "cover": "site/assets/logo.png",
    "locales": {
        "en": {"label": "English", "dir": "ltr", "entry": "site/index.html"},
        "fa": {"label": "فارسی", "dir": "rtl", "entry": "site/fa/index.html"},
    },
    "toc": [
        {"title": "Home (English)", "locale": "en", "path": "site/index.html"},
        {"title": "Documentation Handbook (Illustrated)", "locale": "en", "path": "site/docs.html"},
        {"title": "The Story", "locale": "en", "path": "site/story.html"},
        {"title": "Guides & AI Recipes", "locale": "en", "path": "site/guides.html"},
        {"title": "Use Cases", "locale": "en", "path": "site/use-cases.html"},
        {"title": "خانه (فارسی)", "locale": "fa", "path": "site/fa/index.html"},
        {"title": "داستان شکل‌گیری", "locale": "fa", "path": "site/fa/story.html"},
        {"title": "آموزش‌ها و پرامپت‌های AI", "locale": "fa", "path": "site/fa/guides.html"},
        {"title": "کاربردها", "locale": "fa", "path": "site/fa/use-cases.html"},
    ],
    "subscription": {
        "feed_url": f"{base_url}/oru/oru-feed.json"
    },
    "permissions": {"network": []},
    "generator": {"name": "oru-studio-site-builder", "version": "1.0.0"},
}

out_oru = os.path.join(out_dir, "oru-studio-site.oru")
stored_exts = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".woff2", ".mp3", ".ogg", ".opus", ".mp4", ".webm"}
with zipfile.ZipFile(out_oru, "w") as zf:
    zf.writestr(
        "manifest.json",
        json.dumps(manifest, ensure_ascii=False, indent=2).encode("utf-8"),
        compress_type=zipfile.ZIP_DEFLATED,
    )
    for full, arc in collected:
        ext = os.path.splitext(arc)[1].lower()
        ctype = zipfile.ZIP_STORED if ext in stored_exts else zipfile.ZIP_DEFLATED
        zf.write(full, f"site/{arc}", compress_type=ctype)

oru_bytes = open(out_oru, "rb").read()
oru_sha = hashlib.sha256(oru_bytes).hexdigest()

# 4. Native Level-2 oru-feed.json (with Webring recommendations)
feed = {
    "oru_feed_version": "1.0",
    "feed_id": "org.oru.studio-site",
    "title": "Oru Studio — Docs, Story & Guides",
    "description": "Official bilingual guide, origin story, AI static-site recipes, and zero-PC Android tutorials for Oru Studio.",
    "authors": [
        {"name": "Oru Ecosystem", "url": "https://github.com/seyalco/Oru-Studio"}
    ],
    "language": "en",
    "dir": "ltr",
    "cover_url": f"{base_url}/assets/logo.png",
    "updated_at": now_iso,
    "tags": ["oru", "docs", "guides", "indieweb", "static-sites", "offline"],
    "recommends": [
        {
            "title": "Seyalcraft (فارسی)",
            "url": "https://fa.seyalcraft.net",
            "description": "نوشته‌ها و مقالات عمیق با پشتیبانی کامل از نسخه آفلاین .oru",
            "language": "fa",
            "tags": ["persian", "essays", "oru"],
        },
        {
            "title": "Seyal Writes (English)",
            "url": "https://en.seyalcraft.net",
            "description": "Independent essays and threads published with full offline .oru editions.",
            "language": "en",
            "tags": ["english", "essays", "indieweb"],
        },
    ],
    "items": [
        {
            "id": f"oru-studio-site-{edition}",
            "title": "Oru Studio — Official Guide & Story",
            "edition": edition,
            "published_at": now_iso,
            "changelog": "Bilingual EN/FA showcase, origin story, AI static-site recipes, Android zero-PC builder guide, and media sharing docs.",
            "download_url": f"{base_url}/oru/oru-studio-site.oru",
            "size_bytes": len(oru_bytes),
            "sha256": oru_sha,
        }
    ],
}

out_feed = os.path.join(out_dir, "oru-feed.json")
with open(out_feed, "w", encoding="utf-8") as fh:
    json.dump(feed, fh, ensure_ascii=False, indent=2)
    fh.write("\n")

print(f"Built ZIP : {out_zip} ({os.path.getsize(out_zip)} bytes)")
print(f"Built ORU : {out_oru} ({len(oru_bytes)} bytes, sha256={oru_sha[:12]}...)")
print(f"Built Feed: {out_feed}")
PY

echo "Ready! Subscribe via $BASE_URL or upload site/oru/oru-studio-site.zip directly into Oru Studio."
