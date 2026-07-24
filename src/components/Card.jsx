export default function Card({ character, handleCardClick }){
    return (
        <div className="card" onClick={() => handleCardClick(character.id)}>
            <img src={character.image} alt={character.name} />
            <h3>{character.name}</h3>
        </div>
    )
}