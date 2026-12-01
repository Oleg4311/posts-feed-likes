const React = require('react');

module.exports = function PostCard({ item, children }) {
  return (
    <article className="post card mb-3" data-id={item.id}>
      <img className="card-img-top post-image" src={item.url} alt="Картинка поста" />
      <div className="card-body">
        <h5 className="card-title">{item.userName}</h5>
        <p className="card-text post-text">{item.post}</p>
        <p className="text-muted">{new Date(item.createdAt).toLocaleDateString('ru-RU')}</p>
        {children}
      </div>
    </article>
  );
};
