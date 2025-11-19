Se aplicó la inspección automatizada del código utilizando **SonarCloud**. El objetivo fue identificar mejoras en términos de mantenibilidad, calidad del código y buenas prácticas.

Se detectaron dos issues relevantes, uno de ellos es:
## Issue 1 — “Use VARCHAR2 instead of VARCHAR”

### Datos del Issue

- **Tipo:** Code Smell  
- **Severidad:** Major  
- **Archivo:** `database/schema.sql`  
- **Regla:** `plsql:VarcharUsageCheck`  
- **Tags:** Consistency, Maintainability

### Evidencia

> Captura tomada desde SonarCloud mostrando sugerencia de usar `VARCHAR2`.

<img width="1331" height="809" alt="Captura de pantalla 2025-11-18 002233" src="https://github.com/user-attachments/assets/51c5d4fd-2837-44db-ba71-5545d41d479f" />


---

### Contexto técnico

SonarCloud recomienda reemplazar `VARCHAR` por `VARCHAR2`, debido a que en Oracle el tipo `VARCHAR` podría tener cambios en su comportamiento futuro.

Sin embargo, **nuestro proyecto utiliza MySQL**, donde:

| Tipo | ¿Existe en MySQL? | Consecuencia |
|------|------------------|--------------|
| `VARCHAR` |  Sí | Correcto |
| `VARCHAR2` |  No | Error en ejecución |

---

###  Decisión del Equipo

>  **Issue clasificado como *falso positivo*. No se aplica la corrección.**

Razón:

> Cambiar a `VARCHAR2` generaría errores en MySQL ya que no es un tipo soportado. La regla está diseñada para entornos Oracle/PL-SQL, no para MySQL.

---




