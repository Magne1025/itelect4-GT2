import type { Course } from '../types'

export interface CampusZoneCardProps {
  course: Course
  onSelect?: (course: Course) => void
}

export function CampusZoneCard({ course, onSelect }: CampusZoneCardProps) {
  const handleClick = (): void => {
    onSelect?.(course)
  }

  return (
    <article className="tracker-card zone-card">
      <h2>{course.title}</h2>
      <p>
        Zone code: <strong>{course.code}</strong>
      </p>
      <p>{course.units} buildings in zone</p>
      <p>Session: {course.semester}</p>
      {onSelect && (
        <button type="button" onClick={handleClick}>
          Filter by zone
        </button>
      )}
    </article>
  )
}
