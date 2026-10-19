# Bugfix Express Demo

> **Demostración técnica. No corresponde a un cliente real.**

Repo pequeño creado para validar el flujo técnico de **Bugfix Express** de Rango B.

## Caso

Una API de órdenes acepta un cupón opcional. En el estado inicial, omitir `couponCode` provoca HTTP 500 aunque el flujo debería crear la orden normalmente.

## Ejecutar

Requiere Node.js 18+.

```bash
npm test
npm run smoke
```

## Evidencia

- `docs/evidence/BEFORE_TEST.txt`
- `docs/evidence/BEFORE_SMOKE.txt`
- `docs/evidence/AFTER_TEST.txt`
- `docs/evidence/AFTER_SMOKE.txt`

## Caso y análisis

- `docs/DEMO_CASE.md`
- `docs/TECHNICAL_REPORT.md`

## Historial reproducible

El repositorio conserva dos tags:

- `demo-before`: estado con el defecto reproducible.
- `demo-after`: corrección validada.

Para inspeccionar el estado anterior:

```bash
git switch --detach demo-before
npm test
```

Para volver al resultado corregido:

```bash
git switch main
npm test
```
