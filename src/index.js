const { Client: PostgresClient } = require('pg');
const redis = require('redis');

const FailPostgresCode = 1;
const FailRedisCode = 2;
const NoFailCode = 0;

async function testPostgresConnection() {
    const client = new PostgresClient({
        host: process.env.PGHOST || 'postgres',
        port: Number(process.env.PGPORT || 5432),
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        connectionTimeoutMillis: 5000,
    });

    try {
        console.log('Connecting to Postgres...');
        await client.connect();
        const res = await client.query('SELECT NOW() AS now');
        console.log(`Postgres: connected, now = ${res.rows[0].now}`);
        await client.end();
        return NoFailCode;
    } catch (e) {
        console.error('Postgres: connection failed.');
        console.error(e.message || e);
        return FailPostgresCode;
    }
}

async function testRedisConnection() {
    const url = process.env.REDIS_URL || 'redis://redis:6379';
    const client = redis.createClient({ url });

    client.on('error', (err) => {
        console.error('Redis: connection error.');
        console.error(err.message || err);
    });

    try {
        console.log('Connecting to Redis...');
        await client.connect();
        const pong = await client.ping();
        console.log(`Redis: connected, ping = ${pong}`);
        await client.quit();
        return NoFailCode;
    } catch (e) {
        console.error('Redis: connection failed.');
        console.error(e.message || e);
        return FailRedisCode;
    }
}

module.exports = { testPostgresConnection, testRedisConnection };