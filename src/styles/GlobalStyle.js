import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    font-family: 'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    transition: background 0.3s ease, color 0.3s ease;
  }
  a { color: inherit; text-decoration: none; }
  .container {
    width: min(1100px, 92%);
    margin: 40px auto;
  }
  .pokemon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 16px;
    margin-top: 20px;
  }
  .controls {
    display:flex;
    gap:12px;
    align-items:center;
    flex-wrap:wrap;
  }
  button {
    cursor: pointer;
    border: none;
    padding: 8px 12px;
    border-radius: 12px;
    background: rgba(255,255,255,0.08);
    color: inherit;
    transition: transform .12s ease, box-shadow .12s ease;
  }
  button:hover { transform: translateY(-3px); box-shadow: 0 6px 18px rgba(0,0,0,0.12); }
`