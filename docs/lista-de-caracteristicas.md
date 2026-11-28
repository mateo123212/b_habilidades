# Lista de características (FDD)

| ID | Característica | Conjunto | Responsable | Estado |
|---|---|---|---|---|
| A1 | Listar las habilidades del banco | A. Gestión de habilidades | Integrante 2 | Terminada |
| A2 | Consultar el detalle de una habilidad | A | Integrante 2 | Terminada |
| A3 | Crear una habilidad | A | Integrante 2 | Terminada |
| A4 | Modificar los datos de una habilidad | A | Integrante 2 | Terminada |
| A5 | Eliminar una habilidad | A | Integrante 2 | Terminada |
| A6 | Filtrar las habilidades por categoría y texto (extra) | A | Integrante 3 | Terminada |
| B1 | Registrar una usuaria | B. Autenticación | Integrante 1 | Terminada |
| B2 | Iniciar la sesión de una usuaria (JWT) | B | Integrante 1 | Terminada |
| B3 | Consultar el perfil de la usuaria autenticada | B | Integrante 1 | Terminada |
| B4 | Cerrar la sesión de una usuaria | B | Integrante 1 | Terminada |
| C1 | Restringir crear/modificar/eliminar habilidades a roles autorizados | C. Autorización | Integrante 2 | Terminada |
| C2 | Restringir a cada usuaria la edición de sus propias habilidades | C | Integrante 2 | Terminada |
| C3 | Adaptar las opciones de la interfaz según el rol | C | Integrante 3 | Terminada |
| C4 | Gestionar los roles de los usuarios (admin, extra) | C | Integrante 1 | Terminada |

Trazabilidad: rama `feature/<ID>-<nombre>`; los commits mencionan el ID (ej. `A3: valida campos al crear habilidad`). En el código, cada controlador indica el ID en un comentario.
