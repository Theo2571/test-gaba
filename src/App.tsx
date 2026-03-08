import { useState, useCallback } from 'react'
import { useDebounce } from './hooks/useDebounce'
import { useUsersCatalog } from './hooks/useUsersCatalog'
import { UserCard } from './components/UserCard'
import { UserCardSkeleton } from './components/UserCardSkeleton'
import { Pagination } from './components/Pagination'
import { SearchBar } from './components/SearchBar'
import { USERS_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from './constants'
import styles from './App.module.css'

function App() {
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput.trim(), SEARCH_DEBOUNCE_MS)
  const [committedQuery, setCommittedQuery] = useState<string | null>(null)
  const [skip, setSkip] = useState(0)

  const effectiveQuery = committedQuery !== null ? committedQuery : debouncedSearch

  const { users, total, loading, error, retry } = useUsersCatalog({
    searchQuery: effectiveQuery,
    skip,
  })

  const handleSearchSubmit = useCallback(() => {
    const q = searchInput.trim()
    setCommittedQuery(q)
    setSkip(0)
  }, [searchInput])

  const handleSearchChange = useCallback((value: string) => {
    setSearchInput(value)
    setCommittedQuery(null)
  }, [])

  const handlePageChange = useCallback((newSkip: number) => {
    setSkip(newSkip)
  }, [])

  const isEmpty = !loading && users.length === 0
  const emptyMessage = effectiveQuery ? 'Ничего не найдено' : 'Нет пользователей'

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Каталог пользователей</h1>
        <SearchBar
          value={searchInput}
          onChange={handleSearchChange}
          onSubmit={handleSearchSubmit}
        />
      </header>

      <main className={styles.main}>
        {error && (
          <div className={`${styles.message} ${styles.messageError}`} role="alert">
            {error}
            <div className={styles.messageActions}>
              <button type="button" className={styles.btnRetry} onClick={retry}>
                Повторить
              </button>
            </div>
          </div>
        )}

        {loading && (
          <ul className={styles.userList} role="list">
            {Array.from({ length: USERS_PAGE_SIZE }, (_, i) => (
              <UserCardSkeleton key={i} />
            ))}
          </ul>
        )}

        {!loading && isEmpty && !error && (
          <div className={styles.message}>{emptyMessage}</div>
        )}

        {!loading && users.length > 0 && (
          <>
            <ul className={styles.userList} role="list">
              {users.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </ul>
            <Pagination total={total} skip={skip} onPageChange={handlePageChange} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
