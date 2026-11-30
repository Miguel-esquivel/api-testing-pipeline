# Hallazgos y observaciones

> Completa esta sección con comportamientos reales que encuentres al ejecutar las pruebas.
> Mostrar cómo reportas un bug vale tanto como mostrar los tests.

## Plantilla de reporte

**ID:** BUG-001
**Título:** (resumen corto y específico)
**Severidad / Prioridad:** (ej. Media / Alta)
**Endpoint:** (ej. `POST /booking`)
**Precondiciones:** (datos, token, etc.)
**Pasos para reproducir:**
1. ...
2. ...

**Resultado actual:** (ej. 500 Internal Server Error)
**Resultado esperado:** (ej. 400 Bad Request con mensaje descriptivo)
**Evidencia:** (request/response, captura, enlace al reporte)

## Ideas para investigar
- ¿Qué devuelve `POST /booking` con campos vacíos o con tipos incorrectos? (el código de estado puede no ser el más adecuado)
- ¿Qué pasa con `totalprice` negativo o fechas con checkout anterior a checkin?
- ¿Cómo responde `/auth` con credenciales inválidas? (revisa el código de estado)
