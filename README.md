# SnapNDesign website

Next.js (App Router) marketing site for the SnapNDesign iOS app, including the
Privacy Policy and Support pages used in App Store Connect.

## Pages

| URL               | File                              |
|-------------------|-----------------------------------|
| `/`               | `app/page.tsx`                    |
| `/features`       | `app/features/page.tsx`           |
| `/how-it-works`   | `app/how-it-works/page.tsx`       |
| `/privacy`        | `app/privacy/page.tsx` (App Store Privacy Policy URL) |
| `/support`        | `app/support/page.tsx` (App Store Support URL) |
| `/delete-account` | `app/delete-account/page.tsx`     |
| `/terms`          | `app/terms/page.tsx`              |

`/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` and the icons are generated
from `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/icon.svg` and `app/apple-icon.png`.

## Editing

- **All business details**: `lib/site.ts` (domain, company name, emails, App Store link and ID,
  dates, governing law, form endpoint, screenshot paths). Anything starting with `[CONFIRM`
  shows highlighted in yellow on the page until you replace it.
- **Legal wording that needs confirming**: search the `app/` folder for `<Confirm>`.
- **Logo**: `public/brand/` holds crops of the app logo (`logo-mark.png` header icon, `logo-wordmark.png` header name, `logo-full.png` footer). Icons: `app/icon.png`, `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`. Share image: `public/og-image.png`.
- **Screenshots**: put them in `public/screens/` and update `SCREENS` in `lib/site.ts`.
- **Styles**: `app/globals.css` (brand colours are at the top).
- **3D hero**: `lib/hero3d.ts`.

## Port

The site always runs on **port 3001** (set in the `dev` and `start` scripts in `package.json`).

## Develop

```sh
npm install
npm run dev        # http://localhost:3001
```

## Deploy on your VPS (Node + PM2 + nginx)

```sh
# on the server, in the project folder
npm ci
npm run build
npm install -g pm2
pm2 start npm --name snapndesign -- start      # runs on port 3001
pm2 save && pm2 startup     # restart automatically after reboot
```

nginx site (`/etc/nginx/sites-available/snapndesign`), then enable it and add HTTPS with
`sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

To update: `git pull && npm ci && npm run build && pm2 restart snapndesign`.
