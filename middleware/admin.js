module.exports = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.send("Admin only");
  }
  next();
};