const fetch = require('node-fetch');

(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/bids/requests/2/bid', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vendorId: 1, bidAmount: 5000, proposal: '' })
    });
    
    const text = await res.text();
    const fs = require('fs');
    fs.writeFileSync('./debug_error.log', `Status: ${res.status}\nBody: ${text}`);
    console.log("Written to debug_error.log");
  } catch (err) {
    console.error(err);
  }
})();
