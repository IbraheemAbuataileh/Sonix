# Grid-Teck CMS

A small PHP + SQLite admin for the website's products, contact form messages and editable
site content. No Composer, no framework.
Requires PHP 8.1+ with `pdo_sqlite`, `fileinfo`, `mbstring` and `dom` (standard on shared hosting).

- `admin/` — the admin panel:
  - **Products**: add, edit, hide, delete; rich-text descriptions; main photo; gallery photos
  - **Messages**: contact form submissions (unread count in the menu, reply by email, delete)
  - **Site content**: contact page heading, intro, email, phone, location; home page stats
- `admin/vendor/quill/` — the [Quill](https://quilljs.com) rich-text editor (BSD-3-Clause), self-hosted
- `api.php` — JSON the website loads products and site content from, and posts contact messages to
  (JSON only, with a hidden honeypot field and a limit of 5 messages per 10 minutes per visitor)
- `data/` — the SQLite database (`sonex.sqlite`), created and seeded on first request
- `uploads/` — uploaded photos

## First use

Open `/cms/admin/`. While no admin exists it asks you to create the account
(username + password of at least 10 characters). After that it requires a login.

## Local development

```sh
npm run dev    # website on http://localhost:8080; also starts PHP for /cms on port 8765
```

Admin: http://localhost:8080/cms/admin/

PHP is taken from XAMPP (`C:/xampp/php/php.exe`) if present, otherwise from PATH; set
`PHP_BIN` to use another. `npm run cms` still starts the PHP server on its own if needed.
To use Apache instead, set `CMS_DEV_URL` (e.g. `http://localhost/laravel/Sonix`).

## Deploying to shared hosting (Apache + PHP)

1. `npm run build`
2. Upload the **contents** of `dist/client/` to `public_html/` (includes `.htaccess`).
3. Upload this `cms/` folder to `public_html/cms/`.
4. Make sure `public_html/cms/data/` and `public_html/cms/uploads/` are writable by PHP (usually 755).
5. Visit `https://your-domain/cms/admin/` and create the admin account.

On later deploys, re-upload the website and the CMS code files, but **never overwrite
`cms/data/` or `cms/uploads/`** — they hold the live products and photos.
Back up those two folders regularly; they are the whole CMS state.

## Moving to a VPS later

The same `cms/` folder runs under nginx + PHP-FPM or Apache unchanged; copy `data/` and
`uploads/` across. With nginx, add rules equivalent to the `.htaccess` files:
deny `/cms/data/` and `/cms/lib.php`, and never execute PHP inside `/cms/uploads/`.
The website can keep the static build, or switch to server rendering with `npm run build:vps`.
