const { Client } = require("pg");

// Connect to same database the backend uses
const client = new Client({
    host: process.env.POSTGRES_HOST || "localhost",
    port: Number(process.env.POSTGRES_PORT || 5432),
    database: process.env.POSTGRES_DB || "mydatabase",
    user: process.env.POSTGRES_USER || "myuser",
    password: process.env.POSTGRES_PASSWORD || "secret",
});

async function drop() {
    await client.connect();
    console.log("Dropping seed users...");

    // Delete in correct order
    // Only affects users created by the seed script (email ends with @matchme.test)
    await client.query(`
        DELETE FROM messages WHERE chat_id IN (
        SELECT c.id FROM chats c
        JOIN users u ON c.user1_id = u.id OR c.user2_id = u.id
        WHERE u.email LIKE '%@matchme.test'
        );
        DELETE FROM chats WHERE user1_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test')
            OR user2_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test');
        DELETE FROM dismissals WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test')
            OR dismissed_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test');
        DELETE FROM connections WHERE requester_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test')
            OR receiver_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test');
        DELETE FROM profile_interests WHERE profile_id IN (
            SELECT p.id FROM profiles p
            JOIN users u ON p.user_id = u.id
            WHERE u.email LIKE '%@matchme.test'
        );
        DELETE FROM profiles WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%@matchme.test');
        DELETE FROM users WHERE email LIKE '%@matchme.test';
    `);

    console.log("Done! Seed users removed.");
    await client.end();
}

drop();
