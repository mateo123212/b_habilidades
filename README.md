# Banco de Habilidades para Mujeres y Jóvenes

Plataforma web donde mujeres y jóvenes publican, consultan e intercambian habilidades (oficios, tecnología, arte, idiomas, emprendimiento). Cliente web en HTML/CSS/JS + API REST en Node.js/Express con MongoDB, autenticación JWT y autorización por roles.

## Integrantes
| Nombre | Rol en el equipo |
|---|---|
| Integrante 1 | Back-end: autenticación (B1–B4) y seguridad |
| Integrante 2 | Back-end: CRUD de habilidades (A1–A5) y autorización (C1–C2) |
| Integrante 3 | Front-end: páginas, consumo de la API e interfaz por rol (C3) |

> Reemplazar con los nombres reales. Todos tocan front y back.

## Tecnologías
Node.js 18+, Express 4, MongoDB (Atlas o local) con Mongoose, bcryptjs (hash), jsonwebtoken (JWT), HTML5, CSS3, JavaScript (fetch).

## Estructura
```
backend/   API REST (src/config, controllers, middlewares, models, routes, utils)
frontend/  index.html, detalle, formulario, login, registro, perfil + css/ js/ assets/
docs/      lista de características, modelo, roles y permisos, API
```

## Instalación y ejecución
### Back-end
```bash
cd backend
npm install
cp .env.example .env      # en Windows: copy .env.example .env  — y edita los valores
npm run seed              # crea el administrador, una usuaria de prueba y datos de ejemplo
npm start                 # API en http://localhost:3000
```
### Front-end
Abrir `frontend/` con un servidor estático, por ejemplo la extensión **Live Server** de VS Code (http://127.0.0.1:5500) o:
```bash
cd frontend
npx serve -l 5500
```
Si el front corre en otro puerto, agrégalo en `CORS_ORIGIN` del `.env`. La URL de la API está en `frontend/js/api.js`.

## Variables de entorno (`backend/.env`)
| Variable | Descripción |
|---|---|
| PORT | Puerto de la API (3000) |
| MONGODB_URI | Cadena de conexión a MongoDB |
| JWT_SECRET | Secreto para firmar los tokens |
| JWT_EXPIRES_IN | Duración del token (ej. 2h) |
| CORS_ORIGIN | Orígenes permitidos, separados por coma |
| ADMIN_EMAIL / ADMIN_PASSWORD | Credenciales del primer administrador que crea `npm run seed` |

## Usuarios de prueba (tras `npm run seed`)
| Rol | Correo | Contraseña |
|---|---|---|
| admin | admin@banco.com | Admin123* |
| usuario | maria@banco.com | Usuario123* |

**Primer administrador:** se crea con `npm run seed`. Los registros nuevos siempre reciben el rol `usuario`; un admin puede promover a otros desde *Mi perfil*.

## Git
Ramas por característica (`feature/A3-crear-habilidad`, `feature/B2-login`...), pull requests con revisión cruzada y tag de entrega:
```bash
git tag v1.0 && git push origin v1.0
```
