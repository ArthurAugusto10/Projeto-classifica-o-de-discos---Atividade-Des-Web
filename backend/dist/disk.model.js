import { Schema, model, Document } from 'mongoose';
// Schema do Mongoose
const diskSchema = new Schema({
    title: { type: String, required: true },
    artist: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    format: { type: String, enum: ['Vinil', 'CD'], required: true },
    price: { type: Number, required: true },
}, {
    timestamps: true // Adiciona createdAt e updatedAt
});
// Exporta o modelo
export const Disk = model('Disk', diskSchema);
