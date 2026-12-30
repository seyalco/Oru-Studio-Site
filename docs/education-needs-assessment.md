# Oru Studio — Educational Needs Assessment (Phase 1)

This document maps the real learning journeys, friction points, and recurring questions of **Oru Studio** users so the English Documentation Handbook (`site/docs.html`) teaches every capability in the right order, grounded in real screenshots of Oru Studio `0.6.0`.

## 1. Target Personas & Learning Goals

| Persona | Primary Goal | Biggest Initial Question | Covered In |
| :--- | :--- | :--- | :--- |
| **Personal Note-Taker / Voice Diarist** | Capture daily thoughts, voice memos, and photos in one calm offline archive | "How is this different from Telegram Saved Messages or a folder of audio files?" | Welcome, Method 1 (Topics & Text-Maker), Voice & Media Sharing |
| **Non-Technical / Android-Only Creator** | Build and share an interactive static website or pocket guide with zero PC / Astro / bundler | "Can I publish a real `.oru` static website using only my Android phone and an AI chat?" | Method 2 (Zero-PC Folder Site Builder) |
| **Web Developer / Blogger (Astro, Hugo, MkDocs)** | Package an existing static website into a portable offline `.oru` book or Level-2 subscription | "How do I turn my `dist/` folder or `.zip` into an `.oru` book with incremental updates?" | Method 3 (Upload `.zip`), Method 4 (Publish, Delta Sync & CLI) |
| **Calm Reader / Independent Web Explorer** | Follow independent writers, blogs, and `.oru` books offline without algorithmic feeds | "How do I control download bandwidth, read offline, save favorites permanently, and discover new writers?" | Calm Reading, Explore & Saved Archive; Storage Quotas & Rules |

## 2. Core Educational Modules (11 Handbook Chapters)

1. **Welcome & Quick Start (`#welcome`)** — 60-second orientation, installation, and annotated 3-pane interface tour.
2. **Core Concepts (`#concepts`)** — Editable Source Vaults (`✍️ Astro`) vs. Offline Subscriptions (`📥`) vs. Folder Sites (`📁`), zero-extract streaming, and why `.oru` stays open without DRM.
3. **Method 1: Write Inside Oru Studio (`#create-notebook`)** — Topics, folders, `🌳 Tree` vs `☰ Flat`, **⚡ Instant** vs **✨ Text-Maker** MDX components, `[[wiki-links]]`, and past/future scheduling in **📅 Daily Journal**.
4. **Method 2: Build a Static Site Without a PC (`#create-folder-site`)** — Android-friendly **`📁 Build Site (Files / AI)`** workflow: create folder, upload individual files or paste AI-generated HTML/CSS/JS, auto-pack `.oru`, preview, and export `.zip` / `.oru`.
5. **Method 3: Convert Any Static Website `.zip` (`#create-from-zip`)** — Uploading `.zip` exports from Astro, Hugo, Eleventy, MkDocs, or AI; automatic path rewriting; in-place site updates.
6. **Method 4: Publish, Share & Delta-Sync (`#publish-and-share`)** — One-click **🚀 Release**, SHA-256 delta sync (`oru-sync.json` + `objects/`), QR Code sharing (Local Wi-Fi vs. Public Link + opt-in Astro source), Built-in Book Viewer, and `oru-maker-core` CLI.
7. **Voice Diary, Media Vault & Sharing to TTS / Whisper (`#voice-and-media`)** — Captioned voice recording, **🗂️ Media Vault**, right-click / **`📤`** native Android `Intent.ACTION_SEND` sharing and Desktop file reveal.
8. **Calm Reading, Subscriptions, Explore & Saved Archive (`#explore-and-saved`)** — Level-2 native `.oru` vs Level-1 RSS/Atom, **📰 Feed** ↔ **📖 Book** toggle, **🧭 Explore** (Unified Stream, 6 local lenses, Global Offline Search, `oru-catalog.json`, Author Webrings, `.oru-pack.json` / OPML), and **🔖 Saved** cache-immune bookmarks.
9. **Offline Storage Quotas, Rules & Bandwidth Control (`#storage-and-settings`)** — Global cache caps, per-site media size limits, TTL auto-cleanup, pinning, and one-click on-demand asset downloads.
10. **Keyboard Shortcuts & Command Palette (`#shortcuts`)** — Fast navigation with `Ctrl+K`, `Ctrl+N`, `/`, and `[[`.
11. **Frequently Asked Questions (`#faq`)** — Searchable answers covering format comparisons, zero-PC authoring, large 1+ GB books, delta updates, TTS sharing, QR LAN links, and privacy.

## 3. Visual Evidence Plan (11 Live Screenshots)

Every screenshot is captured live from an isolated `oru-studio 0.6.0` instance populated with realistic English demo data (`Personal Field Guide`, `Pocket Recipe Book`, live subscriptions, open catalogs, and saved clippings) so every UI label, icon, and workflow matches what users actually see.
