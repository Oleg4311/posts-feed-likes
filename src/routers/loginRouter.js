const bcrypt = require('bcrypt');
const router = require('express').Router();
const renderTemplate = require('../lib/renderTemplate');
const SignIn = require('../views/SignIn');
const { User } = require('../../db/models');
const { wrap, text, startSession } = require('../lib/http');

router.get('/', (req, res) => renderTemplate(SignIn, {}, res));

router.post('/', wrap(async (req, res) => {
  const email = text(req.body.email);
  const password = String(req.body.password || '');
  const user = email ? await User.findOne({ where: { email } }) : null;
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401);
    return renderTemplate(SignIn, { error: 'Неверный email или пароль' }, res);
  }
  await startSession(req, { user: { id: user.id, name: user.name } });
  return res.redirect('/');
}));

module.exports = router;
