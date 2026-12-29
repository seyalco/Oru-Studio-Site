# Oru Studio — Official Website, Origin Story & Guides

Bilingual (**English LTR** + **Persian RTL**) static showcase, narrative origin story, and hands-on AI & zero-PC tutorials for **[Oru Studio](https://github.com/seyalco/Oru-Studio)**.

## Highlights
- **Zero bundler / zero CDN dependencies:** Pure semantic HTML, CSS logical properties, Dark + Warm Paper Light theme synced automatically with Oru Studio's Built-in Viewer (`oru:theme`).
- **The Story Behind Oru Studio:** Chapter-by-chapter narrative from scattered voice memos to `.oru`, Messenger Topic Wiki, Calm Explore Lenses (`w2 = 0`), and No-PC Static Site Hosting.
- **Practical Guides & Copy-Paste AI Prompts:**
  - Generate complete static website `.zip` bundles with AI (ChatGPT, Gemini, Claude) and host them in Oru Studio.
  - Build and publish a static website **entirely on Android with zero PC and zero Astro** using Oru Studio's built-in **`📁 Build Site (Files / AI)`** folder manager.
  - Share voice memos directly to TTS/STT/Whisper apps via right-click or the Share button.
  - Publish open static catalogs (`oru-catalog.json`) and author Webrings (`recommends`).
- **Dogfooded:** Includes `site/oru/oru-catalog.json`, `site/rss.xml`, `scripts/build-oru.sh` (generates `site/oru/oru-studio-site.zip`), and `.github/workflows/deploy.yml` for GitHub Pages.

## Local Preview
```bash
python3 -m http.server 8080 --directory site
```

## License
Apache-2.0 — see [LICENSE](LICENSE).
