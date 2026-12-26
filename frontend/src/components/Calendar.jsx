import { useState } from 'react'

export default function Calendar({ finals }) {
  const [month, setMonth] = useState(() => {
    const today = new Date()

    const nextExam = finals.find(
      subject =>
        subject.exam_at && new Date(subject.exam_at) >= today
    )

    const date = nextExam
      ? new Date(nextExam.exam_at)
      : today

    return new Date(date.getFullYear(), date.getMonth(), 1)
  })

  const year = month.getFullYear()
  const monthNumber = month.getMonth()

  const daysInMonth = new Date(
    year,
    monthNumber + 1,
    0
  ).getDate()

  const firstDay = (month.getDay() + 6) % 7

  const weekDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

  const title = month.toLocaleDateString('es-AR', {
    month: 'long',
    year: 'numeric',
  })

  function changeMonth(direction) {
    setMonth(new Date(year, monthNumber + direction, 1))
  }

  function getExams(day) {
    const dateKey = [
      year,
      String(monthNumber + 1).padStart(2, '0'),
      String(day).padStart(2, '0'),
    ].join('-')

    return finals.filter(
      subject => subject.exam_at?.slice(0, 10) === dateKey
    )
  }

  return (
    <section className="calendar">
      <div className="calendar-header">
        <button
          onClick={() => changeMonth(-1)}
          aria-label="Mes anterior"
        >
          ‹
        </button>

        <h3>{title}</h3>

        <button
          onClick={() => changeMonth(1)}
          aria-label="Mes siguiente"
        >
          ›
        </button>
      </div>

      <div className="calendar-grid">
        {weekDays.map((day, index) => (
          <span key={index} className="weekday">
            {day}
          </span>
        ))}

        {Array.from({ length: firstDay }, (_, index) => (
          <span key={`empty-${index}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1
          const exams = getExams(day)

          return (
            <span
              key={day}
              className="calendar-day"
              title={exams.map(exam => exam.name).join(', ')}
              style={
                exams.length > 0
                  ? {
                      backgroundColor: exams[0].color,
                      color: 'white',
                      fontWeight: 700,
                    }
                  : {}
              }
            >
              {day}
            </span>
          )
        })}
      </div>
    </section>
  )
}