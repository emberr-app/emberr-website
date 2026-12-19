# Emberr website

The landing page for [Emberr](https://github.com/emberr-app/Emberr) at https://emberr.app.

Built with [Astro](https://astro.build) as a fully static site: plain HTML and CSS, with small TypeScript scripts where a part moves or responds. There is no UI framework. The app previews on the page are built in code, not screenshots.

## Commands

Run these from this folder, with the Node version in `.node-version`:

| Command           | What it does                                  |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Installs dependencies                         |
| `npm run dev`     | Starts the dev server at `localhost:4321`     |
| `npm run build`   | Builds the site into `dist/`                  |
| `npm run preview` | Serves the built site locally to check it     |

The build reads the latest release's version, file sizes and checksums from `https://downloads.emberr.app/latest/latest.json`, so it needs a network connection.

## Layout

```text
public/                    files served as they are (favicon, robots.txt)
src/
  assets/                  fonts, photos and icons, processed by Astro
  components/              page sections, header, footer, buttons and cards
    previews/              the coded app previews and their helpers
  data/                    the site's lists and text: features, FAQ, blocks, downloads, app numbers
  documents/               privacy policy, security policy and release notes in Markdown
  layouts/                 Layout.astro (shared <head>) and DocumentPage.astro (text pages)
  pages/                   one file per page, plus llms.txt.ts, which builds /llms.txt
  scripts/                 small shared browser scripts
  styles/                  global.css (tokens and shared classes) and app-preview.css
  latestReleaseManifest.ts reads latest.json at build time
  siteLinks.ts             every outside address
```

## Keeping things in step

- **Policies:** `src/documents/privacy-policy.md` and `security-policy.md` are copies of the app's [PRIVACY.md](https://github.com/emberr-app/Emberr/blob/main/PRIVACY.md) and [SECURITY.md](https://github.com/emberr-app/Emberr/blob/main/SECURITY.md). Copy them again when they change.
- **Releases:** add each release to the top of `src/documents/whats-new.md`. Rebuild the site after the release files are on the downloads server, so `/download` shows the new version.
- **Page text:** `/llms.txt` and the JSON-LD in `src/pages/index.astro` are built from `src/data/`. Change the text there, not in a copy. The app's headline numbers (block types, themes, languages, widgets) live in `src/data/appFacts.ts`.
- **Obtainium** reads the version from the text "Version X.Y.Z" on `/download` and the link ending in `Emberr-android.apk`. Keep both on that page.

## Hosting

Cloudflare Pages, connected to this repository. Every push to `main` deploys https://emberr.app, and every other branch gets a preview build.

## License

GNU AGPL-3.0, like the app.
