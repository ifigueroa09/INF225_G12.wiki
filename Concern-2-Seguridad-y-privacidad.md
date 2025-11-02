**Atributo de calidad**: *Security (confidencialidad, integridad, autenticación)*
**Escenario ATAM:**
- *Estimulo:* Usuario no autenticado intenta accerde a recursos protegidos
- *Entorno:* Accesso vía API REST y frontend React
- *Respuesta esperada*: El sistema rechaza la solicitud y los datos viajan crifrados mediante HTTPSS.
- *Métrica de evaluación:*
  - 100% de endpoints sensibles requieren autenticación
  - Constraseñas y tokens encriptados 
- **Desiciones arquitectónicas relacionadas:** implementación de JWT, control de roles, uso de HTTPS, almacenamiento seguro de credenciales.
- **Riesgos:** exposición accidental de secretos o tokens expirados
- **Trade-off:** mayor complejidad y sobrecarga de autenticación a cambio de mayor protección de datos.
   