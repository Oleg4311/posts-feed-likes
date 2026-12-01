const router = require('express').Router();
const renderTemplate = require('../lib/renderTemplate');
const Main = require('../views/Main');
const { Post, Like } = require('../../db/models');
const { requireAuth } = require('../middlewares/auth');
const { wrap, parseId } = require('../lib/http');
const { readPost } = require('../lib/posts');

router.get('/', wrap(async (req, res) => {
  const user = req.session.user;
  const posts = await Post.findAll({ include: Like, order: [['createdAt', 'DESC'], ['id', 'DESC']] });
  const allPosts = posts.map((item) => ({
    ...item.get({ plain: true }),
    likes: item.Likes.length,
    liked: item.Likes.some((like) => like.userId === user?.id),
  }));
  renderTemplate(Main, { userName: user?.name, allPosts }, res);
}));

router.post('/', requireAuth, wrap(async (req, res) => {
  const fields = readPost(req.body);
  if (!fields) return res.status(400).json({ error: 'Нужны текст и ссылка http(s) на картинку' });
  const { id: userId, name: userName } = req.session.user;
  const created = await Post.create({ ...fields, userId, userName });
  return res.status(201).json({ id: created.id });
}));

router.post('/:id/like', requireAuth, wrap(async (req, res) => {
  const postId = parseId(req.params.id);
  if (!postId || !(await Post.findByPk(postId))) return res.status(404).json({ error: 'Пост не найден' });
  await Like.findOrCreate({ where: { userId: req.session.user.id, postId } });
  const likes = await Like.count({ where: { postId } });
  return res.json({ likes });
}));

module.exports = router;
