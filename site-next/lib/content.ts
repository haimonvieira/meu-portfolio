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
  { href: "#sobre", label: t("Sobre", "About") },
  { href: "#projetos", label: t("Projetos", "Work") },
  { href: "#stack", label: t("Stack", "Stack") },
  { href: "#github", label: t("GitHub", "GitHub") },
  { href: "#trajetoria", label: t("Trajetória", "Path") },
];

export const HERO = {
  where: t("Registro, São Paulo", "Registro, São Paulo, Brazil"),
  study: t("Estudante de DSM na Fatec", "Software Development student, Fatec"),
  line1: t("Desenvolvedor", "Full Stack"),
  line2: t("Full Stack", "Developer"),
  lead: t(
    "Dois anos tentando entrar na área. Enquanto isso, coloquei no ar uma plataforma jurídica e liderei um time de quatro.",
    "Two years trying to get into tech. Meanwhile I shipped a legal tracking platform and led a team of four.",
  ),
  leadStrong: t("Ainda construindo.", "Still building."),
};

export const PROOF = [
  { value: "2025", label: t("MonitorCNJ no ar, com planos pagos", "MonitorCNJ live, with paying plans") },
  { value: "4", label: t("pessoas no time do Mash, onde sou PM", "people on the Mash team, where I'm PM") },
  { value: "41 + 10", label: t("skills de IA e servidores MCP documentados", "AI skills and MCP servers documented") },
  { value: "17", label: t("projetos neste portfólio", "projects in this portfolio") },
];

export const ABOUT = {
  title: t("Quem está debaixo d'água", "Who's under the water"),
  text: t(
    "Escrevo back-end em Node.js, PHP e Java, monto interfaces com Tailwind e uso agentes de IA para revisar e depurar código. Pouca gente viu até agora.",
    "I write back-end in Node.js, PHP and Java, build interfaces with Tailwind and use AI agents to review and debug code. Few people have seen it yet.",
  ),
  textStrong: t("Ainda procuro. Não parei.", "I'm still looking. I haven't stopped."),
  facts: [
    { icon: "graduation", k: t("Formação", "Degree"), v: t("DSM · Fatec Registro (2025–2028)", "Software Dev · Fatec Registro (2025–2028)") },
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
    tags: ["Python", "MCP", "Agent Skills", "Shell"],
    links: [{ label: t("Ver no GitHub", "See on GitHub"), href: "https://github.com/haimonvieira/agent-toolbox" }],
    stats: [
      { value: 41, label: t("skills", "skills") },
      { value: 10, label: t("servidores MCP", "MCP servers") },
    ],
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
  p("MonitorCNJ", "andamento backend ia", t("Back-end · produção", "Back-end · production"), t("Acompanhamento processual para advogados autônomos, com alertas e pagamentos integrados.", "Case tracking for solo lawyers, with alerts and built-in payments."), ["PHP 8", "Tailwind v4", "Asaas", "PJe/CNJ"], [["Site", "https://monitorcnj.com/"]]),
  p("Agent Toolbox", "ia", t("IA · pessoal", "AI · personal"), t("Setup de agente de IA documentado: 41 skills e 10 servidores MCP com origem, licença e instalação.", "Documented AI agent setup: 41 skills and 10 MCP servers with source, license and install."), ["Python", "MCP", "Agent Skills", "Shell"], [["GitHub", "https://github.com/haimonvieira/agent-toolbox"]]),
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
  p("Decodificador de Texto", "frontend", t("Front-end · ONE", "Front-end · ONE"), t("Criptografa e descriptografa textos no navegador.", "Encrypts and decrypts text in the browser."), ["HTML5", "CSS3", "JavaScript"], [["Site", "https://decodificador-de-texto-three-zeta.vercel.app"], ["GitHub", "https://github.com/haimonvieira/decodificador-de-texto"]]),
  p("Número Secreto", "frontend", t("Front-end · Alura", "Front-end · Alura"), t("Jogo de adivinhar um número, praticando lógica e DOM com JavaScript.", "Guess-the-number game practicing logic and DOM with JavaScript."), ["HTML5", "CSS3", "JavaScript"], [["Site", "https://jogo-do-numero-secreto-pi-eight.vercel.app"], ["GitHub", "https://github.com/haimonvieira/jogo-numero-secreto"]]),
];

export const STACK_ROWS: [string, string][][] = [
  [["nodedotjs", "Node.js"], ["express", "Express"], ["php", "PHP"], ["openjdk", "Java"], ["springboot", "Spring Boot"], ["python", "Python"], ["mysql", "MySQL"], ["postgresql", "PostgreSQL"], ["mongodb", "MongoDB"], ["sequelize", "Sequelize"], ["jsonwebtokens", "JWT"], ["postman", "Postman"]],
  [["javascript", "JavaScript"], ["typescript", "TypeScript"], ["tailwindcss", "Tailwind CSS"], ["html5", "HTML5"], ["css", "CSS"], ["ejs", "EJS"], ["git", "Git"], ["githubactions", "GitHub Actions"], ["claude", "Claude Code"], ["modelcontextprotocol", "MCP"], ["figma", "Figma"], ["vercel", "Vercel"]],
];

export const PATH = [
  { yr: t("2020 – 2022", "2020 – 2022"), h: t("Planilhas tributárias", "Tax spreadsheets"), p: t("Cálculos em Excel na atividade da família.", "Excel calculations for the family business.") },
  { yr: t("2023", "2023"), h: t("Primeiros repositórios", "First repositories"), p: t("Projetos em HTML, CSS e JavaScript.", "HTML, CSS and JavaScript projects.") },
  { yr: t("2024", "2024"), h: t("ONE · Oracle + Alura", "ONE · Oracle + Alura"), p: t("Java e Spring Boot. Curso de Java com ML no SENAI.", "Java and Spring Boot. SENAI Java with ML course.") },
  { yr: t("2025", "2025"), h: t("Fatec + MonitorCNJ", "Fatec + MonitorCNJ"), p: t("Início do DSM e do primeiro produto em produção.", "Started DSM and the first product in production.") },
  { yr: t("2026 · agora", "2026 · now"), h: t("PM na Conloq", "PM at Conloq"), p: t("Liderando o Mash e buscando a primeira vaga.", "Leading Mash and looking for my first role."), now: true },
];

export const SECTIONS = {
  about: { n: "01", label: t("Sobre", "About") },
  work: { n: "02", label: t("Projetos", "Work"), title: t("O que eu coloquei no ar", "What I've shipped"), lead: t("Três projetos que mostram como eu trabalho: um em produção, um em equipe e um sobre IA.", "Three projects that show how I work: one in production, one with a team, one about AI.") },
  all: t("Todos os projetos", "All projects"),
  stack: { n: "03", label: t("Stack", "Stack"), title: t("Stack do dia a dia", "Day-to-day stack"), lead: t("O que uso para colocar projetos no ar, do banco de dados ao agente de IA.", "What I use to ship, from the database to the AI agent.") },
  github: { n: "04", label: t("GitHub", "GitHub"), title: t("Ao vivo do GitHub", "Live from GitHub"), lead: t("Números puxados da API do GitHub quando a página abre.", "Pulled from the GitHub API when the page opens.") },
  path: { n: "05", label: t("Trajetória", "Path"), title: t("Como cheguei aqui", "How I got here") },
  call: { l1: t("Ainda procurando.", "Still searching."), l2: t("Nunca parado.", "Never stopped."), lead: t("Estágio, vaga júnior ou um projeto para conversar: escreva que eu respondo.", "Internship, junior role or a project to talk about: write and I'll reply.") },
};
