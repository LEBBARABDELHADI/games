import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Chaque jeu est un fichier à part, chargé seulement quand on l'ouvre.
const Jeux = lazy(() => import('./pages/Jeux'))
const SuperPlombier = lazy(() => import('./pages/SuperPlombier'))
const Tarzan = lazy(() => import('./pages/Tarzan'))
const MotsSecrets = lazy(() => import('./pages/MotsSecrets'))
const Course = lazy(() => import('./pages/Course'))
const Kart = lazy(() => import('./pages/Kart'))
const Morpion = lazy(() => import('./pages/Morpion'))

function Chargement() {
  return (
    <div role="status" aria-label="Chargement" style={{ minHeight: '60dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(240,168,57,.25)', borderTopColor: '#f0a839', animation: 'tourner .8s linear infinite' }} />
      <style>{'@keyframes tourner { to { transform: rotate(360deg) } }'}</style>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<Chargement />}>
      <Routes>
        <Route path="/" element={<Navigate to="/jeux/perso" replace />} />
        <Route path="/jeux" element={<Navigate to="/jeux/perso" replace />} />
        <Route path="/jeux/:espace" element={<Jeux />} />
        <Route path="/jeux/:espace/plombier" element={<SuperPlombier />} />
        <Route path="/jeux/:espace/mots" element={<MotsSecrets />} />
        <Route path="/jeux/:espace/course" element={<Course />} />
        <Route path="/jeux/:espace/kart" element={<Kart />} />
        <Route path="/jeux/:espace/morpion" element={<Morpion />} />
        <Route path="/tarzan" element={<Navigate to="/tarzan/perso" replace />} />
        <Route path="/tarzan/:espace" element={<Tarzan />} />
        <Route path="*" element={<Navigate to="/jeux/perso" replace />} />
      </Routes>
    </Suspense>
  )
}
