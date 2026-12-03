// Allow access only if the user's role is in allowedRoles
function roleMiddleware(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied. You do not have permission." });
    }
    return next();
  };
}

module.exports = roleMiddleware;
