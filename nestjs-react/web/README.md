# NestJS reCAPTCHA Web

Vite + React frontend that pairs with the NestJS API in
[`../api`](../api). It renders the Google reCAPTCHA v2 widget, gets a token,
and POSTs it to the API for server-side verification.

## Stack

- React 18 + Vite 5
- [`react-google-recaptcha`](https://www.npmjs.com/package/react-google-recaptcha) (v2 widget)

## Setup

```bash
cp .env.example .env
# edit .env and paste your VITE_RECAPTCHA_SITE_KEY
npm install
```

The site key is the **public** key from
<https://www.google.com/recaptcha/admin> (paired with the secret used by the API).

## Environment

| Variable                   | Required | Description                              |
| -------------------------- | -------- | ---------------------------------------- |
| `VITE_RECAPTCHA_SITE_KEY`  | yes      | Public reCAPTCHA v2 site key             |

## Run

```bash
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve dist/
```

> Start the NestJS API (`../api`, port 3001) **before** the web app so the
> proxy has a target. Use <http://localhost:3001/docs> to inspect the API.

## How it connects to the API

[`vite.config.js`](./vite.config.js) proxies all browser requests beginning
with `/api/` to `http://localhost:3001` and strips the `/api` prefix:

```
Browser            Vite dev server                NestJS API
  └─ fetch('/api/verify-recaptcha')
                    └─ proxy → http://localhost:3001/verify-recaptcha
```

This means:

- No CORS handling required in the browser during development.
- The React code just calls `/api/verify-recaptcha` — no env-var for the API URL.

## Verification flow

1. User checks the reCAPTCHA widget → Google returns a token client-side.
2. `App.jsx` reads the token from the `ReCAPTCHA` ref on submit.
3. The token is POSTed to `/api/verify-recaptcha`.
4. The NestJS API validates the body, calls Google's `siteverify`, and returns the result.
5. UI shows success/error and resets the widget.

## Project layout

```
web/
├── index.html
├── vite.config.js   # dev server + /api proxy
├── src/
│   ├── main.jsx
│   ├── App.jsx      # form + reCAPTCHA widget + submit logic
│   └── styles.css
└── .env.example
```
