# Design do portfólio

## Propósito e audiência
Portfólio de desenvolvimento para recrutadores e tech leads, com foco em estágio e nível júnior. O visitante deve identificar o perfil, encontrar projetos reais e baixar o currículo sem percorrer toda a página.

## Direção visual
Editorial técnico com identidade aquática. Geist Sans para títulos e leitura, Geist Mono para metadados técnicos. A água é uma assinatura ativa por padrão, mas não é um requisito de navegação. Manter tema claro e escuro com os tokens OKLCH em app/globals.css. Não introduzir outra paleta sem motivo funcional.

## Composição
- Largura máxima: 1440px; margens de 20px no mobile e 40px no desktop.
- Escala fluida de títulos, peso 600 e espaçamento de letras negativo com moderação.
- Espaçamento de seções de 56px no mobile e 96px no desktop como padrão; reduzir se a leitura exigir.
- Priorizar projetos reais antes da biografia. Separar catálogo completo em rota própria.
- Projetos em composição editorial de texto e imagem, com evidências de implementação. Não inventar métricas, clientes ou depoimentos.
- Usar bordas, espaço e escala para hierarquia; evitar excesso de cards, gradientes decorativos, badges e sombras.
- Usar imagens reais, WebP, dimensões explícitas e carregamento tardio quando abaixo da dobra. Não publicar informações de clientes ou processos reais sem autorização.

## Componentes e comportamento
- Botão primário para estudo de caso ou ação principal; links secundários com borda.
- Navegação fixa visível, menu mobile operável por teclado, Escape e rótulos acessíveis. Links internos devem funcionar em todas as rotas.
- Tecnologias agrupadas com nomes sempre visíveis; sem carrosséis automáticos.
- Movimento reduzido respeitado; WebGL ativo por padrão, com interruptor visível no topo do hero. Persistir a opção local, pausar fora da área visível e respeitar movimento reduzido.
- Formulário com rótulos, erros individuais, foco no primeiro campo inválido, feedback de envio e canal alternativo de e-mail.
- Não adicionar scripts que escondam o conteúdo até a execução de animações.

## Critérios de aceite
- Build estático, TypeScript e ESLint sem erros.
- Rotas e links internos válidos; currículo disponível; português e inglês funcionais.
- Verificar 320, 390, 768 e 1440 CSS px, temas claro e escuro, teclado e movimento reduzido.
- Sem overflow, imagens quebradas ou erros JS; testes axe sem violações A/AA detectadas.
- Lighthouse medido em mobile e desktop; reportar resultados reais, sem prometer nota máxima.
- Revisar capturas reais e considerar evidências de recrutadores; testes automáticos não garantem WCAG completa ou qualidade estética.

## Marca pessoal
Monograma HV aprovado pelo titular: iniciais geométricas, símbolo de código e onda turquesa. Utilizar brand-hv.png no cabeçalho, sobre superfície clara para contraste nos dois temas; brand-icon.svg como favicon. Preservar a proporção do símbolo.

## Movimento e troca de tema
- Lenis para rolagem suave com mouse e navegação por âncoras; toque nativo no mobile. GSAP ScrollTrigger anima a entrada de seções e projetos com deslocamento curto, sem esconder texto.
- A gota da troca de tema utiliza keyframes CSS finitos (760 ms), com limpeza de estado, cancelamento em rolagem/resize e fallback sem animação. Nunca bloquear a rolagem para realizar a troca de tema.
- Respeitar mudanças em prefers-reduced-motion em tempo real. Destruir a instância Lenis, listeners e contexto GSAP ao desmontar a página.
- Testar trocas sucessivas, troca durante scroll, resize, teclado, persistência após reload, navegação entre rotas e movimento reduzido.

## Preferências de aparência
- Padrão: Dispositivo (prefers-color-scheme), resolvido antes da primeira pintura. Menu de aparência com Dispositivo, Claro e Escuro, seleção indicada por check e texto. O botão principal sol/lua alterna rapidamente e passa para uma escolha manual; o menu permite retomar o modo automático.
- Mudança de aparência do sistema enquanto o modo Dispositivo está selecionado usa a mesma gota quando a página está visível e há suporte. Sem animação com movimento reduzido ou página oculta. Preferências manuais não são sobrescritas pelo sistema.
- Água interativa: controle rotulado, estado ativo/pausado, instrução de interação e preferência local persistida. WebGL usa limite de 420 mil pixels internos e 30 FPS; inicia após a pintura, pausa durante a captura do tema, quando fora da tela e em aba oculta; usa degradê estático se indisponível.
