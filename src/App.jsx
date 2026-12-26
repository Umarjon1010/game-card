import GameCard from './components/GameCard'
import './App.css'

const games = [
  {
    name: 'Minecraft',
    players: "170M+ o'yinchi",
    emoji: '🧱',
    genre: 'Sandbox',
  },
  {
    name: 'Counter-Strike 2',
    players: '1.5M+ kunlik',
    emoji: '🎯',
    genre: 'Tactical FPS',
  },
  {
    name: 'Elden Ring',
    players: "28M+ o'yinchi",
    emoji: '🐉',
    genre: 'Action RPG',
  },
  {
    name: 'GTA V',
    players: "205M+ o'yinchi",
    emoji: '🚗',
    genre: 'Open World',
  },
  {
    name: 'Dota 2',
    players: '800K+ kunlik',
    emoji: '⚔️',
    genre: 'MOBA',
  },
  {
    name: 'Roblox',
    players: '85M+ kunlik',
    emoji: '🕹️',
    genre: 'Platform',
  },
  {
    name: 'EA FC 25',
    players: "15M+ o'yinchi",
    emoji: '⚽',
    genre: 'Sports',
  },
]

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <span className="app-badge">🎮 {games.length} ta Sevimli O&apos;yin</span>
        <h1 className="app-title">Sevimli o&apos;yinlarim</h1>
        <p className="app-subtitle">
          O&apos;yinlar, ularning janrlari va faol o&apos;yinchilar soni
        </p>
      </header>

      <section className="games-grid" aria-label="Sevimli o'yinlar ro'yxati">
        {games.map((game) => (
          <GameCard
            key={game.name}
            name={game.name}
            players={game.players}
            emoji={game.emoji}
            genre={game.genre}
          />
        ))}
      </section>
    </main>
  )
}

export default App
