# VRS IT Rentals

Responsive VRS Technologies IT and AV rentals site built with React, Express and MongoDB.

## Requirements

- Node.js 20+
- MongoDB (local or hosted)

## Setup

1. Install dependencies from the project root:

   ```sh
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. Create `server/.env` locally and add the settings below. In PowerShell, run:

   ```powershell
   New-Item server\.env -ItemType File
   ```

   Environment files are excluded from GitHub; never put credentials in a
   tracked file.

   ```dotenv
   NODE_ENV=development
   DEV_PORT=5000
   MONGO_DEV_DB_URL=mongodb://127.0.0.1:27017/vrs_rentals_dev
   MONGO_DEV_DB_NAME=vrs_rentals_dev
   SESSION_SECRET=<generate-a-random-secret>
   ADMIN_EMAIL=<admin-email>
   ADMIN_PASSWORD_HASH=<generated-scrypt-hash>
   CLIENT_ORIGIN=http://localhost:5173
   PUBLIC_SITE_URL=http://localhost:5173
   ```

   Replace the local MongoDB URL if using Atlas. The URI's database name must
   match `MONGO_DEV_DB_NAME`.

3. Generate an admin password hash in an interactive terminal:

   ```sh
   npm run hash-admin-password --prefix server
   ```

   Use a password with at least 12 characters. Copy the printed
   `ADMIN_PASSWORD_HASH` value into `server/.env`, set `ADMIN_EMAIL`, and
   replace `SESSION_SECRET` with a unique random value of at least 32
   characters. For example, generate one with:

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
   ```

   Keep `server/.env` private and do not commit real credentials.
4. Start the API and frontend:

   ```sh
   npm run dev
   ```

The Vite app runs at `http://localhost:5173` and proxies `/api` to the Express
server at `http://localhost:5000`. The landing page loads rental services from
MongoDB through `GET /api/services`; starter service records are inserted when
the database is empty.

The homepage includes rental categories, equipment highlights, event use cases,
a project process, FAQs, articles, and a multi-column footer. The header's
region picker opens local landing pages for UAE, KSA, and India. Navigation
links use hash routes so these pages work without a separate router or server
rewrite rules. Contact, blog, service, career, privacy, site directory, and
brochure views are included.

The contact form posts to `POST /api/contact`, stores submissions in MongoDB,
and sends an email notification when SMTP is configured. If SMTP is not
configured, the API reports that explicitly while preserving the database
submission. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`,
`SMTP_PASS`, `SMTP_FROM`, and `SMTP_TO` in `server/.env` to enable notifications.

The landing page uses React-only Aceternity-inspired `Spotlight`, `BentoGrid`,
`MovingBorder`, `TextGenerateEffect`, `InfiniteMovingCards`, and `LampEffect`
components in `client/src/components/ui`. It uses the existing CSS setup and
does not require Next.js or Tailwind. The testimonials move in a pausable card
marquee, and the FAQ keeps one answer open at a time. The appearance control
supports light, dark, and system themes and remembers the selected mode in
local storage.

Photography in the starter is sourced from Unsplash URLs; replace it with
approved, locally managed brand assets before production if required.

## Available scripts

- `npm run dev` — start frontend and API in development
- `npm run build` — create the production frontend build
- `npm start` — start the API
- `npm run start:staging --prefix server` — start the staging API
- `npm run start:production --prefix server` — start the production API
- `npm run hash-admin-password --prefix server` — generate an admin password hash

## API

- `GET /api/health` — API and database status
- `GET /api/services` — active rental services
- `GET /api/blogs` — published articles
- `GET /api/blogs/:slug` — one published article
- `POST /api/contact` — validate and save a project enquiry, with an optional SMTP notification

SMTP configuration is documented in `server/.env.example`; credentials should
only be stored in the local environment file, never committed.

## Admin panel

The server-rendered Handlebars admin panel is available at
`http://localhost:5000/auth/login` after the API starts. Successful sign-in
opens `/admin`, where project enquiries can be reviewed and blog articles can
be created in `/admin/blogs`. Published articles are stored in MongoDB and
automatically appear on the public homepage and Insights page. Add a title,
category, short description, cover image URL, and article text; separate
paragraphs with blank lines. Admin sessions are stored in the selected MongoDB
database.

The server selects its MongoDB URL, database name, and port from `NODE_ENV`:

- `development` (default): `MONGO_DEV_DB_URL`, `MONGO_DEV_DB_NAME`, `DEV_PORT`
- `staging`: `MONGO_STAGING_DB_URL`, `MONGO_STAGING_DB_NAME`, `STAGING_PORT`
- `production`: `MONGO_PROD_DB_URL`, `MONGO_PROD_DB_NAME`, `PROD_PORT`

Run staging or production explicitly:

```sh
npm run start:staging --prefix server
npm run start:production --prefix server
```

The `CLIENT_ORIGIN` setting controls API CORS; `PUBLIC_SITE_URL` configures the
admin link back to the public frontend. In development, localhost and loopback
origins are also accepted on any port for Vite's fallback port behavior.

## Vercel deployment

Deploy the backend as a separate Vercel project with its **Root Directory** set
to `server`. The Express function entry point is `server/src/index.js`; it
initializes MongoDB and the Mongo-backed session store on the first request.
The Handlebars views and admin static files are included in the function bundle.

Set these variables in the backend Vercel project's Production environment:

- `NODE_ENV=production`
- `MONGO_PROD_DB_URL` and `MONGO_PROD_DB_NAME`
- `SESSION_SECRET` (a unique random value of at least 32 characters)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`
- `CLIENT_ORIGIN` (the exact public frontend origin, without a trailing slash)
- `PUBLIC_SITE_URL` (the public frontend URL)

Set optional SMTP variables there as well if enquiry email notifications are
needed. In the frontend Vercel project, set `VITE_API_URL` to the backend's
origin, for example `https://your-api.vercel.app`, then redeploy the frontend.
The frontend API requests use this value for `/api/services` and `/api/contact`.
Keep database, session, admin, and SMTP secrets only in the backend project's
environment settings. Rotate any credentials previously shared in chat before
using this deployment with real data.
