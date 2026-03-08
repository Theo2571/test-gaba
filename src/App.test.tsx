import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

// Мокаем fetch — в тесте проверяем только рендер и наличие основных элементов
vi.stubGlobal(
  'fetch',
  vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({ users: [], total: 0, skip: 0, limit: 10 }),
    } as Response)
  )
)

describe('App', () => {
  it('рендерит заголовок и форму поиска', async () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /каталог пользователей/i })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /поиск по имени/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /найти/i })).toBeInTheDocument()
  })
})
