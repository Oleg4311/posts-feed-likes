const router = require('express').Router();

router.get('/', (req, res, next) => {
  if (!req.session.user) return res.redirect('/signin');
  return req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie('Sessions');
    return res.redirect('/');
  });
});

module.exports = router;
