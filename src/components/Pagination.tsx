import { USERS_PAGE_SIZE } from '../constants'
import styles from './Pagination.module.css'

export interface PaginationProps {
  total: number
  skip: number
  onPageChange: (newSkip: number) => void
}

export function Pagination({ total, skip, onPageChange }: PaginationProps) {
  const currentPage = Math.floor(skip / USERS_PAGE_SIZE) + 1
  const totalPages = Math.max(1, Math.ceil(total / USERS_PAGE_SIZE))
  const canGoPrev = skip > 0
  const canGoNext = skip + USERS_PAGE_SIZE < total

  if (totalPages <= 1) return null

  return (
    <nav className={styles.pagination} aria-label="Пагинация">
      <button
        type="button"
        className={styles.btn}
        disabled={!canGoPrev}
        onClick={() => onPageChange(Math.max(0, skip - USERS_PAGE_SIZE))}
        aria-label="Предыдущая страница"
      >
        ← Назад
      </button>
      <span className={styles.info}>
        {currentPage} из {totalPages} ({total} всего)
      </span>
      <button
        type="button"
        className={styles.btn}
        disabled={!canGoNext}
        onClick={() => onPageChange(skip + USERS_PAGE_SIZE)}
        aria-label="Следующая страница"
      >
        Вперёд →
      </button>
    </nav>
  )
}
