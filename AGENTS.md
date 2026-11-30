## Website architecture
- Keep service content in the shared bilingual catalog (`src/lib/sonex-content.ts`). Products are managed in the PHP + SQLite CMS (`cms/`) and loaded through `src/lib/cms.ts`; render them through the typed `/solutions/$slug` route and never hard-code products in the frontend.
- The CMS must stay deployable on plain shared hosting: PHP 8.1+ with pdo_sqlite only, no Composer. Never commit or overwrite `cms/data/` or `cms/uploads/`.
- Keep language state in a shared client context with hydration-safe initialization and apply document language/direction centrally, so every public page uses the same EN/AR setting.
- Mark all conceptual software previews as illustrative (CMS products carry an `imageIllustrative` flag for this) and keep inquiry sending unavailable until a verified delivery destination is configured, so the interface never misrepresents product evidence or delivery.
- Return only serializable identifiers from catalog route loaders and resolve icons in the component and metadata, so direct SSR requests do not fail on React symbols.
