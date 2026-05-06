function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.status(401).send("Access Denied , login first");
  }
}

module.exports = isAuthenticated;