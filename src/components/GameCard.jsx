import './GameCard.css'

/**
 * Displays a favorite game card with an emoji, game title, and rating.
 */
function GameCard({ title, emoji, rating }) {
  return (
    <article className="game-card">
      <div className="game-card__icon-wrap" aria-hidden="true">
        <span className="game-card__emoji">{emoji}</span>
      </div>
      <h2 className="game-card__title">{title}</h2>
      <div className="game-card__rating">
        <span className="game-card__star" aria-hidden="true">
          ⭐
        </span>
        <span className="game-card__score">{rating}</span>
        <span className="game-card__max">/ 10</span>
      </div>
    </article>
  )
}

export default GameCard
