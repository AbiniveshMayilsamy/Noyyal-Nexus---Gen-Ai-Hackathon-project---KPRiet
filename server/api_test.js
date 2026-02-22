const http = require('http');

async function testFetch(url, method, reqBody) {
  return new Promise((resolve, reject) => {
    const opts = { method, headers: {} };
    if (reqBody) {
      opts.headers['Content-Type'] = 'application/json';
    }
    const req = http.request(url, opts, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    });
    req.on('error', reject);
    if (reqBody) {
      req.write(JSON.stringify(reqBody));
    }
    req.end();
  });
}

(async () => {
  try {
    console.log("1. Seeding database...");
    let res = await testFetch('http://localhost:3001/api/setup/seed', 'POST');
    console.log("Seed response:", res.status, res.data.substring(0, 100));

    console.log("\n2. Fetching health data...");
    res = await testFetch('http://localhost:3001/api/health-data', 'GET');
    console.log("Health Data response:", res.status, res.data.substring(0, 200));

    console.log("\n3. Testing email alert...");
    res = await testFetch('http://localhost:3001/api/alerts/water-quality', 'POST', {
      ward: 'Test Ward', ph: 7, chlorine: 0.5, turbidity: 3, recipientEmail: 'test@example.com'
    });
    console.log("Email Alert response:", res.status, res.data);
  } catch(e) {
    console.error(e);
  }
})();
