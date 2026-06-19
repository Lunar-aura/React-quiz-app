function ScoreResult({ score, totalQuestions, questions, userAnswers, onRestart }) {
  return (
    <div>
      <h2 style={{ textAlign: 'center', color: '#38bdf8' }}>Quiz Complete! 🎉</h2>
      <p style={{ fontSize: '20px', textAlign: 'center', margin: '20px 0' }}>
        Your Final Score: <b style={{ color: '#4caf50' }}>{score}</b> out of {totalQuestions}
      </p>
      
      <h3 style={{ borderBottom: '1px solid #475569', paddingBottom: '8px', color: '#94a3b8' }}>Review Answers:</h3>
      <div style={{ maxHeight: '250px', overflowY: 'auto', marginBottom: '20px', paddingRight: '5px' }}>
        {questions.map((q, idx) => {
          const correctAns = q.answerOptions.find(o => o.isCorrect).answerText
          const yourAns = userAnswers[idx]
          const isUserCorrect = yourAns === correctAns

          return (
            <div key={idx} style={{ marginBottom: '15px', backgroundColor: '#334155', padding: '12px', borderRadius: '8px' }}>
              <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{idx + 1}. {q.questionText}</p>
              <p style={{ margin: '4px 0', fontSize: '14px', color: isUserCorrect ? '#4caf50' : '#f43f5e' }}>
                <b>Your Answer:</b> {yourAns}
              </p>
              {!isUserCorrect && (
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#4caf50' }}>
                  <b>Correct Answer:</b> {correctAns}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <button 
        onClick={onRestart}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          backgroundColor: '#0284c7',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '16px'
        }}
      >
        Restart Quiz
      </button>
    </div>
  )
}

export default ScoreResult