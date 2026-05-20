import React, { useState } from 'react'
import './Quiz.css'

interface Question {
  id: number
  text: string
  options: string[]
  correctAnswer: number
  category: string
}

const quizQuestions: Question[] = [
  // React Questions (2)
  {
    id: 1,
    category: "React",
    text: "What is React?",
    options: ["A backend framework", "A JavaScript library for building UI", "A database", "A testing tool"],
    correctAnswer: 1
  },
  {
    id: 2,
    category: "React",
    text: "What is JSX?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON Syntax", "JavaScript Extension"],
    correctAnswer: 0
  },
  
  // JavaScript Questions (2)
  {
    id: 3,
    category: "JavaScript",
    text: "What is closure in JavaScript?",
    options: ["Function with access to outer scope", "Loop syntax", "Data type", "DOM element"],
    correctAnswer: 0
  },
  {
    id: 4,
    category: "JavaScript",
    text: "What is the output of typeof null?",
    options: ["null", "undefined", "object", "number"],
    correctAnswer: 2
  },
  
  // HTML Questions (2)
  {
    id: 5,
    category: "HTML",
    text: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
    correctAnswer: 0
  },
  {
    id: 6,
    category: "HTML",
    text: "What is the correct HTML tag for heading?",
    options: ["<head>", "<h1>", "<heading>", "<header>"],
    correctAnswer: 1
  },
  
  // CSS Questions (2)
  {
    id: 7,
    category: "CSS",
    text: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
    correctAnswer: 0
  },
  {
    id: 8,
    category: "CSS",
    text: "How to change text color in CSS?",
    options: ["color:", "text-color:", "font-color:", "bg-color:"],
    correctAnswer: 0
  },
  
  // Redux Questions (2)
  {
    id: 9,
    category: "Redux",
    text: "What is Redux?",
    options: ["State management library", "UI library", "Testing library", "Build tool"],
    correctAnswer: 0
  },
  {
    id: 10,
    category: "Redux",
    text: "What is a reducer in Redux?",
    options: ["Function that takes state and action", "Component", "Store", "Action creator"],
    correctAnswer: 0
  }
]

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [isAnswered, setIsAnswered] = useState(false)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quizQuestions.length).fill(null))

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return
    
    setSelectedOption(optionIndex)
    setIsAnswered(true)
    
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = optionIndex
    setAnswers(newAnswers)
    
    if (optionIndex === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedOption(answers[currentQuestion + 1])
      setIsAnswered(answers[currentQuestion + 1] !== null)
    } else {
      setShowResult(true)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedOption(answers[currentQuestion - 1])
      setIsAnswered(answers[currentQuestion - 1] !== null)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedOption(null)
    setShowResult(false)
    setScore(0)
    setIsAnswered(false)
    setAnswers(new Array(quizQuestions.length).fill(null))
  }

  const getOptionClass = (optionIndex: number) => {
    if (!isAnswered) return 'option'
    if (optionIndex === quizQuestions[currentQuestion].correctAnswer) {
      return 'option correct'
    }
    if (selectedOption === optionIndex && optionIndex !== quizQuestions[currentQuestion].correctAnswer) {
      return 'option wrong'
    }
    return 'option disabled'
  }

  if (showResult) {
    const percentage = (score / quizQuestions.length) * 100
    let message = ""
    let emoji = ""
    
    if (percentage >= 80) {
      message = "Excellent! You're a pro! 🎓"
      emoji = "🏆"
    } else if (percentage >= 60) {
      message = "Great job! Keep learning! 🌟"
      emoji = "🎉"
    } else if (percentage >= 40) {
      message = "Good effort! Review and try again! 📚"
      emoji = "👍"
    } else {
      message = "Keep practicing! You'll get better! 💪"
      emoji = "✨"
    }
    
    return (
      <div className="quiz-container">
        <div className="result-card">
          <div className="result-emoji">{emoji}</div>
          <h2>Quiz Completed! 🎯</h2>
          <div className="score-circle">
            <span className="score-number">{score}</span>
            <span className="score-total">/{quizQuestions.length}</span>
          </div>
          <p className="score-percentage">Score: {percentage}%</p>
          <p className="result-message">{message}</p>
          
          <div className="category-breakdown">
            <h3>Category Breakdown</h3>
            <div className="category-stats">
              {['React', 'JavaScript', 'HTML', 'CSS', 'Redux'].map(cat => {
                const catQuestions = quizQuestions.filter(q => q.category === cat)
                const catScore = catQuestions.filter((q) => {
                  const originalIdx = quizQuestions.findIndex(qq => qq.id === q.id)
                  return answers[originalIdx] === q.correctAnswer
                }).length
                return (
                  <div key={cat} className="category-item">
                    <span className="cat-name">{cat}</span>
                    <div className="cat-bar">
                      <div className="cat-fill" style={{ width: `${(catScore / catQuestions.length) * 100}%` }}></div>
                    </div>
                    <span className="cat-score">{catScore}/{catQuestions.length}</span>
                  </div>
                )
              })}
            </div>
          </div>
          
          <div className="result-buttons">
            <button onClick={handleRestart} className="restart-btn">
              🔄 Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQ = quizQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <div className="quiz-header">
          <div className="category-badge">{currentQ.category}</div>
          <div className="question-counter">
            {currentQuestion + 1} / {quizQuestions.length}
          </div>
        </div>
        
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="question-text">
          {currentQ.text}
        </div>
        
        <div className="options-list">
          {currentQ.options.map((option, index) => (
            <button
              key={index}
              className={getOptionClass(index)}
              onClick={() => handleAnswer(index)}
              disabled={isAnswered}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option}</span>
              {isAnswered && index === currentQ.correctAnswer && (
                <span className="option-icon">✓</span>
              )}
              {isAnswered && selectedOption === index && index !== currentQ.correctAnswer && (
                <span className="option-icon">✗</span>
              )}
            </button>
          ))}
        </div>
        
        <div className="nav-buttons">
          <button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            className="nav-btn prev"
          >
            ← Previous
          </button>
          <button
            onClick={handleNext}
            className="nav-btn next"
          >
            {currentQuestion + 1 === quizQuestions.length ? 'Finish' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Quiz