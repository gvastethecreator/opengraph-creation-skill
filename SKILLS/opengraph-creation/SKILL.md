---
name: opengraph-creation
description: "Design or improve page-specific Open Graph images (og:image), add social link previews to a site, or fix missing, stale, or cropped share cards."
---

# Open Graph Creation

Give someone who has never seen the page a concrete reason to open it. Use project-owned assets, rendering and delivery. Keep hosted card-generation services out of the implementation.

## 1. Identify the work

Read the page or supplied material and inspect the brand assets. For site work, locate the public routes, canonical URL configuration, installed framework version and existing metadata owner (layout, file convention, CMS or plugin). Read only [the relevant stack](references/stacks.md). If the project has no public web page, identify the actual share destination before adding web infrastructure. A repository social preview belongs in the hosting platform's settings.

Choose the route that fits the request:

- **Image only.** Export the card and show the actual result. Skip site edits and network checks.
- **First implementation.** For a single landing page, save an editable source, export a static image into the public asset path and wire the metadata. For a site, map the public page types to their images and metadata. Share a site card only where it accurately represents the destination. Use per-page generation for repeated content.
- **Per-page generation.** Extend the native renderer or build tools using [generation.md](references/generation.md). Serve on the project's origin or asset domain. Replace an existing external renderer within scope once the new path works.
- **Diagnosis or repair.** Compare the served tags, decoded image and reported preview first. Fix only the failing layer when asked to repair. Preserve working art and rendering code.

Derive ordinary design choices from the site. Ask only for a missing fact that changes the output, such as an unknown production origin needed for integration. Continue independent local work while required deployment configuration is missing. Done when the scope, implementation owner, page data, and delivery path are clear.

## 2. Design for the link

For new or weak artwork, decide who would open this page, what they will find there and which visible detail proves it. Compare two ideas mentally, such as the finished result versus the surprising step that produced it. Choose the one that says more at a glance. Render the winner without waiting for a concept selection unless options were requested.

- **Product or tool.** Look for a recognizable mascot, a real output or a decisive interaction with public sample data. A token counter can pair its mascot with a receipt. An image studio can show the same subject in several styles.
- **Comparison.** Pair real outputs produced under equivalent conditions. Label each side and let the reader judge. A question like “Which one is better?” works when both choices are visible and the page lets readers compare them.
- **Article or research.** Show the unexpected comparison, object or finding. Keep the context that makes a number true. A schematic can explain a mechanism if it is clearly illustrative. Never pass invented values or synthetic screenshots off as evidence.
- **Guide or documentation.** Show what the reader can make or fix. For example, a guide to repairing broken type can put the same word with broken and restored accents side by side.

Let the image and link title do different jobs. Try showing the outcome while the title names the method. If words help, use a natural question a reader would ask or a plain description in the page's language. Avoid paired slogan fragments such as “One prompt. Two rides.” Keep the detail that distinguishes the page. Strip only a known brand suffix. Skip empty teasers, fake controls and promises the destination cannot fulfill.

Build around one dominant subject. Use scale, a deliberate crop, contrast and quiet space to direct the eye. Let the brand shape the type, palette and framing. If art is missing, build the idea with type, a diagram or an original illustration. Set exact copy and marks separately with real fonts and logo assets.

For a series, keep the brand cues stable and vary the subject or visual evidence with the page data. Hide the logo and swap in a sibling page's title. If the same art still fits equally well, find a more specific detail before exporting.

## 3. Export and inspect

Follow the requested dimensions. Otherwise start with a 1200 x 630 PNG or JPEG under 5 MB. This landscape default fits both consumers below. Open Graph itself sets no fixed canvas size.

| Consumer | Documented limits |
|---|---|
| [Meta](https://developers.facebook.com/docs/sharing/webmasters/images) | Minimum 200 x 200; at least 600 x 315 for the large link preview; 1200 x 630 recommended; at most 8 MB; keep close to 1.91:1 to avoid cropping |
| [LinkedIn](https://www.linkedin.com/help/linkedin/answer/a521928) | Minimum 1200 x 627; at most 5 MB; 1.91:1 recommended; under 401 px wide renders as a small thumbnail |

Check X's current card documentation before promising its limits or crop.

Measure actual text bounds including accents, long words and line breaks. Edit copy and spacing before shrinking type. Clipping overflow can hide missing text.

Keep SVG `viewBox`, `<defs>`, gradient, mask, and clip-path references intact. Use trusted local SVGs or sanitize untrusted markup through the project's existing boundary. Do not flatten a logo by deleting definitions. Wait for fonts and images before capturing a browser-rendered card. Export a format supported by the intended consumers; PNG or JPEG is a common choice, and a source SVG is not a universally supported final card.

Inspect the decoded export at full size and around 320 px wide, first alone, then with the actual link title. Check the intended crop when known. For unknown destinations, a centered square crop is a useful stress test for the focal point, not a platform guarantee. If the subject disappears, the hook is unreadable or the pair repeats itself, reframe, simplify and inspect the revised export. Provide a separate crop when the destination supports it and one composition cannot serve both.

Done when the subject and reason to open are clear at feed size, the export matches the requested dimensions and every visible claim is supported. Report missing render proof explicitly. Click-through improvements require measured traffic.

## 4. Wire page metadata

Reuse the canonical page data for title, description, image, and URL. Resolve public absolute HTTPS URLs from a configured canonical origin and the route's public identity, never an untrusted request host. Preserve locale or content parameters only when they are part of that identity; omit fragments, tracking, and render-only parameters from `og:url`.

For a shared primary image, adapt this structure through the framework's metadata API or escaped server template:

```html
<meta property="og:title" content="PAGE_TITLE">
<meta property="og:type" content="website">
<meta property="og:url" content="CANONICAL_PAGE_URL">
<meta property="og:description" content="PAGE_DESCRIPTION">
<meta property="og:image" content="ABSOLUTE_IMAGE_URL">
<meta property="og:image:type" content="ACTUAL_IMAGE_MIME_TYPE">
<meta property="og:image:width" content="ACTUAL_WIDTH">
<meta property="og:image:height" content="ACTUAL_HEIGHT">
<meta property="og:image:alt" content="DESCRIPTION_OF_THE_IMAGE">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="PAGE_TITLE">
<meta name="twitter:description" content="PAGE_DESCRIPTION">
<meta name="twitter:image" content="ABSOLUTE_IMAGE_URL">
<meta name="twitter:image:alt" content="DESCRIPTION_OF_THE_IMAGE">
```

LinkedIn requires `og:title`, `og:image`, `og:description`, and `og:url`. If a description is missing, use a faithful page summary where required and omit empty optional tags elsewhere. Meta uses `og:image:width` and `og:image:height` on first share. Choose `og:type` for the actual content. Describe the visible subject and meaningful words in the image alt text. Use one metadata owner per route. Preserve intentional ordered images with each image's actual dimensions, MIME type and alt next to it. X/Twitter may use a different crop.

Emit crawler-readable metadata in the served HTML or the framework's supported bot response. Hydration-only head updates do not establish per-route social previews. Escape text and attributes once at their output boundary; do not blindly unescape already-rendered HTML or inject CMS content as raw markup.

Done when the affected routes have correct, non-conflicting metadata and no private values in public image URLs.

## 5. Verify the delivery path

At the final editing boundary, inspect existing coverage and select the checks that prove the changed behavior:

- Fetch the affected page as the target crawler without cookies or authentication. Inspect its HTML, canonical URL, image tags, status and redirects. Compare two distinct pages for route-specific cards. For Meta, run `curl -sSL --compressed -A "facebookexternalhit/1.1" -D headers.txt -o page.html "<page-url>"` in scratch. Check that the OG tags appear within the [first 1 MB](https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers). Check crawler access rules if blocked. Meta may cache `robots.txt` for up to 24 hours.
- Fetch the exact advertised image URL with the same crawler identity. Check status and redirects, then decode the response. Compare its format, pixel dimensions and byte size to the response headers, declared metadata and target limits. Watch for a login page or an HTML error served as a successful image request.
- For templates, inspect representative exports side by side, including the longest or most difficult supplied title. Verify the correct subject, font, glyphs, logo and framing on each. A local HTML mockup cannot prove the production renderer works.
- Exercise the changed failure class: absent data, a rejected URL, missing generation configuration, or an image failure. Use existing tests where they can observe that behavior; do not add a runner or clear global test environment variables.
- If live access or deployment is outside this task, record those checks as pending. Do not submit private URLs to external validators. Image/CDN cache and social-platform cache are separate. Meta caches images by URL and does not update them until the URL changes, so a changed card needs a new image URL from the existing pipeline. The [Meta Sharing Debugger](https://developers.facebook.com/tools/debug) re-scrapes a public page when authorized; LinkedIn's Post Inspector shows what LinkedIn reads.

Done when each claim has its matching local, rendered, or live evidence. Report the files or artifact, checks completed, skipped checks and their reason, and any concrete remaining configuration or deployment step. Local validation is not platform acceptance.

## Sources

Use the [Open Graph protocol](https://ogp.me/) for required properties, image descriptions, and ordered arrays. Check the selected framework and social consumer's current documentation for implementation details and limits. The linked stack and generation references contain the relevant starting points.

Regression prompts in `evals/` support skill maintenance; they are not extra steps in ordinary card work.
