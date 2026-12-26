import { useEffect, useState } from 'react'
import './GameCard.css'

/**
 * Interactive game card displaying emoji, title, genre, players count, like counter, and favorite toggle.
 */
function GameCard({ name, players, emoji, genre }) {
  const [likes, setLikes] = useState(0)
  const [sevimli, setSevimli] = useState(false)

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  return (
    <article className={sevimli ? 'game-card game-card--favorite' : 'game-card'}>
      <div className="game-card__icon-wrap" aria-hidden="true">
        <span className="game-card__emoji">{emoji}</span>
      </div>

      <span className="game-card__genre">{genre}</span>

      <h2 className="game-card__title">{name}</h2>

      <div className="game-card__players">
        <span className="game-card__players-icon" aria-hidden="true">
          👥
        </span>
        <span className="game-card__players-text">{players}</span>
      </div>

      <div className="game-card__actions">
        <button
          type="button"
          className="game-card__btn game-card__btn--like"
          onClick={() => setLikes((prev) => prev + 1)}
        >
          👍 {likes}
        </button>
        <button
          type="button"
          className={
            sevimli
              ? 'game-card__btn game-card__btn--fav game-card__btn--fav-active'
              : 'game-card__btn game-card__btn--fav'
          }
          aria-pressed={sevimli}
          onClick={() => setSevimli((prev) => !prev)}
        >
          ⭐ Sevimli
        </button>
      </div>
    </article>
  )
}

export default GameCard
