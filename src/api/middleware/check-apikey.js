module.exports = (req, res, next) => {
  const key = process.env.API_KEY;
  if (!key || req.header("Api-Key-Access") !== key) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  return next();
};
