##Interoperabilidad + Seguridad + Modificabilidad
-En el ambiente de producción, cuando un docente se le otorga permisos y este selecciona un curso en Google Classroom. entonces la plataforma debe importar y mostrar la lista de alumnos.
-importación ≤ 5 s 
-Manejo de errores de OAuth y rate limits
-trazabilidad de sincronizaciones
##Impacto en la arquitectura
-# Servicio de integracion

-
-
- 
##Como lo aborda hoy
-El HU: "HU-10 Integración con Google Classroom" define el qué (sincronización y asignar ensayos), pero no se menciona los detalles del OAuth , provocando riesgo de integración directa sin capa anti-corrupción.
-En la Wiki/Servicios se declara que las APIs del cliente son caja negras y se trabaja con datos simulados, debido a falta de accesos operativos. Se sugiere una capa de adaptación/mocks alineada con el desacople.
