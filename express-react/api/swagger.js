module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'reCAPTCHA Verify API (Express)',
    version: '1.0.0',
    description: 'Verifies Google reCAPTCHA tokens against the siteverify endpoint.',
  },
  servers: [{ url: 'http://localhost:3001', description: 'Local dev' }],
  paths: {
    '/health': {
      get: {
        summary: 'Health check',
        responses: {
          200: {
            description: 'OK',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { status: { type: 'string', example: 'ok' } },
                },
              },
            },
          },
        },
      },
    },
    '/verify-recaptcha': {
      post: {
        summary: 'Verify a Google reCAPTCHA token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['token'],
                properties: {
                  token: {
                    type: 'string',
                    description: 'Token returned by the reCAPTCHA widget on the client',
                  },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: 'Verification succeeded',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: true },
                    score: { type: 'number', nullable: true, description: 'v3 only' },
                    action: { type: 'string', nullable: true, description: 'v3 only' },
                    challenge_ts: { type: 'string' },
                    hostname: { type: 'string' },
                  },
                },
              },
            },
          },
          400: {
            description: 'Missing token or verification failed',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean', example: false },
                    error: { type: 'string' },
                    'error-codes': {
                      type: 'array',
                      items: { type: 'string' },
                    },
                  },
                },
              },
            },
          },
          500: {
            description: 'Server error (e.g. missing secret key)',
          },
        },
      },
    },
  },
};
