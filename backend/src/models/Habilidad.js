const { Schema, model } = require('mongoose');
const habilidadSchema = new Schema({
  titulo: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
  descripcion: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  categoria: { type: String, required: true, enum: ['Tecnología', 'Arte y diseño', 'Idiomas', 'Emprendimiento', 'Oficios', 'Educación', 'Salud y bienestar', 'Otra'] },
  modalidad: { type: String, required: true, enum: ['Presencial', 'Virtual', 'Mixta'] },
  contacto: { type: String, required: true, trim: true, maxlength: 100 },
  precio: { type: Number, required: true, min: [1, 'El precio debe ser mayor a 0'] },
  precio: { type: Number, required: true, min: [1, 'El precio debe ser mayor a 0'] },
  autor: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
module.exports = model('Habilidad', habilidadSchema);
