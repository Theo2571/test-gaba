import styles from './UserCard.module.css'

export function UserCardSkeleton() {
  return (
    <li className={`${styles.userCard} ${styles.userCardSkeleton}`} aria-hidden="true">
      <div className={styles.avatarSkeleton} />
      <div className={styles.body}>
        <div className={styles.nameSkeleton} />
        <div className={styles.metaSkeleton} />
        <div className={styles.addressSkeleton} />
      </div>
    </li>
  )
}
