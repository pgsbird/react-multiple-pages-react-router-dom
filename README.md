# 🧭 React Múltiplas Páginas com React Router DOM

Este projeto é um exemplo de SPA (Single Page Application) em React utilizando o `react-router-dom` para navegação entre múltiplas páginas, com estilização moderna usando TailwindCSS.

## Funcionalidades

- Navegação entre páginas sem recarregar o navegador
- Componentes separados para cada página: Home, Sobre e Contato
- Menu de navegação estilizado com TailwindCSS
- Layout responsivo e visual agradável

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [react-router-dom](https://reactrouter.com/)
- [TailwindCSS](https://tailwindcss.com/)

## Como executar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse o site em `http://localhost:5173` (ou a porta indicada no terminal).

## Estrutura do Projeto

```
├── public/
├── src/
│   ├── App.tsx         # Componente principal com as rotas e navegação
│   ├── Home.tsx        # Página inicial
│   ├── Sobre.tsx       # Página sobre
│   ├── Contato.tsx     # Página de contato
│   └── ...
├── package.json
├── tailwind.config.js  # Configuração do TailwindCSS
└── ...
```

## Conceitos Abordados

- **SPA (Single Page Application):** O React permite criar aplicações onde a navegação entre páginas é feita sem recarregar o navegador.
- **react-router-dom:** Biblioteca para criar rotas e navegação em aplicações React.
- **Componentes por rota:** Cada página é um componente React diferente, exibido conforme a URL.
- **Menu de navegação:** Utiliza o componente `Link` do `react-router-dom` para trocar de página sem reload.
- **TailwindCSS:** Framework utilitário para estilização rápida e responsiva.

## Exemplo de Código

```tsx
// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Sobre from './Sobre';
import Contato from './Contato';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center">
        <nav className="mt-8 mb-8 flex gap-6 bg-white/80 shadow-lg rounded-full px-8 py-3 backdrop-blur border border-blue-100">
          <Link to="/" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Home</Link>
          <Link to="/sobre" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Sobre</Link>
          <Link to="/contato" className="text-blue-700 font-semibold hover:text-blue-900 transition-colors">Contato</Link>
        </nav>
        <div className="w-full max-w-xl bg-white/90 rounded-xl shadow-md p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
```

## Personalização

Você pode alterar as cores, adicionar ícones ou criar novas páginas facilmente, aproveitando a estrutura modular do React e a flexibilidade do TailwindCSS.

---

Projeto criado para fins de estudo e demonstração de navegação em React com visual moderno.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
