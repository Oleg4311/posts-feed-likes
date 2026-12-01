const React = require('react');

module.exports = function Layout({ children, userName }) {
  return (
    <html lang="ru">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-Zenh87qX5JnK2Jl0vWa8Ck2rdkQ2Bzep5IDxbcnCeuOxjzrPF/et3URy9Bv1WTRi" crossOrigin="anonymous" />
        <script defer src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-OERcA2EqjJCMA+/3y+gxIOqMEjwtxJY7qPCqsdltbNJuaOe923+mo//f6V8Qbsw3" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/styles/style.css" />
        <title>Посты</title>
      </head>
      <body>
        <header>
          <nav className="navbar navbar-expand-lg bg-light">
            <div className="container">
              <a className="navbar-brand" href="/">Посты</a>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Меню">
                <span className="navbar-toggler-icon" />
              </button>
              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                  <li className="nav-item"><a className="nav-link" href="/">Главная</a></li>
                  {userName ? (
                    <>
                      <li className="nav-item"><a className="nav-link" href="/allPosts">Личный кабинет</a></li>
                      <li className="nav-item"><a className="nav-link" href="/logout">Выйти</a></li>
                      <li className="nav-item">
                        <span className="navbar-text ms-lg-3">
                          Привет,
                          {' '}
                          {userName}
                        </span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="nav-item"><a className="nav-link" href="/signup">Регистрация</a></li>
                      <li className="nav-item"><a className="nav-link" href="/signin">Авторизация</a></li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </nav>
        </header>
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
};
