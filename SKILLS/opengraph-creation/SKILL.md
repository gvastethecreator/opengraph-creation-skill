---
name: opengraph-creation
description: "Design or improve page-specific Open Graph images (og:image), add social link previews to a site, or fix missing, stale, or cropped share cards."
---

# Open Graph Creation

Give someone who has never seen the page a concrete reason to open it. Use project-owned assets, rendering and delivery. Keep hosted card-generation services out of the implementation.

## 1. Choose the shortest route

Start with the page, its real title and owned assets.

- **Image only.** Design, export and inspect with the title. Stop before integration. For repository previews, confirm the share destination.
- **Single page.** Find the canonical URL and existing metadata owner. Save editable source, put one static export in the public asset path and wire it there. Read [stack notes](references/stacks.md) only for an unresolved framework detail.
- **Multiple pages.** Map public page types to content and metadata owners. Use [generation.md](references/generation.md) for recurring content. Share one card only where it fits every destination.
- **Repair.** Compare the reported preview, served tags and decoded asset. Keep working art and code. Change only the failing layer.

If the public origin is unknown, continue local work and flag the missing value before integration.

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

Follow the requested dimensions. Otherwise start with a 1200 x 630 PNG or JPEG under 5 MB. Check the destination limits below. Open Graph itself sets no fixed canvas size.

Measure actual text bounds including accents, long words and line breaks. Edit copy and spacing before shrinking type. Clipping overflow can hide missing text.

Keep SVG `viewBox`, `<defs>`, gradient, mask, and clip-path references intact. Use trusted local SVGs or sanitize untrusted markup through the project's existing boundary. Do not flatten a logo by deleting definitions. Wait for fonts and images before capturing a browser-rendered card. Export a format supported by the intended consumers; PNG or JPEG is a common choice, and a source SVG is not a universally supported final card.

Open the decoded export at full size. Show a 320 px preview with the actual link title. Use the destination crop or test a centered 168 × 168 square when unknown. Name the detail that survives and decide whether to keep, reframe or supply a separate supported crop. A square stress test cannot predict every client.

If the key detail disappears, a caption becomes unreadable or the image repeats the title, simplify and inspect again. For a review, identify the failure without altering the supplied art. Mark any missing render or crop proof. Click-through claims need measured traffic.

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

## Consumer limits for delivery

| Consumer | Documented limits |
|---|---|
| [Meta](https://developers.facebook.com/docs/sharing/webmasters/images) | Minimum 200 x 200; at least 600 x 315 for the large link preview; 1200 x 630 recommended; at most 8 MB; keep close to 1.91:1 to avoid cropping |
| [LinkedIn](https://www.linkedin.com/help/linkedin/answer/a521928) | Minimum 1200 x 627; at most 5 MB; 1.91:1 recommended; under 401 px wide renders as a small thumbnail |

Check X's current card documentation before promising its limits or crop.

## Sources

Use the [Open Graph protocol](https://ogp.me/) for required properties, image descriptions, and ordered arrays. Check the selected framework and social consumer's current documentation for implementation details and limits. The linked stack and generation references contain the relevant starting points.

Regression prompts in `evals/` support skill maintenance; they are not extra steps in ordinary card work.
