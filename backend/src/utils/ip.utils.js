exports.getClientIp = (req) => {
  return (
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress ||
    "UNKNOWN"
  );
};
