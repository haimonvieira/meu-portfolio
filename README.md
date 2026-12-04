# Portfólio Next.js

Implementação principal do portfólio. O projeto Next.js fica diretamente na raiz. A versão HTML legada foi arquivada em uma pasta de backup externa.

## Desenvolvimento
`npm install`
`npm run dev`

## Verificação
`npm run lint`
`npx tsc --noEmit`
`npm run build`

O build exporta HTML estático em `out/`. Para servir localmente: `python3 -m http.server 8000 --directory out`.
Na Vercel, configurar Root Directory como a raiz do repositório (.) e usar o preset Next.js com export estático.

Conteúdo bilíngue em lib/content.ts e lib/case-studies.ts. Direção visual em DESIGN.md e contexto em PRODUCT.md. Não publicar informações inventadas nem dados privados.
