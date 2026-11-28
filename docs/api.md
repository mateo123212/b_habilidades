# API REST — Base: `http://localhost:3000/api`

Autenticación: encabezado `Authorization: Bearer <token>`. Errores: `{ "error": "...", "detalles": [...] }`.

| Método | Ruta | Auth | Roles | Éxito | Errores |
|---|---|---|---|---|---|
| POST | /auth/register | No | — | 201 | 400, 409 |
| POST | /auth/login | No | — | 200 | 400, 401 |
| GET | /auth/me | Sí | usuario, admin | 200 | 401 |
| POST | /auth/logout | Sí | usuario, admin | 200 | 401 |
| GET | /habilidades?categoria=&q= | No | — | 200 | — |
| GET | /habilidades/:id | No | — | 200 | 400, 404 |
| POST | /habilidades | Sí | usuario, admin | 201 | 400, 401, 403 |
| PUT | /habilidades/:id | Sí | autora o admin | 200 | 400, 401, 403, 404 |
| DELETE | /habilidades/:id | Sí | autora o admin | 204 | 401, 403, 404 |
| GET | /usuarios | Sí | admin | 200 | 401, 403 |
| PATCH | /usuarios/:id/rol | Sí | admin | 200 | 400, 401, 403, 404 |

## Ejemplos
**Login**
```bash
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"maria@banco.com","password":"Usuario123*"}'
```
```json
{ "token": "eyJhbGci...", "usuario": { "id": "66a...", "nombre": "María López", "email": "maria@banco.com", "rol": "usuario" } }
```
**Crear habilidad**
```bash
curl -X POST http://localhost:3000/api/habilidades -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"titulo":"Inglés conversacional","descripcion":"Práctica de conversación para principiantes","categoria":"Idiomas","modalidad":"Virtual","contacto":"maria@banco.com"}'
```
```json
{ "_id": "66b...", "titulo": "Inglés conversacional", "categoria": "Idiomas", "modalidad": "Virtual", "autor": "66a...", "createdAt": "2026-11-27T..." }
```
**Sin token** → `401 { "error": "No autenticado: falta el token" }`
**Editar habilidad ajena** → `403 { "error": "Solo la autora o un administrador puede modificarla" }`
