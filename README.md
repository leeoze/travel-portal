# Voyager — Portal de Viagens

Portal de viagens desenvolvido com **Next.js 14**, **TypeScript** e **CSS Modules**, como projeto acadêmico.

## ✈️ Funcionalidades

- **Página inicial** (`/`) com hero cinematográfico, estatísticas e prévia de destinos
- **Listagem de destinos** (`/destinos`) com grid responsivo e 6 destinos curados
- **Página de destino** (`/destinos/[id]`) com rota dinâmica, detalhes completos e navegação entre destinos
- **Componente `CardDestino`** reutilizável com animações hover
- **Componente `Layout`** com header sticky, navegação ativa e footer em todas as páginas
- **CSS Modules** para escopo de estilos por componente
- Design editorial inspirado em revistas de viagem de luxo

## 🗂️ Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx              # Root layout (metadata global)
│   ├── globals.css             # Variáveis CSS e reset
│   ├── page.tsx                # Página inicial /
│   ├── page.module.css
│   └── destinos/
│       ├── page.tsx            # Listagem /destinos
│       ├── page.module.css
│       └── [id]/
│           ├── page.tsx        # Detalhe /destinos/:id (rota dinâmica)
│           └── page.module.css
├── components/
│   ├── Layout/
│   │   ├── Layout.tsx
│   │   └── Layout.module.css
│   └── CardDestino/
│       ├── CardDestino.tsx
│       └── CardDestino.module.css
├── data/
│   └── destinos.ts             # Array local com 6 destinos
└── types/
    └── destino.ts              # Interface TypeScript
```

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

## 🏗️ Tecnologias

- [Next.js 14](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [CSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules)
- [next/image](https://nextjs.org/docs/app/api-reference/components/image) — Otimização de imagens
- [next/link](https://nextjs.org/docs/app/api-reference/components/link) — Navegação SPA

## 📦 Destinos Incluídos

| Destino | País | Continente |
|---------|------|------------|
| Kyoto | Japão | Ásia |
| Santorini | Grécia | Europa |
| Patagônia | Argentina & Chile | América do Sul |
| Marrakech | Marrocos | África |
| Nova Zelândia | Nova Zelândia | Oceania |
| Costa Amalfitana | Itália | Europa |
