function QuestionCard({ question, currentQuestion, totalQuestions, onAnswer, children }) {
  return (
    <div>
      {/* Header with Stats & Timer Slot */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid #475569', paddingBottom: '12px' }}>
        <span style={{ fontSize: '18px', color: '#94a3b8', flexGrow: 1 }}>
          Question <b style={{ color: '#f8fafc' }}>{currentQuestion + 1}</b> / {totalQuestions}
        </span>
        {children} {/* Yahan hamara Timer component fit hoga */}
      </div>

      {/* Question Text */}
      <div style={{ fontSize: '22px', fontWeight: '600', marginBottom: '25px', lineHeight: '1.4' }}>
        {question.questionText}
      </div>

      {/* Answer Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {question.answerOptions.map((answerOption, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answerOption.answerText, answerOption.isCorrect)}
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '16px',
              borderRadius: '8px',
              border: '1px solid #38bdf8',
              backgroundColor: 'transparent',
              color: 'white',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#38bdf8'
              e.target.style.color = '#0f172a'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent'
              e.target.style.color = 'white'
            }}
          >
            {answerOption.answerText}
          </button>
        ))}
      </div>
    </div>
  )
}

export default QuestionCard