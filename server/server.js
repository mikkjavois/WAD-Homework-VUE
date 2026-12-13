// server.js
const express = require('express');
const pool = require('./database');
const cors = require('cors');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const port = process.env.PORT || 3000;
const app = express();

app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
// We need to include "credentials: true" to allow cookies to be represented  
// Also "credentials: 'include'" need to be added in Fetch API in the Vue.js App

app.use(express.json());  // Parses incoming requests with JSON payloads and is based on body-parser.
app.use(cookieParser());  // Parse Cookie header and populate req.cookies with an object keyed by the cookie names.

const secret = "gdgdhdbcb770785rgdzqws"; // use a stronger secret
const maxAge = 60 * 60; //unlike cookies, the expiresIn in jwt token is calculated by seconds not milliseconds

const generateJWT = (id) => jwt.sign({ id }, secret, { expiresIn: maxAge });

const verifyJWT = (token) => {
    if (!token) {
        return false;
    }

    try {
        jwt.verify(token, secret);
        return true;
    } catch {
        return false;
    }
};

// is used to check whether a user is authinticated
app.get('/auth/authenticate', (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    return res.json({ authenticated });
});

// signup a user
app.post('/auth/signup', async(req, res) => {
    try {
        const { email, password } = req.body;

        // Check if the user already exists
        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ error: "User with this emailalready exists" });
        }

        const salt = await bcrypt.genSalt();
        const bcryptPassword = await bcrypt.hash(password, salt);

        const authUser = await pool.query(
            "INSERT INTO users(email, password) VALUES ($1, $2) RETURNING *",
            [email, bcryptPassword]
        );

        const token = generateJWT(authUser.rows[0].id);

        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: authUser.rows[0].id })
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

app.post('/auth/login', async(req, res) => {
    try {
        console.log("a login request has arrived");
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) 
            return res.status(401).json({ error: "User is not registered" });

        //Checking if the password is correct
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        console.log("validPassword:" + validPassword);

        if (!validPassword) 
            return res.status(401).json({ error: "Incorrect password" });

        const token = await generateJWT(user.rows[0].id);
        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: user.rows[0].id })
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

//logout a user = deletes the jwt
app.get('/auth/logout', (req, res) => {
    console.log('delete jwt request arrived');
    res.status(202).clearCookie('jwt').json({ "Msg": "cookie cleared" }).send
});

// Add /api/posts CRUD routes here
app.get('/api/posts', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    try {
        console.log("get posts request has arrived");
        const posts = await pool.query(
            "SELECT * FROM posts"
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
    }
});

app.post('/api/posts', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    const { body } = req.body;
    if (typeof body !== 'string' || !body.trim()) {
        return res.status(400).json({ error: 'Post body is required' });
    }

    console.log("create post request has arrived");
    const { rows } = await pool.query(
        'INSERT INTO posts (body) VALUES ($1) RETURNING *',
        [body.trim()]
    );

    return res.status(201).json(rows);
});

app.get('/api/posts/:postId', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    const postId = req.params.postId;

    try {
        console.log("get post request has arrived");

        const posts = await pool.query(
            "SELECT * FROM posts WHERE id = $1",
            [postId]
        );

        if (posts.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }

        res.json(posts.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/posts/:postId', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    const { body } = req.body;
    if (typeof body !== 'string' || !body.trim()) {
        return res.status(400).json({ error: 'Post body is required' });
    }

    const postId = req.params.postId;
    try {
        console.log("edit post request has arrived");
        const posts = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body.trim(), postId]
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
    }
})

app.delete('/api/posts/:postId', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    const postId = req.params.postId;

    try {
        console.log("delete post request has arrived");

        const post = await pool.query(
            "DELETE FROM posts WHERE id = $1 RETURNING *",
            [postId]
        );

        if (post.rows.length === 0) {
            return res.status(404).json({ error: "Post not found" });
        }

        res.json(post.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/posts', async (req, res) => {
    const authenticated = verifyJWT(req.cookies.jwt);
    if (!authenticated) {
        return res.status(401).json({ error: "User unauthorized" });
    }

    try {
        console.log("delete posts request has arrived");
        const posts = await pool.query(
            "DELETE FROM posts"
        );
        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
    }
});

// Auto-create required tables on startup
const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS posts (
                id SERIAL PRIMARY KEY,
                body TEXT NOT NULL,
                date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Database tables created.");
    } catch (err) {
        console.error("Failed to initialize database tables:", err.message);
        process.exit(1);
    }
};

initDB().then(() => {
    app.listen(port, () => {
        console.log("Server is listening to port " + port);
    });
});