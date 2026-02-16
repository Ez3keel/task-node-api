// Controlador para lidar com operações relacionadas às tarefas

//Array simulando tarefas
let tarefas = [];

//Função para listar tarefas
export const listarTarefas = (req, res) => {
    res.json(tarefas); //Retorna a lista de tarefas em formato JSON
}

export const criarTarefa = (req, res) => {
    console.log("Criando nova tarefa")  
    console.log(req.body.descricao);
    console.log(typeof req.body);
    const { descricao} = req.body; //Obtém a descrição da tarefa do corpo da requisição
    const novaTarefa = { id: tarefas.length + 1, descricao}; //Cria um novo objeto de tarefa com um ID único
    tarefas.push(novaTarefa); //Adiciona a nova tarefa à lista de tarefas
    res.status(201).json(novaTarefa); //Retorna a nova tarefa criada com status 201 (Criado)
}

export const atualizarTarefa = (req, res) => {
    const { id } = req.params; //Obtém o ID da tarefa a ser atualizada dos parâmetros da URL
    const { descricao } = req.body; //Obtém a nova descrição da tarefa do corpo da requisição
    const index = tarefas.findIndex(tarefa => tarefa.id === parseInt(id)); //Encontra o índice da tarefa a ser atualizada na lista de tarefas
    if(index !== -1){
        tarefas[index].descricao = descricao; //Atualiza a descrição da tarefa
        res.json(tarefas[index]);// Retorna a tarefa atualizada
    }else {
        res.status(404).json({mensagem: 'Tarefa não encontrada'}); //Retorna um erro 404 se a tarefa não for encontrada
    }
}

export const excluirTarefa = (req, res) => {
    //Desestrutura o id dentro de req.params.id
    const {id} = req.params; //Obtém o ID da tarefa a ser excluída dos parâmetros da URL
    console.log(id);
    const index = tarefas.findIndex(tarefas => tarefas.id === parseInt(id)); //Encontra o índice da tarefa a ser excluída na lista de tarefas
    if(index !== -1){
        tarefas.splice(index, 1); //Remove a tarefa da lista de tarefas
        res.json({mensagem: 'Tarefa excluída com sucesso'}) //Retorna uma mensagem de sucesso após a exclusão da tarefa
    } else {
        res.status(404).json({mensagem: 'Tarefa não encontrada'}); //Retorna um erro 404 se a tarefa não for encontrada
    }
}

// module.exports = {
//     listarTarefas,
//     criarTarefa,
//     atualizarTarefa,
//     excluirTarefa
// }