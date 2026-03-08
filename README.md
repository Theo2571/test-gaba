# Каталог пользователей

Страница-каталог пользователей на React + TypeScript с использованием публичного API [DummyJSON Users](https://dummyjson.com/docs/users).

## Возможности

- Отображение списка пользователей (имя, email, аватар, должность, компания, адрес)
- Поиск по имени (с debounce при вводе и по кнопке «Найти»)
- Пагинация (10 пользователей на страницу)
- Скелетоны при загрузке, повтор запроса при ошибке

## Структура проекта

```
src/
  api/          # Слой API: клиент (apiGet), запросы users
  components/  # UI: UserCard, UserCardSkeleton, Pagination, SearchBar
  hooks/       # useUsersCatalog (данные + пагинация), useDebounce
  types/       # User, UsersResponse
  constants.ts # PAGE_SIZE, API_BASE_URL, SEARCH_DEBOUNCE_MS
  App.tsx      # Сборка страницы, координация состояния
```

## Стек

- React 18
- TypeScript
- Vite

## Запуск

### Требования

- Node.js 18+

### Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev
```

Приложение откроется по адресу [http://localhost:5173](http://localhost:5173).

### Сборка для продакшена

```bash
npm run build
```

Артефакты появятся в папке `dist/`. Предпросмотр сборки:

```bash
npm run preview
```

## Тесты

```bash
npm run test
```

Проверяется рендер заголовка и формы поиска (Vitest + React Testing Library).

## Переменные окружения

Опционально в `.env` можно задать:

- `VITE_API_BASE_URL` — базовый URL API (по умолчанию `https://dummyjson.com`)

См. `.env.example`.

## Качество кода

- **Слой API**: общий клиент `apiGet`, единая обработка ошибок и сети
- **Хуки**: `useUsersCatalog` (данные + пагинация), `useDebounce`; логика вынесена из UI
- **Компоненты**: разбиты по файлам, CSS Modules, переиспользуемые (Pagination, SearchBar, UserCard)
- **Ошибки**: Error Boundary на уровне приложения, retry при ошибке загрузки
- **Тесты**: smoke-тест ключевого экрана
- **Типы**: TypeScript, типы для API и env

## API

Используются эндпоинты DummyJSON:

- `GET https://dummyjson.com/users?limit=10&skip=0` — список с пагинацией
- `GET https://dummyjson.com/users/search?q=...` — поиск по имени
