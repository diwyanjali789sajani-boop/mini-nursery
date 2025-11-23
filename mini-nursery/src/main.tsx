import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.css'
import type { Plant } from './types'

const samplePlants: Plant[] = [
  {
    id: 1,
    name: "Pilea peperomioides",
    scientific: "Pilea peperomioides",
    difficulty: "Easy",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description: "Coin-shaped leaves; easy to propagate; prefers bright, indirect light."
  },
  {
    id: 2,
    name: "String of Hearts",
    scientific: "Ceropegia woodii",
    difficulty: "Easy",
    light: "Medium",
    water: "Low",
    rarity: "Common",
    description: "Trailing plant with heart-shaped leaves; drought-tolerant."
  },
  {
    id: 3,
    name: "ZZ Plant",
    scientific: "Zamioculcas zamiifolia",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "Glossy leaves; very low maintenance; tolerates low light."
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={samplePlants} />
  </React.StrictMode>,
)