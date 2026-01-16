import './FinalScreen.css'

function FinalScreen({ firstPlayer, onReset }) {
  return (
    <div className="final-screen">
      <div className="final-content">
        <h1 className="final-title">Everyone Has Seen Their Word!</h1>
        <div className="first-player-section">
          <p className="first-player-label">Player {firstPlayer} goes first!</p>
          <div className="player-number-display">{firstPlayer}</div>
        </div>
        <p className="begin-text">Let the game begin! 🎮</p>
        <button onClick={onReset} className="reset-button">
          New Game
        </button>
      </div>
    </div>
  )
}

export default FinalScreen
