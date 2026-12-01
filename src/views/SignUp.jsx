const React = require('react');
const Layout = require('./Layout');

module.exports = function SignUp({ error }) {
  return (
    <Layout>
      <form method="POST" action="/signup" className="auth card card-body">
        <h2 className="text-center mb-4">Создайте аккаунт</h2>
        {error && <p className="alert alert-danger">{error}</p>}
        <div className="mb-3">
          <label className="form-label" htmlFor="name">Имя</label>
          <input type="text" required name="name" id="name" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input type="email" required name="email" id="email" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">Пароль</label>
          <input type="password" required name="password" id="password" className="form-control" />
        </div>
        <button type="submit" className="btn btn-success">Зарегистрироваться</button>
      </form>
    </Layout>
  );
};
