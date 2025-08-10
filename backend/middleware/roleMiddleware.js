// usage: requireRole('admin') or requireRole('admin','seller')
const requireRole = (...roles) => (req, res, next) => {
  const user = req.user;
  if (!user) return res.status(401).json({ message: 'Not authenticated' });
  if (!roles.includes(user.role)) {
    return res.status(403).json({ message: 'Forbidden: insufficient role' });
  }
  next();
};

module.exports = requireRole;
