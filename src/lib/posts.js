const { text } = require('./http');

const isImageUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Возвращает поля поста или null, если ввод некорректен.
function readPost(body) {
  const url = text(body?.url);
  const post = text(body?.post);
  if (!post || !isImageUrl(url)) return null;
  return { url, post };
}

module.exports = { readPost };
