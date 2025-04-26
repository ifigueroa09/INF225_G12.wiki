Docente -> Frontend: Iniciar sesión
Frontend -> Backend/API: Autenticar credenciales
Backend/API -> Base de Datos: Verificar usuario
Base de Datos --> Backend/API: Datos de usuario (rol: docente)
Backend/API --> Frontend: Autenticación exitosa

Docente -> Frontend: Acceder a sección "Rendimiento"
Frontend -> Backend/API: Solicitar listado de alumnos
Backend/API -> Base de Datos: Obtener alumnos asociados al docente
Base de Datos --> Backend/API: Lista de alumnos
Backend/API --> Frontend: Mostrar lista de alumnos

Docente -> Frontend: Seleccionar alumno específico
Frontend -> Backend/API: Solicitar rendimiento por área del alumno
Backend/API -> Base de Datos: Consultar ensayos resueltos y puntajes por área
Base de Datos --> Backend/API: Datos de rendimiento por área
Backend/API --> Frontend: Devolver datos procesados

Frontend: Mostrar gráfico de rendimiento por área

Docente -> Frontend: Descargar gráfico
Frontend -> Backend/API: Solicitar generación de archivo
Backend/API: Generar archivo PDF/imagen del gráfico
Backend/API --> Frontend: Enviar archivo
Frontend --> Docente: Descarga disponible