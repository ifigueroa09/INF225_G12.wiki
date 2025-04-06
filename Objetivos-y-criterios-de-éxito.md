1. Acceso segmentado y seguro por perfiles (docente, alumno, administrador).
   Criterios de éxito:

    - Cada perfil accede únicamente a sus funcionalidades (verificación mediante pruebas de control de acceso).

    - Implementación de autenticación segura.

    - Se registra correctamente el colegio y grado al que pertenece cada alumno y el colegio/asignatura de cada docente.

    - Se generan logs de sesión y actividad por usuario, almacenados con cifrado y accesibles para auditoría.

2. Integración con APIs institucionales para gestión automatizada de usuarios.
   Criterios de éxito:

    - Se integran correctamente al menos 2 APIs internas:

         - API de funcionarios (autenticación y datos docentes).

         - API de estudiantes (colegio, grado, estado académico).

    - El 100% de los ensayos aplicados se vinculan a estudiantes y docentes sin intervención manual.

    - La tasa de errores en la carga de datos externa es menor al 2%.