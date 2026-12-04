# Grid-Teck Website

Bilingual (EN/AR) marketing website for Grid-Teck technology solutions.

## Development

Requires Node.js (or Bun).

```sh
npm i
npm run dev     # http://localhost:8080 (also starts the PHP CMS; admin at /cms/admin/)
npm run build   # static site in dist/client for shared hosting
```

Products are managed in the admin at `/cms/admin/`. See [cms/README.md](cms/README.md)
for the CMS and deployment steps.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
- PHP + SQLite (products CMS)
