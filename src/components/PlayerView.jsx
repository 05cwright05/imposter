import { useState } from 'react'
import './PlayerView.css'

function PlayerView({ playerNumber, isImposter, word, onNextPlayer }) {
  const [revealed, setRevealed] = useState(false)

  const handleReveal = () => {
    setRevealed(true)
  }

  const handleNext = () => {
    onNextPlayer()
  }

  return (
    <div className="player-view">
      <div className="player-header">
        <h2>Player {playerNumber}</h2>
      </div>
      
      {!revealed ? (
        <div className="reveal-section">
          <p className="instruction">Click the button to reveal your word</p>
          <button onClick={handleReveal} className="reveal-button">
            Reveal Word
          </button>
        </div>
      ) : (
        <div className="content-section">
          {isImposter ? (
            <div className="imposter-message">
              <div className="imposter-icon">🎭</div>
              <h3 className="imposter-title">You are the Imposter!</h3>
              <p className="imposter-text">
                You don't see the word. Try to blend in and figure it out!
              </p>
            </div>
          ) : (
            <div className="word-section">
              <p className="word-label">Your word is:</p>
              <div className="word-display">{word}</div>
            </div>
          )}
          <button onClick={handleNext} className="next-button">
            Next Player
          </button>
        </div>
      )}
    </div>
  )
}

export default PlayerView
