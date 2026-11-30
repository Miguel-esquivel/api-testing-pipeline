const base = require('@playwright/test');
const { BookingApi } = require('./apiClient');
const { buildBooking, validCredentials } = require('./dataFactory');

/**
 * Fixtures personalizados:
 *  - api:     cliente listo para usar
 *  - token:   token de autenticación válido
 *  - booking: reserva creada para el test, con limpieza automática al final
 */
const test = base.test.extend({
  api: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  token: async ({ api }, use) => {
    const res = await api.createToken(validCredentials);
    const body = await res.json();
    await use(body.token);
  },

  booking: async ({ api, token }, use) => {
    const payload = buildBooking();
    const res = await api.create(payload);
    const { bookingid } = await res.json();
    await use({ id: bookingid, payload });
    await api.delete(bookingid, token); // cleanup: deja el entorno limpio
  },
});

module.exports = { test, expect: base.expect };
