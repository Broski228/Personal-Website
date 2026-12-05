# Personal portfolio specification

The portfolio introduces its author and gives visitors a shareable view of their education, work, activities, and plans in Kazakh, Russian, and English. Only user-supplied personal details and approved translations, links, and images may appear on the public site.

The sitemap, layouts, and static architecture are approved. The first local version uses the owner's confirmed public content.

Development and testing take place locally. The portfolio owner handles hosting and deployment to InfinityFree.

## Sitemap

| Section | Shared ID | Content |
|---|---|---|
| About | `about` | Public display name and short introduction |
| Education | `education` | KBTU and previous school |
| Selected Courses | `courses` | Course titles and takeaways |
| Projects | `projects` | Selected work, role, outcomes, and optional links |
| Interests | `interests` | Topics and activities of interest |
| Achievements | `achievements` | Selected awards, certificates, or milestones |
| Extracurricular Activities | `activities` | Clubs, volunteering, competitions, or other involvement |
| Future Plans | `plans` | Academic or professional goals |
| Contact and Privacy | `contact` | LinkedIn as primary contact, GitHub as developer profile, and a short privacy statement |

## Architecture and switching behavior

English lives at `/`, Kazakh at `/kk/`, and Russian at `/ru/`. Each route has its own static HTML document. The pages load shared CSS, an optional shared JavaScript enhancement, and any approved local images. InfinityFree serves the files from the domain's `htdocs` folder, with a root `index.html` and an `index.html` in each localized directory.

The header offers **Қазақша**, **Русский**, and **English** on desktop and mobile. With JavaScript available, the current section is the last section whose heading has reached a reading line immediately below the sticky header. If no heading has reached it, use About. At the bottom of a scrollable page, use Contact and Privacy even if its heading cannot reach the line. Recalculate on scroll, layout changes such as resizing, and language-link activation. Resolve the section from the current scroll position even if an earlier section appears in the URL. Scrolling alone leaves the URL and browser history unchanged.

The switcher uses the same section ID in the destination language. For example, scrolling from `/ru/#education` to Projects and choosing Kazakh opens `/kk/#projects`. The browser resolves direct and reloaded fragment links, and shared CSS provides enough offset to keep the heading clear of the sticky header.

With JavaScript disabled, the header language links open About in the selected language. Each section also exposes plain links to the same section in the other two languages. Section navigation and direct URLs continue to work. On mobile, a native disclosure exposes the section links without relying on JavaScript.

## Functional requirements

P0 requirements are release gates. P1 requirements apply when the relevant optional material is supplied. The iteration column identifies when each requirement is first implemented or verified.

| ID | Priority | Iteration | Requirement |
|---|---|---|---|
| FR-01 | P0 | 1 | Serve the complete portfolio at `/`, `/kk/`, and `/ru/`, with a labeled language switcher on each page. |
| FR-02 | P0 | 1 | Provide section navigation and stable anchor IDs for all nine sections. |
| FR-03 | P0 | 1 | With JavaScript enabled, switch to the equivalent section in the selected language, including after free scrolling. |
| FR-04 | P0 | 1 | Open a shared or reloaded section URL at the specified section in the specified language. |
| FR-05 | P0 | 1 | With JavaScript disabled, support direct section URLs, desktop section navigation, mobile section navigation, and same-section language links. |
| FR-06 | P0 | 2 | Present the approved introduction, KBTU and previous-school education, and selected courses. |
| FR-07 | P0 | 2 | Present approved projects, interests, achievements, extracurricular activities, and future plans. |
| FR-08 | P0 | 2 | In each language, show [LinkedIn](https://www.linkedin.com/in/alinur-nurlan-31b11a333/) as the primary professional contact and [GitHub](https://github.com/Broski228) as the developer profile. Include a short, localized privacy statement. Contact is link-only. |
| FR-09 | P1 | 2 | Display supplied and approved images, credits, and optional project, demo, or achievement links where relevant. |
| FR-10 | P0 | 2 | The documented local preview returns HTTP 404 and a recognizable missing-page message for nonexistent page paths. |

## Non-functional requirements

| ID | Priority | Iteration | Requirement |
|---|---|---|---|
| NFR-01 | P0 | 1 | At viewport widths of 320, 390, 768, and 1440 CSS pixels, text and menus fit without overlap or horizontal page scrolling. |
| NFR-02 | P0 | 1 | Section navigation, language switching, and both contact links are keyboard-operable. Keyboard focus is visible, and anchored headings clear the sticky header. |
| NFR-03 | P0 | 2 | Set the document language to `en`, `kk`, or `ru` as appropriate. Publish approved localized content, labels, privacy copy, a page title, and a meta description on each version. Each HTML `title` and `meta name="description"` must be nonempty, describe the portfolio, and be written in that page's language. Kazakh and Russian characters must render correctly. |
| NFR-04 | P0 | 2 | Each language page transfers no more than 500 KB (500,000 bytes) on a cold load at 390 CSS pixels, measured after requests settle and before scrolling. |
| NFR-05 | P0 | 2 | The static package is ready to upload to InfinityFree's `htdocs`, with a root `index.html` and an `index.html` in each localized directory. All required assets load from the package through local HTTP preview. Internal assets use same-origin URLs that work over HTTPS. |
| NFR-06 | P0 | 2 | The portfolio initiates no analytics, tracking cookies, form submissions, or third-party asset requests. External link destinations are accessed when a visitor follows a link. The privacy statement distinguishes the portfolio from the hosting service and external destinations. |
| NFR-07 | P0 | 2 | Text contrast is at least 4.5:1 for normal text and 3:1 for large text. Informative images have localized alternative text, and decorative images have empty alternative text. |
| NFR-08 | P0 | 1 | All three pages reference one shared stylesheet for common layout and presentation and use the same section IDs in the same order. Repository documentation identifies the file to edit for shared styles and gives reproducible local preview steps, covering prerequisites, serving the static root over HTTP, and opening all three routes and a sample section link. |
| NFR-09 | P0 | 2 | Core navigation, layout, and language switching work in Chromium and Firefox at desktop and mobile viewport sizes. |

## User stories and acceptance criteria

| Story | Criterion | Given | When | Then | Requirements | Planned tests |
|---|---|---|---|---|---|---|
| US-01 — As a visitor, I want to choose my reading language. | AC-01 | I am at the top of any language version. | I choose either of the other languages. | I land at About, and the navigation is in the selected language. | FR-01, FR-03 | T-01, T-02 |
| US-02 — As a reader, I want to keep my place across languages. | AC-02 | I opened one section by URL and then scrolled to another with JavaScript enabled. | I activate a language link. | I land at the section in view in the new language, even if the old URL names a different section. | FR-02, FR-03 | T-03, T-04, T-16 |
| US-03 — As a link recipient, I want the intended section to open. | AC-03 | I receive a localized section URL. | I open it directly, then reload it. | The correct language and section open both times, with the heading below the header. | FR-02, FR-04, NFR-02 | T-05, T-16 |
| US-04 — As a visitor with JavaScript disabled, I want to navigate and switch languages. | AC-04 | JavaScript is disabled. | I navigate by section on desktop or open the mobile Sections menu, then use an in-section language link. | The requested section opens, and its language link leads to the corresponding translated section. The header language links still lead to About. | FR-05 | T-06, T-07 |
| US-05 — As a mobile or keyboard visitor, I want to reach all content. | AC-05 | I use a supported viewport or navigate by keyboard. | I read and operate the section, language, and contact controls. | The layout fits, focus is visible, and the controls work. | NFR-01, NFR-02, NFR-09 | T-08, T-09, T-16 |
| US-06 — As the portfolio owner, I want the site to reflect my approved material. | AC-06 | I have provided and approved the public content. | I review the three versions and inspect their metadata. | The pages show the approved material, localized labels and metadata, and any approved optional links and images. | FR-06, FR-07, FR-09, NFR-03 | T-10, T-11, T-12 |
| US-06 — As the portfolio owner, I want the site to reflect my approved material. | AC-07 | The final styles and any approved images are in place. | I check the text contrast and image descriptions. | Contrast meets the specified ratios and image descriptions follow the rules for informative and decorative images. | NFR-07 | T-12 |
| US-07 — As a visitor, I want to contact the author and understand the site's privacy practices. | AC-08 | I am on any language version. | I read the privacy statement and inspect the contact links. | The statement matches the portfolio's behavior, LinkedIn is the primary contact, and GitHub is labeled as the developer profile. Both links point to the approved profiles. | FR-08, NFR-06 | T-13, T-14 |
| US-08 — As a phone visitor, I want a lightweight page. | AC-09 | The upload package is running in local preview. | I load the three versions on a narrow viewport with a cold cache. | Each route loads its assets and meets the transfer budget. | NFR-04, NFR-05 | T-15, T-18 |
| US-09 — As a visitor following a mistyped URL, I want to know the page is missing. | AC-10 | I have a URL for a page that does not exist. | I open it in the local preview. | The browser shows a recognizable missing-page message and the final response status is 404. | FR-10 | T-17 |
| US-10 — As a maintainer, I want to preview changes and keep the versions consistent. | AC-11 | I have a fresh checkout. | I follow the preview documentation and inspect the three HTML files. | All routes and the sample section link open, the ordered section IDs match, and all three pages reference the documented shared stylesheet. | NFR-08 | T-19 |

## Planned test cases

Use the local HTTP preview for all tests. Use Chromium by default and Firefox for T-16. Repeat T-01 through T-09 and T-19 with final content. Re-enable JavaScript after T-06 or T-07 before running a case that requires it. Check external link targets against the approved URLs without opening them. The actual-result column records the first local verification of the portfolio.

| Test ID | Case | Steps | Expected result | Actual result |
|---|---|---|---|---|
| T-01 | Language routes | Open `/`, `/kk/`, and `/ru/` in fresh tabs. Inspect the header and section navigation. | Each route loads its own language, shows both alternative languages, and includes navigation to all nine sections. | Pass. All three local routes and their section menus loaded in Chromium. |
| T-02 | Switch from About | Open each language at the top. Choose each of the other two languages in turn, starting from the original route each time. | All six directions land at About with navigation labels in the destination language. | Pass. All six directions opened About in the selected language. |
| T-03 | Switch after scrolling | For each starting language, load `#about`. Scroll each section heading to the reading line in turn, using the bottom of the page for Contact. Choose each alternative language, reopening the original route before each attempt. | Every destination path and fragment match the target language and scrolled-to section. The stale `#about` fragment does not override scroll position. | Pass. All 54 section and language combinations preserved position after scrolling, including the stale-fragment case. |
| T-04 | Section boundary and resize | Open `/#education`. Scroll until the Projects heading is just below the reading line and switch to Kazakh. Repeat with the heading at the reading line. Repeat after resizing to 390 px and scrolling to the page bottom. | The first switch uses the preceding section, the second uses `#projects`, and the bottom switch uses `#contact`. Scrolling before switching leaves the original URL unchanged. | Pass. Checked both sides of the reading line, resize, and the bottom of the page. |
| T-05 | Direct links and reload | In each language, open each of the nine section URLs in a fresh tab. Reload each URL. | Both loads show the specified section in the correct language with its heading clear of the sticky header. | Pass. All 27 localized section URLs opened and reloaded with visible headings. |
| T-06 | Desktop without JavaScript | Disable JavaScript and reload each route at 1440 px. Use a section link, follow both fallback language links from that section in separate attempts, then use a header language link. Open a fragment URL directly. | Section navigation and direct fragments work. The fallback links preserve the section, and the header link opens About in the selected language. | Pass. All three routes supported direct links, section navigation, and language fallback at 1440 px. |
| T-07 | Mobile without JavaScript | Disable JavaScript. At 320 and 390 px, reload each route, open Sections, and select Projects then Contact. Open Sections again between selections as needed. Follow an in-section language link. | The mobile menu opens and its links navigate to the matching sections. The in-section language link opens the translated section. The menu fits the viewport. | Pass. All three routes supported the native menu and same-section links at 320 and 390 px. |
| T-08 | Responsive layout | Open each language at 320, 390, 768, and 1440 px. Inspect the header, open the section menu where present, and scroll through the entire page. | Content and controls fit at every width without overlap or horizontal scrolling. | Pass. Checked all three languages at 320, 390, 768, and 1440 px. |
| T-09 | Keyboard navigation | With JavaScript enabled, use only Tab, Shift+Tab, and keyboard activation at 390 and 1440 px. Operate section navigation and the language selector, then tab to each contact link when present. | Section and language controls can be reached and activated. Both contact links are reachable, focus stays visible, and anchored headings are readable below the header. | Pass. Checked keyboard navigation, switching, and contact focus at 390 and 1440 px. |
| T-10 | Approved content | Compare all nine sections across the three languages with the approved copy. Check any supplied images, credits, and optional link targets. | All approved topics and material appear in the appropriate language. Published personal details, assets, and optional link targets match the approved material. | Pass. Reviewed supplied details against the copy and verified both project link targets across all languages. |
| T-11 | Localized metadata | For each route, inspect the browser tab and the document source. Compare `lang`, `title`, and `meta name="description"` to the expected language and approved wording. Read the Kazakh and Russian labels and copy. | The language code, distinct localized title and meta description, and text all match the version. Kazakh and Russian characters display correctly. | Pass. Verified localized titles, descriptions, language codes, and Cyrillic copy. |
| T-12 | Contrast and image text | Measure foreground and background contrast for body text, headings, and links. Inspect each published image's `alt` attribute across the three routes. | Ratios meet 4.5:1 for normal text and 3:1 for large text. Informative images have localized descriptions and decorative images have empty `alt` attributes. If no images were supplied, the contrast check still runs. | Pass. The minimum checked text contrast was 6.72:1. No images were supplied. |
| T-13 | Professional contact | On each route, navigate to Contact. Inspect the link labels, order, and URLs in the local document. | LinkedIn appears first as the primary contact and GitHub is labeled as the developer profile. Both labels are localized and the URLs match FR-08. | Pass. Both approved URLs and localized labels were present in each language. |
| T-14 | Privacy copy and browser behavior | In a clean browser session, open each route and inspect requests and storage. Use section navigation and switch language. Read each privacy statement and compare it with observed portfolio behavior. | The portfolio initiates no analytics, tracking cookies, third-party asset requests, or form submissions. The approved localized statement describes the portfolio and distinguishes hosting and external-link behavior. | Pass. No third-party requests, cookies, browser storage, or forms observed. Reviewed all three privacy statements. |
| T-15 | Mobile transfer budget | In local preview, set the viewport to 390 px and disable the browser cache in developer tools. Clear the request log, load each language route from a cold cache, and record total transferred bytes after requests settle without scrolling. | Each route transfers at most 500,000 bytes. | Pass. English 20,555 bytes, Kazakh 23,581 bytes, Russian 23,411 bytes in local preview. |
| T-16 | Second browser | In Firefox with JavaScript enabled, test `/ru/#projects` directly at 1440 and 390 px. Use section navigation to reach Education, scroll to Courses, and switch to Kazakh. Repeat the switch by keyboard. | The direct link opens at Projects, Courses opens in Kazakh with its heading visible, and the layout and controls work at both widths. | Partial. Edge passed at 390 and 1440 px. Firefox was unavailable locally. |
| T-17 | Missing page | In local preview, open `/portfolio-missing-test-page/` and `/kk/portfolio-missing-test-page/` in a browser. Inspect the final document response in the network panel. | Both requests end with HTTP 404 and show a clear missing-page message. | Pass. Both local missing-page paths returned HTTP 404 with a clear message. |
| T-18 | Upload package | Check for `index.html` at the root and in both localized directories. Serve the package root locally and load each language. Inspect asset requests, then open `/kk/#projects` and switch to Russian. | All internal assets load from the local preview origin using HTTPS-compatible URLs. The switch opens `/ru/#projects`. | Pass. The static upload root, local assets, and localized section switch worked. |
| T-19 | Maintainer preview | From a fresh checkout, follow the repository preview instructions. Open all three documented routes and the sample fragment. Compare the ordered IDs and stylesheet references in all three HTML files. | The instructions work as written. The three pages use the same ordered section IDs and reference the same documented stylesheet. | Pass. The documented root preview command worked. Section IDs and stylesheet references matched. |

## Two development iterations

1. **Structure and navigation.** Establish the three routes, shared section IDs and styles, layout, keyboard controls, language-switch behavior, no-JavaScript links, and local preview documentation. Run T-01 through T-09 and T-19 before moving on. Check contact focus in T-09 once the links are in place.
2. **Content and release checks.** Add approved text, titles, descriptions, privacy copy, and both contact links. Include approved images and optional links when supplied. Compress images, repeat the first-iteration checks with final copy, and run T-10 through T-18 locally. Hand the upload-ready static files to the portfolio owner for InfinityFree deployment.

## Layouts

### Desktop

```text
+----------------------------------------------------------------+
| Display name                         Қазақша  Русский  English |
+------------------------+---------------------------------------+
| Section links          | About                  Portrait*      |
| About                  | Short introduction                    |
| Education              | Education                             |
| Selected Courses       | Selected Courses                      |
| Projects               | Projects and optional images         |
| Interests              | Interests                             |
| Achievements           | Achievements                          |
| Activities             | Extracurricular Activities            |
| Future Plans           | Future Plans                          |
| Contact                | Professional contact and privacy      |
+------------------------+---------------------------------------+
```

### Mobile

```text
+--------------------------------+
| Display name          Sections |
| Қазақша     Русский    English |
+--------------------------------+
| About                          |
| Introduction and portrait*     |
| Education                      |
| Selected Courses               |
| Projects                       |
| Interests                      |
| Achievements                   |
| Extracurricular Activities     |
| Future Plans                   |
| Professional contact           |
| Privacy statement              |
+--------------------------------+
```

The portrait is optional. The mobile Sections disclosure shows all nine links. Each content section has its own heading and anchor at both sizes.

## Diagrams and design decisions

- [Language-switching sequence — editable Mermaid](diagrams/language-switching.mmd)
- [Site components — editable Mermaid](diagrams/components.mmd)

**Separate static HTML pages.** Each version has a shareable URL, document language, and localized metadata. Maintaining three pages requires keeping their section IDs and ordering in sync. T-19 checks those shared conventions while allowing each page's wording to differ.

**Section detection with ordinary links as a fallback.** JavaScript lets the header switcher use the visible section after free scrolling. With JavaScript disabled, preserving that position requires using the links within the section. Both paths use the same shareable destination URLs.
