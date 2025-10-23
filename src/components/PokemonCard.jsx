import React from 'react'
import styled from 'styled-components'

const Card = styled.div`
  background: ${({theme}) => `linear-gradient(180deg, ${theme.card} 0%, rgba(255,255,255,0.02) 100%)`};
  border-radius: 14px;
  padding: 12px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
`
const Img = styled.img`
  width: 96px;
  height: 96px;
  object-fit: contain;
  image-rendering: pixelated;
`
export default function PokemonCard({ name, image }) {
  return (
    <Card>
      <Img src={image} alt={name} />
      <h4 style={{ textTransform: 'capitalize', margin: '8px 0 0' }}>{name}</h4>
    </Card>
  )
}
