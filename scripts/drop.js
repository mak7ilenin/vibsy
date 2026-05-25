const { Client } = require("pg");

// Connect to same database the backend uses
const client = new Client({
    host: "localhost",
    port: 5432,
    database: "mydatabase",
    user: "myuser",
    password: "secret",
});

async function drop() {
    await client.connect();
    console.log("Dropping all user data...");

    // TRUNCATE removes all rows from these tables
    // RESTART IDENTITY resets the auto-increment ids back to 1
    // CASCADE automatically handles foreign key dependencies
    await client.query(`
        TRUNCATE messages, chats, dismissals, connections, 
        profile_interests, profiles, users 
        RESTART IDENTITY CASCADE;
    `);

    console.log("Done! Database is clean.");
    await client.end();
}

drop();