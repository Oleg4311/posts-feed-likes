const React = require('react');
const Layout = require('./Layout');

module.exports = function SignIn({ error }) {
  return (
    <Layout>
      <form method="POST" action="/signin" className="auth card card-body">
        <h2 className="text-center mb-4">Авторизация</h2>
        {error && <p className="alert alert-danger">{error}</p>}
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input type="email" required name="email" id="email" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">Пароль</label>
          <input type="password" required name="password" id="password" className="form-control" />
        </div>
        <button type="submit" className="btn btn-success">Войти</button>
      </form>
    </Layout>
  );
};
