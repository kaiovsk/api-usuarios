const db = require('../database/db');

exports.criarUsuario = (req, res) => {
    const { nome, email } = req.body;

    const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)';

    db.query(sql, [nome, email], (err, result) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
            id: result.insertId,
            nome,
            email
        });
    });
};

exports.listarUsuarios = (req, res) => {
    db.query('SELECT * FROM usuarios', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.buscarUsuario = (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM usuarios WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado' });
        }

        res.json(results[0]);
    });
};

exports.atualizarUsuario = (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;

    db.query(
        'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
        [nome, email, id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ id, nome, email });
        }
    );
};

exports.deletarUsuario = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM usuarios WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado' });
        }

        res.status(204).send();
    });
};