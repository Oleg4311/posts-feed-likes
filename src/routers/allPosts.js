const router = require('express').Router();
const renderTemplate = require('../lib/renderTemplate');
const AllPosts = require('../views/AllElems');
const { Post } = require('../../db/models');
const { wrap, parseId } = require('../lib/http');
const { readPost } = require('../lib/posts');

router.get('/', wrap(async (req, res) => {
  const { id: userId, name: userName } = req.session.user;
  const allPosts = await Post.findAll({
    where: { userId }, order: [['createdAt', 'DESC'], ['id', 'DESC']], raw: true,
  });
  renderTemplate(AllPosts, { userName, allPosts }, res);
}));

// Изменять и удалять можно только свои посты: чужой пост выглядит как отсутствующий.
const ownPost = (req) => {
  const id = parseId(req.params.postId);
  return id ? { id, userId: req.session.user.id } : null;
};

router.delete('/:postId', wrap(async (req, res) => {
  const where = ownPost(req);
  const removed = where ? await Post.destroy({ where }) : 0;
  return res.sendStatus(removed ? 200 : 404);
}));

router.put('/:postId', wrap(async (req, res) => {
  const fields = readPost(req.body);
  if (!fields) return res.status(400).json({ error: 'Нужны текст и ссылка http(s) на картинку' });
  const where = ownPost(req);
  const [updated] = where ? await Post.update(fields, { where }) : [0];
  return res.sendStatus(updated ? 200 : 404);
}));

module.exports = router;
