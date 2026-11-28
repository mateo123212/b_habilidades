# Roles y permisos

| Operación | Endpoint | Visitante | usuario | admin |
|---|---|---|---|---|
| Listar habilidades | GET /api/habilidades | ✅ | ✅ | ✅ |
| Ver detalle | GET /api/habilidades/:id | ✅ | ✅ | ✅ |
| Crear habilidad | POST /api/habilidades | ❌ 401 | ✅ | ✅ |
| Modificar habilidad | PUT /api/habilidades/:id | ❌ 401 | ✅ solo propias (si no, 403) | ✅ todas |
| Eliminar habilidad | DELETE /api/habilidades/:id | ❌ 401 | ✅ solo propias (si no, 403) | ✅ todas |
| Registrarse / iniciar sesión | POST /api/auth/register, /login | ✅ | — | — |
| Ver perfil / cerrar sesión | GET /api/auth/me, POST /logout | ❌ 401 | ✅ | ✅ |
| Listar usuarios | GET /api/usuarios | ❌ 401 | ❌ 403 | ✅ |
| Cambiar rol | PATCH /api/usuarios/:id/rol | ❌ 401 | ❌ 403 | ✅ |

- **401**: no hay token o es inválido/expirado (middleware `autenticar`).
- **403**: autenticado pero sin permiso (middleware `autorizar` o comprobación de autoría).
