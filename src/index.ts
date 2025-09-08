import express, { Request, Response } from 'express';
import cors from 'cors';
import tasksRoutes from './routes/tasksRoutes';

// Configuração do servidor Express
const app = express();
app.use(cors());
app.use(express.json());

// Rota de teste
app.get('/', (req: Request, res: Response) => {
  res.send('API Organizai rodando!');
});

// Rotas para gerenciamento de tarefas
app.use('/tasks', tasksRoutes);

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
