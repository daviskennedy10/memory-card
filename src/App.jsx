import CardGrid from './components/CardGrid'
import Header from './components/Header'
import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [cards, setCards] = useState([])
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [clickedCardIds, setClickedCardIds] = useState([])

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
    .then(response => response.json())
    .then((data) => {
      setCards(data.results)
    })
  }, [])
  const shuffleCards = (array) => {
    const shuffled = [...array]
    for (let i= shuffled.length -1; i>0; i--){
      const j = Math.floor(Math.random() * (i+1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }
  const handleCardClick = (id) => {
    if(clickedCardIds.includes(id)){
      setScore(0)
      setClickedCardIds([])
    }
    else{
      const newScore = score + 1
      setScore(newScore)
      setClickedCardIds([...clickedCardIds, id])
      if(newScore > bestScore){
        setBestScore(newScore)
      }
    }
    setCards(shuffleCards(cards))
  }
  return (
    <>
      <main>
        <h1>Rick and Morty Memory Game</h1>
        <Header score={score} bestScore={bestScore} />
        <CardGrid cards={cards} handleCardClick={handleCardClick} />
      </main>
    </>
  )
}

export default App

