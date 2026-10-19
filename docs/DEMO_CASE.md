# Demo Bugfix Express — Caso técnico

**Tipo:** demostración, no cliente real.

## Propósito del flujo

La API debe permitir crear una orden con o sin cupón. El cupón es opcional. Si se omite, la orden debe crearse con el subtotal completo.

## Problema

`POST /orders` devuelve HTTP 500 cuando `couponCode` no está presente.

## Comportamiento esperado

Una orden sin cupón debe responder HTTP 201, tener estado `created`, total igual al subtotal y `couponCode: null`.

## Reproducción

```bash
npm test
npm run smoke
```

## Scope de la demo

- Un repositorio.
- Un flujo funcional: creación de orden.
- Una causa raíz principal.
- Entorno objetivo: local.
- Sin base de datos ni servicios externos.

## Criterio de aceptación

1. La petición sin `couponCode` responde HTTP 201.
2. La orden se crea con total correcto y `couponCode: null`.
3. El flujo con `SAVE10` continúa funcionando.
4. Todos los tests pasan.
