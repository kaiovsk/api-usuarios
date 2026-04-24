const express = require('express');
const router = express.Router();

const controller = require('../controllers/usuarioController');

router.post('/usuarios', controller.criarUsuario);
router.get('/usuarios', controller.listarUsuarios);
router.get('/usuarios/:id', controller.buscarUsuario);
router.put('/usuarios/:id', controller.atualizarUsuario);
router.delete('/usuarios/:id', controller.deletarUsuario);

module.exports = router;