## Issue 2 — “Unexpected Negated Condition”

### Datos del Issue

- **Tipo:** Code Smell  
- **Severidad:** Minor  
- **Archivo:** `frontend/src/App.jsx`  
- **Regla:** `javascript:S7735`  
- **Tags:** Readability, Maintainability

###  Evidencia

<img width="1376" height="808" alt="Captura de pantalla 2025-11-18 002556" src="https://github.com/user-attachments/assets/7825508f-79ca-4933-9f5d-2c5204489350" />

<img width="1354" height="795" alt="Captura de pantalla 2025-11-18 002538" src="https://github.com/user-attachments/assets/e7ff8c79-5b18-4f85-b11c-838c5a368812" />

---

### Explicación

El código original usaba una condición negada (`!condición`) dentro de una expresión ternaria JSX, lo que aumenta la dificultad cognitiva para lectura y mantenimiento.

#### Código Antes

```jsx
{!materiaUsuario ? (
  <ListaMaterias />
) : (
  <FormularioUsuario />
)}
```
### Código corregido
```jsx
{materiaUsuario ? (
  <FormularioUsuario />
) : (
  <ListaMaterias />
)}
```
### Justificación de la solución
Se decidió aplicar la corrección sugerida por SonarCloud porque:
- La modificación no altera el comportamiento funcional del sistema.
- La condición positiva resulta más clara y comprensible.
- Esta mejora reduce la **carga cognitiva**, lo que facilita la mantención futura del sistema.
- La corrección sigue buenas prácticas modernas en React y estándares de legibilidad recomendados por herramientas de análisis estático.

En resumen, la refactorización mejora la claridad, legibilidad y mantenibilidad del código.

---

### Estado final del issue

| Resultado | Acción aplicada |
|----------|-----------------|
|  **En proceso** | Se refactorizara la condición negada siguiendo la recomendación de SonarCloud |