import { API_BASE_URL } from '../constants'

export async function apiGet<T>(path: string, params?: Record<string, string | number>): Promise<T> {
  const search = params
    ? '?' + new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString()
    : ''
  const url = `${API_BASE_URL}${path}${search}`

  let res: Response
  try {
    res = await fetch(url)
  } catch (e) {
    throw new Error('Нет связи с сервером. Проверьте интернет.')
  }

  if (!res.ok) {
    throw new Error(`Ошибка загрузки: ${res.status} ${res.statusText}`)
  }

  return res.json() as Promise<T>
}
