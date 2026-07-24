import Card from './Card'

export default function cardList({ cards, handleCardClick }){
    return (
        <div className="card-grid">
            {cards.map((character) => (
                <Card key={character.id} character={character} handleCardClick={handleCardClick} />
            ))}
        </div>
    )
}