export type T = { pt: string; en: string };
const t = (pt: string, en: string): T => ({ pt, en });

export const SITE = "https://haimonvieira.vercel.app";
export const EMAIL = "haimoncuglercontato@gmail.com";
export const WHATSAPP = "https://wa.me/5513982227454";
export const CV = "/assets/curriculo-haimon-cugler-vieira.pdf";
export const GITHUB_USER = "haimonvieira";
export const FORM_ENDPOINT = "https://formsubmit.co/ajax/ee20312c2db8aee8ded00c578fab188e";

export const SOCIAL = {
  github: "https://github.com/haimonvieira",
  linkedin: "https://www.linkedin.com/in/haimonvieira",
  instagram: "https://www.instagram.com/haimonvieira",
};

export const NAV = [
  { href: "#projetos", label: t("Projetos", "Work") },
  { href: "#sobre", label: t("Sobre", "About") },
  { href: "#stack", label: t("Stack", "Stack") },
  { href: "/laboratorio/", label: t("Laboratório", "Lab") },
  { href: "#trajetoria", label: t("Trajetória", "Path") },
];

export const HERO = {
  where: t("Registro, São Paulo", "Registro, São Paulo, Brazil"),
  study: t("Estudante de DSM na Fatec Registro", "Multiplatform Software Development student, Fatec Registro"),
  line1: t("Desenvolvedor", "Full Stack"),
  line2: t("Full Stack", "Developer"),
  lead: t(
    "Desenvolvo aplicações web, mantenho o MonitorCNJ em produção e atuo como PM e desenvolvedor no projeto Conloq.",
    "I build web applications, maintain MonitorCNJ in production and work as a product manager and developer on Conloq.",
  ),
  leadStrong: t("Disponível para estágio ou vaga júnior.", "Open to internships and junior roles."),
};

export const PROOF = [
  { value: "2025", label: t("ano de lançamento do MonitorCNJ", "MonitorCNJ launch year") },
  { value: "4", label: t("pessoas no time do Mash, onde sou PM", "people on the Mash team, where I'm PM") },
  { value: "IA", label: t("Agent Skills e MCPs documentados", "Documented Agent Skills and MCPs") },
  { value: "17", label: t("projetos neste portfólio", "projects in this portfolio") },
];

export const ABOUT = {
  title: t("Sobre meu trabalho", "About my work"),
  text: t(
    "Desenvolvo aplicações full stack com Node.js, PHP, Java, React e Tailwind CSS. Também trabalho com agentes de IA, MCP, Agent Skills e automação para construir, revisar e testar software.",
    "I build full-stack applications with Node.js, PHP, Java, React and Tailwind CSS. I also work with AI agents, MCP, Agent Skills and automation to build, review and test software.",
  ),
  textStrong: t("Curso Desenvolvimento de Software Multiplataforma na Fatec Registro e desenvolvo aplicações de ponta a ponta.", "I study Multiplatform Software Development at Fatec Registro and build applications end to end."),
  facts: [
    { icon: "graduation", k: t("Formação", "Degree"), v: t("Desenvolvimento de Software Multiplataforma · Fatec Registro (ago/2025 a ago/2028, previsão)", "Multiplatform Software Development · Fatec Registro (Aug 2025 to Aug 2028, expected)") },
    { icon: "certificate", k: t("Programa", "Program"), v: t("ONE · Oracle + Alura (2024)", "ONE · Oracle + Alura (2024)") },
    { icon: "translate", k: t("Idiomas", "Languages"), v: t("PT nativo · EN intermediário · ES básico", "PT native · EN intermediate · ES basic") },
  ],
};

export type Link = { label: string; href: string };
export type Case = {
  name: string;
  meta: T;
  year: string;
  rows: { k: T; v: T }[];
  tags: string[];
  links: { label: T; href: string }[];
  image?: string;
  stats?: { value: number; label: T }[];
  strip?: { icon: "bell" | "card" | "shield"; label: T }[];
};

export const CASES: Case[] = [
  {
    name: "MonitorCNJ",
    meta: t("Solo · produção", "Solo · production"),
    year: "2025 →",
    rows: [
      { k: t("Problema", "Problem"), v: t("Advogados autônomos acompanham processos no CNJ e no PJe à mão, um por um.", "Solo lawyers follow cases on CNJ and PJe by hand, one by one.") },
      { k: t("Solução", "Solution"), v: t("Plataforma que lê as publicações e avisa por e-mail e WhatsApp, com assinatura por PIX ou cartão.", "A platform that reads the publications and sends alerts by e-mail and WhatsApp, with subscription by PIX or card.") },
    ],
    tags: ["PHP 8", "Tailwind v4", "Asaas", "AbacatePay", "PJe/CNJ", "PHPUnit"],
    links: [{ label: t("Abrir site", "Visit site"), href: "https://monitorcnj.com/" }],
    image: "/assets/projects/monitorcnj.webp",
    strip: [
      { icon: "bell", label: t("Alertas por e-mail e WhatsApp", "E-mail and WhatsApp alerts") },
      { icon: "card", label: t("Pagamento PIX e cartão", "PIX and card payments") },
      { icon: "shield", label: t("CSRF, sessão e headers", "CSRF, session and headers") },
    ],
  },
  {
    name: "Mash · Conloq",
    meta: t("Equipe de 4 · PM + dev", "Team of 4 · PM + dev"),
    year: "2026 →",
    rows: [
      { k: t("Contexto", "Context"), v: t("Projeto Integrador da Fatec. Eu cuido do produto e escrevo código.", "Fatec's capstone project. I run the product and write code.") },
      { k: t("Construção", "Build"), v: t("Back-end em Express 5 com Sequelize e MySQL, login com JWT e Argon2id, prova de conceito com OpenCV.js e avisos de sprint via GitHub Actions.", "Express 5 back-end with Sequelize and MySQL, JWT + Argon2id login, an OpenCV.js proof of concept and sprint alerts via GitHub Actions.") },
    ],
    tags: ["Express 5", "MySQL", "JWT", "EJS", "Tailwind", "OpenCV.js"],
    links: [
      { label: t("Abrir app", "Open app"), href: "https://frontend-a6u4.onrender.com" },
      { label: t("Landing", "Landing"), href: "https://conloq.github.io/landing-page-conloq/" },
    ],
    image: "/assets/projects/mash.webp",
  },
  {
    name: "Agent Toolbox",
    meta: t("Código aberto · IA", "Open source · AI"),
    year: "2026",
    rows: [
      { k: t("O quê", "What"), v: t("Meu setup de agente de IA documentado: cada skill e servidor MCP com origem, licença e instalação reproduzível.", "My AI agent setup, documented: every skill and MCP server with source, license and a reproducible install.") },
    ],
    tags: ["Node.js", "Python", "OpenCode", "MCP", "Agent Skills", "Shell", "Plugins", "Hooks"],
    links: [{ label: t("Ver no GitHub", "See on GitHub"), href: "https://github.com/haimonvieira/agent-toolbox" }],
    stats: [],
  },
];

export const FILTERS = [
  { id: "all", label: t("Todos", "All") },
  { id: "andamento", label: t("Em andamento", "In progress") },
  { id: "backend", label: t("Back-end", "Back-end") },
  { id: "frontend", label: t("Front-end", "Front-end") },
  { id: "ia", label: t("IA", "AI") },
  { id: "estudos", label: t("Estudos", "Studies") },
] as const;

type P = { name: string; cats: string[]; kind: T; desc: T; tags: string[]; links: Link[] };
const p = (name: string, cats: string, kind: T, desc: T, tags: string[], links: [string, string][]): P => ({
  name, cats: cats.split(" "), kind, desc, tags, links: links.map(([label, href]) => ({ label, href })),
});

export const PROJECTS: P[] = [
  p("Mash · Conloq", "andamento backend frontend", t("Full stack · Fatec", "Full stack · Fatec"), t("Monitora a mosturação e o teste de iodo na cerveja artesanal. Sou PM e dev num time de 4.", "Tracks mashing and the iodine test in craft beer. I'm PM and dev on a team of 4."), ["Express 5", "MySQL", "JWT", "Tailwind", "OpenCV.js"], [["App", "https://frontend-a6u4.onrender.com"], ["Landing", "https://conloq.github.io/landing-page-conloq/"], ["GitHub", "https://github.com/conloq"]]),
  p("MonitorCNJ", "andamento backend frontend", t("Full stack · produção", "Full stack · production"), t("Acompanhamento processual para advogados autônomos, com alertas e pagamentos integrados.", "Case tracking for solo lawyers, with alerts and built-in payments."), ["PHP 8", "Tailwind v4", "Asaas", "PJe/CNJ"], [["Site", "https://monitorcnj.com/"]]),
  p("Agent Toolbox", "ia", t("IA · pessoal", "AI · personal"), t("Setup de agentes de IA documentado, com origem, licença e instruções de instalação.", "Documented AI agent setup with source, license and installation instructions."), ["Python", "MCP", "Agent Skills", "Shell"], [["GitHub", "https://github.com/haimonvieira/agent-toolbox"]]),
  p("DSM · Fatec", "andamento estudos", t("Estudos · Fatec", "Studies · Fatec"), t("Materiais, exercícios e projetos do curso, do DSM1 ao DSM3, com o catálogo DSM Atlas.", "Course materials, exercises and projects from term 1 to 3, with the DSM Atlas catalog."), ["Node.js", "MongoDB", "Python", "Next.js"], [["Site", "https://haimonvieira.github.io/desenvolvimento-de-software-multiplataforma/"], ["GitHub", "https://github.com/haimonvieira/desenvolvimento-de-software-multiplataforma"]]),
  p("Fórum Hub", "backend", t("Back-end · ONE", "Back-end · ONE"), t("API REST de fórum com tópicos, cursos e usuários, login por token e documentação Swagger.", "Forum REST API with topics, courses and users, token login and Swagger docs."), ["Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Flyway"], [["GitHub", "https://github.com/haimonvieira/challenge-forum-hub"], ["Demo", "https://vimeo.com/981529617"]]),
  p("LiterAlura", "backend", t("Back-end · ONE", "Back-end · ONE"), t("Busca livros na API Gutendex e guarda no banco para consultas pelo terminal.", "Fetches books from the Gutendex API and stores them for terminal queries."), ["Spring Boot", "JPA", "PostgreSQL", "Jackson"], [["GitHub", "https://github.com/haimonvieira/challenge-literalura"]]),
  p("Conversor de Moeda", "backend", t("Back-end · ONE", "Back-end · ONE"), t("Conversor de moedas em Java com a ExchangeRate-API.", "Java currency converter using ExchangeRate-API."), ["Java", "Gson", "API REST"], [["GitHub", "https://github.com/haimonvieira/conversor-de-moeda"]]),
  p("Voll.med API", "backend", t("Back-end · Alura", "Back-end · Alura"), t("API de clínica médica com login JWT, migrations, documentação e testes automatizados.", "Medical clinic API with JWT login, migrations, docs and automated tests."), ["Spring Boot", "Spring Security", "Flyway", "JUnit"], [["GitHub", "https://github.com/haimonvieira/vollmed-api"]]),
  p("Java Desafio Web", "backend", t("Back-end · Alura", "Back-end · Alura"), t("API em Spring com controller, service, DTO e repository, ligada a um front-end.", "Spring API with controller, service, DTO and repository, wired to a front-end."), ["Spring Web", "Spring Data JPA", "PostgreSQL"], [["GitHub", "https://github.com/haimonvieira/java-desafio-web"]]),
  p("Screenmatch", "backend", t("Back-end · Alura", "Back-end · Alura"), t("Aplicação de terminal com Spring Boot que consome uma API de séries.", "Spring Boot command-line app that consumes a TV series API."), ["Java", "Spring Boot", "Jackson"], [["GitHub", "https://github.com/haimonvieira/screenmatch-spring-sem-web"]]),
  p("Bitwarden Import", "backend", t("Back-end · pessoal", "Back-end · personal"), t("Converte a exportação do Bitwarden para o formato do Bitwarden Authenticator.", "Converts a Bitwarden export to the Bitwarden Authenticator format."), ["Java", "Spring Boot", "Jackson"], [["GitHub", "https://github.com/haimonvieira/bitwarden-import"]]),
  p("Java com Machine Learning", "estudos ia", t("Estudos · SENAI 40h", "Studies · SENAI 40h"), t("Árvore de decisão, KNN, Naive Bayes, Q-Learning, regressão e PCA em Java.", "Decision tree, KNN, Naive Bayes, Q-Learning, regression and PCA in Java."), ["Java", "commons-math3", "JFreeChart", "OpenCSV"], [["GitHub", "https://github.com/haimonvieira/machine-learning-senai"]]),
  p("AluraBooks", "frontend", t("Front-end · Alura", "Front-end · Alura"), t("Loja de livros responsiva do curso de front-end da Alura.", "Responsive bookstore from Alura's front-end course."), ["HTML5", "CSS3", "Responsivo"], [["Site", "https://haimonvieira.github.io/alurabooks/"], ["GitHub", "https://github.com/haimonvieira/alurabooks"]]),
  p("Como fazer seu site", "frontend", t("Front-end", "Front-end"), t("Página que ensina a montar um site só com HTML e CSS.", "A page that teaches how to build a site with HTML and CSS only."), ["HTML5", "CSS3", "Vercel"], [["Site", "https://como-fazer-seu-site.vercel.app"], ["GitHub", "https://github.com/haimonvieira/como-fazer-seu-site"]]),
  p("AliExpress", "frontend", t("Front-end · layout", "Front-end · layout"), t("Estudo de layout de e-commerce inspirado no AliExpress.", "E-commerce layout study inspired by AliExpress."), ["HTML5", "CSS3", "Vercel"], [["Site", "https://aliexpress-taupe.vercel.app"], ["GitHub", "https://github.com/haimonvieira/aliexpress"]]),
  p("Decodificador de Texto", "frontend", t("Front-end · ONE", "Front-end · ONE"), t("Codifica e decodifica textos no navegador.", "Encodes and decodes text in the browser."), ["HTML5", "CSS3", "JavaScript"], [["Site", "https://decodificador-de-texto-three-zeta.vercel.app"], ["GitHub", "https://github.com/haimonvieira/decodificador-de-texto"]]),
  p("Número Secreto", "frontend", t("Front-end · Alura", "Front-end · Alura"), t("Jogo de adivinhar um número, praticando lógica e DOM com JavaScript.", "Guess-the-number game practicing logic and DOM with JavaScript."), ["HTML5", "CSS3", "JavaScript"], [["Site", "https://jogo-do-numero-secreto-pi-eight.vercel.app"], ["GitHub", "https://github.com/haimonvieira/jogo-numero-secreto"]]),
];

export type StackGroup = { label: T; items: [string | null, string][]; proof: string };
export const STACK_GROUPS: StackGroup[] = [
  { label:t("Front-end","Front end"), items:[["html5","HTML5"],["css","CSS"],["javascript","JavaScript"],["typescript","TypeScript"],[null,"React"],["nextdotjs","Next.js"],["tailwindcss","Tailwind CSS"],["ejs","EJS"],[null,"GSAP"],[null,"Lenis"],[null,"WebGL"]], proof:"Portfólio · MonitorCNJ · Conloq" },
  { label:t("Back-end e APIs","Back end & APIs"), items:[["nodedotjs","Node.js"],["express","Express"],["php","PHP"],["openjdk","Java"],["springboot","Spring Boot"],["python","Python"],[null,"REST APIs"],["swagger","Swagger / OpenAPI"]], proof:"MonitorCNJ · Conloq · Fórum Hub" },
  { label:t("Banco de dados","Databases"), items:[["mysql","MySQL"],["postgresql","PostgreSQL"],["mongodb","MongoDB"],[null,"SQL"],["sequelize","Sequelize"],["mongoose","Mongoose"],["hibernate","JPA / Hibernate"],["flyway","Flyway"]], proof:"Conloq · Voll.med API · LiterAlura" },
  { label:t("Segurança e testes","Security & testing"), items:[["springsecurity","Spring Security"],["jsonwebtokens","JWT"],[null,"Argon2id"],[null,"bcrypt"],[null,"CSRF"],[null,"PHPUnit"],["junit5","JUnit"],[null,"Playwright"]], proof:"MonitorCNJ · Conloq · Voll.med API" },
  { label:t("DevOps e colaboração","DevOps & collaboration"), items:[["git","Git"],["github","GitHub"],["githubactions","GitHub Actions / CI/CD"],["gnubash","Shell"],["vercel","Vercel"],[null,"Render"],["postman","Postman"],["figma","Figma"]], proof:"Conloq · Agent Toolbox · Portfólio" },
  { label:t("Engenharia com IA","AI engineering"), items:[[null,"OpenCode"],["claude","Claude Code"],[null,"Codex"],["modelcontextprotocol","MCP"],[null,"Agent Skills"],[null,"Hooks e plugins"],[null,"Graphify"],[null,"RTK"],[null,"Context engineering"],[null,"Evals"]], proof:"Agent Toolbox · Skills próprias" },
];
export const AI_PRACTICES = [
  {title:t("Agentes e automação","Agents & automation"),text:t("Uso OpenCode, Claude Code e Codex como ferramentas de engenharia: implementação, revisão, depuração e documentação com verificação humana.","I use OpenCode, Claude Code and Codex for implementation, review, debugging and documentation with human verification.")},
  {title:t("MCP, skills e extensões","MCP, skills & extensions"),text:t("Organizo agentes com MCP, Agent Skills, plugins e hooks. Crio skills com referências, procedimentos e avaliações de ativação, incluindo estudos de programação e revisão de privacidade no código.","I organize agents with MCP, Agent Skills, plugins and hooks. I build skills with references, procedures and activation evaluations, including programming studies and code privacy review.")},
  {title:t("Contexto e memória","Context & memory"),text:t("Exploro Graphify para navegação de bases de código e grafos de conhecimento, RTK para redução de saídas de terminal e estratégias de memória e gestão de contexto de agentes.","I explore Graphify for code navigation and knowledge graphs, RTK for reducing terminal output, and agent memory and context management strategies.")},
  {title:t("Qualidade e governança","Quality & governance"),text:t("No Agent Toolbox, documento instalação reproduzível, origem e versões de ferramentas, validação de configurações, testes e integração contínua. A IA apoia o trabalho, mas não substitui os critérios de aceitação.","In Agent Toolbox, I document reproducible installation, tool provenance and versions, configuration validation, tests and continuous integration. AI supports the work but does not replace acceptance criteria.")},
  {title:t("Machine learning e visão computacional","Machine learning & computer vision"),text:t("Estudos de algoritmos de aprendizado de máquina em Java no SENAI e prova de conceito com OpenCV.js no projeto Conloq.","Studies of machine learning algorithms in Java at SENAI and an OpenCV.js proof of concept in Conloq.")},
];
export const PATH = [
  { yr: t("2020 – 2022", "2020 – 2022"), h: t("Planilhas tributárias", "Tax spreadsheets"), p: t("Cálculos em Excel na atividade da família.", "Excel calculations for the family business.") },
  { yr: t("2023", "2023"), h: t("Primeiros repositórios", "First repositories"), p: t("Projetos em HTML, CSS e JavaScript.", "HTML, CSS and JavaScript projects.") },
  { yr: t("2024", "2024"), h: t("ONE · Oracle + Alura", "ONE · Oracle + Alura"), p: t("Java e Spring Boot. Curso de Java com ML no SENAI.", "Java and Spring Boot. SENAI Java with ML course.") },
  { yr: t("2025", "2025"), h: t("Fatec + MonitorCNJ", "Fatec + MonitorCNJ"), p: t("Início do curso de Desenvolvimento de Software Multiplataforma em agosto e lançamento do MonitorCNJ em julho.", "Started Multiplatform Software Development in August and launched MonitorCNJ in July.") },
  { yr: t("2026 · agora", "2026 · now"), h: t("PM na Conloq", "PM at Conloq"), p: t("Liderando o Mash e buscando a primeira vaga.", "Leading Mash and looking for my first role."), now: true },
];

export const SECTIONS = {
  about: { n: "01", label: t("Sobre", "About") },
  work: { n: "02", label: t("Projetos", "Work"), title: t("Projetos selecionados", "Selected work"), lead: t("Três projetos que mostram como eu trabalho: um em produção, um em equipe e um sobre IA.", "Three projects that show how I work: one in production, one with a team, one about AI.") },
  all: t("Todos os projetos", "All projects"),
  stack: { n: "03", label: t("Stack", "Stack"), title: t("Competências e tecnologias", "Skills & technologies"), lead: t("Ferramentas e práticas que aplico no desenvolvimento de software, com exemplos de projetos e estudos.", "Tools and practices I apply in software development, with examples from projects and studies.") },
  github: { n: "04", label: t("GitHub", "GitHub"), title: t("Código aberto", "Open source"), lead: t("Repositórios públicos para explorar código, documentação e decisões técnicas.", "Public repositories to explore code, documentation and technical decisions.") },
  path: { n: "05", label: t("Trajetória", "Path"), title: t("Como cheguei aqui", "How I got here") },
  call: { l1: t("Vamos conversar", "Let’s talk"), l2: t("sobre tecnologia.", "about technology."), lead: t("Estágio, vaga júnior ou um projeto para conversar: escreva que eu respondo.", "Internship, junior role or a project to talk about: write and I'll reply.") },
};
