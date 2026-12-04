# SEO e indexação

## Implementação
- Sete páginas estáticas com HTML pré-renderizado, título, descrição e canonical únicos.
- Open Graph e Twitter Card específicos por rota.
- ProfilePage, Person, WebSite e CreativeWork/BreadcrumbList em JSON-LD conforme o conteúdo visível.
- Sitemap XML e robots.txt públicos; llms.txt como documentação complementar, não como sinal de ranking.
- Competências de engenharia com IA e provas de trabalho em páginas rastreáveis.

## Ativação em mecanismos de busca
1. Acessar https://search.google.com/search-console/ com a conta proprietária.
2. Adicionar propriedade de prefixo URL: https://haimonvieira.vercel.app/.
3. Usar o método de verificação fornecido pelo Google; se HTML, colocar o arquivo exato em public/; se meta tag, configurar metadata.verification.google no layout.
4. Depois de confirmar propriedade, enviar sitemap.xml em Sitemaps e usar Inspeção de URL nas páginas principais.
5. Acompanhar cobertura e performance. Solicitar rastreamento não garante indexação nem posição.
6. Opcionalmente cadastrar a mesma URL no Bing Webmaster Tools.

Não inventar tokens de verificação. Não usar Indexing API para portfólio. Não publicar chaves. Não inserir analytics ou rastreadores sem avaliar privacidade. O domínio personalizado tem aviso DNS na Vercel; usar a URL atual até regularização.

Fontes:
- https://developers.google.com/search/docs/monitor-debug/search-console-start
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
