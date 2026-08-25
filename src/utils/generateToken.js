// Utility generator JSON Web Token (JWT).
const jwt = require('jsonwebtoken');

// Fungsi membuat JWT token berdurasi 1 hari.
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
};

module.exports = generateToken;