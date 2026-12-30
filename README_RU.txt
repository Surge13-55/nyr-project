НОВОГОДНИЕ ОТКРЫТКИ 2027 — ПЕРЕНОС НА CLOUDFLARE PAGES

СОДЕРЖИМОЕ
- channel.html — открытка для Telegram-канала. Gift отправляет имя/ник на сервер.
- admin.html — закрытый просмотр заявок. Только владелец, знающий ADMIN_PASSWORD, может читать список.
- galaxy-cool.html — основная персональная открытка для друга.
- galaxy-cool-friend-4.html ... galaxy-cool-friend-7.html — четыре копии galaxy-cool.
- galaxy-simple.html — открытка для подруги.
- imagesny/ — изображения.
- functions/api/gifts.js — серверный API.
- migrations/0001_create_gifts.sql — таблица заявок.
- wrangler.toml — привязка D1.

ВАЖНО О ПРИВАТНОСТИ
Публичная форма может только добавить заявку. Получение списка (GET /api/gifts) требует ADMIN_PASSWORD.
Не публикуйте пароль и не вставляйте его в HTML. Хостинг обязан быть Cloudflare Pages с Pages Functions и D1 — простая загрузка HTML на статический хостинг не обеспечит приём заявок.

ПЕРЕНОС НА CLOUDFLARE PAGES
1. Создайте аккаунт Cloudflare.
2. Создайте D1 database с именем new-year-gifts. Скопируйте Database ID.
3. В wrangler.toml замените ВСТАВЬТЕ_DATABASE_ID на настоящий Database ID.
4. В терминале из папки проекта выполните:
   npx wrangler d1 migrations apply new-year-gifts --remote
   (если попросит, авторизуйтесь в Cloudflare).
5. Создайте Pages project и разверните эту папку как Pages project, подключив Functions.
   Самый удобный вариант — загрузить проект через GitHub и подключить репозиторий к Cloudflare Pages.
   Build command: (оставить пустым)
   Build output directory: /
   Root directory: /
6. В настройках Pages project → Settings → Variables and Secrets добавьте переменную:
   ADMIN_PASSWORD = длинный уникальный пароль, который знаете только вы.
   Убедитесь, что D1 binding с именем DB подключён к базе new-year-gifts.
   Если используете wrangler.toml, проверьте binding и database_id.
7. После публикации откройте /admin.html и введите ADMIN_PASSWORD. Только вы сможете посмотреть заявки.

ССЫЛКИ ДЛЯ ОТКРЫТОК
После публикации:
  /channel.html
  /galaxy-cool.html?name=Имя
  /galaxy-simple.html?name=Имя
  /galaxy-cool-friend-4.html?name=Имя
  /galaxy-cool-friend-5.html?name=Имя
  /galaxy-cool-friend-6.html?name=Имя
  /galaxy-cool-friend-7.html?name=Имя

ДОПОЛНИТЕЛЬНО
Четыре новых файла пока являются точными копиями galaxy-cool.html, включая настройки имени, фото и Telegram-ссылку.
Перед отправкой проверьте все страницы с телефона. Функция Gift требует настроенной D1-базы и секрет ADMIN_PASSWORD.
