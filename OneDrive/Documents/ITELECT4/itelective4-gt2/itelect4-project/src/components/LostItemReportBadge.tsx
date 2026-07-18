import type { ChangeEvent } from 'react'
import type { Submission } from '../types'

export interface LostItemReportBadgeProps {
  submission: Submission
  onScoreChange?: (score: number) => void
}

export function LostItemReportBadge({
  submission,
  onScoreChange,
}: LostItemReportBadgeProps) {
  const handleScoreChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const nextScore = Number(event.target.value)
    onScoreChange?.(nextScore)
  }

  const hasScore = submission.score !== undefined

  return (
    <article className="tracker-card report-badge">
      <h2>Report #{submission.id}</h2>
      <p>Reporter ID: {submission.studentId}</p>
      <p>Zone: {submission.courseCode}</p>
      <p>
        <a href={submission.repoUrl} target="_blank" rel="noreferrer">
          View item photo
        </a>
      </p>
      <p>Reported: {submission.submittedAt.toLocaleDateString()}</p>
      <p>
        Match confidence:{' '}
        {hasScore ? (
          <strong>{submission.score}%</strong>
        ) : (
          <em>Not scored</em>
        )}
      </p>
      {onScoreChange && (
        <label>
          Update match score
          <input
            type="number"
            min={0}
            max={100}
            defaultValue={submission.score ?? 0}
            onChange={handleScoreChange}
          />
        </label>
      )}
    </article>
  )
}
