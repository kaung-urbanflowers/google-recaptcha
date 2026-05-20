# NestJS reCAPTCHA API

NestJS API that verifies Google reCAPTCHA tokens via Google's `siteverify`
endpoint. Works with reCAPTCHA v2 (checkbox / invisible) and v3.

## Stack

- NestJS 10 + TypeScript
- `@nestjs/swagger` for interactive API docs
- `@nestjs/config`
- `class-validator` + `class-transformer` for DTO validation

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
npm run dev      # watch mode (nest start --watch)
npm start        # one-shot
npm run build    # compile to dist/
```

Server starts on `http://localhost:3001`.

## Endpoints

| Method | Path                 | Description                                  |
| ------ | -------------------- | -------------------------------------------- |
| GET    | `/health`            | Health check — returns `{ "status": "ok" }`  |
| POST   | `/verify-recaptcha`  | Verifies a reCAPTCHA token                   |
| GET    | `/docs`              | **Swagger UI** — interactive API reference   |

### `POST /verify-recaptcha`

Request body (validated by `VerifyRecaptchaDto`):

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

Failure responses:

- **400 Bad Request** — missing token, validation failure, or Google rejected the token.
- **500 Internal Server Error** — `RECAPTCHA_SECRET_KEY` is missing on the server.

## Swagger / OpenAPI

Open <http://localhost:3001/docs> after starting the server. The spec is built
at runtime from the controller decorators (`@ApiOperation`, `@ApiResponse`,
`@ApiTags`) and DTO `@ApiProperty` definitions.

## Project layout

```
api/
├── src/
│   ├── main.ts                              # bootstrap, CORS, ValidationPipe, Swagger
│   ├── app.module.ts                        # root module
│   └── recaptcha/
│       ├── recaptcha.controller.ts          # /verify-recaptcha, /health
│       ├── recaptcha.service.ts             # calls Google siteverify
│       └── verify-recaptcha.dto.ts          # request/response DTOs
├── nest-cli.json
├── tsconfig.json
├── package.json
└── .env.example
```
