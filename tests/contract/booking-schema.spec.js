const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const { test, expect } = require('../../utils/fixtures');
const bookingSchema = require('../../schemas/booking.schema.json');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const validate = ajv.compile(bookingSchema);

test.describe('Contrato: esquema de respuesta de /booking', () => {
  test('GET /booking/:id cumple el esquema acordado', async ({ api, booking }) => {
    const res = await api.get(booking.id);
    const body = await res.json();

    const valid = validate(body);
    expect(valid, JSON.stringify(validate.errors, null, 2)).toBe(true);
  });
});
