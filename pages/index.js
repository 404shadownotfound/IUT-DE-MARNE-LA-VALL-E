import { useState, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import { getAllQuizzes, getQuizById, quizCategories } from '@/quizzes'

// Dynamically import the QuizScene to avoid SSR issues with Three.js
const QuizScene = dynamic(() => import('@/components/QuizScene'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      color: '#00d4ff',
      fontSize: '1.5rem'
    }}>
      Loading 3D Quiz...
    </div>
  )
})

// Initialize item positions for a quiz
const initializeItemPositions = (quizItems) => {
  return quizItems.map((item, index) => ({
    ...item,
    position: [-4 + (index % 3) * 2.5, 1, 2 + Math.floor(index / 3) * 2],
    originalPosition: [-4 + (index % 3) * 2.5, 1, 2 + Math.floor(index / 3) * 2],
  }))
}

export default function Home() {
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [showQuizSelector, setShowQuizSelector] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [score, setScore] = useState(0)
  const [placedItems, setPlacedItems] = useState([])
  const [feedback, setFeedback] = useState(null)
  const [quizComplete, setQuizComplete] = useState(false)
  const [itemPositions, setItemPositions] = useState([])

  // Get filtered quizzes based on category
  const getFilteredQuizzes = () => {
    const allQuizzes = getAllQuizzes()
    if (selectedCategory === 'all') return allQuizzes
    return allQuizzes.filter(quiz => quiz.difficulty === selectedCategory)
  }

  // Start a quiz
  const startQuiz = (quizId) => {
    const quiz = getQuizById(quizId)
    if (quiz) {
      setCurrentQuiz(quiz)
      setItemPositions(initializeItemPositions(quiz.items))
      setScore(0)
      setPlacedItems([])
      setFeedback(null)
      setQuizComplete(false)
      setShowQuizSelector(false)
    }
  }

  // Handle item drop
  const handleDrop = useCallback((itemId, zone) => {
    if (!currentQuiz) return
    
    const item = itemPositions.find(i => i.id === itemId)
    if (!item || placedItems.includes(itemId)) return

    const isCorrect = item.correctZone === zone
    const zoneInfo = currentQuiz.dropZones.find(z => z.id === zone)

    if (isCorrect) {
      setScore(prev => prev + 1)
      setPlacedItems(prev => [...prev, itemId])
      setFeedback({ 
        type: 'correct', 
        message: `Correct! ${item.name} belongs to ${zoneInfo?.label || zone}!` 
      })
      
      // Move item to drop zone
      const zoneData = currentQuiz.dropZones.find(z => z.id === zone)
      const zoneX = zoneData ? zoneData.position[0] : 0
      const placedCount = placedItems.filter(id => 
        itemPositions.find(i => i.id === id)?.correctZone === zone
      ).length
      
      setItemPositions(prev => prev.map(i => 
        i.id === itemId 
          ? { ...i, position: [zoneX, 0.5 + placedCount * 0.8, -3] }
          : i
      ))
    } else {
      setFeedback({ 
        type: 'incorrect', 
        message: `Wrong! ${item.name} doesn't belong to ${zoneInfo?.label || zone}!` 
      })
      
      // Return item to original position
      setItemPositions(prev => prev.map(i => 
        i.id === itemId 
          ? { ...i, position: [...i.originalPosition] }
          : i
      ))
    }

    // Clear feedback after 2 seconds
    setTimeout(() => setFeedback(null), 2000)
  }, [currentQuiz, itemPositions, placedItems])

  // Check if quiz is complete
  useEffect(() => {
    if (currentQuiz && placedItems.length === currentQuiz.items.length) {
      setTimeout(() => setQuizComplete(true), 1000)
    }
  }, [placedItems, currentQuiz])

  // Reset current quiz
  const handleReset = useCallback(() => {
    if (!currentQuiz) return
    setScore(0)
    setPlacedItems([])
    setFeedback(null)
    setQuizComplete(false)
    setItemPositions(initializeItemPositions(currentQuiz.items))
  }, [currentQuiz])

  // Back to quiz selection
  const handleBackToMenu = useCallback(() => {
    setShowQuizSelector(true)
    setCurrentQuiz(null)
    setScore(0)
    setPlacedItems([])
    setFeedback(null)
    setQuizComplete(false)
  }, [])

  // Update item position during drag
  const handleDrag = useCallback((itemId, newPosition) => {
    setItemPositions(prev => prev.map(i => 
      i.id === itemId ? { ...i, position: newPosition } : i
    ))
  }, [])

  // Quiz Selector Screen
  if (showQuizSelector) {
    return (
      <>
        <Head>
          <title>3D Quiz - Select Quiz Package</title>
          <meta name="description" content="Educational 3D drag-and-drop quiz" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <div className="quiz-selector">
          <div className="selector-header">
            <h1>🎮 3D Educational Quiz</h1>
            <p>Select a quiz package to begin</p>
          </div>

          <div className="category-filter">
            {quizCategories.map(cat => (
              <button
                key={cat.id}
                className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          <div className="quiz-grid">
            {getFilteredQuizzes().map(quiz => (
              <div 
                key={quiz.id} 
                className="quiz-card"
                onClick={() => startQuiz(quiz.id)}
              >
                <div className="quiz-icon">{quiz.icon}</div>
                <h3>{quiz.name}</h3>
                <p>{quiz.description}</p>
                <div className="quiz-meta">
                  <span className={`difficulty ${quiz.difficulty}`}>
                    {quiz.difficulty === 'easy' && '🟢'}
                    {quiz.difficulty === 'medium' && '🟡'}
                    {quiz.difficulty === 'hard' && '🔴'}
                    {quiz.difficulty}
                  </span>
                  <span className="item-count">
                    {quiz.items.length} items
                  </span>
                </div>
                <div className="quiz-zones">
                  {quiz.dropZones.map(zone => (
                    <span 
                      key={zone.id}
                      className="zone-tag"
                      style={{ backgroundColor: zone.color }}
                    >
                      {zone.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="selector-footer">
            <p>📦 {getAllQuizzes().length} quiz packages available</p>
          </div>
        </div>
      </>
    )
  }

  // Quiz Game Screen
  return (
    <>
      <Head>
        <title>{currentQuiz?.name || '3D Quiz'} - Educational Quiz</title>
        <meta name="description" content="Educational 3D drag-and-drop quiz" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="app-container">
        {/* 3D Canvas */}
        <div className="canvas-container">
          <QuizScene 
            items={itemPositions}
            placedItems={placedItems}
            dropZones={currentQuiz?.dropZones || []}
            onDrop={handleDrop}
            onDrag={handleDrag}
          />
        </div>

        {/* HUD Overlay */}
        <div className="hud-overlay">
          <div className="score-panel">
            <div className="quiz-title">{currentQuiz?.icon} {currentQuiz?.name}</div>
            <h2>Score</h2>
            <div className="score-value">{score} / {currentQuiz?.items.length || 0}</div>
          </div>
          
          <div className="controls-panel">
            <button className="menu-button" onClick={handleBackToMenu}>
              📋 Menu
            </button>
            <button className="reset-button" onClick={handleReset}>
              🔄 Reset
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(placedItems.length / (currentQuiz?.items.length || 1)) * 100}%` }}
            />
          </div>
          <div className="progress-text">
            {placedItems.length} / {currentQuiz?.items.length || 0} items placed
          </div>
        </div>

        {/* Instructions */}
        <div className="instructions">
          <h3>🎮 How to Play</h3>
          <p>Drag each item to the correct zone</p>
        </div>

        {/* Feedback popup */}
        {feedback && (
          <div className={`feedback ${feedback.type}`}>
            <h2>{feedback.type === 'correct' ? '✓ Correct!' : '✗ Try Again!'}</h2>
            <p>{feedback.message}</p>
          </div>
        )}

        {/* Completion screen */}
        {quizComplete && (
          <div className="completion-screen">
            <h1>🎉 Quiz Complete!</h1>
            <div className="final-score">
              Your Score: {score} / {currentQuiz?.items.length || 0}
            </div>
            <div className="completion-buttons">
              <button className="play-again" onClick={handleReset}>
                🔄 Play Again
              </button>
              <button className="back-to-menu" onClick={handleBackToMenu}>
                📋 Choose Another Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
