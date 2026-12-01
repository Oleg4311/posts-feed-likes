# Лента постов с лайками

Учебное веб-приложение: лента постов с картинками, лайки и личный кабинет. Страницы рисуются на сервере React-компонентами, данные лежат в PostgreSQL.

![Лента постов](docs/feed.png)

Снимки сделаны с запущенного приложения. Пользователь, посты и картинки на них демонстрационные.

## Возможности

- регистрация, вход и выход; пароли хранятся только в виде хеша bcrypt;
- общая лента, доступная гостям на чтение;
- добавление поста: ссылка `http(s)` на картинку и текст;
- один лайк на пост от каждого пользователя;
- личный кабинет: редактирование и удаление только своих постов.

| Редактирование поста | Вход |
|---|---|
| ![Личный кабинет](docs/cabinet-edit.png) | ![Вход](docs/signin.png) |

## Запуск

Нужен Docker с Compose.

```bash
docker compose up --build
```

Приложение откроется на <http://localhost:3000>. Другой порт: переменная `APP_PORT`. Чтобы сессии переживали перезапуск, задайте `SESSION_SECRET` в окружении или в файле `.env`. Остановить и удалить данные: `docker compose down -v`.

Без Docker нужны Node.js 20 и PostgreSQL:

```bash
cp .env.example .env   # заполните параметры БД
npm ci
npx sequelize-cli db:create
npm run migrate
npm start
```

## Тесты

```bash
docker compose --profile test run --rm --build test
```

Интеграционные тесты поднимают приложение на настоящей PostgreSQL (отдельная база `app_test`, пересоздаётся при каждом запуске) и проверяют регистрацию и вход, доступ гостя, проверку ввода и экранирование, уникальность лайка, права на изменение и удаление, выход. В CI выполняются те же тесты и пробный запуск через Docker Compose.

## Устройство

| Каталог | Содержимое |
|---|---|
| `src/routers` | маршруты Express |
| `src/views` | React-компоненты страниц (серверный рендеринг) |
| `src/lib`, `src/middlewares` | сессии, проверка ввода, авторизация |
| `public` | клиентские скрипты и стили |
| `db` | модели и миграции Sequelize |

Стек: Node.js 20, Express 4, React 18, Sequelize 6, PostgreSQL 16, express-session, bcrypt, Bootstrap 5.

## Команда

Участники по истории коммитов:

- Олег ([Oleg4311](https://github.com/Oleg4311)), full-stack разработчик;
- Andrii Domanskyi.

Вклад участников виден в истории коммитов.

## История

Исходная версия написана 30 ноября 2022 года; она отмечена тегом `original`.

Позже доработано:

- проверка авторства при изменении и удалении постов, закрыт доступ гостя к изменяющим запросам;
- исправлено редактирование (клиент и сервер использовали разные HTTP-методы) и добавление поста без перезагрузки с вставкой пользовательского ввода в HTML;
- запрещены повторные лайки и повторные email, удалено поле, хранившее повтор пароля открытым текстом;
- ошибки входа и регистрации показываются на странице;
- секрет сессий берётся из окружения;
- запуск через Docker Compose, тесты и CI.

## Ограничения

- нет CSRF-токенов (cookie сессии выставляется с `SameSite=Lax`) и ограничения числа попыток входа;
- нет требований к сложности пароля и подтверждения email;
- лайк нельзя отменить; постраничной выдачи нет;
- картинки загружаются по внешним ссылкам, Bootstrap подключается с CDN;
- сессии хранятся в файлах, настройки для работы за HTTPS нет: приложение рассчитано на локальный запуск;
- из зависимостей обновлён только `bcrypt` (прежняя версия скачивала бинарный модуль при установке, и сборка падала при сбое загрузки); остальные зафиксированы в `package-lock.json` и не обновлялись.

## English

A study project: a server-rendered post feed with likes and a personal page (Express, React SSR, Sequelize, PostgreSQL). Originally written on 30 November 2022 (tag `original`) by Oleg (`Oleg4311`, full-stack developer) and Andrii Domanskyi; later fixes cover ownership checks, input validation, unique likes, environment-based secrets, Docker Compose, tests and CI.

Run with `docker compose up --build` and open <http://localhost:3000>. Test with `docker compose --profile test run --rm --build test`. Screenshots show demo data. Intended for local use: no CSRF tokens, rate limiting or HTTPS setup.
