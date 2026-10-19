# Informe Técnico Bugfix — Demo

> **Demostración técnica. No corresponde a un cliente real.**

## Problema

`POST /orders` devolvía HTTP 500 cuando el cliente creaba una orden sin enviar `couponCode`, aunque el cupón es opcional.

## Causa

`normalizeCoupon(code)` ejecutaba `code.trim()` sin comprobar si `code` existía. Cuando `couponCode` se omitía, el valor recibido era `undefined` y Node lanzaba `TypeError: Cannot read properties of undefined (reading 'trim')`.

## Cambio

Se realizó un cambio mínimo en `src/orderService.js`:

- si `couponCode` es `null` o `undefined`, la normalización devuelve `null`;
- si existe, se mantiene el comportamiento previo de trim + uppercase;
- una cadena vacía normalizada también se representa como `null`.

No se modificó el flujo de cálculo de subtotal, descuento ni creación de orden.

## Pruebas

1. Test de regresión: crear una orden omitiendo `couponCode`.
2. Test de no regresión: crear una orden con `SAVE10`.
3. Smoke test HTTP para ambos escenarios.

## Resultado

- Sin cupón: HTTP 201, orden `created`, total `100`, `couponCode: null`.
- Con `SAVE10`: HTTP 201, descuento `10`, total `90`, `couponCode: "SAVE10"`.
- Suite automatizada: 2/2 tests pasan.

## Limitaciones

- Demo ejecutada localmente.
- Sin base de datos ni proveedor de pagos real.
- No se pretende validar infraestructura, deployment ni comportamiento de terceros.
