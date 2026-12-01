const React = require('react');
const Layout = require('./Layout');
const PostForm = require('./PostForm');
const PostCard = require('./PostCard');

module.exports = function Main({ userName, allPosts }) {
  return (
    <Layout userName={userName}>
      <script defer src="/js/addPost.js" />
      <script defer src="/js/likes.js" />
      <div className="feed">
        {userName
          ? <PostForm />
          : <p className="alert alert-info">Чтобы добавлять посты и ставить лайки, зарегистрируйтесь и войдите.</p>}
        <h4>Список постов</h4>
        {allPosts.map((item) => (
          <PostCard key={item.id} item={item}>
            {userName && (
              <button type="button" className="btn btn-outline-danger me-2 like" disabled={item.liked}>❤</button>
            )}
            <span className="likes-count">{`Лайков: ${item.likes}`}</span>
          </PostCard>
        ))}
      </div>
    </Layout>
  );
};
