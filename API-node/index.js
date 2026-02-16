import  Express  from "express";
import tarefaRoutes from "./routes/tarefaRoutes.js";

// Inicializando a aplicação Express
const app = Express();

app.set('json spaces', 4); //Formata o json da API

app.use(Express.json()); // Middleware para parsear o corpo das requisições em formato JSON

const routes = tarefaRoutes; //Importando as rotas de tarefas

app.use('/api', tarefaRoutes); //Usando as rotas de tarefas com o prefixo /api/"Nome da rota"

//Definindo porta que o servidor vai escutar
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('API node - Bem vindo a API de tarefas');
})

app.listen(PORT, () => {{
    console.log(`API Running on port ${PORT}`);
}})


