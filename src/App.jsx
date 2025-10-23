import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import PokemonDetail from './pages/PokemonDetail'
import { GlobalStyle } from './styles/GlobalStyle'
import ThemeToggle from './components/ThemeToggle'

export default function App(){
  return (
    <BrowserRouter>
      <GlobalStyle />
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
