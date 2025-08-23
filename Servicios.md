# Servicios: Uso planificado de las APIs entregadas por el cliente

El cliente ha entregado la estructura de las siguientes APIs para su revisión:

- `api_colegios`
- `api_cursos`
- `api_alumnos`
- `api_docentes`
- `api_directivos`

Estas APIs han sido entregadas únicamente para su análisis documental; no se cuenta con acceso a estas para realizar pruebas. Por lo tanto, se consideran como componentes externos tipo "caja negra", es decir, se asume que entregan los datos definidos en su documentación y responden correctamente según los endpoints especificados.

---

## Integración en el flujo del sistema

A continuación, se describe cómo se planea utilizar cada API dentro del sistema:

### `api_colegios`
- **Uso previsto**: Obtener información institucional básica de cada establecimiento (nombre, dirección, tipo de colegio, etc.).
- **Momento de uso**: Al momento de registrar o consultar datos de estudiantes o docentes.

### `api_cursos`
- **Uso previsto**: Listado de cursos por colegio, niveles y años, además entrega información de los profesores jefes de cada curso.
- **Momento de uso**: Al crear un nuevo ensayo o asignar un ensayo a un curso. También debería ser capaz de permitir visualizar el rendimiento de este.

### `api_alumnos`
- **Uso previsto**: Información de estudiantes (nombre, RUT, curso asociado, etc.).
- **Momento de uso**: Al asignar ensayos a alumnos y al consultar resultados individuales.

### `api_docentes`
- **Uso previsto**: Datos de docentes asociados a los colegios.
- **Momento de uso**: Al generar reportes de desempeño por docente, notificar evaluaciones y también el generar las preguntas al banco de preguntas, para la creación de los ensayos PAES.

### `api_directivos`
- **Uso previsto**: Datos de los usuarios con rol de gestión institucional.
- **Momento de uso**: Al emitir reportes globales de desempeño o administrar la vista general del colegio.

---

## Estrategia de prueba

Debido a la falta de acceso operativo, se utilizan datos simulados en el prototipo, los cuales replican la estructura esperada según la documentación revisada de cada API. Esto permite mantener la lógica del sistema y facilitar una futura integración cuando se otorgue el acceso real.
