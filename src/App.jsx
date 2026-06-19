import { useState } from 'react'
import Timer from './components/Timer'
import QuestionCard from './components/QuestionCard'
import ScoreResult from './components/ScoreResult'

function App() {
  const questions = [
    {
      questionText: 'What does HTML stand for?',
      answerOptions: [
        { answerText: 'Hyper Text Markup Language', isCorrect: true },
        { answerText: 'High Text Machine Language', isCorrect: false },
        { answerText: 'Hyper Media Text Language', isCorrect: false },
        { answerText: 'Hypertext Marking Language', isCorrect: false },
      ],
    },
    {
      questionText: 'Which programming language is known as the language of the web?',
      answerOptions: [
        { answerText: 'Python', isCorrect: false },
        { answerText: 'Java', isCorrect: false },
        { answerText: 'JavaScript', isCorrect: true },
        { answerText: 'C++', isCorrect: false },
      ],
    },
    {
      questionText: 'Which keyword is used to declare a constant variable in JavaScript?',
      answerOptions: [
        { answerText: 'var', isCorrect: false },
        { answerText: 'let', isCorrect: false },
        { answerText: 'const', isCorrect: true },
        { answerText: 'constant', isCorrect: false },
      ],
    },
    {
      questionText: 'What does CSS stand for?',
      answerOptions: [
        { answerText: 'Cascading Style Sheets', isCorrect: true },
        { answerText: 'Creative Style System', isCorrect: false },
        { answerText: 'Computer Style Sheets', isCorrect: false },
        { answerText: 'Colorful Style Sheets', isCorrect: false },
      ],
    },
    {
      questionText: 'Which HTML element is used to insert a line break?',
      answerOptions: [
        { answerText: '<break>', isCorrect: false },
        { answerText: '<br>', isCorrect: true },
        { answerText: '<lb>', isCorrect: false },
        { answerText: '<line>', isCorrect: false },
      ],
    }
  ]

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15)
  const [userAnswers, setUserAnswers] = useState([])

  const handleNextQuestion = (chosenOptionText, isCorrect) => {
    setUserAnswers([...userAnswers, chosenOptionText || 'Timed Out'])

    if (isCorrect) {
      setScore(score + 1)
    }

    const nextQuestion = currentQuestion + 1
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion)
      setTimeLeft(15)
    } else {
      setShowScore(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowScore(false)
    setTimeLeft(15)
    setUserAnswers([])
  }

  return (
    <div style={{
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#0f172a',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#f8fafc',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#1e293b',
        width: '100%',
        maxWidth: '500px',
        padding: '30px',
        borderRadius: '16px',
        boxShadow: '0px 10px 25px rgba(0,0,0,0.4)',
      }}>
        {showScore ? (
          <ScoreResult 
            score={score} 
            totalQuestions={questions.length} 
            questions={questions} 
            userAnswers={userAnswers} 
            onRestart={restartQuiz} 
          />
        ) : (
          <QuestionCard 
            question={questions[currentQuestion]} 
            currentQuestion={currentQuestion} 
            totalQuestions={questions.length} 
            onAnswer={handleNextQuestion}
          >
            <Timer 
              timeLeft={timeLeft} 
              setTimeLeft={setTimeLeft} 
              showScore={showScore} 
              onTimeOut={() => handleNextQuestion(null, false)} 
            />
          </QuestionCard>
        )}
      </div>
    </div>
  )
}

export default App