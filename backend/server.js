const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db'); // Pastikan db.js kamu masih ada di folder backend
const port = 5000;

app.use(express.json());
app.use(cors());

// Endpoint Login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const userQuery = await db.query('SELECT * FROM users WHERE email = $1', [email]);

        if (userQuery.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Alamat email tidak ditemukan'
            });
        }

        const user = userQuery.rows[0];

        // Validasi Password (Pastikan kolom di database bernama 'password')
        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Password tidak sama'
            });
        }

        res.json({
            success: true,
            message: `Selamat datang kembali, ${user.fullname}`,
            userData: { id: user.id, email: user.email }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server' });
    }
});

// Endpoint Signup
app.post('/signup', async (req, res) => {
    const { fullname, email, password } = req.body;
    try {
        const newUser = await db.query(
            'INSERT INTO users (fullname, email, password) VALUES ($1, $2, $3) RETURNING *',
            [fullname, email, password]
        );
        res.json({ success: true, message: 'Akun berhasil dibuat!', user: newUser.rows[0] });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Gagal membuat akun' });
    }
});

app.listen(port, () => {
    console.log(`Server jalan di http://localhost:${port}`);
});