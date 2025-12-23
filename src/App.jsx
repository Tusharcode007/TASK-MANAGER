import { useState } from 'react'
import Sidebar from './components/Sidebar'
import { AnimatePresence } from 'framer-motion'
import Dashboard from './components/Dashboard'
import GoalBoard from './components/GoalBoard'
import Courses from './components/Courses'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard key="dashboard" />
      case 'goals':
        return <GoalBoard key="goals" />
      case 'courses':
        return <Courses key="courses" />
      default:
        return <Dashboard key="dashboard" />
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main style={{ flex: 1, background: 'var(--bg-primary)', overflow: 'hidden' }}>
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
