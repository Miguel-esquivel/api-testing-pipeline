const { test, expect } = require('../../utils/fixtures');
const { validCredentials } = require('../../utils/dataFactory');

test.describe('Smoke: la API está viva y operativa', () => {
  test('GET /ping responde 201', async ({ api }) => {
    const res = await api.ping();
    expect(res.status()).toBe(201);
  });

  test('GET /booking lista reservas', async ({ api }) => {
    const res = await api.list();
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('POST /auth entrega un token con credenciales válidas', async ({ api }) => {
    const res = await api.createToken(validCredentials);
    expect(res.status()).toBe(200);
    expect((await res.json()).token).toBeTruthy();
  });
});
