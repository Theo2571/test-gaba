export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder?: string
  submitLabel?: string
}

import styles from './SearchBar.module.css'

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Поиск по имени...',
  submitLabel = 'Найти',
}: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <input
        type="search"
        className={styles.searchInput}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Поиск по имени"
      />
      <button type="submit" className={styles.searchBtn}>
        {submitLabel}
      </button>
    </form>
  )
}
