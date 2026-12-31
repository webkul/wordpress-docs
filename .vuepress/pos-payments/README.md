# WooCommerce POS payment guides

Each provider has its own VuePress pages, home page content and site settings under `guides/`. The five builds share the theme in `theme/`. The published provider directories at the repository root hold the original images and POS icon as well as the generated HTML and bundles.

From this directory, use Node.js 22 and run `npm ci` followed by `npm run docs:build`. To build one guide, use `npm run docs:build -- sumup`, replacing `sumup` with `payarc`, `mercadopago`, `windcave` or `teya` as needed.

Serve the repository root to test the module URLs. For example, run `python3 -m http.server 8181 --bind 127.0.0.1 --directory ../..` and open the provider path under that server.

The Markdown and site settings are the editable sources. Rebuild after edits. The build replaces the selected guides’ generated pages and bundles. It leaves other guides and the shared catalog unchanged.

The POS search assistant uses the shared stylesheet from the POS guide at build time. Each payment guide bundles its own copy. The index in `theme/search-index.js` extracts answers and section links from that guide’s rendered headings. Update suggested questions and synonyms in `theme/search.js` when adding or renaming sections. Search runs in the browser without an external service.
