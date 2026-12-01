const crypto = require('crypto');
const session = require('express-session');
const FileStore = require('session-file-store')(session);

module.exports = function sessionMiddleware(name) {
  let secret = process.env.SESSION_SECRET;
  if (!secret) {
    secret = crypto.randomBytes(32).toString('hex');
    console.warn('SESSION_SECRET не задан: сгенерирован временный, после перезапуска сессии сбросятся.');
  }
  const options = { logFn: () => {}, retries: 1 };
  // таймер очистки не даёт тестовому процессу завершиться
  if (process.env.NODE_ENV === 'test') options.reapInterval = -1;

  return session({
    name,
    store: new FileStore(options),
    secret,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 12 },
  });
};
