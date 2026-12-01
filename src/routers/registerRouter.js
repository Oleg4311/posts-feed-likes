const bcrypt = require('bcrypt');
const router = require('express').Router();
const renderTemplate = require('../lib/renderTemplate');
const SignUp = require('../views/SignUp');
const { User } = require('../../db/models');
const { wrap, text } = require('../lib/http');

router.get('/', (req, res) => renderTemplate(SignUp, {}, res));

router.post('/', wrap(async (req, res) => {
  const name = text(req.body.name);
  const email = text(req.body.email);
  const password = String(req.body.password || '');
  const fail = (status, error) => {
    res.status(status);
    return renderTemplate(SignUp, { error }, res);
  };
  if (!name || !email || !password) return fail(400, 'Заполните все поля');
  try {
    await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  } catch (error) {
    if (error.name !== 'SequelizeUniqueConstraintError') throw error;
    return fail(409, 'Пользователь с таким именем или email уже есть');
  }
  return res.redirect('/signin');
}));

module.exports = router;
