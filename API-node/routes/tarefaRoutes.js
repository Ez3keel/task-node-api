// routes/tarefaRoutes.js

import express from 'express';
import { listarTarefas, criarTarefa, excluirTarefa, atualizarTarefa} from '../controllers/tarefaController.js';

const router = express.Router(); // Rota para obter todas as tarefas

// const tarefaController = getAllTarefas;

//Rotas para operações CRUD
router.get('/tarefas', listarTarefas); // Rota para obter todas as tarefas
router.post('/tarefas', criarTarefa); // Rota para criar uma nova tarefa
router.put('/tarefas/:id', atualizarTarefa); // Rota para atualizar uma tarefa por ID
router.delete('/tarefas/:id', excluirTarefa); // Rota para excluir uma tarefa por ID

export default router;







