const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json()); // Biar backend lu bisa baca data JSON dari frontend nanti ye

// Nyambungin ke Database Lokal lu
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Sesuaiin ame user XAMPP/MySQL lu
    password: '', // Biasanye sih kosong kalo pake XAMPP lokal
    database: 'notes_db'
});

db.connect((err) => {
    if (err) {
        console.error('Yah error nyambung DB:', err);
    } else {
        console.log('Database lokal nyambung pak!');
    }
});

// Fitur 1: Tambah Catatan (CREATE)
app.post('/api/notes', (req, res) => {
    const { judul, isi } = req.body;
    const query = 'INSERT INTO notes (judul, isi) VALUES (?, ?)';
    db.query(query, [judul, isi], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Catatan berhasil ditambah!', id: result.insertId });
    });
});

// Fitur 2: Lihat Daftar Catatan (READ)
app.get('/api/notes', (req, res) => {
    const query = 'SELECT * FROM notes ORDER BY tanggal_dibuat DESC';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Fitur 3: Edit Catatan (UPDATE)
app.put('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const { judul, isi } = req.body;
    const query = 'UPDATE notes SET judul = ?, isi = ? WHERE id = ?';
    db.query(query, [judul, isi, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Catatan udah di-update ye!' });
    });
});

// Fitur 4: Hapus Catatan (DELETE)
app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM notes WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Catatan lenyap pak!' });
    });
});

app.listen(port, () => {
    console.log(`Server Express lu ngacir di http://localhost:${port} ye!`);
});