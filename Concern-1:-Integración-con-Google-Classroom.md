1. **Interoperabilidad + Seguridad + Modificabilidad**
  - En el ambiente de producción, cuando un docente se le otorga permisos y este selecciona un curso en Google Classroom. entonces la    plataforma debe importar y mostrar la lista de alumnos; importación ≤ 5 s ; Manejo de errores de OAuth y rate limits; trazabilidad de sincronizaciones.

2. **Impacto en la arquitectura**: 
  - Servicio de Integración: evitar acoplar UI/backend a API de google; facilita pruebas y cambios en OAuth
  - Flujos OAuth 2.0 y almacenamiento de tokens
  - Cola/worker para sincronización
  - anti corrupción para no filtrar modelos externos al modelo interno
3. **Como lo aborda hoy**:
  - El HU: "HU-10 Integración con Google Classroom" define el qué (sincronización y asignar ensayos), pero no se menciona los detalles del OAuth , provocando riesgo de integración directa sin capa anti-corrupción.
  - En la Wiki/Servicios se declara que las APIs del cliente son caja negras y se trabaja con datos simulados, debido a falta de accesos operativos. Se sugiere una capa de adaptación/mocks alineada con el desacople.
4. **Trade-offs y riesgos**:
  - Desacople y testabilidad.
  - Más complejidad operativa y latencia.
  - Riesgos: erroes intermitentes; deriva de API ; gestión de tokens.


