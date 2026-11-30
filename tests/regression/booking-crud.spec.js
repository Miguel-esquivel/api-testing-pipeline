const { test, expect } = require('../../utils/fixtures');
const { buildBooking } = require('../../utils/dataFactory');

test.describe('Reservas: flujo CRUD', () => {
  test('crear una reserva devuelve id y los datos enviados', async ({ api, token }) => {
    const payload = buildBooking();
    const res = await api.create(payload);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(payload);

    await api.delete(body.bookingid, token); // limpieza
  });

  test('consultar una reserva existente', async ({ api, booking }) => {
    const res = await api.get(booking.id);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(booking.payload);
  });

  test('actualizar una reserva completa (PUT)', async ({ api, booking, token }) => {
    const updated = buildBooking({ firstname: 'Actualizado', totalprice: 999 });
    const res = await api.update(booking.id, updated, token);

    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject({ firstname: 'Actualizado', totalprice: 999 });
  });

  test('actualizar parcialmente una reserva (PATCH)', async ({ api, booking, token }) => {
    const res = await api.partialUpdate(booking.id, { lastname: 'Parcial' }, token);

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.lastname).toBe('Parcial');
    expect(body.firstname).toBe(booking.payload.firstname); // lo demás no cambia
  });

  test('eliminar una reserva y verificar que ya no existe', async ({ api, booking, token }) => {
    const del = await api.delete(booking.id, token);
    expect(del.status()).toBe(201);

    const get = await api.get(booking.id);
    expect(get.status()).toBe(404);
  });
});

test.describe('Reservas: casos negativos', () => {
  test('consultar una reserva inexistente devuelve 404', async ({ api }) => {
    const res = await api.get(999999999);
    expect(res.status()).toBe(404);
  });

  test('crear una reserva sin campos obligatorios no es exitoso', async ({ api }) => {
    const res = await api.create({ firstname: 'Solo nombre' });
    expect(res.ok()).toBeFalsy();
  });

  test('filtrar por nombre devuelve la reserva creada', async ({ api, booking }) => {
    const res = await api.list({ firstname: booking.payload.firstname });
    const ids = (await res.json()).map((b) => b.bookingid);
    expect(ids).toContain(booking.id);
  });
});
