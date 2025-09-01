const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const rotas = {
        receitasapi: '/',
        receitas: '/receitas',
    }
    res.json(rotas);
});

module.exports = router;