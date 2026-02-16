import axios from "axios";

const URL_BASE = 'http://localhost:3000/api';

export async function obterTarefas(){
    try {
        const response = await axios.get(`${URL_BASE}/tarefas`); // Fazendo uma requisição GET para obter as tarefas
        return response.data; // Retorna os dados da resposta
    } catch (error) {
        console.log('Erro ao obter tarefas:', error); // Loga o erro caso ocorra
    }
}

export async function criarTarefa(descricao){
    try {
        const response = await axios.post(`${URL_BASE}/tarefas`, { descricao }); // Fazendo uma requisição POST para criar uma nova tarefa com a descrição fornecida
        return response.data; //Retorna os dados da resposta
    } catch (error) {
        console.log('Erro ao criar tarefa:', error);
    }
}

export async function atualizarTarefa(id, descricao) {
    try {
      const response = await axios.put(`${URL_BASE}/tarefas/${id}`, { descricao });
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
}
 
export async function excluirTarefa(id) {
    try {
      const response = await axios.delete(`${URL_BASE}/tarefas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
    }
}

// cliente.js
//const { obterTarefas, criarTarefa, atualizarTarefa, excluirTarefa } = require('./cliente');
//import { obterTarefas, criarTarefa, atualizarTarefa, excluirTarefa } from './cliente.js';

/*
async function executarExemplos() {
  // Listar tarefas
  console.log('Listando tarefas:');
  const tarefas = await obterTarefas();
  console.log(tarefas);
  // Criar uma nova tarefa
  console.log('Criando uma nova tarefa:');
  const novaTarefa = await criarTarefa('Estudar Node.js');
  console.log(novaTarefa);
  // Atualizar uma tarefa existente
//   console.log('Atualizando uma tarefa existente:');
//   const tarefaAtualizada = await atualizarTarefa(novaTarefa.id, 'Estudar Node.js e Express.js');
//   console.log(tarefaAtualizada);
//   // Excluir uma tarefa
//   console.log('Excluindo uma tarefa:');
//   const resultadoExclusao = await excluirTarefa(novaTarefa.id);
//   console.log(resultadoExclusao);
}
executarExemplos();
*/