# Lil Guppies Wrapped

Run a static server from the repository root:

    python3 -m http.server 8000

Open <http://localhost:8000/> for the latest season, or
<http://localhost:8000/?season=2026> for a specific season. Use
<http://localhost:8000/?season=2026&edit=true> to enable Customize. The editor
previews changes in the deck, keeps a draft in the current browser, and downloads
a season JSON file; it does not publish changes. Put photos and soundtracks in
the repository and enter their `./assets/…` paths, or use HTTPS URLs (including
YouTube video links for the soundtrack).

## Add a season

1. Copy `seasons/2026.json` to `seasons/YYYY.json` and update the metadata,
   copy, shared stats, and paths to the new media in `assets/YYYY/`.
2. Reorder, remove, or add slide entries using existing slide types and unique
   IDs. The app builds the progress tracker from the resulting list. Keep the
   title-drop slide after the opening if you want the original 35-second pickup.
3. Append the year to `seasons/index.json`. The last year in the manifest is the
   default; earlier seasons remain available via `?season=YYYY`.
4. Serve the repository root (for example, with GitHub Pages). No build step,
   runtime Tailwind compiler, or backend is required.

The deck's layout is in `js/slide-templates.js`, its slide behaviors are in
`js/slide-registry.js`, and the bundled styles are in `css/`.
