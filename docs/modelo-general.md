# Modelo general

```mermaid
erDiagram
  USER ||--o{ HABILIDAD : publica
  USER { ObjectId _id string nombre string email "único" string password "hash bcrypt" string rol "usuario | admin" date createdAt }
  HABILIDAD { ObjectId _id string titulo string descripcion string categoria string modalidad "Presencial | Virtual | Mixta" string contacto ObjectId autor "ref USER" date createdAt }
```
Una usuaria publica muchas habilidades; cada habilidad pertenece a una autora.
