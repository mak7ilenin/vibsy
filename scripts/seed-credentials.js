const pg = require("pg");

const { Pool } = pg;

const pool = new Pool({
    host: process.env.POSTGRES_HOST || "localhost",
    port: Number(process.env.POSTGRES_PORT || 5432),
    database: process.env.POSTGRES_DB || "mydatabase",
    user: process.env.POSTGRES_USER || "myuser",
    password: process.env.POSTGRES_PASSWORD || "secret",
});

async function showSeedCredentials() {
    try {
        const result = await pool.query(`
            SELECT email
            FROM users
            WHERE email LIKE 'seed_%@matchme.test'
            ORDER BY email ASC
        `);

        if (result.rows.length === 0) {
            console.log("No seed users found.");
            return;
        }

        console.log(`Found ${result.rows.length} seed users:\n`);

        let index = 1;
        for (const row of result.rows) {
            console.log(`${index}. ${row.email} / Password123!`);
            index++;
        }
    } catch (err) {
        console.error("Failed to load seed emails:", err.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

showSeedCredentials();