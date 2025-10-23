import React from 'react'
import styled from 'styled-components'
import { useTheme } from '../context/ThemeContext'

const Wrap = styled.div`
  position: fixed;
  top: 14px;
  right: 14px;
  z-index: 60;
`
const Btn = styled.button`
  padding:8px 10px;
  border-radius: 999px;
  background: ${({theme}) => theme.accent};
  color: #000;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(0,0,0,0.18);
`
export default function ThemeToggle(){
  const { themeName, toggle } = useTheme()
  return (
    <Wrap>
      <Btn onClick={toggle}>
        {themeName === 'light' ? '🌙 Dark' : '☀️ Light'}
      </Btn>
    </Wrap>
  )
}
