import { memo } from 'react'
import type { User } from '../types/user'
import styles from './UserCard.module.css'

interface UserCardProps {
  user: User
}

function UserCardComponent({ user }: UserCardProps) {
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ')
  const subtitle =
    [user.company?.title, user.company?.name].filter(Boolean).join(' · ') || user.email
  const addressLine =
    user.address &&
    [user.address.city, user.address.state, user.address.country].filter(Boolean).join(', ')

  return (
    <li className={styles.userCard}>
      <img
        src={user.image}
        alt=""
        className={styles.avatar}
        width={56}
        height={56}
        loading="lazy"
      />
      <div className={styles.body}>
        <div className={styles.name}>{fullName || user.username}</div>
        <div className={styles.meta}>{subtitle}</div>
        {addressLine && <div className={styles.address}>{addressLine}</div>}
      </div>
    </li>
  )
}

export const UserCard = memo(UserCardComponent)
