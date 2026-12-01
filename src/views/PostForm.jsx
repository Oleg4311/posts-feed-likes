const React = require('react');

module.exports = function PostForm() {
  return (
    <form className="add-post mb-4">
      <h2>Добавление поста</h2>
      <div className="mb-3">
        <label className="form-label" htmlFor="url">Ссылка на картинку</label>
        <input type="url" required className="form-control" id="url" name="url" placeholder="https://..." />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="post">Текст поста</label>
        <textarea required className="form-control" id="post" name="post" />
      </div>
      <button type="submit" className="btn btn-primary">Добавить</button>
    </form>
  );
};
