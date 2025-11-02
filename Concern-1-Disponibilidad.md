**Atributo de calidad:** *disponibilidad y confiabilidad*
- *Estimulo*: El contenedor del backend falla durante la sesión activa de usuarios.
- *Entorno*: Despliegue en Docker Compose en servidor local o nube
- *Respuesta esperada*: El servicio se reinicia automaticamente sin perdidas de datos críticos
- *Metricas de evaluación*
   - Tiempo de recuperación ≤ **2 minutos**.
   - Perdida máxima de datos ≤ **5 minutos**.
- **Decisiones arquitectónicas relacionadas:** uso de contenedores, políticas de reinicio, respaldos automáticos y verificación de salud de los servicios.  
- **Riesgos:** falta de pruebas de falla controlada puede dejar huecos en recuperación.  
- **Trade-off:** mayor complejidad operativa a cambio de alta disponibilidad.
