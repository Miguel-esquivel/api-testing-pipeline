# Plan de pruebas: API Restful-Booker

## 1. Objetivo
Verificar que la API de reservas cumple su comportamiento esperado en autenticación,
operaciones CRUD, manejo de errores y contrato de respuesta, de forma automatizada y repetible.

## 2. Alcance
**Dentro:** `/ping`, `/auth`, `/booking` (GET, POST, PUT, PATCH, DELETE).
**Fuera:** rendimiento, seguridad avanzada, pruebas de carga.

## 3. Estrategia
| Nivel | Propósito | Ubicación |
|-------|-----------|-----------|
| Smoke | ¿La API está viva? Bloquea el pipeline si falla | `tests/smoke` |
| Regresión | Flujos funcionales y casos negativos | `tests/regression` |
| Contrato | Validar estructura y tipos de la respuesta | `tests/contract` |

## 4. Matriz de casos
| ID | Caso | Tipo | Resultado esperado | Automatizado |
|----|------|------|--------------------|:-----------:|
| TC-01 | Ping del servicio | Smoke | 201 | ✅ |
| TC-02 | Token con credenciales válidas | Smoke | 200 + token | ✅ |
| TC-03 | Token con credenciales inválidas | Negativo | Sin token, "Bad credentials" | ✅ |
| TC-04 | Crear reserva | Funcional | 200 + id + datos | ✅ |
| TC-05 | Consultar reserva | Funcional | 200 + datos | ✅ |
| TC-06 | Actualizar reserva (PUT) | Funcional | 200 + datos nuevos | ✅ |
| TC-07 | Actualizar parcial (PATCH) | Funcional | 200, resto intacto | ✅ |
| TC-08 | Eliminar y verificar | Funcional | 201, luego 404 | ✅ |
| TC-09 | Actualizar/eliminar sin token | Seguridad | 403 | ✅ |
| TC-10 | Reserva inexistente | Negativo | 404 | ✅ |
| TC-11 | Crear sin campos obligatorios | Negativo | Error | ✅ |
| TC-12 | Esquema de respuesta | Contrato | Cumple JSON Schema | ✅ |

## 5. Datos de prueba
Generados dinámicamente (`utils/dataFactory.js`); cada test limpia lo que crea.

## 6. Criterios de salida
- Smoke 100% verde (bloqueante).
- Regresión y contrato sin fallos.

## 7. Riesgos
- La API es pública y compartida: puede tener latencia o datos de otros usuarios (mitigado con reintentos en CI y datos únicos).
