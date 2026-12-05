# Portfolio maintenance

This is Alinur’s static portfolio. English, Kazakh, and Russian are served from `site/index.html`, `site/kk/index.html`, and `site/ru/index.html`. Keep approved copy, public URLs, and section anchors stable unless the owner requests a change. Use the shared CSS and JavaScript in `site/assets/`. The owner handles InfinityFree deployment and public-site checks.

## Local preview

From the repository root, run:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:8000/`, `/kk/`, and `/ru/`. Stop the server with Ctrl+C.

## Checks after editing any language version

- Review all three pages for localized copy, titles, and meta descriptions. Confirm the nine section IDs and their order still match, and that project and contact links point to approved destinations.
- Check the layout at 320, 390, 768, and 1440 px. Verify the mobile language switcher and Contact stay visible, the project cards stack on phones, and keyboard focus is visible.
- Open and reload a direct section link such as `/kk/#projects`. Scroll to another section and switch languages, then repeat in the other directions. Confirm the destination preserves the section in view.
- Disable JavaScript and check the Sections menu and in-section language links on mobile. Use the [local test cases](docs/portfolio-specification.md#planned-test-cases) for the full checklist.
