# QA Challenge (E2E + APIs con Cypress)

Este repositorio contiene dos entregables solicitados en el ejercicio, ambos implementados en Cypress:

- Automatización E2E – Opción 2:** Flujo de compra en [SauceDemo](https://www.saucedemo.com/).
- APIs – Opción 1: Pruebas de signup y login en Demoblaze API (`https://api.demoblaze.com`) usando `cy.request`.

## Requisitos

- Node.js 18+ y npm

## Cómo ejecutar

```bash
cd e2e
npm install
npm run test

**Resultados Cypress**
- Videos y capturas: `e2e/reports/`
- JUnit (si corres `npm run report`): `e2e/reports/junit-*.xml`
