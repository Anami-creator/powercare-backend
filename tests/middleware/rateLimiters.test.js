
import { describe, it, expect } from '@jest/globals';
import request from 'supertest';
import { buildApp } from '../../src/app.js';

const app = buildApp();

describe('Public API rate limiting', () => {
  it('blocks requests after the public rate limit is exceeded', async () => {
    const responses = [];

    for (let i = 0; i < 21; i++) {
      responses.push(
        await request(app).get('/api/v1/public/qr/invalid-token'),
      );
    }

    expect(responses.slice(0, 20).every((res) => res.status !== 429)).toBe(true);
    expect(responses[20].status).toBe(429);
    expect(responses[20].body.error.code).toBe('RATE_LIMITED');
  });
});
