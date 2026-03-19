const express = require('express');
const app = express();
const port = 3000;
//middleware para ler o corpo das requisições em formato JSON
app.use(express.json());
//importando as rotas dos produtos
const produtosRoutes = require('./routes/produtosRoutes');
//usando as rotas dos produtos com o /produtos
app.use('/produtos', produtosRoutes);
//iniciando o servidor
app.listen(port,() => {
    console.log(`Servidor rodando em http://localhost:${port}`);
})
