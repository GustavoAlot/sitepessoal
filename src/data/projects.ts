import type { Language } from "../i18n/types";

export type ProjectScreenshot = {
  src: string;
  caption: string;
  width: number;
  height: number;
};
export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  demo?: string;
  repo?: string;
  tech: string[];
  features: string[];
  longDescription: string[];
  screenshots: ProjectScreenshot[];
  demoNote?: string;
  featured?: boolean;
};

export function getProjects(language: Language): Project[] {
  const english = language === "en";
  return [
    {
      id: "musicalot",
      title: "Musicalot",
      featured: true,
      category: english
        ? "PYTHON / MUSIC PLATFORM INTEGRATIONS"
        : "PYTHON / INTEGRAÇÕES MUSICAIS",
      description: english
        ? "Take your playlists from Spotify to YouTube Music, with track matching review, confirmation before creation and saved progress to continue later."
        : "Leve suas playlists do Spotify para o YouTube Music, com revisão das músicas, confirmação antes de criar e progresso salvo para continuar depois.",
      longDescription: english
        ? [
            "Musicalot grew out of a personal need: switching music platforms without rebuilding playlists track by track. An older prototype evolved into an application where users paste a public Spotify playlist link, review matches on YouTube Music and confirm the creation of a private playlist.",
            "Python and FastAPI serve an HTML, CSS and JavaScript interface with no frontend build step. Google OAuth 2.0 with PKCE connects each user's account; history and files are separated by user. Persistence uses SQLite locally and PostgreSQL in the hosted version, deployed with Docker on Render and Supabase.",
            "Matching is heuristic: users can inspect uncertain results, choose another version or skip a track. The application includes pause and resume controls, saved progress when quotas run out, CSV/JSON export and file import. pytest and native Node.js tests with happy-dom cover the backend and interface.",
          ]
        : [
            "O Musicalot nasceu de uma necessidade pessoal: trocar de plataforma de música sem reconstruir as playlists faixa por faixa. Um protótipo antigo evoluiu para uma aplicação em que a pessoa cola o link de uma playlist pública do Spotify, revisa as correspondências no YouTube Music e confirma a criação de uma playlist privada.",
            "Python e FastAPI servem uma interface em HTML, CSS e JavaScript, sem etapa de build no frontend. O Google OAuth 2.0 com PKCE conecta a conta de cada pessoa; histórico e arquivos ficam separados por usuário. A persistência usa SQLite localmente e PostgreSQL na versão hospedada, publicada com Docker no Render e Supabase.",
            "A correspondência entre catálogos é uma heurística: é possível conferir resultados duvidosos, escolher outra versão ou pular uma faixa. A aplicação inclui controles de pausa e retomada, progresso salvo quando a cota acaba, exportação em CSV/JSON e importação de arquivos. pytest e testes nativos do Node.js com happy-dom cobrem backend e interface.",
          ],
      demoNote: english
        ? "Screenshots show the real interface with fictional data in an isolated environment. Google sign-in on the hosted site is currently limited to registered test users. Authorized transfers use the user's real account and create private playlists; API quotas may pause an operation for manual continuation later."
        : "Os prints mostram a interface real com dados fictícios em um ambiente isolado. No site hospedado, o login Google ainda está restrito às contas cadastradas como usuários de teste. As transferências autorizadas usam a conta real e criam playlists privadas; cotas das APIs podem pausar a operação para retomada manual depois.",
      image: `${import.meta.env.BASE_URL}assets/projects/musicalot-landing-desktop.png`,
      screenshots: [
        {
          src: `${import.meta.env.BASE_URL}assets/projects/musicalot-landing-desktop.png`,
          caption: english
            ? "Musicalot homepage and Google sign-in screen."
            : "Página inicial do Musicalot e entrada com Google.",
          width: 1440,
          height: 1100,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/musicalot-workspace-desktop.png`,
          caption: english
            ? "Transfer workspace and history with fictional demonstration data."
            : "Área de transferência e histórico com dados fictícios de demonstração.",
          width: 1440,
          height: 1715,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/musicalot-review-desktop.png`,
          caption: english
            ? "Track review with filters and alternative versions, using fictional data."
            : "Revisão das músicas com filtros e versões alternativas, usando dados fictícios.",
          width: 1144,
          height: 1400,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/musicalot-review-mobile.png`,
          caption: english
            ? "Track review on mobile, with fictional data and the missing tracks filter."
            : "Revisão no celular, com dados fictícios e filtro de músicas não encontradas.",
          width: 712,
          height: 2788,
        },
      ],
      features: english
        ? [
            "Public Spotify playlist extraction and YouTube Music search",
            "Track review with filters, alternative versions and skip controls",
            "Explicit confirmation before creating a private playlist",
            "Saved progress, pause controls and manual continuation after quota renewal",
            "CSV/JSON export, file import and per-user history",
            "Google OAuth with PKCE, local or hosted persistence and automated tests",
          ]
        : [
            "Extração de playlists públicas do Spotify e busca no YouTube Music",
            "Revisão por faixa com filtros, versões alternativas e opção de pular",
            "Confirmação explícita antes de criar uma playlist privada",
            "Progresso salvo, pausa e continuação manual após a renovação da cota",
            "Exportação CSV/JSON, importação de arquivos e histórico por usuário",
            "Google OAuth com PKCE, persistência local ou hospedada e testes automatizados",
          ],
      demo: "https://musicalot.onrender.com",
      repo: "https://github.com/GustavoAlot/musicalot-public",
      tech: [
        "Python",
        "FastAPI",
        "JavaScript",
        "PostgreSQL",
        "SQLite",
        "Google OAuth 2.0",
        "YouTube Data API",
        "ytmusicapi",
        "SpotifyScraper",
        "Docker",
        "Supabase",
        "pytest",
        "happy-dom",
      ],
    },
    {
      id: "alotactics",
      title: "AloTactics",
      featured: true,
      category: english
        ? "APPLIED AI / GAME ANALYTICS"
        : "IA APLICADA / ANÁLISE DE JOGOS",
      description: english
        ? "From TFT matches to learning: a full stack platform combining statistics, a Gemini coach and knowledge retrieval with RAG."
        : "Das partidas de TFT ao aprendizado: uma plataforma full stack que combina estatísticas, um coach com Gemini e recuperação de conhecimento com RAG.",
      longDescription: english
        ? [
            "AloTactics grew out of my interest in Teamfight Tactics, statistics and AI engineering. The project organizes match history, final boards and performance metrics to support post-game learning, connecting a player's results to a historical reference sample.",
            "The application pairs a Next.js and TypeScript frontend with a modular FastAPI backend. Python and SQL calculate the statistics; Gemini interprets the available evidence. In the private local application, the coach uses bounded read-only tools and RAG over curated knowledge, with validated responses, scoped sources and persisted execution metadata.",
            "The public demo presents a reviewed, read-only snapshot: saved matches, precomputed reference statistics, recorded conversations and a saved Insight report. Its separate API does not initialize Riot or Gemini clients. Snapshot integrity checks, versioned migrations and automated frontend, API and architecture tests support the implementation.",
          ]
        : [
            "O AloTactics nasceu do meu interesse por Teamfight Tactics, estatística e engenharia de IA. O projeto organiza histórico de partidas, tabuleiros finais e métricas de desempenho para apoiar o aprendizado após o jogo, conectando os resultados do jogador a uma amostra histórica de referência.",
            "A aplicação combina um frontend Next.js e TypeScript com um backend modular em FastAPI. Python e SQL calculam as estatísticas; o Gemini interpreta as evidências disponíveis. Na aplicação local privada, o coach usa ferramentas de leitura com limites e RAG sobre conhecimento curado, com validação das respostas, fontes com escopo definido e registros de execução persistidos.",
            "A demonstração pública apresenta um snapshot revisado e somente para leitura: partidas salvas, estatísticas de referência já calculadas, conversas gravadas e um relatório de Insight salvo. Sua API separada não inicializa clientes da Riot ou do Gemini. Verificações de integridade do snapshot, migrações versionadas e testes de frontend, API e arquitetura apoiam a implementação.",
          ],
      demoNote: english
        ? "The public demo shows historical data and selected recorded answers. It does not import new profiles or generate new AI responses. The interface is in Brazilian Portuguese. The API may take about a minute to wake up after inactivity."
        : "A demonstração pública exibe dados históricos e respostas gravadas selecionadas. Ela não importa novos perfis nem gera novas respostas de IA. A API pode levar cerca de um minuto para iniciar após um período sem uso.",
      image: `${import.meta.env.BASE_URL}assets/projects/alotactics-home-desktop.jpg`,
      screenshots: [
        {
          src: `${import.meta.env.BASE_URL}assets/projects/alotactics-home-desktop.jpg`,
          caption: english
            ? "AloTactics homepage, introducing post-game TFT analysis."
            : "Página inicial do AloTactics, com a proposta de análise pós-partida de TFT.",
          width: 1440,
          height: 1000,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/alotactics-coach-desktop.jpg`,
          caption: english
            ? "Coach conversation area with a selected recorded example, available for reading."
            : "Área de conversa do Coach com um exemplo gravado selecionado, disponível para leitura.",
          width: 1120,
          height: 970,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/alotactics-home-mobile.jpg`,
          caption: english
            ? "AloTactics homepage on mobile."
            : "Página inicial do AloTactics no celular.",
          width: 390,
          height: 844,
        },
      ],
      features: english
        ? [
            "Performance metrics, match history, filters and final-board details",
            "Historical reference statistics for champions, items, builds and composition groups",
            "Private Gemini coach with bounded tools and curated knowledge retrieval (RAG)",
            "Structured Insights and selected recorded conversations in the public demo",
            "Read-only public API and a reviewed snapshot with integrity validation",
            "Automated frontend, API and architecture tests, plus offline AI evaluations",
          ]
        : [
            "Métricas de desempenho, histórico, filtros e detalhes do tabuleiro final",
            "Referência estatística histórica de campeões, itens, builds e grupos de composição",
            "Coach privado com Gemini, ferramentas limitadas e recuperação de conhecimento (RAG)",
            "Insights estruturados e conversas gravadas selecionadas na demonstração pública",
            "API pública de leitura e snapshot revisado com validação de integridade",
            "Testes de frontend, API e arquitetura, além de avaliações offline da IA",
          ],
      demo: "https://alo-tatics-bay.vercel.app",
      repo: "https://github.com/GustavoAlot/AloTatics",
      tech: [
        "Next.js",
        "TypeScript",
        "Python",
        "FastAPI",
        "React",
        "Tailwind CSS",
        "Gemini",
        "RAG",
        "SQLAlchemy",
        "Alembic",
        "SQLite",
        "Vitest",
        "pytest",
      ],
    },
    {
      id: "alot-of-cash",
      title: "Alot of Cash",
      category: english
        ? "FULL STACK APPLICATION / PERSONAL FINANCE"
        : "APLICAÇÃO FULL STACK / FINANÇAS PESSOAIS",
      description: english
        ? "Monthly planning, card expenses and investments in one place, with Open Finance and Telegram integrations."
        : "Planejamento mensal, despesas de cartão e investimentos em um só lugar, com integrações Open Finance e Telegram.",
      longDescription: english
        ? [
            "A personal finance project that began as a C++ application using text files and evolved into a React and Node.js application. It brings together income, expenses, monthly planning and an investment portfolio with MongoDB persistence.",
            "The API centralizes authentication, authorization, validation, pagination and financial calculations. Pluggy imports bank and card transactions, while a Telegram bot lets the owner record transactions in a conversation. Card expenses are organized by the bill's due month, and invoice payments are excluded from expense totals to avoid double counting.",
            "The investment area includes positions, allocation, portfolio evolution and an operations history. Vitest, Testing Library, Supertest, Playwright and GitHub Actions support validation across the frontend and API.",
          ]
        : [
            "Projeto pessoal de finanças que começou em C++ com arquivos de texto e evoluiu para uma aplicação React e Node.js. Reúne receitas, despesas, planejamento mensal e carteira de investimentos, com persistência em MongoDB.",
            "A API concentra autenticação, autorização, validações, paginação e cálculos financeiros. A Pluggy importa transações bancárias e de cartão, enquanto um bot no Telegram permite ao proprietário registrar movimentações por conversa. As despesas de cartão são organizadas pelo vencimento da fatura, sem contar novamente seus pagamentos como despesa.",
            "A área de investimentos apresenta posições, distribuição, evolução do patrimônio e histórico de operações. Vitest, Testing Library, Supertest, Playwright e GitHub Actions apoiam a validação do frontend e da API.",
          ],
      demoNote: english
        ? "The public portfolio demo uses fictional bank and investment data. Real bank connections and the Telegram bot are reserved for the author's personal environment. Screenshots show test data."
        : "A demonstração pública de portfólio utiliza dados bancários e de investimentos fictícios. Conexões reais e o bot Telegram ficam no ambiente pessoal do autor. Os prints mostram dados de teste.",
      image: `${import.meta.env.BASE_URL}assets/projects/aoc-overview-desktop.jpg`,
      screenshots: [
        {
          src: `${import.meta.env.BASE_URL}assets/projects/aoc-overview-desktop.jpg`,
          caption: english
            ? "Monthly overview with fictional test data."
            : "Visão geral mensal com dados fictícios de teste.",
          width: 1440,
          height: 1000,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/aoc-investments-desktop.jpg`,
          caption: english
            ? "Investment portfolio in sandbox mode."
            : "Carteira de investimentos em modo sandbox.",
          width: 1440,
          height: 1000,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/aoc-overview-mobile.jpg`,
          caption: english
            ? "Monthly overview on mobile, with fictional data."
            : "Visão geral no celular, com dados fictícios.",
          width: 390,
          height: 844,
        },
      ],
      features: english
        ? [
            "Monthly dashboard, categories, filters and server-side pagination",
            "Card expenses organized by the invoice due month",
            "Open Finance through Pluggy, with a public sandbox demo",
            "Investment portfolio, assets and operations history",
            "Personal Telegram bot for recording transactions",
            "Firebase/JWT authentication and automated frontend, API and browser tests",
          ]
        : [
            "Painel mensal, categorias, filtros e paginação no servidor",
            "Despesas de cartão organizadas pelo vencimento da fatura",
            "Open Finance via Pluggy, com sandbox na demonstração pública",
            "Carteira de investimentos, ativos e histórico de operações",
            "Bot Telegram pessoal para registrar movimentações",
            "Autenticação Firebase/JWT e testes de frontend, API e navegador",
          ],
      demo: "https://frontaoc.vercel.app/login",
      repo: "https://github.com/GustavoAlot/AOC_monitoramento_financeiro",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "Tailwind CSS",
        "Firebase / JWT",
        "Pluggy",
        "grammY",
        "Vitest",
        "Supertest",
        "Playwright",
      ],
    },
    {
      id: "energia-solar",
      title: english ? "Solar Energy Simulator" : "Simulador de Energia Solar",
      category: english
        ? "SPES / SOLAR ENERGY & 3D"
        : "SPES / ENERGIA SOLAR & 3D",
      description: english
        ? "Find out how many panels a home needs or estimate an existing system's output using NASA climate data and an interactive 3D scene."
        : "Descubra quantos painéis uma casa precisa ou estime a produção de um sistema existente, com dados climáticos da NASA e um cenário 3D.",
      longDescription: english
        ? [
            "SPES offers two simulation modes: sizing a system from monthly electricity consumption, or estimating the output of an existing set of panels. Locations can be selected by city search, browser geolocation or manual coordinates.",
            "NASA POWER provides historical solar radiation averages and Open-Meteo handles city geocoding. Results include panel count, installed capacity, average monthly generation, module area and a month-by-month chart. Users can adjust the system performance factor and module area, then download a text summary with sources and assumptions.",
            "The original Three.js scene includes solar panels, grass, the sun and a day/night cycle. Geometry batching and controlled rendering reduce its workload, and the calculator remains available if WebGL fails. Automated tests cover calculations, missing data, caching and API failures.",
          ]
        : [
            "O SPES oferece dois modos de simulação: dimensionar um sistema pelo consumo mensal de energia ou estimar a produção de um conjunto de painéis existente. A localização pode ser informada por busca de cidade, geolocalização do navegador ou coordenadas manuais.",
            "A NASA POWER fornece as médias históricas de irradiação e o Open-Meteo faz a busca de cidades. O resultado inclui quantidade de painéis, potência instalada, geração mensal média, área dos módulos e gráfico mês a mês. É possível ajustar rendimento e área por módulo e baixar um resumo em texto com fontes e hipóteses.",
            "O cenário original em Three.js reúne painéis, grama, sol e um ciclo de dia e noite. O agrupamento de geometrias e o controle da renderização reduzem o trabalho gráfico, e a calculadora continua disponível caso o WebGL falhe. Testes automatizados cobrem cálculos, dados ausentes, cache e falhas das APIs.",
          ],
      image: `${import.meta.env.BASE_URL}assets/projects/spes-home-desktop.jpg`,
      screenshots: [
        {
          src: `${import.meta.env.BASE_URL}assets/projects/spes-home-desktop.jpg`,
          caption: english
            ? "SPES homepage with the original 3D solar scene."
            : "Página inicial do SPES com o cenário solar 3D original.",
          width: 1440,
          height: 1000,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/spes-calculator-desktop.jpg`,
          caption: english
            ? "Solar calculator with system sizing and generation estimates."
            : "Calculadora solar com dimensionamento e estimativa de geração.",
          width: 1440,
          height: 1000,
        },
        {
          src: `${import.meta.env.BASE_URL}assets/projects/spes-home-mobile.jpg`,
          caption: english
            ? "SPES homepage on mobile."
            : "Página inicial do SPES no celular.",
          width: 390,
          height: 844,
        },
      ],
      features: english
        ? [
            "System sizing by consumption or output estimation by panel count",
            "City search, GPS and manual coordinates",
            "NASA POWER climatology and Open-Meteo geocoding",
            "Monthly generation chart and downloadable simulation summary",
            "Optimized 3D scene with pause and reduced motion support",
            "Calculator fallback without WebGL, plus calculation and API tests",
          ]
        : [
            "Dimensionamento por consumo ou estimativa de produção por painéis",
            "Busca de cidade, GPS e coordenadas manuais",
            "Climatologia NASA POWER e geocodificação Open-Meteo",
            "Gráfico mensal e download do resumo da simulação",
            "Cenário 3D otimizado, com pausa e movimento reduzido",
            "Calculadora disponível sem WebGL e testes de cálculos e APIs",
          ],
      demo: "https://spes-git-main-gustavo-fernandezs-projects-8e993dbf.vercel.app",
      repo: "https://github.com/GustavoAlot/calculadora_energia_solar",
      tech: [
        "React",
        "Three.js",
        "NASA POWER",
        "Open-Meteo",
        "React Three Fiber",
        "Vite",
        "Node.js Test Runner",
      ],
    },
  ];
}
