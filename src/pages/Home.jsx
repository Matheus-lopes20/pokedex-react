import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import PokemonCard from '../components/PokemonCard'
import TypeButtons from '../components/TypeButtons'

export default function Home(){
  const [pokemons, setPokemons] = useState([])
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [types, setTypes] = useState([])
  const [activeType, setActiveType] = useState(null)

  useEffect(() => {
    fetchTypes()
    loadMore() // initial load
    // eslint-disable-next-line
  }, [])

  async function fetchTypes(){
    try {
      const res = await api.get('type')
      const names = res.data.results.map(r => r.name).slice(0, 18) // common types
      setTypes(names)
    } catch (err) {
      console.error(err)
    }
  }

  async function loadMore(){
    setLoading(true)
    try {
      const res = await api.get(`pokemon?limit=10&offset=${offset}`)
      const results = await Promise.all(res.data.results.map(async p => {
        const d = await api.get(p.url.replace(api.defaults.baseURL,''))
        return { name: p.name, image: d.data.sprites.front_default }
      }))
      setPokemons(prev => [...prev, ...results])
      setOffset(o => o + 10)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function filterByType(type){
    if(!type){
      // show all (reset)
      setPokemons([])
      setOffset(0)
      setActiveType(null)
      // reload first 10
      setTimeout(() => loadMore(), 50)
      return
    }
    setActiveType(type)
    setLoading(true)
    try {
      const res = await api.get(`type/${type}`)
      const pk = res.data.pokemon.slice(0, 20) // limit to first 20
      const results = await Promise.all(pk.map(async p => {
        const d = await api.get(`pokemon/${p.pokemon.name}`)
        return { name: p.pokemon.name, image: d.data.sprites.front_default }
      }))
      setPokemons(results)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
        <div>
          <h1 style={{margin:0}}>Pokédex</h1>
          <small>Colorful Poke-list — Matheus Lopes</small>
        </div>
        <div className="controls">
          <TypeButtons types={types} active={activeType} onSelect={filterByType} />
        </div>
      </header>

      <main>
        <div className="pokemon-grid" style={{marginTop:18}}>
          {pokemons.map(p => (
            <Link key={p.name} to={`/pokemon/${p.name}`}>
              <PokemonCard name={p.name} image={p.image} />
            </Link>
          ))}
        </div>

        <div style={{textAlign:'center', marginTop:20}}>
          {!activeType && (
            <button onClick={loadMore} disabled={loading}>
              {loading ? 'Carregando...' : 'Carregar mais'}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}
