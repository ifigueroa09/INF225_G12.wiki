En esta parte definiremos los cuatro casos de prueba unitarios implementados en Python + unittest, cada uno asociado a los dos endpoints seleccionados de la API.
Se presentarán las tablas de entrada, salida y contexto de ejecución, junto con el uso de clases de equivalencia y valores frontera.
Además, se indicará la ubicación del código de pruebas (carpeta /tests/) y la evidencia de ejecución (captura en tests/resultados_pruebas.png).

---

## Endpoint 1: POST /api/ensayos

### Caso 1 — Creación exitosa de ensayo (válido)
**Contexto de ejecución**
- Rol: **profesor** con sesión activa (simulada)
- Precondición: **preguntas** existentes

**Input (JSON)**
| Campo       | Tipo        | Req | Ejemplo                 |
|-------------|-------------|-----|-------------------------|
| materia_id  | int         | Sí  | 1                       |
| titulo      | string      | Sí  | "Ensayo de Prueba"      |
| creador_rut | string/RUT  | Sí  | "123456789"             |
| preguntas   | array[int]  | Sí  | [1, 2]                  |

**Salida esperada**
| Código | Cuerpo (JSON)                              |
|--------|--------------------------------------------|
| 200    | `{ "ensayo_id": <int> }` (id > 0)          |

---

### Caso 2 — Rechazo por usuario no profesor (inválido)
**Contexto de ejecución**
- Rol: **alumno** con sesión activa (simulada)

**Input (JSON)**
| Campo       | Tipo        | Req | Ejemplo               |
|-------------|-------------|-----|-----------------------|
| materia_id  | int         | Sí  | 1                     |
| titulo      | string      | Sí  | "Ensayo por Alumno"   |
| creador_rut | string/RUT  | Sí  | "987654321" (alumno)  |
| preguntas   | array[int]  | Sí  | [1, 2]                |

**Salida esperada**
| Código | Cuerpo (texto/JSON)                         |
|--------|---------------------------------------------|
| 403    | Contiene "no es profesor" o "no encontrado" |

---

## Endpoint 2: POST /api/resultados

### Caso 3 — Envío exitoso de resultados (válido)
**Contexto de ejecución**
- Rol: **alumno** autenticado
- Precondición: **ensayo** existente con 2 preguntas

**Input (JSON)**
| Campo              | Tipo       | Req | Ejemplo                                               |
|--------------------|------------|-----|-------------------------------------------------------|
| ensayo_id          | int        | Sí  | 1 (o id creado)                                      |
| usuario_rut        | string/RUT | Sí  | "111111111"                                          |
| correctas          | int        | Sí  | 1                                                     |
| incorrectas        | int        | Sí  | 1                                                     |
| porcentaje_buenas  | number     | Sí  | 50                                                    |
| porcentaje_malas   | number     | Sí  | 50                                                    |
| respuestas         | array      | Sí  | `[{"pregunta_id":1,"respuesta":1},{"pregunta_id":2,"respuesta":2}]` |

**Salida esperada**
| Código | Cuerpo (texto) |
|--------|-----------------|
| 200    | `ok`            |

---

### Caso 4 — Datos faltantes/null (inválido)
**Contexto de ejecución**
- Rol: **alumno** autenticado

**Input (JSON)**
| Campo              | Tipo   | Req | Ejemplo   |
|--------------------|--------|-----|-----------|
| ensayo_id          | int    | Sí  | 1         |
| usuario_rut        | string | Sí  | "111111111" |
| correctas          | int    | Sí  | `null`    |
| incorrectas        | int    | Sí  | `null`    |
| porcentaje_buenas  | number | Sí  | `null`    |
| porcentaje_malas   | number | Sí  | `null`    |
| respuestas         | array  | Sí  | `null`    |

**Salida esperada**
| Código | Cuerpo |
|--------|--------|
| 500\*  | Error del servidor (según implementación actual) |

> \* **Nota de mejora**: lo ideal y que se usa hoy en día es el formato **400 Bad Request** para datos inválidos, pero los tests actuales validan `500` porque así se comporta hoy la API.

---

## Ejecución y evidencia

```bash
pip install -r requirements.txt
python -m unittest discover -s tests -v
```


<img width="1131" height="271" alt="image" src="https://github.com/user-attachments/assets/efae0620-0e86-425a-88a0-994d71e2b5e8" />

---

## Clases de equivalencia y valores frontera

- **POST /api/ensayos**
  - **CE válida** → profesor + datos correctos → **200 OK**  
    **Cuerpo esperado:** `{"ensayo_id": <int>}`  
  - **CE inválida** → alumno (sin permisos) → **403 Forbidden**

- **POST /api/resultados**
  - **CE válida** → campos completos → **200 OK**  
    **Cuerpo esperado:** `ok`
  - **Frontera** → campos `null` o faltantes → **500 Internal Server Error** *(comportamiento actual de la API; ideal: **400 Bad Request**)*

---

**Ubicación del código:** `/tests/`  
**Evidencia:** `tests/resultados_pruebas.png`

