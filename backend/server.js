const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: '34.121.185.30',
    user: 'vano',
    password: 'vano', 
    database: 'notes_db'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi MySQL Gagal: ' + err.message);
        return;
    }
    console.log('Database MySQL Terkoneksi!');
});

app.get('/notes', (req, res) => {
    db.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.post('/notes', (req, res) => {
    const { judul, isi } = req.body;
    db.query('INSERT INTO notes (judul, isi) VALUES (?, ?)', [judul, isi], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Berhasil menambah catatan', id: result.insertId });
    });
});

app.put('/notes/:id', (req, res) => {
    const { judul, isi } = req.body;
    db.query('UPDATE notes SET judul = ?, isi = ? WHERE id = ?', [judul, isi, req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Berhasil update catatan' });
    });
});

app.delete('/notes/:id', (req, res) => {
    db.query('DELETE FROM notes WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Berhasil hapus catatan' });
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});