<div align="center">

# Forge UI

**Design system construído do zero — componentes acessíveis, dark mode real e documentação interativa.**

[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Storybook](https://img.shields.io/badge/Storybook-10-FF4785?style=flat-square&logo=storybook&logoColor=white)](https://storybook.js.org/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-primitives-161618?style=flat-square)](https://www.radix-ui.com/)

</div>

---

## Por que esse projeto existe

A maioria das bibliotecas de componentes cobre muitos casos mas entrega mal os fundamentos. Esse projeto nasceu da pergunta inversa: **o que é necessário para fazer bem feito um número menor de componentes?**

Cada componente aqui foi construído com três restrições inegociáveis:

- **Acessibilidade não é opcional.** Navegação por teclado, foco visível, ARIA correto e contraste adequado — não como checklist, mas como ponto de partida.
- **Dark mode de verdade.** A paleta inteira roda em CSS variables; trocar de tema é uma mudança de classe no `<html>`, sem duplicação de estilos.
- **TypeScript que documenta intenção.** Props tipadas com comentários JSDoc que aparecem no IntelliSense — o tipo é a documentação.

---

## Stack e decisões técnicas

| Camada | Ferramenta | Por quê |
|---|---|---|
| Framework | React 19 + TypeScript 6 | Strictest mode ligado (`erasableSyntaxOnly`, `noUnusedLocals`) |
| Build | Vite 8 + Rolldown | Build de produção em segundos |
| Estilização | Tailwind CSS v4 + CSS Variables | Tokens via `@theme {}` no CSS, sem `tailwind.config.js` |
| Primitivos | Radix UI | Comportamento e ARIA corretos, estilo 100% próprio |
| Ícones | Lucide React | Tree-shakeable, consistente |
| Docs | Storybook 10 | Controls interativos, auditoria de a11y embutida, toggle de dark mode |

**Por Radix UI e não Headless UI ou outro:** o Radix gerencia foco, escape, portals e ARIA de forma granular por primitivo. É mais trabalhoso de estilizar do que uma biblioteca pronta, mas o resultado é um comportamento previsível e auditável.

**Por CSS Variables e não `dark:` do Tailwind:** cada token semântico (cor, sombra) tem um único nome que muda de valor entre temas — `var(--primary)` é azul cobalto no claro e um cobalto mais brilhante no escuro. Sem duplicação, sem risco de inconsistência.

---

## Componentes

18 componentes organizados por categoria, cada um com variantes, estados e stories:

| Formulários | Conteúdo | Overlays | Feedback |
|---|---|---|---|
| Button | Badge | Dialog | Alert |
| Input | Avatar + AvatarGroup | Tooltip | Skeleton |
| Select | Card | Toast | — |
| Checkbox | Table | DropdownMenu | — |
| Radio | — | Tabs | — |
| Switch | — | — | — |
| Textarea | — | — | — |

**Destaques por componente:**
- `Button` — 4 variantes × 3 tamanhos, estado de loading com spinner, ícones esquerda/direita
- `Select` — grupos de opções, teclado completo (↑↓ Enter Escape), portal fora do DOM
- `Toast` — Provider + hook `useToast()`, 4 variantes, swipe para fechar
- `Table` — genérica com TypeScript (`Table<T>`), cell renderer customizável, empty state
- `Dialog` — trap de foco, dismiss por Escape e click no overlay, animações de entrada/saída

---

## Design Tokens

**Tipografia**

| Papel | Fonte |
|---|---|
| Títulos / Display | Cabinet Grotesk — 800/700 |
| Interface / Corpo | General Sans — 600/500/400 |
| Código / Dados / Métricas | IBM Plex Mono — tabular-nums |

Escala tipográfica com razão **1.25**. Títulos com `letter-spacing` levemente negativo para densidade editorial.

**Paleta**

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#F6F7F9` | `#0C0E12` | Fundo da página |
| `--surface` | `#FFFFFF` | `#15181E` | Cards, dropdowns |
| `--ink` | `#16181D` | `#ECEEF2` | Texto principal |
| `--muted` | `#5C636E` | `#8B93A0` | Labels, helper text |
| `--primary` | `#2743D6` | `#5B73FF` | Cobalto — cor de marca |
| `--accent` | `#FF5C39` | `#FF6B4A` | Coral — usado com parcimônia |
| `--positive` | `#0F9D58` | `#2FCB7E` | Sucesso |
| `--negative` | `#D93838` | `#F0594C` | Erro / destrutivo |

**Raios** — escala afiada/técnica: `4px · 6px · 10px · 14px`

**Sombras** — no claro, definem elevação. No escuro, elevação é comunicada por bordas e variações de surface (sem sombra preta).

---

## Rodando localmente

```bash
git clone https://github.com/lucassouzamalamim/design-system.git
cd design-system
npm install
```

```bash
# Storybook em modo dev
npm run storybook
# → http://localhost:6006

# Typecheck
npm run typecheck

# Build estático do Storybook
npm run build-storybook
# → storybook-static/
```

---

## Deploy

**Vercel / Netlify**

Configure o projeto com:
- Build command: `npm run build-storybook`
- Output directory: `storybook-static`

**Chromatic** (hospedagem oficial do Storybook + visual regression)

```bash
npx chromatic --project-token=<seu-token>
```

---

## Estrutura do projeto

```
src/
├── components/
│   └── Button/
│       ├── Button.tsx           # Implementação + tipos
│       ├── Button.stories.tsx   # Stories com controls interativos
│       └── index.ts             # Exports públicos
├── lib/
│   └── utils.ts                 # cn() — clsx + tailwind-merge
├── stories/
│   ├── Introduction.mdx         # Página de boas-vindas do Storybook
│   └── Tokens.stories.tsx       # Referência visual de tokens
└── index.css                    # CSS variables + Tailwind @theme
```

---

<div align="center">

Feito com atenção aos detalhes que importam.

</div>
