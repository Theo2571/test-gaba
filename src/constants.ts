const DEFAULT_API_BASE_URL = 'https://dummyjson.com'

/** Базовый URL API. Можно переопределить через VITE_API_BASE_URL в .env */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || DEFAULT_API_BASE_URL

/** Количество пользователей на одной странице */
export const USERS_PAGE_SIZE = 10

/** Задержка debounce для поиска (мс) */
export const SEARCH_DEBOUNCE_MS = 500
