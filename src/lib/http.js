// Ошибки асинхронных обработчиков передаются в общий обработчик Express.
const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);

// Возвращает положительный целый id или null.
const parseId = (value) => (/^[1-9]\d{0,8}$/.test(String(value)) ? Number(value) : null);

const text = (value) => (typeof value === 'string' ? value.trim() : '');

// Новый идентификатор сессии при входе (защита от фиксации сессии).
const startSession = (req, data) => new Promise((resolve, reject) => {
  req.session.regenerate((error) => {
    if (error) return reject(error);
    Object.assign(req.session, data);
    return resolve();
  });
});

module.exports = {
  wrap, parseId, text, startSession,
};
