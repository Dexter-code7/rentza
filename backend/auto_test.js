const fs = require('fs');
const fetch = require('node-fetch');

setTimeout(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/bids/requests/2/bid', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vendorId: 1, bidAmount: 5000, proposal: 'test' })
    });
    const text = await res.text();
    fs.writeFileSync(__dirname + '/debug_error.log', `Status: ${res.status}\nBody: ${text}`);
  } catch (e) {
    fs.writeFileSync(__dirname + '/debug_error.log', `Error: ${e.message}`);
  }
}, 2000);
