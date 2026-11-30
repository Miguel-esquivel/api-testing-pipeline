/**
 * Cliente de la API Restful-Booker.
 * Centraliza endpoints y headers para que los tests sean legibles
 * y un cambio en la API se corrija en un solo lugar.
 */
class BookingApi {
  /** @param {import('@playwright/test').APIRequestContext} request */
  constructor(request) {
    this.request = request;
  }

  ping() {
    return this.request.get('/ping');
  }

  createToken(credentials) {
    return this.request.post('/auth', { data: credentials });
  }

  create(booking) {
    return this.request.post('/booking', { data: booking });
  }

  list(query = {}) {
    return this.request.get('/booking', { params: query });
  }

  get(id) {
    return this.request.get(`/booking/${id}`);
  }

  update(id, booking, token) {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }

  partialUpdate(id, fields, token) {
    return this.request.patch(`/booking/${id}`, {
      data: fields,
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }

  delete(id, token) {
    return this.request.delete(`/booking/${id}`, {
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }
}

module.exports = { BookingApi };
