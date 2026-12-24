import GameCard from './components/GameCard'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <span className="app-badge">🎮 Top 3 Tanlov</span>
        <h1 className="app-title">Sevimli o&apos;yinlarim</h1>
        <p className="app-subtitle">
          Eng yaxshi ko&apos;rgan o&apos;yinlarim va ularning reytinglari
        </p>
      </header>

      <section className="games-grid" aria-label="Sevimli o'yinlar ro'yxati">
        <GameCard title="Elden Ring" emoji="🐉" rating={9.8} />
        <GameCard title="Minecraft" emoji="🧱" rating={9.5} />
        <GameCard title="Counter-Strike 2" emoji="🎯" rating={9.1} />
      </section>
    </main>
  )
}

export default App
