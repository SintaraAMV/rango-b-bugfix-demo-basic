# Demo Bugfix Express

Parte de [[Bugfix Express]].

Relacionado con:

- [[SOP Bugfix Express]]
- [[Sistema IA Bugfix]]
- [[Entrega Bugfix Express]]
- [[Informe Técnico Bugfix]]
- [[Simulación Bugfix Express]]

Base canónica:

[[Documento Maestro Rango B]]

**Estado:** EJECUTADA / VALIDADA TÉCNICAMENTE.

**Tipo:** demostración técnica. No corresponde a un cliente real.

---

## Objetivo

Probar que el flujo técnico central de Bugfix Express puede ejecutarse sobre un defecto realista y controlado:

```text
ANTES reproducible
↓
AISLAMIENTO
↓
CAUSA
↓
CAMBIO MÍNIMO
↓
TESTS / QA
↓
DESPUÉS demostrable
```

---

## Caso de demo

Aplicación: API pequeña de creación de órdenes en Node.js.

Problema:

`POST /orders` devolvía HTTP 500 cuando `couponCode` se omitía, aunque el cupón debía ser opcional.

Propósito funcional:

Una orden debe poder crearse con o sin cupón. Si no existe cupón, el total debe coincidir con el subtotal y `couponCode` debe quedar en `null`.

---

## Scope

- 1 repositorio.
- 1 flujo funcional: creación de orden.
- 1 causa raíz principal.
- Entorno objetivo: local.
- Sin base de datos externa.
- Sin proveedor de pagos real.

---

## Criterio de aceptación

```text
[✓] Petición sin couponCode responde HTTP 201
[✓] Orden queda en estado created
[✓] Total sin cupón = subtotal
[✓] couponCode = null
[✓] SAVE10 continúa funcionando
[✓] Tests automatizados pasan
```

---

## Estado BEFORE

El test de regresión fallaba:

```text
500 !== 201
```

El smoke test devolvía:

```text
NO_COUPON: HTTP 500
Cannot read properties of undefined (reading 'trim')
```

Tag reproducible:

`demo-before`

---

## Causa

La función de normalización ejecutaba `.trim()` directamente sobre `couponCode`.

Cuando el campo opcional no era enviado:

```text
couponCode = undefined
↓
undefined.trim()
↓
TypeError
↓
HTTP 500
```

---

## Cambio mínimo

Se modificó únicamente la normalización del cupón:

- `null` / `undefined` → `null`;
- valores existentes → trim + uppercase;
- cadena vacía normalizada → `null`.

No se alteró el cálculo de subtotal, descuento ni creación de orden.

---

## Estado AFTER

Suite automatizada:

```text
2 tests
2 pass
0 fail
```

Smoke test:

```text
NO_COUPON → HTTP 201
SAVE10    → HTTP 201
```

Tag reproducible:

`demo-after`

---

## Validación

### Técnica

```text
[✓] Defecto original ya no se reproduce
[✓] Tests relevantes pasan
[✓] Respuesta HTTP correcta
[✓] Caso con cupón válido no sufrió regresión
```

### Funcional

```text
[✓] Se puede crear una orden sin cupón
[✓] Total correcto
[✓] Se conserva el flujo con cupón
[✓] Se cumple el criterio de aceptación
```

---

## Evidencia

Dentro del repositorio de la demo:

```text
docs/evidence/BEFORE.md
docs/evidence/BEFORE_TEST.txt
docs/evidence/BEFORE_SMOKE.txt

docs/evidence/AFTER.md
docs/evidence/AFTER_TEST.txt
docs/evidence/AFTER_SMOKE.txt
```

Informe:

`docs/TECHNICAL_REPORT.md`

Revisión del SOP:

`docs/DEMO_REVIEW.md`

---

## Resultado respecto a [[SOP Bugfix Express]]

El tramo técnico principal pudo ejecutarse sin ampliar el Scope:

```text
REPRODUCIR
↓
AISLAR
↓
CAUSA
↓
CAMBIO MÍNIMO
↓
TEST
↓
QA
↓
VALIDACIÓN
↓
COMMIT
```

No se detectó un hueco crítico del SOP en esta demo controlada.

Observación menor:

Un smoke test puramente visual puede mostrar un HTTP 500 y aun terminar con exit code 0. Para evidencia automática conviene apoyarse en tests/assertions y no únicamente en salida de consola.

Esta observación se conserva para:

[[Simulación Bugfix Express]]

---

## Estado final

**DEMO TÉCNICA COMPLETADA.**

Siguiente paso:

[[Simulación Bugfix Express]]
