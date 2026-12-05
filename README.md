# Alinur’s portfolio

The site is static HTML under `site/`. English is at `/`, Kazakh at `/kk/`, and Russian at `/ru/`. There is no build or dependency installation step.

## Preview locally

From the repository root, use Python 3 to start an HTTP server bound to your device. On Windows, use `py -3` in place of `python` if that is how Python is installed.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

- [English](http://127.0.0.1:8000/)
- [Қазақша](http://127.0.0.1:8000/kk/)
- [Русский](http://127.0.0.1:8000/ru/)
- [Example section link](http://127.0.0.1:8000/kk/#projects)

Press Ctrl+C in the terminal to stop the server. If port 8000 is occupied, use a different port in both the command and the URLs.

## Edit and package

- Edit `site/index.html`, `site/kk/index.html`, and `site/ru/index.html` for localized copy, titles, and meta descriptions. Keep the nine section IDs and their order consistent, including the navigation and no-JavaScript links.
- Edit `site/assets/styles.css` for common layout and presentation, and `site/assets/navigation.js` for section detection and language switching. The HTML links also work without JavaScript.
- For InfinityFree, upload the contents of `site/` to the domain’s `htdocs` directory. Keep `index.html`, `kk/`, `ru/`, and `assets/` at that level.

See the [project specification](docs/portfolio-specification.md) for acceptance criteria and test cases.
