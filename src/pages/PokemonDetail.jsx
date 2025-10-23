import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api'

export default function PokemonDetail(){
  const { name } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load(){
      setLoading(true)
      try {
        const res = await api.get(`pokemon/${name}`)
        // fetch abilities descriptions
        const abilities = await Promise.all(res.data.abilities.map(async a => {
          const aRes = await api.get(a.ability.url.replace(api.defaults.baseURL,''))
          const effect = aRes.data.effect_entries.find(e => e.language.name === 'en')?.effect || ''
          return { name: a.ability.name, effect }
        }))
        setPokemon({...res.data, abilities})
      } catch (err){
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [name])

  if(loading) return <div className="container"><p>Carregando...</p></div>
  if(!pokemon) return <div className="container"><p>Pokemon não encontrado</p></div>

  return (
    <div className="container">
      <Link to="/" style={{display:'inline-block', marginBottom:12}}>← Voltar</Link>
      <div style={{display:'flex', gap:20, alignItems:'center', flexWrap:'wrap'}}>
        <img src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default} alt={pokemon.name} style={{width:180, height:180}} />
        <div>
          <h1 style={{textTransform:'capitalize'}}>{pokemon.name}</h1>
          <p><strong>Tipos:</strong> {pokemon.types.map(t => t.type.name).join(', ')}</p>
          <p><strong>Altura:</strong> {pokemon.height} • <strong>Peso:</strong> {pokemon.weight}</p>
          <h3>Movimentos (exemplo)</h3>
          <ul>
            {pokemon.moves.slice(0,10).map(m => <li key={m.move.name} style={{textTransform:'capitalize'}}>{m.move.name}</li>)}
          </ul>
        </div>
      </div>

      <section style={{marginTop:18}}>
        <h3>Habilidades</h3>
        <ul>
          {pokemon.abilities.map(a => (
            <li key={a.name}>
              <strong style={{textTransform:'capitalize'}}>{a.name}</strong>: {a.effect}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
