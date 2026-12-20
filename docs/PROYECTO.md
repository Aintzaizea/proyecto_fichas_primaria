# Fichas de primaria descargables

Proyecto final del Bootcamp Fullstack (The Bridge) · Stack MERN

## Descripción

Aplicación web donde familias y profesores encuentran fichas educativas de **Lengua, Matemáticas, Inglés y Conocimiento del medio** para **1º, 2º y 3º de primaria**. Las fichas se escriben dentro de la propia web con un editor de texto, se guardan en la base de datos y se descargan en **PDF**, que se genera en el navegador con `@react-pdf/renderer`.

Cada asignatura tiene su color: Lengua (rojo), Matemáticas (azul), Inglés (amarillo) y Conocimiento del medio (verde). El proyecto está pensado para crecer a más cursos y asignaturas sin cambiar el modelo de datos.

## Stack tecnológico

- **Frontend:** React, React Router, un editor de texto (por ejemplo `tiptap` o `react-quill-new`), `DOMPurify` y `@react-pdf/renderer` como librería no vista en clase.
- **Backend:** Node.js y Express, con API REST y rutas protegidas.
- **Base de datos:** MongoDB Atlas con Mongoose y validaciones, con bases separadas para desarrollo y producción.
- **Autenticación:** JWT, contraseñas cifradas con `bcrypt` y control de acceso por rol.
- **Documentación:** JSDoc, Swagger, README y colección de Postman.
- **Proceso:** GitHub con ramas y pull requests, y SCRUM con sprints semanales.

## Roles

Hay cinco roles. El visitante no tiene cuenta; los otros cuatro se identifican con el campo `rol`. En los ejemplos, la web se llama “Fichas Primaria”.

### Visitante

Ve la portada y todo el catálogo de fichas publicadas, con filtros, búsqueda y paginación. No puede descargar, imprimir ni guardar favoritas.

*Ejemplo:* Ana mira el catálogo como quien mira un escaparate, pero no puede llevarse nada.

### Padre o madre

Se registra por su cuenta con email y contraseña. Hace todo lo del visitante y además descarga el PDF, lo imprime y guarda fichas favoritas. No crea fichas.

*Ejemplo:* María descarga una ficha de sumas, la imprime para su hijo y la guarda para repetirla.

### Profesor

Su cuenta la crea el administrador. Hace todo lo de un padre o madre y además crea fichas con el editor de texto, pero solo de las asignaturas y cursos que el editor le asigna, que pueden ser varios. Sus fichas quedan pendientes hasta que el editor las publica. Si se la rechazan, ve el motivo, la corrige y la reenvía.

*Ejemplos:* Pepe es de Matemáticas, 1º y 2º, y no puede crear una ficha de Lengua ni de 3º. José es de Lengua, 3º. Carmen es de Inglés, 1º, 2º y 3º.

### Editor (jefe de estudios)

Asigna a cada profesor sus asignaturas y cursos, revisa las fichas pendientes (las publica o las rechaza con un motivo) y crea sus propias fichas, que se publican directamente. Lo nombra el administrador.

*Ejemplo:* Laura asigna Matemáticas de 1º y 2º a Pepe, publica su ficha y rechaza la de José porque la consigna no se entiende.

### Administrador

Mantiene la web. Da de alta a profesores y editores con una contraseña provisional, gestiona los usuarios (cambiar rol, bloquear o borrar) y administra las materias. Por defecto no crea fichas, pero puede editar o borrar cualquiera.

*Ejemplo:* Carlos da de alta a Pepe y nombra editora a Laura.

### Permisos por rol

| Acción | Visitante | Padre/madre | Profesor | Editor | Admin |
|---|---|---|---|---|---|
| Ver el catálogo | Sí | Sí | Sí | Sí | Sí |
| Descargar e imprimir PDF | No | Sí | Sí | Sí | Sí |
| Guardar favoritas | No | Sí | Sí | Sí | Sí |
| Crear fichas | No | No | Solo lo asignado | Cualquiera | No |
| Publicar sin revisión | - | - | No | Sí | - |
| Asignar asignaturas y cursos | No | No | No | Sí | No |
| Revisar fichas | No | No | No | Sí | No |
| Dar de alta profesores y editores | No | No | No | No | Sí |
| Gestionar usuarios y materias | No | No | No | No | Sí |

## Recorrido de una ficha

1. El administrador da de alta al profesor y el editor le asigna sus asignaturas y cursos.
2. El profesor escribe la ficha en el editor y la envía: estado `pendiente`.
3. El editor la revisa. Si está bien, la publica; si no, la rechaza con un motivo y el profesor la corrige y la reenvía.
4. Una vez `publicada`, aparece en el catálogo. Los usuarios registrados la descargan en PDF y el visitante solo puede verla.

## Cómo es una ficha

- Se escribe con un editor de texto con títulos, negrita, listas y **emojis**. Por ahora no admite imágenes; se podrán añadir más adelante.
- El contenido se guarda como HTML y se limpia con `DOMPurify` antes de guardarlo y de mostrarlo.
- Al descargar, `@react-pdf/renderer` lo convierte en PDF en el navegador, sin guardar archivos, con una plantilla común: cabecera con el color de la asignatura y una mascota, recuadro para nombre y fecha, y pie.

## Modelo de datos

El visitante no tiene colección, porque no tiene cuenta. Son cinco colecciones de MongoDB.

### Usuario

| Campo | Tipo | Notas |
|---|---|---|
| nombre | texto | Obligatorio |
| email | texto | Único |
| password | texto | Cifrada |
| rol | `padre`, `profesor`, `editor`, `admin` | Por defecto `padre` |
| activo | booleano | `false` si la cuenta está bloqueada |
| cambiarPassword | booleano | `true` si tiene contraseña provisional |
| createdAt | fecha | Automática |

### Materia

| Campo | Tipo | Notas |
|---|---|---|
| nombre | texto | Único |
| color | texto | Código hexadecimal del color de la asignatura |

Se cargan con el seed: Lengua (rojo), Matemáticas (azul), Inglés (amarillo) y Conocimiento del medio (verde).

### Asignacion

| Campo | Tipo | Notas |
|---|---|---|
| profesor | referencia a Usuario | |
| materia | referencia a Materia | |
| nivel | número del 1 al 3 | |

Tiene un índice único de profesor, materia y nivel. Cada fila es una combinación que da el profesor.

### Ficha

| Campo | Tipo | Notas |
|---|---|---|
| titulo | texto | Obligatorio |
| descripcion | texto | Breve |
| materia | referencia a Materia | Obligatorio |
| nivel | número del 1 al 3 | Para ampliar a 4º, 5º y 6º solo cambia el máximo |
| contenido | texto (HTML del editor) | Limpiado con `DOMPurify` |
| autor | referencia a Usuario | Quien la creó |
| estado | `pendiente`, `publicada`, `rechazada` | |
| motivoRechazo | texto | Solo si está rechazada |
| revisadaPor | referencia a Usuario | El editor que la revisó |
| createdAt, updatedAt | fechas | Automáticas |

### Favorito

| Campo | Tipo | Notas |
|---|---|---|
| usuario | referencia a Usuario | |
| ficha | referencia a Ficha | |
| createdAt | fecha | Automática |

Tiene un índice único de usuario y ficha.

### Relaciones

- Una materia tiene muchas fichas.
- Un profesor tiene muchas asignaciones, y cada una lo une a una materia y un nivel.
- Un usuario (profesor o editor) es autor de muchas fichas, y un editor revisa muchas.
- Un usuario tiene muchos favoritos, y una ficha puede estar en los favoritos de muchos usuarios.

### Reglas y validaciones

- El email es único, la contraseña se guarda cifrada y el nivel va del 1 al 3.
- Un profesor solo crea fichas de una combinación de materia y nivel que tenga en Asignacion. El backend lo comprueba.
- Las fichas de profesores nacen `pendiente`; las del editor, `publicada`.
- Solo el editor cambia el estado de una ficha, y el motivo es obligatorio al rechazarla.
- Una cuenta bloqueada no puede iniciar sesión, y al borrar una ficha se borran sus favoritos.

## Autenticación y sesión

- Los padres y madres se registran solos con email y contraseña.
- Los profesores y editores los da de alta el administrador con una contraseña provisional, que cambian en su primer acceso.
- Login con JWT, sesión persistente y comprobación del rol en cada ruta protegida.
- La zona privada exige sesión; sin ella se redirige al inicio. El catálogo es público.

## Cumplimiento de los requisitos

- **Frontend:** React con librerías no vistas en clase (editor de texto y `@react-pdf/renderer`), zona pública, zonas protegidas por rol, diseño responsive mobile first y etiquetas semánticas.
- **Backend:** Node.js y Express, API REST, rutas protegidas, JWT y roles.
- **Base de datos:** MongoDB con relaciones significativas entre usuarios, materias, asignaciones, fichas y favoritos, y con validaciones.
- **Funcionalidades:** CRUD completo de fichas, permisos por rol y paneles diferenciados para profesor, editor y administrador.
- **Proceso y documentación:** GitHub con ramas y pull requests, SCRUM, JSDoc, Swagger, README y colección de Postman.
- **Entrega:** frontend y backend desplegados, repositorio y usuarios de prueba (administrador, editor, profesor y padre/madre; el mínimo exigido son 1 administrador y 2 usuarios).

## Planificación en sprints

Fecha de entrega: 14 de enero. Cada sprint termina con la web desplegada y una demo.

### Sprint 1 · 21 al 27 de diciembre

Base del proyecto, editor de texto y catálogo público con fichas.

Demo: el editor crea una ficha con emojis y aparece publicada en la web.

1. Repositorio, ramas y tablero
2. Crear la base de datos
3. Despliegue de la página vacía
4. Modelos y seed
5. Login con JWT y roles (backend)
6. Login en el frontend
7. Diseño base y portada
8. Editor de texto
9. Crear ficha
10. Catálogo y vista de ficha
11. Fichas de ejemplo

### Sprint 2 · 28 de diciembre al 3 de enero

Descarga de fichas en PDF y catálogo completo.

Demo: un padre se registra, busca una ficha y la descarga en PDF con el color de su asignatura.

1. Prueba de PDF
2. Conversión a PDF
3. Plantilla del PDF
4. Botón Descargar PDF
5. Registro de padres y madres
6. Búsqueda de texto
7. Paginación
8. Editar y borrar fichas
9. Navegación por rol
10. Admin: materias
11. Swagger inicial

### Sprint 3 · 4 al 10 de enero

Todos los roles funcionando, con revisión de fichas y favoritos.

Demo: el administrador da de alta a un profesor, el editor le asigna asignaturas, el profesor crea una ficha y el editor la publica.

1. Altas de profesores y editores
2. Gestión de usuarios
3. Asignaciones
4. Profesor: mis fichas
5. Editor: fichas pendientes
6. Favoritos
7. Swagger de lo nuevo

### Sprint 4 · 11 al 14 de enero

Documentación, pruebas y entrega final, sin funcionalidades nuevas.

Demo: recorrido completo de la web con los cinco roles.

1. Swagger completo
2. JSDoc
3. README y diagrama de la base de datos
4. Colección de Postman
5. Pruebas en navegadores
6. Datos definitivos
7. Errores y despliegue final
8. Ensayo de la presentación

## Mejoras futuras

- Imágenes en las fichas: un banco de dibujos incluido en la app o subida de imágenes por los autores.
- Asignaturas de Dibujo y Pasatiempos.
- Ampliar a 4º, 5º y 6º de primaria.
- Recuperación de contraseña por email e inicio de sesión con Google.
- Historial de descargas y estadísticas de las fichas más descargadas.
