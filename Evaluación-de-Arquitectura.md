El objetivo de esta sección es evaluar la arquitectura general de la solución desarrollada hasta el momento, considerando los *concerns* más relevantes del cliente, su impacto en los atributos de calidad y las decisiones de arquitectura que guían el diseño de la plataforma PAES.

---

## 1. Concerns importantes del cliente

Se identifican los siguientes tres *concerns* principales:

| Concern | Descripción |
|----------|-------------|
| **Disponibilidad del sistema** | La plataforma debe permanecer operativa durante las jornadas de ensayo, incluso con múltiples colegios conectados simultáneamente. |
| **Seguridad y privacidad de los datos** | El sistema maneja información sensible (RUT, resultados, usuarios), por lo que debe evitar accesos no autorizados y proteger la base de datos. |
| **Escalabilidad** | El sistema debe poder adaptarse a un número creciente de usuarios y colegios sin pérdida de rendimiento. |

### Atributos de calidad asociados a la tabla superior

| Concern | Atributos de calidad relacionados | Descripción |
|----------|----------------------------------|--------------|
| **Disponibilidad del sistema** | Disponibilidad, confiabilidad | El sistema debe estar accesible durante toda la jornada de ensayos sin interrupciones. |
| **Seguridad y privacidad de los datos** | Seguridad, confidencialidad, integridad | Los datos personales y resultados deben protegerse contra accesos no autorizados. |
| **Escalabilidad** | Escalabilidad, rendimiento, mantenibilidad | La arquitectura modular debe soportar el aumento de usuarios y colegios sin degradar el rendimiento. |


---

## 2. Impacto de los concerns en decisiones de arquitectura

| Concern | Impacto en el diseño de la solución |
|----------|-------------------------------------|
| **Disponibilidad** | Se utiliza una arquitectura basada en contenedores con **Docker**, que permite reiniciar o aislar servicios sin afectar el resto del sistema. |
| **Seguridad y privacidad** | Se implementó un sistema de **roles (profesor y alumno)** en el backend y autenticación separada para cada usuario. Además, las rutas críticas de la API validan permisos antes de ejecutar acciones. |
| **Escalabilidad** | Se diseñó una arquitectura **multicapa** con separación entre frontend (React), backend (Node.js/FastAPI) y base de datos (MySQL). Esta división permite escalar cada capa de manera independiente. |

---

## 3. Análisis de cobertura de los concerns

| Concern | ¿Está cubierto? | Evaluación |
|----------|----------------|-------------|
| **Disponibilidad** | Parcialmente | Docker asegura aislamiento, pero aún no existe monitoreo ni recuperación automática ante fallos. |
| **Seguridad** | Parcialmente | Se controla el acceso por roles, aunque aún no se incluye cifrado de contraseñas ni tokens JWT. |
| **Escalabilidad** | Sí | La separación por capas facilita la distribución de carga y escalado horizontal de los servicios. |

---

## 4. Trade-offs y riesgos asociados

**Trade-offs identificados:**
- Se privilegió la **modularidad** mediante contenedores, a costa de un mayor uso de recursos locales.  
- La **autenticación básica** simplifica la prueba del sistema, pero no garantiza seguridad a nivel de producción.  
- El diseño **distribuido** (frontend-backend-BD) mejora la mantenibilidad, pero requiere sincronización constante entre servicios.

**Riesgos potenciales:**
- Pérdida de datos si la base de datos no se respalda antes de reiniciar contenedores.  
- Posible sobrecarga si muchos usuarios acceden simultáneamente y no se configura un balanceador de carga.  
- Dependencia de Docker Desktop en entornos sin infraestructura propia del cliente.

---

## 5. Conclusión

La arquitectura actual cumple los objetivos funcionales y presenta una buena base para la escalabilidad y modularidad.  
Sin embargo, es necesario fortalecer los mecanismos de **seguridad** y **recuperación ante fallos** para garantizar la disponibilidad continua y la protección de la información.

---

**Ubicación del código:** `/tests/`  
**Documentación complementaria:** Wiki:  `Pruebas y Casos de Test`       
**Evidencia adicional:** `tests/resultados_pruebas.png`
