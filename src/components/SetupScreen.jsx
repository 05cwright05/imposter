import { useState } from 'react'
import './SetupScreen.css'

function SetupScreen({ onStartGame }) {
  const [numPlayers, setNumPlayers] = useState('')
  const [word, setWord] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const players = parseInt(numPlayers)
    if (players >= 2 && word.trim()) {
      onStartGame(players, word.trim())
    }
  }

  return (
    <div className="setup-screen">
      <h1 className="title">Imposter Game</h1>
      <form onSubmit={handleSubmit} className="setup-form">
        <div className="form-group">
          <label htmlFor="players">Number of Players</label>
          <input
            id="players"
            type="number"
            min="2"
            max="20"
            value={numPlayers}
            onChange={(e) => setNumPlayers(e.target.value)}
            placeholder="Enter number of players"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="word">Custom Word</label>
          <input
            id="word"
            type="text"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="Enter the word for the game"
            required
          />
        </div>
        <button type="submit" className="start-button">
          Start Game
        </button>
      </form>
    </div>
  )
}

export default SetupScreen
