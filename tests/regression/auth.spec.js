const { test, expect } = require('../../utils/fixtures');

test.describe('Autenticación', () => {
  test('credenciales inválidas no entregan token', async ({ api }) => {
    const res = await api.createToken({ username: 'admin', password: 'incorrecta' });
    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('actualizar sin token es rechazado (403)', async ({ api, booking }) => {
    const res = await api.update(booking.id, booking.payload);
    expect(res.status()).toBe(403);
  });

  test('eliminar sin token es rechazado (403)', async ({ api, booking }) => {
    const res = await api.delete(booking.id);
    expect(res.status()).toBe(403);
  });
});
