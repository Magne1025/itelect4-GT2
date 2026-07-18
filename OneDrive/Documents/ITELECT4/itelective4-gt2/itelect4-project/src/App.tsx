import { useState } from 'react'
import { CampusZoneCard } from './components/CampusZoneCard'
import { LostItemReportBadge } from './components/LostItemReportBadge'
import { ReporterCard } from './components/ReporterCard'
import type { Course, Submission, User } from './types'
import './App.css'

const mockReporter: User = {
  id: 1,
  name: 'Maria Santos',
  email: 'maria.santos@campus.edu',
  role: 'student',
  isActive: true,
  score: 4,
}

const mockZone: Course = {
  code: 'LIB-NORTH',
  title: 'Library North Wing',
  units: 3,
  semester: 'SY 2026-2027',
}

const mockReport: Submission = {
  id: 501,
  studentId: 1,
  courseCode: 'LIB-NORTH',
  repoUrl: 'https://example.com/lost-found/water-bottle.jpg',
  submittedAt: new Date('2026-07-10'),
  score: 72,
}

function App() {
  const [statusMessage, setStatusMessage] = useState<string>(
    'Interact with a card to see typed event handlers in action.',
  )
  const [matchScore, setMatchScore] = useState<number>(mockReport.score ?? 0)

  const handleReporterClick = (user: User): void => {
    setStatusMessage(`Selected reporter: ${user.name} (${user.role})`)
  }

  const handleZoneSelect = (course: Course): void => {
    setStatusMessage(`Filtering items in ${course.title} (${course.code})`)
  }

  const handleMatchScoreChange = (score: number): void => {
    setMatchScore(score)
    setStatusMessage(`Updated match confidence to ${score}%`)
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Campus Lost &amp; Found Tracker</h1>
        <p>Report, locate, and claim items across campus zones</p>
      </header>

      <p className="status" role="status">
        {statusMessage}
        {matchScore !== mockReport.score ? ` (draft: ${matchScore}%)` : ''}
      </p>

      <section className="component-grid">
        <ReporterCard user={mockReporter} onClick={handleReporterClick} />
        <CampusZoneCard course={mockZone} onSelect={handleZoneSelect} />
        <LostItemReportBadge
          submission={mockReport}
          onScoreChange={handleMatchScoreChange}
        />
      </section>
    </main>
  )
}

export default App
