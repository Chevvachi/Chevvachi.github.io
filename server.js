const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'https://chevvachi.github.io'
}));
const { Pool } = require('pg'); 
const app = express();

const PORT = portforthewebsitegoeshereyadayada;

const db = new Pool({
    host: 'localhost',
    user: 'userhere',
    password: 'passhere',
    database: 'databasehere',
    port: dbporthere
});

app.use(express.static('public'));

// API 1: Get Car Data
app.get('/api/cars', async (req, res) => {
    try {
        const query = 'SELECT * FROM "Car" ORDER BY "carId" ASC;';
        const result = await db.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Database query failed' });
    }
});

// API 2: Get Trophy Data (Joined with Car names)
app.get('/api/trophies', async (req, res) => {
    try {
        // This joins the Car table with rgTrophy using their matching carId
        const query = `
            SELECT "Car"."name", "maxiCoin".* 
            FROM "rgTrophy" 
            JOIN "Car" ON "maxiCoin"."carId" = "Car"."carId";
        `;
        const result = await db.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Database query failed' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at localhost:${PORT}`);
});

// API: Get Car Data sorted by highest rgTrophy
app.get('/api/cars-by-trophy', async (req, res) => {
    try {
        const query = 'SELECT * FROM "Car" ORDER BY "maxiCoin" DESC;'; // <-- Sorted highest to lowest
        const result = await db.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Database query failed' });
    }
});

// API: Get current area crowns joined with Car names
app.get('/api/crowns', async (req, res) => {
    try {
        const query = `
            SELECT 
                "Car"."name",
                "CarCrown"."area",
                "CarCrown"."playedAt",
                "CarCrown"."tunePower",
                "CarCrown"."tuneHandling",
                "CarCrown"."path",
                "CarCrown"."ramp"
            FROM "CarCrown"
            JOIN "Car" ON "CarCrown"."carId" = "Car"."carId"
            ORDER BY "CarCrown"."area" ASC;
        `;
        const result = await db.query(query);
        res.json(result.rows);
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Database query failed' });
    }
});
