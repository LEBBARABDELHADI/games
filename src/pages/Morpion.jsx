import { Link, useParams } from 'react-router-dom'
import TicTacToe from '../morpion/App'

// Tic Tac Toe (repris du dépôt TIC-TAC-TOE-GAME), intégré dans le hub de jeux.
export default function Morpion() {
  const { espace } = useParams()
  return (
    <div style={{ background: '#0f0f1a', color: '#fff', minHeight: '100dvh', position: 'relative' }}>
      <Link to={`/jeux/${espace}`} style={{ position: 'absolute', top: 'max(14px, env(safe-area-inset-top))', left: 16, zIndex: 5, color: '#cbd5e1', fontSize: 14, textDecoration: 'none' }}>← Jeux</Link>
      <TicTacToe />
    </div>
  )
}
