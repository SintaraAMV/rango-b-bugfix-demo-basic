# Evidencia AFTER

> Estado después de la corrección mínima.

## Resultado automatizado

`npm test` finaliza correctamente con 2/2 tests aprobados.

## Smoke test

La petición sin `couponCode` devuelve HTTP 201 y crea la orden con:

```json
{
  "subtotal": 100,
  "discount": 0,
  "total": 100,
  "couponCode": null,
  "status": "created"
}
```

La petición con `SAVE10` continúa devolviendo HTTP 201, descuento `10` y total `90`.

Ver salida completa en:

- `AFTER_TEST.txt`
- `AFTER_SMOKE.txt`
