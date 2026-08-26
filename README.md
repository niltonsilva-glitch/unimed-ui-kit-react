# Unimed UI Kit — React

Port inicial em React do **Unimed Design System** (fonte de verdade: repositório
`UnimedDesignSystem2026`, projeto UX Chapter, Azure DevOps —
`boilerplate/DesignSystem`), que hoje existe em produção como temas OutSystems
(SCSS/CSS). Este repositório traz os mesmos tokens (cores, tipografia,
espaçamento, radius, sombra) e uma primeira leva de componentes para uso em
projetos React.

## Status

Ponto de partida — cobre tokens completos e 5 componentes (`Button`, `Badge`,
`Alert`, `Card`, `Input`). O catálogo completo do design system tem ~30
componentes (ver `Core/Components` no repositório OutSystems); os demais podem
ser portados incrementalmente seguindo o mesmo padrão.

## Estrutura

\`\`\`
src/
  tokens/
    tokens.css       # CSS custom properties (cores, spacing, radius, sombra, fontes)
    tokens.js         # os mesmos tokens em JS, para uso programático
    typography.css    # classes .{tipo}-{peso} (ex: .heading-lg-semiBold)
    utilities.css      # classes utilitárias (.background-*, .text-*, .border-*, .radius*)
  components/
    Button/, Badge/, Alert/, Card/, Input/
  App.jsx              # página de demonstração de todos os componentes
\`\`\`

## Rodando localmente

\`\`\`bash
npm install
npm run dev
\`\`\`

## Fontes

As fontes reais (\`Unimed Sans 2020\`, \`Unimed Slab 2020\`) não estão incluídas
neste repositório — os arquivos de fonte (`@font-face` com `src: url(...)`)
precisam ser adicionados a partir dos assets oficiais da marca. Por padrão as
CSS vars fazem fallback para fontes do sistema.

## Referências

- Código-fonte (SCSS/OutSystems): `UnimedDesignSystem2026` no Azure DevOps
  (`boilerplate/DesignSystem/Core`)
- Design (Figma): Unimed PoA — OutSystems
