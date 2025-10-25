import { Schema, model, Document } from 'mongoose';

// Interface para garantir o tipo no TypeScript
export interface IDisk extends Document {
  title: string;
  artist: string;
  year: number;
  genre: string;
  format: 'Vinil' | 'CD';
  price: number;
}

// Schema do Mongoose
const diskSchema = new Schema<IDisk>({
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
export const Disk = model<IDisk>('Disk', diskSchema);