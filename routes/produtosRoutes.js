const express = require('express');
const router = express.Router();
const produtoController = require('../controller/produtoController');

//rota para obter todos os produtos
router.get('/', produtoController.getAllProdutos);
//rota para obter produto por id
router.get('/:id', produtoController.getProdutoById);
//rota para criar novo produto
router.post('/', produtoController.createProduto);
//rota para atualizar produto
router.put('/:id', produtoController.updateProduto);
// rota para deletar produto
router.delete('/:id', produtoController.deleteProduto);

module.exports = router;