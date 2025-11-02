## 1. Evaluación de Arquitectura

Se realizó la evaluación de la arquitectura general de la solución, identificando los **concerns** principales del cliente y su impacto en los atributos de calidad.

**Concerns identificados:**
- Disponibilidad del sistema
- Seguridad y privacidad de los datos
- Escalabilidad de la plataforma

**Principales resultados:**
- La arquitectura basada en contenedores (Docker) mejora el aislamiento y la modularidad del sistema.
- Se mantienen roles diferenciados (profesor/alumno) con validaciones de permisos a nivel de API.
- La separación entre frontend (React), backend (FastAPI/Node.js) y base de datos (MySQL) facilita el mantenimiento y la escalabilidad.

**Trade-offs detectados:**
- Mayor uso de recursos locales debido a los contenedores.
- Falta de mecanismos automáticos de recuperación ante fallos.
- Autenticación básica pendiente de mejora con cifrado o tokens JWT.


---

## 2. Iteración de Historias de Usuario (HUs)

Cada HU fue revisada considerando los resultados del Hito 3 (pruebas unitarias) y la evaluación arquitectónica.  
A continuación, se indica el resultado de la revisión:

| HU | Título | Estado | Observaciones |
|----|---------|---------|---------------|
| HU-06 | Historial de ensayos PAES rendidos | Revisada | Validado flujo entre frontend y backend, sin requerir cambios. |
| HU-07 | Importar resultados oficiales Mineduc | Revisada | Revisión de validaciones API, sin cambios estructurales. |
| HU-08 | Importar resultados históricos internos | Revisada | Sin cambios; pruebas validadas en entorno local. |
| HU-09 | Autoevaluación por etiquetas paso a paso | Revisada | Se reforzó la lógica de filtrado de preguntas y conexión con API. |
| HU-10 | Integración con Google Classroom | Revisada Parcialmente | Sin modificaciones, integración verificada pero no ejecutable. |


---

## 3. Registro del trabajo


**Tareas realizadas:**
- Evaluación de arquitectura (Wiki)  
- Iteración de HUs (GitHub Issues)  
- Actualización de documentación y evidencias  

**Tiempo empleado total:** Aproximadamente 7 horas

---

## 4. Ubicaciones

- **Código de pruebas:** `/tests/`  
- **Documentación:** Wiki:  `*Evaluación de Arquitectura* y *Pruebas y Casos de Test*     ` 
- **Evidencia de ejecución:** `tests/resultados_pruebas.png`  
- **Comentarios de iteración:** `Issues HU06–HU10`      

---

## Trabajo por integrante

| Integrante | Actividad principal | Tiempo (horas) |
|-------------|--------------------|----------------|
| Ignacio Figueroa | Evaluación de arquitectura y documentación en Wiki | 1 |
| Gabriela Trigo | Revisión y actualización de HUs en GitHub | 2 |
| Benjamín Matus | Validación de endpoints y pruebas unitarias | 1,5 |
| Diego Acevedo | Revisión final del repositorio, acyualización de la página y sincronización Docker | 2 |

---

## 5. Estado final

- [x] Entrega completada y verificada localmente.  
La documentación, código y evidencias se encuentran actualizados en el repositorio. donde lo pondrias 