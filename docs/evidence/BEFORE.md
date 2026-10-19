# Evidencia BEFORE

> Estado reproducible anterior a la corrección.

## Resultado automatizado

`npm test` falla en el caso sin cupón:

```text
Expected values to be strictly equal:
500 !== 201
```

El caso con `SAVE10` sí funciona.

## Smoke test

La petición sin `couponCode` devuelve:

```text
NO_COUPON: HTTP 500
{
  "error": "Cannot read properties of undefined (reading 'trim')"
}
```

La petición con `SAVE10` devuelve HTTP 201.

Ver salida completa en:

- `BEFORE_TEST.txt`
- `BEFORE_SMOKE.txt`
