/** Genera datos de prueba únicos para no depender de datos fijos. */
function buildBooking(overrides = {}) {
  const suffix = Date.now().toString(36);
  return {
    firstname: `QA${suffix}`,
    lastname: 'Portfolio',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

const validCredentials = {
  username: process.env.API_USER || 'admin',
  password: process.env.API_PASSWORD || 'password123',
};

module.exports = { buildBooking, validCredentials };
