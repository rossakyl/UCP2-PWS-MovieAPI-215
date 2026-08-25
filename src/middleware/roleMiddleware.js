// Middleware pengecekan hak akses role pengguna.
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    // Validasi apakah user terautentikasi dan memiliki role yang sesuai.
    if (!req.user || req.user.role !== requiredRole) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      });
    }
    next();
  };
};

module.exports = roleMiddleware;