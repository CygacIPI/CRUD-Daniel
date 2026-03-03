const express = require('express');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const bcrypt = require('bcryptjs');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public')); 

let db;

(async () => {
    db = await open({
        filename: './database/tareas.db',
        driver: sqlite3.Database
    });
    await db.exec(`
        CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY, email TEXT UNIQUE, password TEXT);
        CREATE TABLE IF NOT EXISTS tareas (id INTEGER PRIMARY KEY, texto TEXT, completada INTEGER, usuario_id INTEGER);
    `);
})();

const authRequired = (req, res, next) => {
    if (!req.cookies.user_id) return res.status(401).send('No has iniciado sesión');
    next();
};

app.post('/api/register', async (req, res) => {
    const { email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    try {
        await db.run('INSERT INTO usuarios (email, password) VALUES (?, ?)', [email, hash]);
        res.send({ mensaje: "Usuario creado" });
    } catch (e) { res.status(400).send("El email ya existe"); }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await db.get('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (user && await bcrypt.compare(password, user.password)) {
        res.cookie('user_id', user.id, { httpOnly: true }); // Crear sesión
        res.send({ ok: true });
    } else { res.status(401).send("Credenciales inválidas"); }
});

app.get('/api/tareas', authRequired, async (req, res) => {
    const tareas = await db.all('SELECT * FROM tareas WHERE usuario_id = ?', [req.cookies.user_id]);
    res.json(tareas);
});

app.post('/api/tareas', authRequired, async (req, res) => {
    const result = await db.run('INSERT INTO tareas (texto, completada, usuario_id) VALUES (?, 0, ?)', 
        [req.body.texto, req.cookies.user_id]);
    res.json({ id: result.lastID });
});

app.delete('/api/tareas/:id', authRequired, async (req, res) => {
    await db.run('DELETE FROM tareas WHERE id = ? AND usuario_id = ?', [req.params.id, req.cookies.user_id]);
    res.send({ ok: true });
});

app.get('/api/user-info', authRequired, async (req, res) => {
    const user = await db.get('SELECT email FROM usuarios WHERE id = ?', [req.cookies.user_id]);
    res.json(user);
});

app.post('/api/logout', (req, res) => {
    res.clearCookie('user_id');
    res.send({ ok: true });
});

app.listen(3000, () => console.log("http://localhost:3000"));