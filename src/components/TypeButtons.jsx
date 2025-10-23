import React from 'react'
import styled from 'styled-components'

const Wrap = styled.div`
  display:flex;
  gap:8px;
  flex-wrap:wrap;
`

const TypeBtn = styled.button`
  padding:6px 10px;
  border-radius: 999px;
  background: ${({active, theme}) => active ? theme.accent : 'rgba(255,255,255,0.06)'};
  color: ${({active}) => active ? '#000' : 'inherit'};
  text-transform: capitalize;
  font-weight: 600;
`

export default function TypeButtons({ types, active, onSelect }){
  return (
    <Wrap>
      <TypeBtn active={active === null} onClick={() => onSelect(null)}>All</TypeBtn>
      {types.map(t => (
        <TypeBtn key={t} active={active === t} onClick={() => onSelect(t)}>
          {t}
        </TypeBtn>
      ))}
    </Wrap>
  )
}
