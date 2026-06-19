import { useEffect } from 'react'

function Timer({ timeLeft, setTimeLeft, showScore, onTimeOut }) {
  useEffect(() => {
    if (showScore) return

    if (timeLeft === 0) {
      onTimeOut()
      return
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft, showScore])

  return (
    <span style={{
      fontSize: '16px',
      fontWeight: 'bold',
      backgroundColor: timeLeft <= 5 ? '#7f1d1d' : '#1e3a8a',
      color: timeLeft <= 5 ? '#fca5a5' : '#93c5fd',
      padding: '6px 14px',
      borderRadius: '20px',
      transition: '0.3s'
    }}>
      ⏱️ {timeLeft}s
    </span>
  )
}

export default Timer