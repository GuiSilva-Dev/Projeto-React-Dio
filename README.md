# Projeto React - DIO

Uma aplicação React moderna com TypeScript, Vite e componentes reutilizáveis.

## 📋 Sobre o Projeto

Este projeto é uma aplicação React desenvolvida com:
- **React** - Biblioteca para UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápido
- **ESLint** - Linting e qualidade de código

## 🏗️ Estrutura do Projeto

```
src/
├── Components/
│   ├── Buttons/
│   │   ├── Button.tsx       # Componente de botão reutilizável
│   │   └── Button.css       # Estilos do botão
│   ├── Cards/
│   │   ├── Card.tsx         # Componente de card reutilizável
│   │   └── Card.css         # Estilos do card
├── App.tsx                  # Componente principais
├── App.css                  # Estilos globais
├── main.tsx                 # Ponto de entrada
└── index.css                # Estilos raiz
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js (v16 ou superior)
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev
```

O servidor estará disponível em `http://localhost:5173`

### Build para Produção

```bash
# Criar build otimizado
npm run build
```

### Validação de Código

```bash
# Executar ESLint
npm run lint
```

## 📦 Componentes Disponíveis

### Button
Componente de botão reutilizável com estilos customizados.

```tsx
import Button from './Components/Buttons/Button'

<Button>Clique aqui</Button>
```

### Card
Componente de card para exibição de conteúdo com estilos responsivos.

```tsx
import Card from './Components/Cards/Card'

<Card>Conteúdo do card</Card>
```

## 🛠️ Expandindo a Configuração do ESLint

Se você está desenvolvendo uma aplicação de produção, recomendamos atualizar a configuração para habilitar regras de lint com suporte a tipos:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Outras configurações...

      // Remova tseslint.configs.recommended e substitua por isto
      tseslint.configs.recommendedTypeChecked,
      // Alternativamente, use isto para regras mais rigorosas
      tseslint.configs.strictTypeChecked,
      // Opcionalmente, adicione isto para regras de estilo
      tseslint.configs.stylisticTypeChecked,

      // Outras configurações...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // outras opções...
    },
  },
])
```

Você também pode instalar [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) e [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) para regras de lint específicas do React:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Outras configurações...
      // Habilitar regras de lint para React
      reactX.configs['recommended-typescript'],
      // Habilitar regras de lint para React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // outras opções...
    },
  },
])
```

## 📝 Licença

Este projeto foi desenvolvido como parte do programa DIO.
