import { useState } from 'react'
import { UIKitDemo } from './pages/UIKitDemo.jsx'
import { CooperadoHome } from './pages/CooperadoHome/index.jsx'
import './App.css'

export default function App() {
  const [page, setPage] = useState('home')
  return (
    <div>
      <nav className="app-switcher">
        <button className={page === 'kit' ? 'active' : ''} onClick={() => setPage('kit')}>UI Kit</button>
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Home Cooperado (Figma)</button>
      </nav>
      {page === 'kit' ? <UIKitDemo /> : <CooperadoHome />}
    </div>
  )
}
