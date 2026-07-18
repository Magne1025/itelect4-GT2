import type { User } from '../types'

export interface ReporterCardProps {
  user: User
  onClick?: (user: User) => void
}

export function ReporterCard({ user, onClick }: ReporterCardProps) {
  const handleClick = (): void => {
    onClick?.(user)
  }

  return (
    <article className="tracker-card reporter-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>
        Role: <strong>{user.role}</strong>
      </p>
      <p>Reports filed: {user.score}</p>
      <p>Status: {user.isActive ? 'Active reporter' : 'Inactive'}</p>
      {onClick && (
        <button type="button" onClick={handleClick}>
          View reporter
        </button>
      )}
    </article>
  )
}
