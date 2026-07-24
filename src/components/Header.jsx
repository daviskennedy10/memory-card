export default function Header( { score, bestScore }){
    return(
        <header className="header">
            <div className="title-container">
                <h1>Rick & Morty Memory Game</h1>
                <p> Get points by clicking on an image, but dont click on any more than once!</p>
            </div>
            <div className="scoreboard">
                <p>Score: <strong>{score}</strong></p>
                <p>Best Score: <strong>{bestScore}</strong></p>
            </div>
        </header>
    )
}