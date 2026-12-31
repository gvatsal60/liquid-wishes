# Happy New Year 2027

<p align="center"><img src="docs/assets/banner.svg" alt="Happy New Year 2027" width="100%"></p>

A liquid glass New Year greeting with drifting colour, frosted glass numerals, a wobbling glass quote card, rotating quotes and tap-for-fireworks. Plain HTML, CSS and JavaScript. Zero runtime dependencies.

| Mobile | Desktop |
| --- | --- |
| ![Mobile](docs/assets/preview-mobile.png) | ![Desktop](docs/assets/preview-desktop.png) |

## Features

- Liquid glass: `backdrop-filter` blur, an animated SVG displacement filter and a pointer-following highlight.
- 10 quotes, auto-rotating every 7 seconds, with prev/next and dots.
- Canvas fireworks on load, on tap and on the sparkle button.
- Personalise with `?name=Asha`. The name is inserted as text, never HTML.
- Share via the Web Share API, with a copy-link fallback.
- Respects `prefers-reduced-motion`. Keyboard accessible.

## Layout

```text
src/            the site (deployed as-is)
  index.html
  styles/style.css
  scripts/script.js
tests/          Playwright end-to-end tests + static test server
docs/assets/    banner and previews
.github/        Pages deploy and test workflows
```

## Quick start

```bash
make serve        # http://localhost:8000
make test         # installs Chromium, runs the Playwright suite
make lint         # ESLint
```

## Make it yours

Edit the `QUOTES` array in `src/scripts/script.js` (`[text, author]`).

## Deployment

1. Push to a GitHub repo's `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/pages.yml` publishes `src/` at `https://<user>.github.io/<repo>/`.

All asset paths are relative, so the site works under the `/<repo>/` subpath.

## License

Apache-2.0 (see [LICENSE](LICENSE)).
