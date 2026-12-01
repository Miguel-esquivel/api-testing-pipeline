# 🧪 API Testing Portfolio

![API Tests](https://github.com/Miguel-esquivel/api-testing-pipeline/actions/workflows/api-tests.yml/badge.svg)

Suite de automatización de pruebas de API con **Playwright (JavaScript)** y un **pipeline CI/CD en GitHub Actions**, ejecutada contra la API pública [Restful-Booker](https://restful-booker.herokuapp.com).

📊 **Reporte en vivo:** `https://github.com/Miguel-esquivel/api-testing-pipeline`

## ¿Qué demuestra este proyecto?

- Diseño de pruebas de API: happy path, casos negativos, seguridad básica y **contract testing** (JSON Schema).
- Arquitectura mantenible: cliente de API, fixtures, generador de datos y limpieza automática.
- **Pipeline por etapas:** smoke (bloqueante) → regresión + contrato → publicación del reporte.
- Mirada de QA: [plan de pruebas](docs/test-plan.md), matriz de casos y [hallazgos](docs/bugs-found.md).

## Stack

Playwright Test · Node.js 20 · Ajv (JSON Schema) · GitHub Actions · GitHub Pages

## Estructura

```
├── .github/workflows/api-tests.yml   # Pipeline CI
├── tests/
│   ├── smoke/         # ¿La API está viva?
│   ├── regression/    # CRUD, auth y casos negativos
│   └── contract/      # Validación de esquemas
├── utils/             # apiClient, dataFactory, fixtures
├── schemas/           # JSON Schemas
└── docs/              # Plan de pruebas y bugs
```

## Cómo ejecutarlo

```bash
tambien se puede utilizar el comando npm.cmd
npm install or npm.cmd install
npm test                  # todo
npm run test:smoke        # solo smoke
npm run test:regression   # solo regresión
npm run test:contract     # solo contrato
npm run report            # abrir reporte HTML
```

Variables opcionales: `BASE_URL`, `API_USER`, `API_PASSWORD`.

## Pipeline

```
push / PR / cron diario
        │
        ▼
   [ Smoke ] ──falla──▶ se detiene
        │ pasa
        ▼
[ Regresión + Contrato ] ──▶ reporte HTML (artefacto)
        │
        ▼
  Publicación en GitHub Pages
```

## Capturas

![Captura del pipeline en verde](img/captura%20del%20pipeline.PNG)

## Autor

**Miguel Esquivel** · QA Engineer · [LinkedIn](https://www.linkedin.com/in/miguel-esquivel-bb30aa246/)
