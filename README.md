# ⚡ Pokédex 

O objetivo é construir uma aplicação em **React.js** consumindo a **PokeAPI**, exibindo uma listagem de Pokémons e detalhes individuais, com suporte a **tema claro e escuro**, usando botões de tipos e um visual colorido.

## 🧩 Descrição da Aplicação

- Lista inicial de 10 Pokémons e botão "Carregar mais" (carrega +10).
- Página de detalhes com imagem, tipos, movimentos e habilidades (com descrição).
- Alternância entre tema claro e escuro com Context API e styled-components.
- Filtro por tipo através de botões (Fire, Water, Grass, etc.).

## ⚙️ Como rodar

Pré-requisitos: Node.js (v18+), npm

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse: http://localhost:5173

## Ferramentas e justificativas

- **Vite + React**: inicialização rápida e ótimo DX.
- **styled-components**: tema dinâmico e estilos encapsulados.
- **Context API**: controle global do tema sem libs pesadas.
- **react-router-dom**: navegação SPA.
- **Axios**: requisições HTTP simples.
- **PokeAPI**: fonte pública de dados.

## Estrutura
(veja /src com componentes, páginas e contexto)

## Autor
Matheus Lopes
