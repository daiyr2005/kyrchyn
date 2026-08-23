# Kochmon — фронтенд на React

React SPA (Vite + TypeScript) для вашего Django/DRF-бэкенда: каталог объектов
недвижимости, карточка объекта, авторизация (JWT), профиль, отзывы о продавце.

## Запуск

```bash
cp .env.example .env   # укажите адрес вашего backend
npm install
npm run dev
```

Откроется на `http://localhost:5173`.

`.env`:
```
VITE_API_URL=http://13.53.41.8
VITE_API_LOCALE=ru
```

## Как это соотносится с бэкендом

- `project/urls.py` оборачивает `house_app.urls` в `i18n_patterns`, поэтому
  **все** эндпоинты (кроме `/media/`) идут с префиксом языка: `/ru/register/`,
  `/ru/property/`, `/ru/api/token/refresh/` и т.д. Это учтено в
  `src/api/client.ts` (`BASE_URL = API_URL + '/' + LOCALE`).
- JWT: `login()` дергает `POST /ru/login/`, токены кладутся в `localStorage`,
  `apiClient` сам добавляет `Authorization: Bearer …` и обновляет `access` через
  `POST /ru/api/token/refresh/` при 401.

## На что стоит обратить внимание в бэкенде

Пока писал фронтенд под ваш код, заметил несколько мест, которые, скорее
всего, стоит поправить — без них часть функций фронтенда работать не будет:

1. **serializers.py не был предоставлен.** Все типы в `src/types/index.ts`
   и подставляемые поля в формах (`register`, фильтры) — это обоснованные
   предположения по `models.py`. Если реальные сериализаторы называют поля
   иначе (например, `phone` вместо `phone_number`, вложенный `region` объект
   вместо id) — поправьте `src/types/index.ts` и соответствующие `src/api/*`.
2. **`filters.py` (PropertyListFilter) тоже не был предоставлен** — имена
   query-параметров в `src/api/properties.ts` (`property_type`, `region`,
   `city`, `district`, `condition`, `rooms`, `min_price`, `max_price`) —
   предположение. Проверьте и приведите в соответствие.
3. **`views.py`: `review/` и `review/<pk>/`, похоже, перепутаны местами.**
   `ReviewAPIView` — это `RetrieveAPIView` (нужен pk), но привязан к
   `review/` без pk; `ReviewListAPIView` — это `ListAPIView`, но привязан к
   `review/<pk>/`. Сейчас это, скорее всего, будет падать с ошибкой на
   бэкенде. Поменяйте местами в `urls.py`, либо переименуйте классы.
4. **Нет эндпоинтов на создание объектов** — `PropertyListAPIView` и
   `PropertyDetailAPIView` — это только чтение (`ListAPIView`/
   `RetrieveAPIView`). Продавцу негде разместить объявление через API. Для
   полноценного личного кабинета продавца понадобится `CreateAPIView`/
   `ModelViewSet` для `Property` (с привязкой `seller = request.user`) и,
   отдельно, для создания `Review`.
5. **`models.py`: `District.city` — это `ForeignKey(Region, …)`**, а не на
   `City`. Похоже на опечатку (район логичнее привязывать к городу). Учтено
   в `types/index.ts` как есть, но лучше поправить модель и сделать миграцию.
6. **`profile/` возвращает список из одного элемента** (текущего
   пользователя), а не объект — так и обработано во фронтенде
   (`fetchMyProfile` берёт `results[0]`), но выглядит нетипично для API "моего
   профиля"; возможно, стоит сделать отдельный `RetrieveAPIView` без pk в
   URL (`get_object` → `self.request.user`).

## Структура

```
src/
  api/          — axios-клиент и функции под каждый ресурс backend'а
  components/   — переиспользуемые UI-компоненты
  context/      — AuthContext (JWT, текущий пользователь)
  pages/        — маршруты: каталог, карточка объекта, вход, регистрация, профиль
  styles/       — токены, layout, компоненты, стили страниц (обычный CSS)
  types/        — TypeScript-типы, отражающие house_app/models.py
```
