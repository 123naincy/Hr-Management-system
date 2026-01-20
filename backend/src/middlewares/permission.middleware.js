const permissionMiddleware = (requiredPermission) => {
  return (req, res, next) => {
    if (!req.user.permissions?.includes(requiredPermission)) {
      return res.status(403).json({ message: "Permission denied" });
    }
    next();
  };
};

module.exports = { permissionMiddleware };
