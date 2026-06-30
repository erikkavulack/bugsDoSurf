import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import classRoutes from './routes/classRoutes.js';

dotenv.config;

const app = express();

app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json);

app.use('/api/auth', authRoutes);
app.use('/api', classRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'active', message: 'SurfConnect API is running smoothly.' });
});

app.use((err, req, res) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Algo deu errado no servidor!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[SurfConnect] Servidor rodando em http://localhost:${PORT}`);
});