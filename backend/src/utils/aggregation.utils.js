exports.buildDateMatch = (from, to) => {
  const match = {};
  if (from) match.$gte = new Date(from);
  if (to) match.$lte = new Date(to);
  return Object.keys(match).length ? match : null;
};
