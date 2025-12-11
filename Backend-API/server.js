const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001; // Port Backend

// Middleware Server
app.use(cors()); // Mengizinkan akses dari Next.js (Port 3000)
app.use(bodyParser.json());

// --- KONEKSI DATABASE ---
// File 'data.db' akan otomatis dibuat di folder root backend
const db = new sqlite3.Database('./data.db', (err) => {
    if (err) {
        console.error('Gagal membuka database:', err.message);
    } else {
        console.log('Terhubung ke database SQLite (data.db).');
    }
});

// Inisialisasi Tabel (Seed Data)
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        content TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
});

// --- API ROUTES ---

// GET: Ambil semua artikel
app.get('/api/articles', (req, res) => {
    const sql = "SELECT * FROM articles ORDER BY created_at DESC";
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, data: rows });
    });
});

// POST: Tambah artikel baru
app.post('/api/articles', (req, res) => {
    const { title, content } = req.body;
    const sql = "INSERT INTO articles (title, content) VALUES (?, ?)";
    
    db.run(sql, [title, content], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ 
            success: true, 
            data: { id: this.lastID, title, content } 
        });
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Backend berjalan di http://localhost:${PORT}`);
});

