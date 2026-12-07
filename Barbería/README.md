# ✂️ Barbería El Filo – Sistema de citas

Aplicación web de un solo archivo (`index.html`, sin dependencias) para una barbería con 3 barberos.

## Qué incluye
- **Reservar:** servicio → barbero (o "cualquiera", asigna al de menos citas ese día) → fecha → horarios cada 15 min → nombre y teléfono → confirmación.
- **Servicios:** corte 30 min, barba 20 min, corte y barba 45 min, tinte 60 min (precios de ejemplo en `SVC`).
- **Disponibilidad:** 10:00–20:00, comida 14:00–15:00, un día de descanso por barbero, sin empalmes, no pasado y máximo 30 días.
- **Confirmación:** resumen, WhatsApp, Google Calendar y archivo `.ics`.
- **Mi cita:** cancelación con código único hasta 2 horas antes.
- **Barberos:** inicio de sesión, agenda compartida del equipo, marcar *atendida* / *no llegó* y bloquear horarios.
- **Concurrencia:** cada bloque de 15 min se aparta con un candado (`acquire`) en la base de datos antes de guardar la cita; si dos personas eligen la misma hora, solo una lo logra.

## Pruebas unitarias
```bash
npm test        # o: node test/run-tests.js  (requiere Node 16.6+)
```
Ejecuta 12 casos de la función `disponibles()` (empalme exacto y parcial, cruce de comida, cierre, descanso, bloqueos, pasado, 30 días…).

## Importante antes de publicarla
- Los datos compartidos (citas, bloqueos, candados) usan la base de datos de los **artefactos de Claude** (`claude.use('db')`). Fuera de claude.ai, por ejemplo en GitHub Pages, la página abre pero **no guarda citas**.
- Para producción hay que cambiar la capa de datos (funciones `claim`, `release`, `reservar` y las suscripciones `sub`) por un backend real, por ejemplo Supabase, Firebase o una API propia con restricción única o transacción.
- Los PIN de los barberos (`BAR`: 1111, 2222, 3333) son de demostración y se validan en el navegador. En producción usa autenticación real.
- `WA` es un número ficticio de la barbería. Ahora el botón de WhatsApp usa el teléfono que escribe el cliente.
