# Bugfix Express | Optional coupon regression

Independent synthetic demonstration, not a client project. The omitted coupon caused an HTTP 500. The targeted fix supports orders with or without a coupon; the preserved AFTER record shows two successful tests and HTTP 201 in both cases. See [technical report](docs/TECHNICAL_REPORT.md), [before](docs/evidence/BEFORE.md), and [after](docs/evidence/AFTER.md). The public history retains the `demo-before` and `demo-after` tags.

[Rango B evidence index](https://github.com/SintaraAMV/rango-b-hub) · [Sintara Studios technical services](https://sintara-studios.com/rango-b)

## Original technical documentation

> **Demostración técnica. No corresponde a un cliente real.**

Repo pequeño creado para validar el flujo técnico de **Bugfix Express** de Rango B.

## Caso

Una API de órdenes acepta un cupón opcional. En el estado inicial, omitir `couponCode` provoca HTTP 500 aunque el flujo debería crear la orden normalmente.

## Propósito funcional

Una orden debe poder crearse con o sin cupón. Si no hay cupón, el total debe ser igual al subtotal y `couponCode` debe quedar en `null`.

## Ejecutar

Requiere Node.js 18+.

```bash
npm test
npm run smoke
```

## Resultado actual

- Suite automatizada: **2/2 tests pasan**.
- Orden sin cupón: **HTTP 201**.
- Orden con `SAVE10`: **HTTP 201**, descuento aplicado correctamente.

## Evidencia

### Antes

- `docs/evidence/BEFORE.md`
- `docs/evidence/BEFORE_TEST.txt`
- `docs/evidence/BEFORE_SMOKE.txt`

### Después

- `docs/evidence/AFTER.md`
- `docs/evidence/AFTER_TEST.txt`
- `docs/evidence/AFTER_SMOKE.txt`

## Documentación

- `docs/DEMO_CASE.md` — definición del caso y criterio de aceptación.
- `docs/TECHNICAL_REPORT.md` — causa, cambio, pruebas y limitaciones.
- `docs/DEMO_REVIEW.md` — revisión del SOP y huecos detectados.

## Historial reproducible

El repositorio conserva dos tags:

- `demo-before`: estado con el defecto reproducible.
- `demo-after`: corrección validada.

### Reproducir BEFORE

```bash
git switch --detach demo-before
npm test
npm run smoke
```

### Volver a AFTER

```bash
git switch main
npm test
npm run smoke
```
