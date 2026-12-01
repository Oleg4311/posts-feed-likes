const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { sequelize, User, Post, Like } = require('../db/models');

let server;
let base;

// Мини-клиент с cookie; перенаправления не выполняются, чтобы их проверять.
function client() {
  let cookie = '';
  return async (method, path, body) => {
    const response = await fetch(base + path, {
      method,
      redirect: 'manual',
      headers: { 'Content-Type': 'application/json', ...(cookie && { cookie }) },
      body: body && JSON.stringify(body),
    });
    const set = response.headers.get('set-cookie');
    if (set) [cookie] = set.split(';');
    return response;
  };
}

async function signedIn(name) {
  const send = client();
  const account = { name, email: `${name}@example.test`, password: 'test-password' };
  assert.equal((await send('POST', '/signup', account)).status, 302);
  assert.equal((await send('POST', '/signin', account)).status, 302);
  return send;
}

const sample = { url: 'https://example.test/picture.png', post: 'Тестовый пост' };

test.before(async () => {
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  server.closeAllConnections();
  server.close();
  await sequelize.close();
});

test('пароль хранится только в виде хеша, дубликат отклоняется', async () => {
  await signedIn('carol');
  const user = await User.findOne({ where: { name: 'carol' }, raw: true });
  assert.notEqual(user.password, 'test-password');
  assert.equal('passwordAgain' in user, false);
  const again = await client()('POST', '/signup', { name: 'carol', email: 'other@example.test', password: 'x' });
  assert.equal(again.status, 409);
});

test('неверный пароль не открывает сессию', async () => {
  await signedIn('dave');
  const send = client();
  const response = await send('POST', '/signin', { email: 'dave@example.test', password: 'wrong' });
  assert.equal(response.status, 401);
  assert.equal((await send('GET', '/allPosts')).status, 302);
});

test('гость не может создавать, лайкать и удалять', async () => {
  const guest = client();
  assert.equal((await guest('POST', '/', sample)).status, 401);
  assert.equal((await guest('POST', '/1/like')).status, 401);
  assert.equal((await guest('DELETE', '/allPosts/1')).status, 401);
});

test('пост проверяется и экранируется на странице', async () => {
  const send = await signedIn('erin');
  assert.equal((await send('POST', '/', { ...sample, url: 'javascript:alert(1)' })).status, 400);
  assert.equal((await send('POST', '/', { ...sample, post: '  ' })).status, 400);
  assert.equal((await send('POST', '/', { ...sample, post: '<script>x()</script>' })).status, 201);
  const html = await (await send('GET', '/')).text();
  assert.ok(html.includes('&lt;script&gt;x()'));
  assert.ok(!html.includes('<script>x()'));
});

test('один пользователь ставит посту только один лайк', async () => {
  const author = await signedIn('frank');
  const reader = await signedIn('grace');
  const { id } = await (await author('POST', '/', sample)).json();
  assert.deepEqual(await (await author('POST', `/${id}/like`)).json(), { likes: 1 });
  assert.deepEqual(await (await author('POST', `/${id}/like`)).json(), { likes: 1 });
  assert.deepEqual(await (await reader('POST', `/${id}/like`)).json(), { likes: 2 });
  assert.equal(await Like.count({ where: { postId: id } }), 2);
  assert.equal((await reader('POST', '/999999/like')).status, 404);
});

test('изменить и удалить пост может только автор', async () => {
  const author = await signedIn('heidi');
  const stranger = await signedIn('ivan');
  const { id } = await (await author('POST', '/', sample)).json();
  const changed = { ...sample, post: 'Новый текст' };

  assert.equal((await stranger('PUT', `/allPosts/${id}`, changed)).status, 404);
  assert.equal((await stranger('DELETE', `/allPosts/${id}`)).status, 404);
  assert.equal((await Post.findByPk(id)).post, sample.post);

  assert.equal((await author('PUT', `/allPosts/${id}`, changed)).status, 200);
  assert.equal((await Post.findByPk(id)).post, changed.post);
  assert.equal((await author('DELETE', `/allPosts/${id}`)).status, 200);
  assert.equal(await Post.findByPk(id), null);
});

test('после выхода личный кабинет недоступен', async () => {
  const send = await signedIn('judy');
  assert.equal((await send('GET', '/allPosts')).status, 200);
  assert.equal((await send('GET', '/logout')).status, 302);
  assert.equal((await send('GET', '/allPosts')).status, 302);
});
