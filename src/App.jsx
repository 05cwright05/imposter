import { useState } from 'react'
import SetupScreen from './components/SetupScreen'
import PlayerView from './components/PlayerView'
import FinalScreen from './components/FinalScreen'
import './App.css'

function App() {
  const [gameState, setGameState] = useState('setup') // 'setup', 'playing', 'final'
  const [numPlayers, setNumPlayers] = useState(null)
  const [imposterPlayer, setImposterPlayer] = useState(null)
  const [currentPlayer, setCurrentPlayer] = useState(1)
  const [word, setWord] = useState('')
  const [playersSeen, setPlayersSeen] = useState(new Set())

  const handleStartGame = (players, gameWord) => {
    const imposter = Math.floor(Math.random() * players) + 1
    setNumPlayers(players)
    setImposterPlayer(imposter)
    setWord(gameWord)
    setCurrentPlayer(1)
    setPlayersSeen(new Set())
    setGameState('playing')
  }

  const handleNextPlayer = () => {
    const newSeen = new Set(playersSeen)
    newSeen.add(currentPlayer)
    setPlayersSeen(newSeen)

    if (newSeen.size === numPlayers) {
      // All players have seen their word/imposter status
      setGameState('final')
    } else {
      // Move to next player
      setCurrentPlayer(currentPlayer + 1)
    }
  }

  const handleReset = () => {
    setGameState('setup')
    setNumPlayers(null)
    setImposterPlayer(null)
    setCurrentPlayer(1)
    setWord('')
    setPlayersSeen(new Set())
  }

  return (
    <div className="app">
      {gameState === 'setup' && (
        <SetupScreen onStartGame={handleStartGame} />
      )}
      {gameState === 'playing' && (
        <PlayerView
          key={currentPlayer}
          playerNumber={currentPlayer}
          isImposter={currentPlayer === imposterPlayer}
          word={word}
          onNextPlayer={handleNextPlayer}
        />
      )}
      {gameState === 'final' && (
        <FinalScreen
          firstPlayer={Math.floor(Math.random() * numPlayers) + 1}
          onReset={handleReset}
        />
      )}
    </div>
  )
}

export default App
