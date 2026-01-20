const scopeFilter = (scope) => {
  return (req, res, next) => {
    req.scope = scope;
    next();
  };
};

module.exports = { scopeFilter };
