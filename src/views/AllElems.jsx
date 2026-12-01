const React = require('react');
const Layout = require('./Layout');
const PostForm = require('./PostForm');
const PostCard = require('./PostCard');

module.exports = function AllPosts({ userName, allPosts }) {
  return (
    <Layout userName={userName}>
      <script defer src="/js/addPost.js" />
      <script defer src="/js/deletePost.js" />
      <script defer src="/js/update.js" />
      <div className="feed">
        <PostForm />
        <h4>Мои посты</h4>
        {allPosts.map((item) => (
          <PostCard key={item.id} item={item}>
            <button type="button" className="btn btn-danger me-2 remove-post">Удалить</button>
            <button type="button" className="btn btn-success edit-post">Редактировать</button>
          </PostCard>
        ))}
      </div>
    </Layout>
  );
};
