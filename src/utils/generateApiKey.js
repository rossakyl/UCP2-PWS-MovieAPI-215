// Utility pembentuk string API Key acak unik.
const crypto = require('crypto');

// Menggenerasi API key dengan prefix movieapi_ menggunakan modul crypto.
const generateApiKey = () => {
  const randomBytes = crypto.randomBytes(16).toString('hex');
  return `movieapi_${randomBytes}`;
};

module.exports = generateApiKey;