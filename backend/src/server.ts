import express, { type Application } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/disk.routes.js';
 
// Carrega variáveis de ambiente
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Middlewares
app.use(cors()); // Permite requisições de origens diferentes (do nosso frontend)
app.use(express.json()); // Permite que o Express entenda JSON no body

// Rotas da API
app.use('/api/disks', router);

// Conexão com o MongoDB
if (!MONGO_URI) {
  console.error('ERRO: MONGO_URI não definida no .env');
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB (via Compass/Local)');
    // Inicia o servidor APÓS conectar ao DB
    app.listen(PORT, () => {
      console.log(`Servidor backend rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao MongoDB:', err);
  });