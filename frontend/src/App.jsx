import { useState } from 'react'

import FinalsPage from './pages/FinalsPage'
import PreparePage from './pages/PreparePage'
import AgendaPage from './pages/AgendaPage'

export default function App() {
  const [page, setPage] = useState('Finales')
  const [selected, setSelected] = useState(null)

  function navigate(next) {
    setPage(next)
    window.scrollTo(0, 0)
  }

  function select(id) {
    setSelected(id)
    navigate('Preparar')
  }

  function back() {
    setSelected(null)
    navigate('Finales')
  }

  return (
    <div className="app">

      <nav
        className="top-nav"
        aria-label="Navegación principal"
      >
        {['Finales', 'Preparar', 'Agenda'].map(tab => (
          <button
            key={tab}
            aria-current={
              page === tab ? 'page' : undefined
            }
            onClick={() => navigate(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {page === 'Finales' && (
        <FinalsPage
          onSelectSubject={select}
        />
      )}

      {page === 'Preparar' && (
        selected === null ? (
          <FinalsPage
            selectOnly
            onSelectSubject={select}
          />
        ) : (
          <PreparePage
            subjectId={selected}
            onBack={back}
          />
        )
      )}

      {page === 'Agenda' && (
        <AgendaPage />
      )}

    </div>
  )
}