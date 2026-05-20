# Express reCAPTCHA API

Express.js API that verifies Google reCAPTCHA tokens via Google's `siteverify`
endpoint. Works with reCAPTCHA v2 (checkbox / invisible) and v3.

## Stack

- Node.js + Express 4
- `swagger-ui-express` for interactive API docs
- `cors`, `dotenv`

## Setup

```bash
cp .env.example .env
# edit .env and paste your RECAPTCHA_SECRET_KEY
npm install
```

Get a site key + secret pair from <https://www.google.com/recaptcha/admin>.

## Environment

| Variable                | Required | Default | Description                            |
| ----------------------- | -------- | ------- | -------------------------------------- |
| `PORT`                  | no       | `3001`  | Port the API listens on                |
| `RECAPTCHA_SECRET_KEY`  | yes      | —       | Server-side secret from Google reCAPTCHA |

## Run

```bash
npm run dev    # watch mode (node --watch)
npm start      # one-shot
```

Server starts on `http://localhost:3001`.

## Endpoints

| Method | Path                 | Description                                  |
| ------ | -------------------- | -------------------------------------------- |
| GET    | `/health`            | Health check — returns `{ "status": "ok" }`  |
| POST   | `/verify-recaptcha`  | Verifies a reCAPTCHA token                   |
| GET    | `/docs`              | **Swagger UI** — interactive API reference   |

### `POST /verify-recaptcha`

Request body:

```json
{ "token": "03AGdBq25..." }
```

Success response (200):

```json
{
  "success": true,
  "score": 0.9,
  "action": "submit",
  "challenge_ts": "2026-05-20T10:00:00Z",
  "hostname": "localhost"
}
```

Failure response (400):

```json
{
  "success": false,
  "error": "reCAPTCHA verification failed",
  "error-codes": ["invalid-input-response"]
}
```

## Swagger / OpenAPI

Open <http://localhost:3001/docs> after starting the server to see the spec and
make test calls directly from the browser. The spec is defined in
[`swagger.js`](./swagger.js).

## Project layout

```
api/
├── index.js        # Express app, routes, server bootstrap
├── swagger.js      # OpenAPI 3.0 spec
├── package.json
└── .env.example
```
