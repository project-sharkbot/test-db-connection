const { testPostgresConnection, testRedisConnection } = require('./src/index.js');

function printSection(title) {
    console.log(`\n=== ${title} ===\n`);
}

function printResult(name, code) {
    const status = code === 0 ? 'OK' : 'FAILED';
    const icon = code === 0 ? '✅' : '❌';
    console.log(`${icon} ${name}: ${status}${code !== 0 ? ` (code ${code})` : ''}`);
}

(async () => {
    printSection('DB Connection Test');

    const postgresCode = await testPostgresConnection();
    const redisCode = await testRedisConnection();
    const exitCode = postgresCode + redisCode;

    printSection('Summary');
    printResult('Postgres', postgresCode);
    printResult('Redis', redisCode);

    console.log(`\nResult: ${exitCode === 0 ? 'All checks passed' : 'One or more checks failed'}`);
    process.exit(exitCode);
})();
