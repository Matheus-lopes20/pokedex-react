import React, { createContext, useContext, useState } from 'react'
import { ThemeProvider } from 'styled-components'

const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)

const light = {
  name: 'light',
  background: 'linear-gradient(180deg, #f7f2e7 0%, #fff 100%)',
  card: '#ffffff',
  text: '#222',
  accent: '#ffcb05'
}

const dark = {
  name: 'dark',
  background: 'linear-gradient(180deg, #0f1724 0%, #061220 100%)',
  card: '#0b1220',
  text: '#e6eef8',
  accent: '#ffcc00'
}

export function ThemeContextProvider({ children }){
  const [themeName, setThemeName] = useState('light')
  const toggle = () => setThemeName(t => t === 'light' ? 'dark' : 'light')
  const theme = themeName === 'light' ? light : dark

  return (
    <ThemeContext.Provider value={{ themeName, toggle }}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}
