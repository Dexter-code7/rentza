const fetch = require('node-fetch');

(async () => {
  try {
    const res = await fetch('http://localhost:5000/api/bids/vendor/1');
    const data = await res.json();
    console.log("VENDOR 1 BIDS:", JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(err);
  }
})();
