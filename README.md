# Sevimli O'yinlarim (GameCard)

Vite + React yordamida yaratilgan interaktiv sevimli o'yinlar kartochkalari loyihasi.

## Xususiyatlar

- `src/App.jsx` — 7 ta o'yin (`name`, `players`, `emoji`, `genre`) saqlovchi `games` massivi va `games.map(...)` orqali `key={game.name}` bilan `GameCard` chizilishi.
- `src/components/GameCard.jsx` — `name`, `players`, `emoji`, `genre` propslari, `likes` va `sevimli` `useState` holatlari hamda `useEffect` hooklari.
- Barcha stillar `className` orqali berilgan (`src/components/GameCard.css`, `src/App.css`).

## Ishga tushirish

```bash
npm install
npm run dev
```
