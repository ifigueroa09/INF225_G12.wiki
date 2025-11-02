**Atributo de calidad** *Performance / escalabilidad*
**Escenario ATAM:**
- *Estímulo:* cientos de usuarios simultáneos relizan creación o rendición de ensayos en un corto periodo.
- *Respuesta esperada:* El sistema mantiene tiempos de respuesta aceptables y sin errores criticos.
- *Métrica de evaluación:*
   - Latencia de API (promedio) ≤ 500 ms.
   - Uso de CPU del backend < **70 %**.
   - Ninguna caída del servicio bajo carga esperada.
- **Desiciones arquitectónicas relacionadas:** separación de frontend/backend, optimización de consultas.
- **Riesgos:** saturación si no se aplica balanceo.
- **Trade-off:** incremento en recursos y configuración a cambio de mejor rendimiento y experiencia de usuario.