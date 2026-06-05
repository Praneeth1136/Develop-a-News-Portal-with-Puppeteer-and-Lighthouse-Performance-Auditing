// run-tests.js
const { spawn } = require('child_process');
const http = require('http');

console.log('Starting local server for performance testing...');
const server = spawn('node', ['server.js'], { stdio: 'inherit' });

function checkServer() {
  return new Promise((resolve) => {
    const ping = () => {
      const req = http.request({ host: 'localhost', port: 3000, path: '/articles', method: 'GET' }, (res) => {
        // Redirection (302) or OK (200) indicates the server is up
        if (res.statusCode === 200 || res.statusCode === 302) {
          resolve();
        } else {
          setTimeout(ping, 200);
        }
      });
      req.on('error', () => {
        setTimeout(ping, 200);
      });
      req.end();
    };
    ping();
  });
}

async function runTest(scriptPath) {
  return new Promise((resolve, reject) => {
    console.log(`\n==================================================`);
    console.log(`Running: ${scriptPath}`);
    console.log(`==================================================`);
    const test = spawn('node', [scriptPath], { stdio: 'inherit' });
    
    test.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Script ${scriptPath} failed with exit code ${code}`));
      }
    });
  });
}

(async () => {
  try {
    // Wait for server to start
    await checkServer();
    console.log('Server is responsive. Launching tests...');

    // Run tests sequentially
    await runTest('tests/performance/lighthouse-articles.test.js');
    await runTest('tests/performance/lighthouse-detail.test.js');

    console.log('\n==================================================');
    console.log('All performance audits completed successfully!');
    console.log('==================================================');
    server.kill();
    process.exit(0);
  } catch (err) {
    console.error('\nTest run failed:', err.message);
    server.kill();
    process.exit(1);
  }
})();
