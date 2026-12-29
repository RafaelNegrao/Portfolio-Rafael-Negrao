/* =====================================================
 * SHARED PORTFOLIO DATA + SECTION BUILDERS + THEME EFFECTS
 * OOP / SOLID Architecture
 * ===================================================== */
(function () {
  "use strict";

  const ICONS = {
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.12 3.06.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
    download: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6C10.3 4.9 7.8 4.3 4.5 4.3H3a.5.5 0 0 0-.5.5v13.4a.5.5 0 0 0 .5.5h1.5c2.9 0 5.2.5 7 1.6z"/><path d="M12 6c1.7-1.1 4.2-1.7 7.5-1.7H21a.5.5 0 0 1 .5.5v13.4a.5.5 0 0 1-.5.5h-1.5c-2.9 0-5.2.5-7 1.6z"/></svg>`,
    cube3d: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    rubik: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>`,
    clock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    terminal: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`
  };

  const DATA = {
    profile: {
      name: "Rafael Negrão de Souza",
      shortName: "Rafael Negrão",
      role: "Engenheiro de Dados Jr.",
      headline: "Dados e sistemas que funcionam. Do banco até a tela.",
      subhead: "Construo aplicações internas, pipelines de ETL e dashboards que a operação realmente usa — com foco em confiabilidade, automação e impacto mensurável.",
      location: "São Paulo, SP",
      availability: "Aberto a novas oportunidades",
      photo: "assets/Foto.jpeg",
      resume: "assets/curriculo_Rafael_Negrao_de_Souza.pdf",
      email: "rafael.negrao.souza@gmail.com",
      linkedin: "https://www.linkedin.com/in/rafael-negrao-de-souza",
      github: "https://github.com/RafaelNegrao",
      aboutParagraphs: [
        "Sou <strong>Engenheiro de Dados Júnior</strong>, formado em Engenharia de Produção, cursando Análise e Desenvolvimento de Sistemas no Mackenzie e MBA em Engenharia de Software na Escola Politécnica da USP.",
        "Iniciei minha trajetória liderando operações como Coordenador de Produção e migrei para tecnologia atuando com análise de dados, automação em <strong>Python, SQL e VBA</strong> e desenvolvimento de sistemas desktop com <strong>Electron, Tauri, TypeScript e Node.js</strong>.",
        "Na Cummins, criei o Supplier Score App (com agente de IA integrado) e o Tooling Control App para gestão do ciclo de vida de ferramentais industriais, além de pipelines Python/Oracle para Power BI. Como freelancer, desenvolvi o Tagify com sincronização serverless na <strong>AWS</strong>."
      ],
      coreStack: ["Python", "SQL", "TypeScript", "Node.js", "Electron", "Tauri v2", "AWS", "Power BI"],
      metrics: [
        { num: 15, prefix: "", suffix: "+", label: "Planilhas substituídas por apps", ctx: "Cummins Inc" },
        { num: 5000, prefix: "", suffix: "+", label: "Etiquetas/dia em produção", ctx: "Tagify · AWS" },
        { num: 23, prefix: "-", suffix: "%", label: "Consumo de diesel na frota", ctx: "Rumo · Otimização" },
        { num: 67, prefix: "+", suffix: "%", label: "Vendas com análise preditiva", ctx: "Pulsar · Dados" }
      ]
    },
    experience: [
      { role: "Estágio em Data Analytics", company: "Cummins Inc", period: "04/2025 – Atual", current: true },
      { role: "Analista de Dados Jr.", company: "FG Assessoria Contábil", period: "08/2023 – 02/2025", current: false },
      { role: "Desenvolvedor Full Stack", company: "Tagify (Freelancer)", period: "01/2023 – 07/2023", current: false },
      { role: "Coordenador de Produção", company: "Itiban Pescados", period: "04/2019 – 12/2022", current: false },
      { role: "Auxiliar Administrativo", company: "Itiban Pescados", period: "2014 – 2019", current: false }
    ],
    projects: [
      {
        id: "cashfy",
        title: "Cashfy",
        category: "Projeto Pessoal · Finanças & IA",
        badge: "Offline-first · IA",
        filter: "ia",
        summary: "Aplicação desktop offline-first de fluxo de caixa pessoal com dashboard modular personalizável, projeção automática de recorrentes e mentor financeiro com IA.",
        impact: "Substitui planilhas manuais por uma visão clara do saldo futuro em 1 a 12 meses. A IA analisa o período, aponta gargalos na tela e lê comprovantes em PDF e planilhas.",
        stack: ["Electron", "JavaScript", "Node.js", "AWS", "Google Gemini API"],
        cover: "assets/Projetos/Cashfy/00_banner_stacks_cashfy_aws.jpg",
        repo: "https://github.com/RafaelNegrao/Cashfy",
        media: [
          { type: "video", src: "assets/Projetos/Cashfy/cashfy-promo-30s.mp4", poster: "assets/Projetos/Cashfy/00_banner_stacks_cashfy_aws.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/00_banner_stacks_cashfy_aws.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/01-visao-geral-cashfy.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/02-nota-ia-destaque.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/03-chat-agente-ia.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/04-graficos-comprometimento.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/05-recorrencias-personalizacao.jpg" },
          { type: "img", src: "assets/Projetos/Cashfy/cashfy_aws_architecture_diagram_en_1797813541672.jpg" }
        ]
      },
      {
        id: "tagify",
        title: "Tagify · App de Etiquetas Térmicas",
        category: "Freelancer · Full Stack",
        badge: "5.000+ / dia",
        filter: "cloud",
        summary: "App desktop de etiquetas térmicas integrado ao ERP do cliente, com sincronização serverless na nuvem AWS e cache local offline em SQLite.",
        impact: "Em produção em 2 clientes e mais de 100 fornecedores, imprimindo 5.000+ etiquetas por dia sobre Cognito, API Gateway, Lambda, DynamoDB e Aurora.",
        stack: ["Tauri", "React", "TypeScript", "Rust", "AWS", "SQLite"],
        cover: "assets/Projetos/Tagify_etiqueta.png",
        repo: null,
        media: [{ type: "img", src: "assets/Projetos/Tagify_etiqueta.png" }]
      },
      {
        id: "todocompanion",
        title: "TodoCompanion",
        category: "Projeto Pessoal · IA",
        badge: "Agente de IA",
        filter: "ia",
        summary: "Aplicação de produtividade integrada a um agente de IA para planejar tarefas, estruturar fluxos em canvas, capturar visão de tela e traduzir conteúdos.",
        impact: "Integração direta com agente de IA dentro do fluxo de trabalho, transformando pedidos em linguagem natural em ações e prioridades estruturadas.",
        stack: ["API REST", "JavaScript", "Agente de IA"],
        cover: "assets/Projetos/TODOCompanion/01-capa.jpg",
        repo: "https://github.com/RafaelNegrao/TodoApp",
        media: [
          { type: "video", src: "assets/Projetos/TODOCompanion/TODOCompanion.mp4", poster: "assets/Projetos/TODOCompanion/01-capa.jpg" },
          { type: "img", src: "assets/Projetos/TODOCompanion/01-capa.jpg" },
          { type: "img", src: "assets/Projetos/TODOCompanion/02-canvas-fluxos.jpg" },
          { type: "img", src: "assets/Projetos/TODOCompanion/03-agente-ia.jpg" },
          { type: "img", src: "assets/Projetos/TODOCompanion/04-visao-tela.jpg" },
          { type: "img", src: "assets/Projetos/TODOCompanion/05-tradutor.jpg" }
        ]
      },
      {
        id: "tooling",
        title: "Tooling Control App",
        category: "Cummins Inc",
        badge: "Fonte Única",
        filter: "data",
        summary: "Aplicação desktop para gestão do ciclo de vida de ferramentais industriais distribuídos em centenas de fornecedores, centralizando dados e documentos.",
        impact: "Consolidou dados e documentos de centenas de fornecedores em uma única fonte de verdade, com trilha de auditoria SQL, diff de importação Excel e alertas automáticos de validade — trazendo organização e otimização operacional.",
        stack: ["Electron.js", "Node.js", "SQLite", "JavaScript"],
        cover: "assets/Projetos/Tooling Control app/01-hero-tooling-control.jpg",
        repo: "https://github.com/RafaelNegrao/Tooling-control",
        media: [
          { type: "img", src: "assets/Projetos/Tooling Control app/01-hero-tooling-control.jpg" },
          { type: "img", src: "assets/Projetos/Tooling Control app/02-fullpage-cockpit.png" },
          { type: "img", src: "assets/Projetos/Tooling Control app/03-excel-import-diff.png" },
          { type: "img", src: "assets/Projetos/Tooling Control app/04-analytics-steps-gantt.jpg" },
          { type: "img", src: "assets/Projetos/Tooling Control app/05-audit-log-sql.jpg" },
          { type: "img", src: "assets/Projetos/Tooling Control app/06-replacement-chain-lifecycle.png" }
        ]
      },
      {
        id: "rumo",
        title: "Rumo",
        category: "Itiban Pescados",
        badge: "-23% diesel",
        filter: "ia",
        summary: "Aplicação desktop offline-first para planejamento e otimização de rotas com matriz visual drag-and-drop, trajeto viário real e distribuição assistida por IA.",
        impact: "Matriz viária par-a-par (N×N) com Held-Karp, Or-opt e Clarke-Wright somados ao Google Gemini, reduzindo consumo de diesel em 23%.",
        stack: ["Tauri v2", "Rust", "TypeScript", "SQLite", "MapLibre GL", "OSRM", "Gemini API"],
        cover: "assets/Projetos/Rumo/00-capa-rumo.jpg",
        repo: "https://github.com/RafaelNegrao/Rumo",
        media: [
          { type: "img", src: "assets/Projetos/Rumo/00-capa-rumo.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/01-visao-geral-saving.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/02-matriz-rotas.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/03-otimizacao-regional-ia.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/04-mapa-interativo.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/05-assistente-ia-chat.jpg" },
          { type: "img", src: "assets/Projetos/Rumo/06-calendario-itinerarios.jpg" }
        ]
      },
      {
        id: "supplier-score",
        title: "Supplier Score App",
        category: "Cummins Inc",
        badge: "1.000+ scores",
        filter: "data",
        summary: "Sistema de consolidação de scores e envio de performance para fornecedores, unificando KPIs de múltiplas áreas com agente de IA integrado.",
        impact: "Substituiu cerca de 15 planilhas manuais, padronizando importações e detecção automática de inconsistências na base.",
        stack: ["Tauri", "TypeScript", "SQLite", "Claude API"],
        cover: "assets/Projetos/supplier_score_app.png",
        repo: null,
        media: [{ type: "img", src: "assets/Projetos/supplier_score_app.png" }]
      },
      {
        id: "pulsar",
        title: "Pulsar",
        category: "FG Assessoria Contábil",
        badge: "+67% vendas",
        filter: "data",
        summary: "Aplicação desktop para centralizar dados de clientes em PostgreSQL, gerar análises preditivas de propensão e automatizar comunicações.",
        impact: "Impulsionou vendas de certificados digitais de 87 para 145 (+67%) e elevou o ticket médio de R$ 196 para R$ 233.",
        stack: ["Python", "TypeScript", "PostgreSQL", "SQL"],
        cover: "assets/Projetos/pulsar.jpeg",
        repo: null,
        media: [{ type: "img", src: "assets/Projetos/pulsar.jpeg" }]
      }
    ],
    stack: [
      { title: "Linguagens", items: ["Python", "SQL", "TypeScript", "JavaScript (Node.js)", "Rust", "C#"] },
      { title: "Frameworks & Apps", items: ["Electron", "Tauri v2", "React", "PyQt6", "Flask", "NumPy"] },
      { title: "Dados & Cloud", items: ["AWS (S3, Lambda, DynamoDB, Aurora)", "PostgreSQL", "Oracle", "SQLite", "Power BI", "ETL", "Databricks", "Snowflake"] },
      { title: "Ferramentas & IA", items: ["Git & GitHub", "Docker", "Gemini API", "Claude API", "Excel Avançado (VBA)", "MapLibre GL / OSRM"] }
    ],
    education: [
      { title: "MBA, Engenharia de Software", org: "Escola Politécnica da USP", period: "12/2026 – 12/2028", done: false, logo: "assets/POLI_USP.png" },
      { title: "Tecnólogo, Análise e Desenvolvimento de Sistemas", org: "Universidade Presbiteriana Mackenzie", period: "06/2026 – 12/2028", done: false, logo: "assets/Mackenzie.png" },
      { title: "Bacharelado, Engenharia de Produção", org: "Universidade Cruzeiro do Sul", period: "02/2022 – 12/2026", done: true, logo: "assets/UNICSUL.png" }
    ],
    language: { name: "Inglês · B2 Intermediário", org: "United Idiomas" },
    certifications: [
      { title: "Fundamentos de Computação em Nuvem (AWS re/Start)", org: "Escola da Nuvem · 2026" },
      { title: "AWS Serverless, Data Streaming & Data Lakehouse", org: "AWS" },
      { title: "Google Data Analytics", org: "Google" },
      { title: "SQL Analytics on Databricks", org: "Databricks" },
      { title: "Databricks Fundamentals", org: "Databricks" },
      { title: "Data Engineering", org: "Snowflake" },
      { title: "Introduction to Generative AI", org: "AWS" },
      { title: "Lean Six Sigma Yellow Belt", org: "Melhoria de processos" }
    ],
    hobbies: [
      { icon: "book", title: "O Senhor dos Anéis & Sherlock Holmes", desc: "Fã de Tolkien e Conan Doyle. Gosto de boas histórias, mundos bem construídos e mistérios bem amarrados." },
      { icon: "cube3d", title: "Impressão 3D", desc: "Curto o processo inteiro: da modelagem 3D até a impressão, incluindo calibrar e ajustar as peças da impressora." },
      { icon: "rubik", title: "Cubo Mágico", desc: "Resolvo cubo mágico por hobby. Recorde atual de 42 segundos e melhorando." }
    ]
  };

  const CONCEPTS = [
    { file: "01-tech.html", num: "01", name: "Tech Engineering", desc: "Spotlight radial + matriz de dados animada" },
    { file: "02-graphite.html", num: "02", name: "Graphite SaaS", desc: "Luz especular superior + grid SaaS 3 colunas" },
    { file: "03-swiss.html", num: "03", name: "Swiss Editorial", desc: "Coluna índice sticky + linhas arquiteturais animadas" },
    { file: "04-cloud.html", num: "04", name: "Cloud & Pipeline", desc: "Fluxo de pipeline SVG reativo ao scroll" },
    { file: "05-cupertino.html", num: "05", name: "Cupertino Light", desc: "Bento claro + inclinação 3D sutil nos cards" },
    { file: "06-terminal.html", num: "06", name: "Terminal Systems", desc: "Decodificação de texto + janelas de processo" },
    { file: "07-aurora.html", num: "07", name: "Aurora Spatial", desc: "Malha aurora suave + spotlights de vidro" },
    { file: "08-editorial.html", num: "08", name: "Warm Humanist", desc: "Textura de papel + líderes pontilhados editoriais" },
    { file: "09-fintech.html", num: "09", name: "Fintech Analytics", desc: "Feixe diagonal + contadores numéricos animados" },
    { file: "10-blueprint.html", num: "10", name: "Blueprint Spec", desc: "Retículos + rotativos + telemetria de coordenada Y" }
  ];

  /* ---------------------------------------------------
   * Modal Controller (Single Responsibility)
   * --------------------------------------------------- */
  class ProjectModal {
    constructor() {
      this.el = null;
      this.project = null;
      this.index = 0;
    }

    ensure() {
      if (this.el) return;
      const wrap = document.createElement("div");
      wrap.className = "pmodal";
      wrap.innerHTML = `
        <div class="pmodal__backdrop" data-close></div>
        <div class="pmodal__dialog" role="dialog" aria-modal="true">
          <button class="pmodal__close" type="button" aria-label="Fechar" data-close>×</button>
          <div class="pmodal__eyebrow" data-cat></div>
          <h3 class="pmodal__title" data-title></h3>
          <div class="pmodal__grid">
            <div class="pmodal__stage-wrap">
              <div class="pmodal__stage" data-stage></div>
              <div class="pmodal__nav" data-nav>
                <button class="pmodal__btn" type="button" data-prev>← Anterior</button>
                <div class="pmodal__dots" data-dots></div>
                <button class="pmodal__btn" type="button" data-next>Próximo →</button>
              </div>
            </div>
            <dl class="pmodal__dl">
              <div><dt>O que é</dt><dd data-sum></dd></div>
              <div><dt>Impacto e Resultados</dt><dd data-imp></dd></div>
              <div><dt>Stack</dt><dd data-stk></dd></div>
              <div data-repo-wrap><dt>Links &amp; IA</dt><dd class="pmodal__links"><span data-repo></span><button class="repo-pill repo-pill--ai" type="button" data-ask-ai>${ICONS.terminal}<span>Perguntar à IA</span></button></dd></div>
            </dl>
          </div>
        </div>`;
      wrap.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => this.close()));
      wrap.querySelector("[data-prev]").addEventListener("click", () => this.go(this.index - 1));
      wrap.querySelector("[data-next]").addEventListener("click", () => this.go(this.index + 1));
      const askAiBtn = wrap.querySelector("[data-ask-ai]");
      if (askAiBtn) {
        askAiBtn.addEventListener("click", () => {
          const targetProject = this.project;
          this.close();
          if (targetProject && window.portfolioAssistant) {
            window.portfolioAssistant.askAboutProject(targetProject.id);
          }
        });
      }
      document.addEventListener("keydown", (e) => {
        if (!this.el || !this.el.classList.contains("is-open")) return;
        if (e.key === "Escape") this.close();
        if (e.key === "ArrowLeft") this.go(this.index - 1);
        if (e.key === "ArrowRight") this.go(this.index + 1);
      });
      document.body.appendChild(wrap);
      this.el = wrap;
    }

    open(id) {
      const p = DATA.projects.find((item) => item.id === id);
      if (!p) return;
      this.ensure();
      this.project = p;
      this.index = 0;

      this.el.querySelector("[data-cat]").textContent = `${p.category} · ${p.badge}`;
      this.el.querySelector("[data-title]").textContent = p.title;
      this.el.querySelector("[data-sum]").textContent = p.summary;
      this.el.querySelector("[data-imp]").textContent = p.impact;
      this.el.querySelector("[data-stk]").textContent = p.stack.join(", ") + ".";

      const repoEl = this.el.querySelector("[data-repo]");
      if (p.repo) {
        repoEl.innerHTML = `<a class="repo-pill" href="${p.repo}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>Ver no GitHub</span>${ICONS.arrowUpRight}</a>`;
      } else {
        repoEl.innerHTML = "";
      }

      this.renderSlide();
      this.el.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    go(nextIdx) {
      if (!this.project) return;
      this.pauseVideos();
      const len = this.project.media.length;
      this.index = ((nextIdx % len) + len) % len;
      this.renderSlide();
    }

    renderSlide() {
      const media = this.project.media;
      const item = media[this.index];
      const stage = this.el.querySelector("[data-stage]");
      stage.innerHTML = item.type === "video"
        ? `<video src="${item.src}" poster="${item.poster || ""}" controls playsinline preload="metadata"></video>`
        : `<img src="${item.src}" alt="${this.project.title}">`;

      const nav = this.el.querySelector("[data-nav]");
      nav.style.display = media.length > 1 ? "flex" : "none";
      const dots = this.el.querySelector("[data-dots]");
      dots.innerHTML = media.map((_, i) => `<button type="button" class="pmodal__dot ${i === this.index ? "is-active" : ""}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`).join("");
      dots.querySelectorAll("[data-idx]").forEach((d) => d.addEventListener("click", () => this.go(Number(d.dataset.idx))));
    }

    pauseVideos() {
      if (!this.el) return;
      this.el.querySelectorAll("video").forEach((v) => v.pause());
    }

    close() {
      if (!this.el) return;
      this.pauseVideos();
      this.el.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }

  /* ---------------------------------------------------
   * Navigation, Reveal & Switcher Pill
   * --------------------------------------------------- */
  class ChromeController {
    static init(currentFile) {
      this.bindNavbar();
      this.bindReveal();
      this.bindProjectTriggers();
      const isEmbed = new URLSearchParams(window.location.search).get("embed") === "1";
      if (!isEmbed) this.renderConceptPill(currentFile);
    }

    static bindNavbar() {
      const header = document.querySelector(".topbar");
      const bar = document.querySelector(".scroll-bar");
      const burger = document.querySelector(".nav-burger");
      const menu = document.querySelector(".nav-links");
      const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
      const sections = Array.from(document.querySelectorAll("main section[id]"));

      if (burger && menu) {
        burger.addEventListener("click", () => {
          const open = menu.classList.toggle("is-open");
          burger.classList.toggle("is-open", open);
          burger.setAttribute("aria-expanded", String(open));
        });
        menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
          menu.classList.remove("is-open");
          burger.classList.remove("is-open");
        }));
      }

      const onScroll = () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
        }
        if (sections.length && links.length) {
          const pos = window.scrollY + window.innerHeight * 0.36;
          let activeId = sections[0].id;
          sections.forEach((s) => { if (pos >= s.offsetTop) activeId = s.id; });
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${activeId}`));
        }
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    static bindReveal() {
      const els = Array.from(document.querySelectorAll(".reveal"));
      if (!("IntersectionObserver" in window)) {
        els.forEach((el) => el.classList.add("is-visible"));
        return;
      }
      const io = new IntersectionObserver((entries, obs) => {
        const vis = entries.filter((e) => e.isIntersecting);
        vis.forEach((entry, i) => {
          entry.target.style.transitionDelay = `${Math.min(i * 60, 320)}ms`;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.1 });
      els.forEach((el) => io.observe(el));
    }

    static bindProjectTriggers() {
      document.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-project-id]");
        if (!trigger) return;
        if (e.target.closest("a")) return;
        window.PortfolioModal.open(trigger.dataset.projectId);
      });
    }

    static renderConceptPill(currentFile) {
      const idx = CONCEPTS.findIndex((c) => c.file === currentFile);
      if (idx < 0) return;
      const prev = CONCEPTS[(idx - 1 + CONCEPTS.length) % CONCEPTS.length];
      const next = CONCEPTS[(idx + 1) % CONCEPTS.length];
      const cur = CONCEPTS[idx];
      const pill = document.createElement("aside");
      pill.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:400;display:flex;align-items:center;gap:5px;padding:6px 8px;border-radius:999px;background:rgba(9,13,24,.9);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(12px);font-family:Inter,system-ui,sans-serif;font-size:12px;color:#f8fafc;box-shadow:0 14px 36px rgba(0,0,0,.45)";
      const aStyle = "color:#e2e8f0;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.09);font-weight:600;text-decoration:none;white-space:nowrap";
      pill.innerHTML = `
        <a href="index.html" style="${aStyle}">⊞ 10 Temas</a>
        <a href="${prev.file}" style="${aStyle}" title="${prev.name}">‹</a>
        <span style="padding:0 6px;font-weight:700;color:#38bdf8;white-space:nowrap">${cur.num}/10 · ${cur.name}</span>
        <a href="${next.file}" style="${aStyle}" title="${next.name}">›</a>`;
      document.body.appendChild(pill);
    }
  }

  /* ---------------------------------------------------
   * Subtle, Well-Defined Theme-Pertinent Effects
   * --------------------------------------------------- */
  class ThemeEffects {
    static reduced() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    /* 1. Radial cursor spotlight across cards */
    static spotlight(selector = ".spot-card") {
      if (this.reduced()) return;
      document.body.classList.add("has-spotlight");
      document.addEventListener("pointermove", (e) => {
        document.querySelectorAll(selector).forEach((card) => {
          const r = card.getBoundingClientRect();
          if (e.clientY < r.top - 120 || e.clientY > r.bottom + 120) return;
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        });
      }, { passive: true });
    }

    /* 2. Subtle orthogonal data-grid pulses on canvas (Tech) */
    static techDataCanvas(canvasId, color = "34, 211, 238") {
      const canvas = document.getElementById(canvasId);
      if (!canvas || this.reduced()) return;
      const ctx = canvas.getContext("2d");
      const step = 44;
      let w = 0, h = 0;
      const pulses = Array.from({ length: 7 }, () => ({
        x: 0, y: 0, horiz: Math.random() > 0.5, speed: 0.7 + Math.random() * 0.8, len: 50 + Math.random() * 60
      }));
      const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        pulses.forEach((p) => {
          p.x = Math.floor((Math.random() * w) / step) * step;
          p.y = Math.floor((Math.random() * h) / step) * step;
        });
      };
      resize();
      window.addEventListener("resize", resize, { passive: true });

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        pulses.forEach((p) => {
          const grad = p.horiz
            ? ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y)
            : ctx.createLinearGradient(p.x, p.y - p.len, p.x, p.y);
          grad.addColorStop(0, `rgba(${color}, 0)`);
          grad.addColorStop(1, `rgba(${color}, 0.28)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          if (p.horiz) {
            ctx.moveTo(p.x - p.len, p.y);
            ctx.lineTo(p.x, p.y);
            p.x += p.speed;
            if (p.x - p.len > w) { p.x = 0; p.y = Math.floor((Math.random() * h) / step) * step; }
          } else {
            ctx.moveTo(p.x, p.y - p.len);
            ctx.lineTo(p.x, p.y);
            p.y += p.speed;
            if (p.y - p.len > h) { p.y = 0; p.x = Math.floor((Math.random() * w) / step) * step; }
          }
          ctx.stroke();
        });
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }

    /* 3. Animated hairline rules drawing across on scroll (Swiss) */
    static animatedRules(selector = ".swiss-rule") {
      const rules = document.querySelectorAll(selector);
      if (!rules.length) return;
      if (this.reduced() || !("IntersectionObserver" in window)) {
        rules.forEach((r) => r.classList.add("is-drawn"));
        return;
      }
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-drawn");
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.2 });
      rules.forEach((r) => io.observe(r));
    }

    /* 4. Scroll-driven timeline fill line (Cloud & Pipeline) */
    static scrollRail(containerSel, fillSel) {
      const box = document.querySelector(containerSel);
      const fill = document.querySelector(fillSel);
      if (!box || !fill) return;
      const update = () => {
        const r = box.getBoundingClientRect();
        const trigger = window.innerHeight * 0.62;
        const pct = Math.max(0, Math.min(1, (trigger - r.top) / Math.max(r.height, 1)));
        fill.style.transform = `scaleY(${pct.toFixed(3)})`;
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
    }

    /* 5. Subtle 2.2-degree 3D tilt on pointer hover (Cupertino) */
    static softTilt(selector = ".tilt-card") {
      if (this.reduced()) return;
      document.querySelectorAll(selector).forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          if (e.pointerType === "touch") return;
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-py * 3.2).toFixed(2)}deg) rotateY(${(px * 3.2).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener("pointerleave", () => {
          card.style.transform = "";
        });
      });
    }

    /* 6. Monospace character-decode effect on eyebrows (Terminal) */
    static textDecode(selector = ".eyebrow") {
      if (this.reduced() || !("IntersectionObserver" in window)) return;
      const chars = "01/_#<>[]=-+";
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = el.textContent;
          let step = 0;
          const timer = setInterval(() => {
            step += 1.6;
            el.textContent = target.split("").map((ch, idx) => {
              if (ch === " " || idx < step) return ch;
              return chars[Math.floor(Math.random() * chars.length)];
            }).join("");
            if (step >= target.length) {
              el.textContent = target;
              clearInterval(timer);
            }
          }, 26);
          obs.unobserve(el);
        });
      }, { threshold: 0.5 });
      document.querySelectorAll(selector).forEach((el) => io.observe(el));
    }

    /* 7. Smooth KPI counter roll-up */
    static counterRoll(selector = "[data-count]") {
      const els = document.querySelectorAll(selector);
      if (!els.length) return;
      const format = (el, val) => `${el.dataset.prefix || ""}${val.toLocaleString("pt-BR")}${el.dataset.suffix || ""}`;
      if (this.reduced() || !("IntersectionObserver" in window)) {
        els.forEach((el) => { el.textContent = format(el, Number(el.dataset.count)); });
        return;
      }
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const goal = Number(el.dataset.count) || 0;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / 950);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = format(el, Math.round(goal * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      }, { threshold: 0.4 });
      els.forEach((el) => io.observe(el));
    }

    /* 8. Blueprint coordinate readout */
    static blueprintTelemetry(targetId) {
      const el = document.getElementById(targetId);
      if (!el) return;
      const update = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = String(Math.round((window.scrollY / max) * 100)).padStart(3, "0");
        el.textContent = `Y:${pct}% · GRID:12C`;
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
    }
  }

  /* ---------------------------------------------------
   * Shared Section Helpers (Navbar, Hobbies, Contact, Footer)
   * --------------------------------------------------- */
  class CommonSections {
    static navbar(brandLabel, extraHtml = "") {
      return `
        <div class="scroll-bar"></div>
        <header class="topbar">
          <div class="topbar__inner">
            <a href="#hero" class="brand"><span class="brand__dot"></span><span>${brandLabel}</span></a>
            <nav class="nav-links" aria-label="Navegação principal">
              <a class="nav-link" href="#about">Sobre</a>
              <a class="nav-link" href="#experience">Experiência</a>
              <a class="nav-link" href="#projects">Projetos</a>
              <a class="nav-link" href="#stack">Stack</a>
              <a class="nav-link" href="#education">Formação</a>
              <a class="nav-link" href="#hobbies">Hobbies</a>
              <a class="nav-link" href="#contact">Contato</a>
              ${extraHtml}
            </nav>
            <button class="nav-burger" type="button" aria-label="Abrir menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </header>`;
    }

    static hobbies(eyebrow = "06 · Fora da tela") {
      return `
        <section class="sec" id="hobbies">
          <div class="container">
            <header class="sec-head reveal">
              <div><span class="eyebrow">${eyebrow}</span><h2 class="sec-title">Hobbies</h2></div>
            </header>
            <div class="hobbies-grid">
              ${DATA.hobbies.map((h) => `
                <article class="spot-card hobby-card tilt-card reveal">
                  <div class="hobby-icon">${ICONS[h.icon]}</div>
                  <h3>${h.title}</h3>
                  <p>${h.desc}</p>
                </article>`).join("")}
            </div>
          </div>
        </section>`;
    }

    static contact(eyebrow = "07 · Contato") {
      const p = DATA.profile;
      return `
        <section class="sec" id="contact">
          <div class="container">
            <header class="sec-head reveal">
              <div>
                <span class="eyebrow">${eyebrow}</span>
                <h2 class="sec-title">Vamos conversar</h2>
              </div>
            </header>
            <p class="reveal" style="color:var(--muted);max-width:54ch;margin:-1rem 0 1.75rem">
              Procurando alguém que entrega do requisito ao deploy? Respondo rápido por e-mail ou LinkedIn.
            </p>
            <div class="contact-grid">
              <a class="spot-card contact-card tilt-card reveal" href="mailto:${p.email}">
                <span class="contact-card__icon">${ICONS.mail}</span>
                <small>Email</small>
                <b>${p.email}</b>
              </a>
              <a class="spot-card contact-card tilt-card reveal" href="${p.linkedin}" target="_blank" rel="noopener noreferrer">
                <span class="contact-card__icon">${ICONS.linkedin}</span>
                <small>LinkedIn</small>
                <b>in/rafael-negrao-de-souza</b>
              </a>
              <a class="spot-card contact-card tilt-card reveal" href="${p.github}" target="_blank" rel="noopener noreferrer">
                <span class="contact-card__icon">${ICONS.github}</span>
                <small>GitHub</small>
                <b>github.com/RafaelNegrao</b>
              </a>
              <a class="spot-card contact-card tilt-card reveal" href="${p.resume}" download>
                <span class="contact-card__icon">${ICONS.download}</span>
                <small>Currículo</small>
                <b>Baixar PDF</b>
              </a>
            </div>
          </div>
        </section>
        <footer class="site-footer">
          <div class="container site-footer__inner">
            <span>© ${new Date().getFullYear()} ${p.name} · ${p.location}</span>
            <span>${p.availability}</span>
          </div>
        </footer>`;
    }
  }

  window.PORTFOLIO = { DATA, ICONS, CONCEPTS, ChromeController, ThemeEffects, CommonSections };
  window.PortfolioModal = new ProjectModal();
})();

const { DATA, ICONS, ThemeEffects } = window.PORTFOLIO;
const p = DATA.profile;

/* ---------------------------------------------------
 * 1. Interactive Tech Constellation Canvas
 * --------------------------------------------------- */
class ConstellationCanvas {
  constructor(id) {
    this.canvas = document.getElementById(id);
    if (!this.canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    this.ctx = this.canvas.getContext("2d");
    this.mouse = { x: -9999, y: -9999 };
    this.nodes = [];
    this.resize();
    window.addEventListener("resize", () => this.resize(), { passive: true });
    window.addEventListener("pointermove", (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; }, { passive: true });
    this.loop();
  }
  resize() {
    this.w = this.canvas.width = window.innerWidth;
    this.h = this.canvas.height = window.innerHeight;
    const count = Math.min(52, Math.max(22, Math.floor(this.w / 28)));
    this.nodes = Array.from({ length: count }, () => ({
      x: Math.random() * this.w, y: Math.random() * this.h,
      vx: (Math.random() - 0.5) * 0.26, vy: (Math.random() - 0.5) * 0.26,
      r: 1 + Math.random() * 1.15
    }));
  }
  loop() {
    const { ctx, w, h, nodes, mouse } = this;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      ctx.fillStyle = "rgba(125, 211, 252, 0.34)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();

      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 170) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - md / 170) * 0.26})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 128) {
          ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 128) * 0.09})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(() => this.loop());
  }
}

/* ---------------------------------------------------
 * 2. Expanding Blades Project Showcase
 * --------------------------------------------------- */
class BladesShowcase {
  constructor(projects) {
    this.projects = projects;
    this.active = 0;
  }

  render() {
    const host = document.getElementById("bladesHost");
    if (!host) return;
    host.innerHTML = this.projects.map((pr, i) => `
      <article class="blade ${i === this.active ? 'is-open' : ''}" data-blade="${i}">
        <img class="blade__bg" src="${pr.cover}" alt="${pr.title}" loading="lazy">
        <div class="blade__spine">
          <span class="blade__num">0${i + 1}</span>
          <span class="blade__vtitle">${pr.title.split("·")[0].trim()}</span>
          <span class="blade__vbadge">${pr.badge}</span>
        </div>
        <div class="blade__content">
          <div class="blade__meta">
            <span class="blade__cat">${pr.badge} · ${pr.category}</span>
            <h3 class="blade__title">${pr.title}</h3>
            <p class="blade__desc">${pr.summary}</p>
            <div class="tags">${pr.stack.slice(0, 5).map((s) => `<span class="tag">${s}</span>`).join("")}</div>
          </div>
          <div class="blade__actions">
            <button class="btn btn--pri" type="button" data-open-modal="${pr.id}" style="padding:0.62rem 1.15rem;font-size:0.82rem">Ver Galeria (${pr.media.length}) ↗</button>
            <button class="btn btn--ai" type="button" data-ask-project="${pr.id}">${ICONS.terminal} Perguntar à IA</button>
            ${pr.repo ? `<a class="btn" href="${pr.repo}" target="_blank" rel="noopener" style="padding:0.52rem 1.05rem;font-size:0.78rem">${ICONS.github} GitHub</a>` : ""}
          </div>
        </div>
      </article>`).join("");

    host.querySelectorAll("[data-blade]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("[data-open-modal]") || e.target.closest("[data-ask-project]")) return;
        if (window.portfolioAssistant && window.portfolioAssistant.tour.isActive()) {
          window.portfolioAssistant.stopTour();
        }
        const idx = Number(el.dataset.blade);
        if (window.innerWidth <= 860 || idx === this.active) {
          window.PortfolioModal.open(this.projects[idx].id);
        } else {
          this.select(idx);
        }
      });
    });

    let scrollSyncTimer = null;
    host.addEventListener("scroll", () => {
      if (window.innerWidth > 860) return;
      if (scrollSyncTimer) clearTimeout(scrollSyncTimer);
      scrollSyncTimer = setTimeout(() => {
        const cards = Array.from(host.querySelectorAll("[data-blade]"));
        const center = host.scrollLeft + host.clientWidth / 2;
        let closestIdx = this.active;
        let bestDist = Infinity;
        cards.forEach((card, i) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < bestDist) {
            bestDist = dist;
            closestIdx = i;
          }
        });
        if (closestIdx !== this.active) {
          this.active = closestIdx;
          cards.forEach((c, i) => c.classList.toggle("is-open", i === this.active));
          this.updateCounter();
        }
      }, 60);
    }, { passive: true });

    host.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.PortfolioModal.open(btn.dataset.openModal);
      });
    });

    host.querySelectorAll("[data-ask-project]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.portfolioAssistant) {
          window.portfolioAssistant.askAboutProject(btn.dataset.askProject);
        }
      });
    });

    this.updateCounter();
  }

  select(idx) {
    const n = this.projects.length;
    this.active = ((idx % n) + n) % n;
    const cards = document.querySelectorAll("[data-blade]");
    cards.forEach((el, i) => el.classList.toggle("is-open", i === this.active));
    if (window.innerWidth <= 860 && cards[this.active]) {
      const host = document.getElementById("bladesHost");
      const card = cards[this.active];
      if (host) {
        const targetLeft = card.offsetLeft - (host.clientWidth - card.offsetWidth) / 2;
        host.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
    this.updateCounter();
  }

  updateCounter() {
    const el = document.getElementById("bladeCounter");
    if (el) el.textContent = `${String(this.active + 1).padStart(2, "0")} / ${String(this.projects.length).padStart(2, "0")}`;
  }
}

/* ---------------------------------------------------
 * 3. Full-Page Section Scroller & Choreographed Stagger
 * --------------------------------------------------- */
class FullPageScroller {
  constructor(sections) {
    this.sections = Array.from(sections);
    this.currentIndex = 0;
    this.isAnimating = false;
    this.lockUntil = 0;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.dots = [];
  }

  isDesktopSnap() {
    const modalOpen = document.querySelector(".pmodal.is-open");
    return !this.reduced && !modalOpen && window.innerWidth > 860 && window.innerHeight > 660;
  }

  init() {
    this.assignStaggerDelays();
    this.bindEvents();
    this.setActive(0);
  }

  assignStaggerDelays() {
    this.sections.forEach((sec) => {
      sec.querySelectorAll(".anim").forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i * 75, 450)}ms`;
      });
    });
  }

  setActive(index) {
    this.currentIndex = index;
    this.sections.forEach((sec, i) => {
      sec.classList.toggle("is-current", i === index);
      if (i === index) sec.classList.add("is-seen");
    });
    document.querySelectorAll(".brand[data-go-sec], .nav-link[data-go-sec]").forEach((l) => {
      l.classList.toggle("is-active", Number(l.dataset.goSec) === index);
    });
  }

  scrollTo(index) {
    const clamped = Math.max(0, Math.min(this.sections.length - 1, index));
    const target = this.sections[clamped];
    if (!target) return;

    if (!this.isDesktopSnap()) {
      target.scrollIntoView({ behavior: "smooth" });
      this.setActive(clamped);
      return;
    }

    const startY = window.scrollY;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = Math.min(maxY, target.offsetTop);

    this.setActive(clamped);
    if (Math.abs(targetY - startY) < 2) return;

    this.isAnimating = true;
    const duration = 780;
    const t0 = performance.now();
    const easeInOutQuart = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);

    const step = (now) => {
      const progress = Math.min(1, (now - t0) / duration);
      window.scrollTo({ top: startY + (targetY - startY) * easeInOutQuart(progress), behavior: "instant" });
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        this.isAnimating = false;
        this.lockUntil = performance.now() + 170;
      }
    };
    requestAnimationFrame(step);
  }

  syncFromScroll() {
    const island = document.getElementById("navIsland");
    const bar = document.getElementById("scrollProgress");
    if (island) island.classList.toggle("is-scrolled", window.scrollY > 20);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    }
    if (this.isAnimating) return;

    const mid = window.scrollY + window.innerHeight * 0.45;
    let idx = 0;
    for (let i = 0; i < this.sections.length; i++) {
      if (mid >= this.sections[i].offsetTop) idx = i;
    }
    if (idx !== this.currentIndex) this.setActive(idx);
  }

  bindEvents() {
    window.addEventListener("wheel", (e) => {
      if (!this.isDesktopSnap()) return;
      if (e.target.closest(".ai-guide")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || Math.abs(e.deltaY) < 8) return;
      e.preventDefault();
      if (this.isAnimating || performance.now() < this.lockUntil) return;
      if (window.portfolioAssistant && window.portfolioAssistant.tour.isActive()) {
        window.portfolioAssistant.stopTour();
      }
      const dir = e.deltaY > 0 ? 1 : -1;
      this.scrollTo(this.currentIndex + dir);
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (document.querySelector(".pmodal.is-open")) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        if (!this.isDesktopSnap()) return;
        e.preventDefault();
        if (!this.isAnimating) this.scrollTo(this.currentIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        if (!this.isDesktopSnap()) return;
        e.preventDefault();
        if (!this.isAnimating) this.scrollTo(this.currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        blades.select(blades.active + 1);
      } else if (e.key === "ArrowLeft") {
        blades.select(blades.active - 1);
      }
    });

    window.addEventListener("scroll", () => this.syncFromScroll(), { passive: true });

    document.querySelectorAll("[data-go-sec]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        if (window.portfolioAssistant && window.portfolioAssistant.tour.isActive()) {
          window.portfolioAssistant.stopTour();
        }
        this.scrollTo(Number(link.dataset.goSec));
        document.getElementById("navLinks").classList.remove("is-open");
        document.getElementById("navBurger").classList.remove("is-open");
      });
    });

    /* Reliable section-visibility observer for free scroll / scrollbar / touch */
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-seen");
          if (this.isAnimating) return;
          const idx = this.sections.indexOf(en.target);
          if (idx >= 0 && idx !== this.currentIndex) {
            this.setActive(idx);
          }
        });
      }, { threshold: 0.52 });
      this.sections.forEach((s) => io.observe(s));
    }
  }
}

/* Render Page with Strictly Separated Sections */
document.getElementById("app").innerHTML = `
  <!-- 0. HERO -->
  <section class="fp-sec hero" id="hero" data-label="Início">
    <div class="container">
      <div class="hero-grid">
        <div class="anim">
          <p class="hero-name">${p.name}</p>
          <p class="hero-role">${p.role}</p>
          <h1>
            <span class="grad">Dados e sistemas que funcionam.</span>
            <span class="soft">Do banco até a tela.</span>
          </h1>
          <p class="hero__sub">${p.subhead}</p>
          <div class="btn-row">
            <a class="btn btn--pri" href="#projects" data-go-sec="1">Ver Projetos</a>
            <a class="btn" href="#contact" data-go-sec="7">Entrar em Contato</a>
          </div>
          <div class="hero-links">
            <a href="${p.github}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>
            <a href="${p.linkedin}" target="_blank" rel="noopener">${ICONS.linkedin} LinkedIn</a>
            <a href="${p.resume}" download>${ICONS.download} Currículo (PDF)</a>
          </div>
        </div>
        <div class="portrait-stage anim">
          <div class="portrait-frame"><img src="${p.photo}" alt="${p.name}"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- 1. PROJETOS (LÂMINAS) -->
  <section class="fp-sec" id="projects" data-label="Projetos">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 01 · Projetos</span>
          <h2 class="sec-title">Sistemas em produção</h2>
        </div>
        <div class="blade-nav">
          <button class="icon-btn" type="button" id="bPrev" aria-label="Projeto anterior">←</button>
          <span class="blade-counter" id="bladeCounter">01 / 07</span>
          <button class="icon-btn" type="button" id="bNext" aria-label="Próximo projeto">→</button>
        </div>
      </header>
      <div class="blades anim" id="bladesHost"></div>
    </div>
  </section>

  <!-- 2. SOBRE & STACK -->
  <section class="fp-sec" id="about" data-label="Sobre">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 02 · Sobre &amp; Stack</span>
          <h2 class="sec-title">Engenharia com visão de operação</h2>
        </div>
      </header>
      <div class="about-grid">
        <div class="about-prose anim">${p.aboutParagraphs.map((t) => `<p>${t}</p>`).join("")}</div>
        <aside class="spot stack-panel anim">
          <div class="stack-tabs">
            ${DATA.stack.map((s, i) => `<button type="button" class="stack-tab ${i===0?'is-active':''}" onclick="renderStackTab(${i})">${s.title}</button>`).join("")}
          </div>
          <div class="stack-items" id="stackItems"></div>
        </aside>
      </div>
    </div>
  </section>

  <!-- 3. EXPERIÊNCIA PROFISSIONAL (SEPARADA) -->
  <section class="fp-sec" id="experience" data-label="Experiência">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 03 · Carreira</span>
          <h2 class="sec-title">Experiência profissional</h2>
        </div>
      </header>
      <div class="tl">
        ${DATA.experience.map((e) => `
          <div class="tl-row anim">
            <span class="tl-dot ${e.current ? 'now' : ''}" aria-hidden="true"></span>
            <div class="spot tl-item">
              <div><b>${e.role}</b><small>${e.company}</small></div>
              <time>${e.period}</time>
            </div>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <!-- 4. FORMAÇÃO ACADÊMICA (SEPARADA) -->
  <section class="fp-sec" id="education" data-label="Formação">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 04 · Formação</span>
          <h2 class="sec-title">Formação acadêmica</h2>
        </div>
        <div class="lang-pill">
          <span class="lang-pill__code">EN</span>
          <div>
            <b style="font-size:0.86rem;display:block;line-height:1.2">${DATA.language.name}</b>
            <small style="font-size:0.74rem;color:var(--muted)">${DATA.language.org}</small>
          </div>
        </div>
      </header>
      <div class="tl tl--edu">
        ${DATA.education.map((ed) => `
          <div class="tl-row anim">
            <span class="tl-dot ${ed.done ? 'done' : 'prog'}" title="${ed.done ? 'Concluído' : 'Em andamento'}">${ed.done ? ICONS.check : `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6v6l4 2"/></svg>`}</span>
            <div class="spot tl-item">
              <div style="display:flex;align-items:center;gap:1rem;min-width:0">
                <img class="edu-logo" src="${ed.logo}" alt="${ed.org}" loading="lazy">
                <div style="min-width:0"><b>${ed.title}</b><small>${ed.org}</small></div>
              </div>
              <time>${ed.period}</time>
            </div>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <!-- 5. CERTIFICAÇÕES (SEPARADA) -->
  <section class="fp-sec" id="certifications" data-label="Certificações">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 05 · Credenciais</span>
          <h2 class="sec-title">Certificações</h2>
        </div>
      </header>
      <div class="certs-grid" id="certsGrid">
        ${DATA.certifications.map((c) => `
          <div class="spot cert-card anim">
            <b>${c.title}</b>
            <small>${c.org}</small>
          </div>`).join("")}
      </div>
      <button class="certs-more" id="certsToggle" type="button" aria-expanded="false">Ver todas (${DATA.certifications.length}) ↓</button>
    </div>
  </section>

  <!-- 6. HOBBIES -->
  <section class="fp-sec" id="hobbies" data-label="Hobbies">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 06 · Fora da Tela</span>
          <h2 class="sec-title">Hobbies</h2>
        </div>
      </header>
      <div class="hobbies">
        ${DATA.hobbies.map((h) => `
          <article class="spot hobby anim">
            <div class="hobby-ic">${ICONS[h.icon]}</div>
            <h3>${h.title}</h3>
            <p>${h.desc}</p>
          </article>`).join("")}
      </div>
    </div>
  </section>

  <!-- 7. CONTATO (4 cards como antes) -->
  <section class="fp-sec" id="contact" data-label="Contato">
    <div class="container">
      <header class="sec-head anim">
        <div>
          <span class="eyebrow">// 07 · Contato</span>
          <h2 class="sec-title">Vamos conversar</h2>
        </div>
      </header>
      <p class="contact-lead anim">Procurando alguém que entrega do requisito ao deploy? Respondo rápido por e-mail ou LinkedIn.</p>
      <div class="contact-grid">
        <a class="spot contact-card anim" href="mailto:${p.email}">
          <span class="contact-card__ic">${ICONS.mail}</span>
          <small>Email</small>
          <b>${p.email}</b>
        </a>
        <a class="spot contact-card anim" href="${p.linkedin}" target="_blank" rel="noopener">
          <span class="contact-card__ic">${ICONS.linkedin}</span>
          <small>LinkedIn</small>
          <b>in/rafael-negrao-de-souza</b>
        </a>
        <a class="spot contact-card anim" href="${p.github}" target="_blank" rel="noopener">
          <span class="contact-card__ic">${ICONS.github}</span>
          <small>GitHub</small>
          <b>github.com/RafaelNegrao</b>
        </a>
        <a class="spot contact-card anim" href="https://wa.me/5511971872108" target="_blank" rel="noopener">
          <span class="contact-card__ic">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </span>
          <small>WhatsApp</small>
          <b>+55 (11) 97187-2108</b>
        </a>
      </div>
      <div class="foot-line anim">
        <span>© ${new Date().getFullYear()} ${p.name}</span>
        <span class="foot-visits" id="visitCounter" title="Visitas únicas" aria-label="Visitas únicas" hidden>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <span id="visitCount">0</span>
        </span>
      </div>
    </div>
  </section>
`;

/* Stack Tab & Copy Helpers */
function renderStackTab(idx) {
  const s = DATA.stack[idx];
  document.getElementById("stackItems").innerHTML = s.items.map((i) => `<span class="stack-chip">${i}</span>`).join("");
  document.querySelectorAll(".stack-tab").forEach((t, i) => t.classList.toggle("is-active", i === idx));
}
function copyEmail(btn) {
  navigator.clipboard.writeText(p.email).then(() => {
    const prev = btn.textContent;
    btn.textContent = "✓ Email copiado!";
    setTimeout(() => { btn.textContent = prev; }, 2200);
  });
}

/* Mobile Menu */
document.getElementById("navBurger").addEventListener("click", () => {
  const open = document.getElementById("navLinks").classList.toggle("is-open");
  document.getElementById("navBurger").classList.toggle("is-open", open);
});

/* Mobile Certifications Expand Toggle */
const certsToggleBtn = document.getElementById("certsToggle");
const certsGridEl = document.getElementById("certsGrid");
if (certsToggleBtn && certsGridEl) {
  certsToggleBtn.addEventListener("click", () => {
    const expanded = certsGridEl.classList.toggle("is-expanded");
    certsToggleBtn.setAttribute("aria-expanded", String(expanded));
    certsToggleBtn.textContent = expanded ? "Mostrar menos ↑" : `Ver todas (${DATA.certifications.length}) ↓`;
  });
}

/* ---------------------------------------------------
 * 4. Technical & Recruiter AI Assistant (SOLID / OOP)
 *    - Contextual project architecture Q&A
 *    - Job-description fit evaluation
 *    - Non-intrusive deep-link navigation
 * --------------------------------------------------- */
class MessageFormatter {
  static escape(raw) {
    return String(raw || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  static inline(escaped) {
    return escaped
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  static toHtml(raw) {
    const lines = MessageFormatter.escape(raw).split(/\r?\n/);
    const blocks = [];
    let listItems = [];

    const flushList = () => {
      if (listItems.length) {
        blocks.push(`<ul>${listItems.map((li) => `<li>${li}</li>`).join("")}</ul>`);
        listItems = [];
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }
      const bullet = line.match(/^[-*•]\s+(.+)/);
      if (bullet) {
        listItems.push(MessageFormatter.inline(bullet[1]));
      } else {
        flushList();
        blocks.push(`<p>${MessageFormatter.inline(line)}</p>`);
      }
    }
    flushList();
    return blocks.join("") || `<p>${MessageFormatter.inline(MessageFormatter.escape(raw))}</p>`;
  }
}

class AutoTourEngine {
  constructor(steps, callbacks) {
    this.steps = steps;
    this.callbacks = callbacks;
    this.index = -1;
    this.isPaused = false;
    this.elapsedMs = 0;
    this.lastTick = 0;
    this.rafId = null;
    this.actionTimer = null;
  }

  isActive() {
    return this.index >= 0;
  }

  start() {
    this.stop(false);
    this.index = 0;
    this.isPaused = false;
    this.callbacks.onStateChange(true);
    this.enterStep();
  }

  stop(notifyFinish = false) {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.actionTimer) clearTimeout(this.actionTimer);
    this.rafId = null;
    this.actionTimer = null;
    const wasActive = this.index >= 0;
    this.index = -1;
    this.isPaused = false;
    this.elapsedMs = 0;
    if (wasActive) {
      this.callbacks.onStateChange(false, notifyFinish);
    }
  }

  togglePause() {
    if (!this.isActive()) return;
    this.isPaused = !this.isPaused;
    if (!this.isPaused) {
      this.lastTick = performance.now();
      this.tick();
    }
    this.callbacks.onPauseChange(this.isPaused);
  }

  jump(delta) {
    if (!this.isActive()) return;
    const next = this.index + delta;
    if (next < 0) return;
    if (next >= this.steps.length) {
      this.stop(true);
      return;
    }
    this.index = next;
    this.enterStep();
  }

  enterStep() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.actionTimer) clearTimeout(this.actionTimer);
    const step = this.steps[this.index];
    this.elapsedMs = 0;
    this.lastTick = performance.now();

    this.callbacks.onStepEnter(step, this.index, this.steps.length, this.isPaused);
    this.actionTimer = setTimeout(() => {
      if (this.isActive() && this.steps[this.index] === step) {
        this.callbacks.onStepFocus(step);
      }
    }, step.focusDelayMs || 380);

    if (!this.isPaused) {
      this.tick();
    }
  }

  tick() {
    if (!this.isActive() || this.isPaused) return;
    const now = performance.now();
    this.elapsedMs += now - this.lastTick;
    this.lastTick = now;

    const step = this.steps[this.index];
    const progress = Math.min(1, this.elapsedMs / step.durationMs);
    const remainingSec = Math.max(1, Math.ceil((step.durationMs - this.elapsedMs) / 1000));
    this.callbacks.onTick(this.index, progress, remainingSec);

    if (progress >= 1) {
      if (this.index + 1 < this.steps.length) {
        this.index += 1;
        this.enterStep();
      } else {
        this.stop(true);
      }
      return;
    }
    this.rafId = requestAnimationFrame(() => this.tick());
  }
}

const AUTO_TOUR_STEPS = [
  {
    sec: 0,
    title: "Início · Perfil",
    durationMs: 5500,
    focusDelayMs: 250,
    highlight: ".portrait-frame",
    text: "**Rafael** é Engenheiro de Dados Jr. e constrói soluções ponta a ponta — de pipelines SQL/Python e nuvem AWS até aplicações desktop em produção."
  },
  {
    sec: 1,
    blade: "cashfy",
    title: "Projetos · Cashfy",
    durationMs: 7000,
    focusDelayMs: 520,
    highlight: "[data-blade='0']",
    text: "**Cashfy**: sistema desktop offline-first de fluxo de caixa com projeção de 1 a 12 meses, sincronização na **AWS** e mentor financeiro com **Google Gemini**."
  },
  {
    sec: 1,
    blade: "tagify",
    title: "Projetos · Tagify",
    durationMs: 6500,
    focusDelayMs: 420,
    highlight: "[data-blade='1']",
    text: "**Tagify**: plataforma industrial com sincronização serverless na **AWS** que imprime mais de **5.000 etiquetas/dia** em operação real."
  },
  {
    sec: 1,
    blade: "rumo",
    title: "Projetos · Rumo",
    durationMs: 7000,
    focusDelayMs: 420,
    highlight: "[data-blade='4']",
    text: "**Rumo**: otimizador de rotas em **Tauri v2 + Rust** com matriz viária N×N e algoritmos combinatórios + IA, reduzindo **23% no consumo de diesel**."
  },
  {
    sec: 2,
    stackTab: 2,
    title: "Sobre & Stack",
    durationMs: 6500,
    focusDelayMs: 480,
    highlight: ".stack-panel",
    text: "Unindo vivência real de operação industrial com **Python, SQL, ETL, Power BI** e arquitetura serverless na **AWS** (S3, Lambda, DynamoDB e Aurora)."
  },
  {
    sec: 3,
    title: "Experiência · Carreira",
    durationMs: 6200,
    focusDelayMs: 480,
    highlight: "#experience .tl-item",
    text: "Atua em **Data Analytics na Cummins Inc**, substituindo mais de 15 planilhas críticas por pipelines Python/Oracle e sistemas internos auditáveis."
  },
  {
    sec: 4,
    title: "Formação Acadêmica",
    durationMs: 6200,
    focusDelayMs: 480,
    highlight: "#education .tl-item",
    text: "Engenheiro de Produção formado, cursando **ADS no Mackenzie** e **MBA em Engenharia de Software na Poli-USP**, com **Inglês B2**."
  },
  {
    sec: 5,
    title: "Certificações",
    durationMs: 6000,
    focusDelayMs: 480,
    highlight: "#certifications .cert-card",
    text: "Credenciais práticas em **AWS re/Start**, AWS Serverless & Data Lakehouse, **Databricks**, **Snowflake** e Google Data Analytics."
  },
  {
    sec: 7,
    title: "Contato",
    durationMs: 5500,
    focusDelayMs: 480,
    highlight: "#contact .contact-card",
    text: "Apresentação concluída! Você pode falar direto por **Email, LinkedIn, GitHub ou WhatsApp** — ou usar o campo abaixo para tirar dúvidas e testar aderência a uma vaga."
  }
];

class JobUrlExtractor {
  static MAX_CHARS = 5500;
  static READER_PREFIX = "https://r.jina.ai/";

  static findUrl(text) {
    const match = String(text || "").match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/i);
    return match ? match[0].replace(/[),.;]+$/, "") : null;
  }

  static cleanText(raw) {
    const cleaned = String(raw || "")
      .replace(/\r/g, "")
      .replace(/^URL Source:.*$/gm, "")
      .replace(/^Markdown Content:\s*$/gm, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const lines = cleaned
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !/^(ir para|pular para|cookies|política de privacidade|termos de uso|compartilhar vaga|candidatar-se)/i.test(l));

    return lines.join("\n").slice(0, JobUrlExtractor.MAX_CHARS);
  }

  static async fetchText(url, signal) {
    const res = await fetch(`${JobUrlExtractor.READER_PREFIX}${url}`, {
      headers: { Accept: "text/plain" },
      signal
    });
    if (!res.ok) {
      throw new Error("SITE_BLOCKED");
    }
    const raw = JobUrlExtractor.cleanText(await res.text());
    if (raw.length < 100 || /sign in to view|faça login para|captcha|access denied|verify you are human/i.test(raw.slice(0, 800))) {
      throw new Error("SITE_BLOCKED");
    }
    return raw;
  }
}

class JobFileExtractor {
  static MAX_CHARS = 6500;
  static PDFJS_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  static PDFJS_WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  static async extract(file) {
    if (!file) throw new Error("Nenhum arquivo selecionado.");
    if (file.size > 8 * 1024 * 1024) throw new Error("Arquivo muito grande (máximo 8 MB).");

    const name = String(file.name || "").toLowerCase();
    let text = "";

    if (name.endsWith(".pdf") || file.type === "application/pdf") {
      text = await JobFileExtractor.readPdf(file);
    } else if (name.endsWith(".docx") || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      text = await JobFileExtractor.readDocx(file);
    } else if (name.endsWith(".txt") || name.endsWith(".md") || name.endsWith(".csv") || file.type.startsWith("text/")) {
      text = await file.text();
    } else {
      throw new Error("Formato não suportado. Use .pdf, .docx, .txt ou .md.");
    }

    const cleaned = text.replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    if (!cleaned) throw new Error("Não foi possível extrair texto legível deste arquivo.");
    return cleaned.slice(0, JobFileExtractor.MAX_CHARS);
  }

  static async loadPdfJs() {
    if (window.pdfjsLib) return window.pdfjsLib;
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = JobFileExtractor.PDFJS_URL;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Não foi possível carregar o leitor de PDF."));
      document.head.appendChild(s);
    });
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = JobFileExtractor.PDFJS_WORKER_URL;
    return window.pdfjsLib;
  }

  static async readPdf(file) {
    const pdfjs = await JobFileExtractor.loadPdfJs();
    const buf = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: buf }).promise;
    const pages = Math.min(pdf.numPages, 12);
    const parts = [];
    for (let i = 1; i <= pages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      parts.push(content.items.map((item) => item.str).join(" "));
    }
    return parts.join("\n\n");
  }

  static async readDocx(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const view = new DataView(bytes.buffer);
    let offset = 0;

    while (offset + 30 < bytes.length) {
      if (view.getUint32(offset, true) !== 0x04034b50) break;
      const compression = view.getUint16(offset + 8, true);
      const compSize = view.getUint32(offset + 18, true);
      const nameLen = view.getUint16(offset + 26, true);
      const extraLen = view.getUint16(offset + 28, true);
      const entryName = new TextDecoder().decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
      const dataStart = offset + 30 + nameLen + extraLen;
      const dataEnd = dataStart + compSize;

      if (entryName === "word/document.xml") {
        const raw = bytes.subarray(dataStart, dataEnd);
        let xmlBytes = raw;
        if (compression === 8) {
          if (typeof DecompressionStream === "undefined") {
            throw new Error("Seu navegador não suporta leitura nativa de .docx. Use .pdf ou .txt.");
          }
          const ds = new DecompressionStream("deflate-raw");
          const writer = ds.writable.getWriter();
          writer.write(raw);
          writer.close();
          xmlBytes = new Uint8Array(await new Response(ds.readable).arrayBuffer());
        }
        const xml = new TextDecoder("utf-8").decode(xmlBytes);
        return xml
          .replace(/<\/w:p>/g, "\n")
          .replace(/<[^>]+>/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, "\"");
      }
      offset = dataEnd;
    }
    throw new Error("Conteúdo não encontrado no arquivo .docx.");
  }
}

class PortfolioAssistant {
  constructor(apiUrl, scrollerRef, bladesRef) {
    this.apiUrl = apiUrl;
    this.scroller = scrollerRef;
    this.blades = bladesRef;
    this.history = [];
    this.isBusy = false;
    this.isJobFitMode = false;
    this.attachedFile = null;
    this.abortController = null;
    this.focusTimer = null;

    this.panel = document.getElementById("aiGuide");
    this.fab = document.getElementById("aiFab");
    this.titleEl = document.getElementById("aiTitle");
    this.feed = document.getElementById("aiFeed");
    this.clearBtn = document.getElementById("aiClear");
    this.tourBtn = document.getElementById("aiTourBtn");
    this.minBtn = document.getElementById("aiMin");
    this.form = document.getElementById("aiForm");
    this.input = document.getElementById("aiInput");
    this.sendBtn = document.getElementById("aiSend");
    this.attachBtn = document.getElementById("aiAttachBtn");
    this.fileInput = document.getElementById("aiFileInput");
    this.fileChip = document.getElementById("aiFileChip");
    this.fileNameEl = document.getElementById("aiFileName");
    this.fileRemoveBtn = document.getElementById("aiFileRemove");

    this.tour = new AutoTourEngine(AUTO_TOUR_STEPS, {
      onStateChange: (running, finished) => this.handleTourState(running, finished),
      onStepEnter: (step, idx, total, paused) => this.handleTourStep(step, idx, total, paused),
      onStepFocus: (step) => this.handleTourFocus(step),
      onTick: (idx, progress, remSec) => this.handleTourTick(idx, progress, remSec),
      onPauseChange: (paused) => this.handleTourPause(paused)
    });
  }

  init() {
    this.fab.addEventListener("click", () => this.open());
    this.minBtn.addEventListener("click", () => this.close());
    this.clearBtn.addEventListener("click", () => this.reset());
    this.tourBtn.addEventListener("click", () => {
      if (this.tour.isActive()) this.stopTour();
      else this.startTour();
    });

    this.attachBtn.addEventListener("click", () => this.fileInput.click());
    this.fileInput.addEventListener("change", () => {
      if (this.fileInput.files && this.fileInput.files[0]) {
        this.attachJobFile(this.fileInput.files[0]);
      }
      this.fileInput.value = "";
    });
    this.fileRemoveBtn.addEventListener("click", () => this.clearAttachment());

    this.input.addEventListener("input", () => this.autoResizeInput());
    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.submitInput();
      }
    });
    this.input.addEventListener("paste", (e) => {
      const files = e.clipboardData && e.clipboardData.files;
      if (files && files.length > 0) {
        e.preventDefault();
        this.attachJobFile(files[0]);
      }
    });

    this.panel.addEventListener("dragover", (e) => {
      e.preventDefault();
      this.panel.classList.add("is-dragover");
    });
    this.panel.addEventListener("dragleave", () => this.panel.classList.remove("is-dragover"));
    this.panel.addEventListener("drop", (e) => {
      e.preventDefault();
      this.panel.classList.remove("is-dragover");
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) this.attachJobFile(file);
    });

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (this.isBusy) {
        this.abortQuery();
        return;
      }
      this.submitInput();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (this.panel.classList.contains("is-min")) this.open();
        else this.close();
      } else if (e.key === "Escape" && !this.panel.classList.contains("is-min")) {
        if (this.isBusy) {
          this.abortQuery();
        } else if (this.tour.isActive()) {
          this.stopTour();
        } else if (!document.querySelector(".pmodal.is-open")) {
          this.close();
        }
      }
    });

    this.renderWelcome();
  }

  autoResizeInput() {
    this.input.style.height = "36px";
    const next = Math.min(this.input.scrollHeight, 120);
    this.input.style.height = `${Math.max(36, next)}px`;
    this.input.style.overflowY = this.input.scrollHeight > 120 ? "auto" : "hidden";
  }

  async attachJobFile(file) {
    if (this.tour.isActive()) {
      this.tour.stop(false);
      this.feed.innerHTML = "";
    }
    this.fileChip.classList.add("is-visible");
    this.fileNameEl.textContent = `Lendo ${file.name}...`;
    this.fileRemoveBtn.disabled = true;

    try {
      const text = await JobFileExtractor.extract(file);
      this.attachedFile = { name: file.name, text };
      this.isJobFitMode = true;
      const kb = (text.length / 1000).toFixed(1);
      this.fileNameEl.textContent = `${file.name} (${kb}k caracteres)`;
      this.input.placeholder = "Observação opcional e enviar...";
      this.input.focus();
    } catch (err) {
      this.clearAttachment();
      this.appendBotMessage(err.message || "Erro ao ler o arquivo da vaga.");
    } finally {
      this.fileRemoveBtn.disabled = false;
    }
  }

  clearAttachment() {
    this.attachedFile = null;
    this.fileChip.classList.remove("is-visible");
    this.fileNameEl.textContent = "";
    if (!this.isJobFitMode) {
      this.input.placeholder = "Pergunte ou cole uma vaga...";
    }
  }

  open() {
    this.fab.classList.remove("is-visible");
    this.panel.classList.remove("is-min");
  }

  close() {
    this.stopTour();
    this.panel.classList.add("is-min");
    this.fab.classList.add("is-visible");
    this.clearHighlight();
  }

  startTour() {
    if (this.isBusy) return;
    this.open();
    this.clearBtn.classList.remove("is-visible");
    this.tour.start();
  }

  stopTour() {
    this.tour.stop(false);
  }

  handleTourState(running, finished = false) {
    this.panel.classList.toggle("is-touring", running);
    this.tourBtn.classList.toggle("is-running", running);
    this.tourBtn.textContent = running ? "■ Parar" : "▶ Guiar";
    this.titleEl.textContent = running ? "Apresentação automática" : "Assistente";
    if (!running) {
      this.clearHighlight();
      if (finished) {
        this.feed.innerHTML = "";
        this.appendBotMessage(
          "Apresentação concluída! Quer aprofundar em algum projeto, testar **aderência a uma vaga** ou fazer uma pergunta específica?",
          [
            { label: "Avaliar aderência a uma vaga", kind: "starter", run: () => this.promptJobFit() },
            { label: "Quais projetos usam AWS?", kind: "starter", run: () => this.sendQuery("Quais projetos do Rafael usam AWS e como a arquitetura foi construída?") },
            { label: "▶ Repetir apresentação", kind: "starter", run: () => this.startTour() }
          ]
        );
      } else if (!this.history.length) {
        this.renderWelcome();
      }
    }
  }

  handleTourStep(step, idx, total, paused) {
    this.clearHighlight();
    this.scroller.scrollTo(step.sec);
    if (step.blade) {
      const bIdx = DATA.projects.findIndex((item) => item.id === step.blade);
      if (bIdx >= 0) this.blades.select(bIdx);
    }
    if (typeof step.stackTab === "number") {
      renderStackTab(step.stackTab);
    }

    const totalSec = Math.ceil(step.durationMs / 1000);
    const segsHtml = Array.from({ length: total }, (_, i) => `
      <div class="ai-tour-seg ${i < idx ? "is-done" : ""}" data-tour-seg="${i}">
        <div class="ai-tour-seg__fill"></div>
      </div>`).join("");

    this.feed.innerHTML = `
      <div class="ai-tour-card">
        <div class="ai-tour-meta">
          <span>${String(idx + 1).padStart(2, "0")}/${String(total).padStart(2, "0")} · ${MessageFormatter.escape(step.title)}</span>
          <span class="ai-tour-timer" id="aiTourClock">${paused ? "Pausado" : `${totalSec}s`}</span>
        </div>
        <div class="ai-tour-segments">${segsHtml}</div>
        <div class="ai-tour-text">${MessageFormatter.toHtml(step.text)}</div>
        <div class="ai-tour-nav">
          <button type="button" class="ai-tour-ctrl" id="aiTourPause">${paused ? "▶ Continuar" : "⏸ Pausar"}</button>
          <div style="display:flex;gap:0.35rem">
            ${idx > 0 ? `<button type="button" class="ai-tour-ctrl" id="aiTourPrev">←</button>` : ""}
            <button type="button" class="ai-tour-ctrl" id="aiTourNext">${idx < total - 1 ? "Próxima →" : "Concluir ✓"}</button>
          </div>
        </div>
      </div>`;

    document.getElementById("aiTourPause").addEventListener("click", () => this.tour.togglePause());
    const prevBtn = document.getElementById("aiTourPrev");
    if (prevBtn) prevBtn.addEventListener("click", () => this.tour.jump(-1));
    document.getElementById("aiTourNext").addEventListener("click", () => this.tour.jump(1));
  }

  handleTourFocus(step) {
    if (!step.highlight) return;
    const el = document.querySelector(step.highlight);
    if (el && window.innerWidth <= 860) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    this.highlightElement(el, step.durationMs + 400);
  }

  handleTourTick(idx, progress, remSec) {
    const segFill = this.feed.querySelector(`[data-tour-seg="${idx}"] .ai-tour-seg__fill`);
    if (segFill) segFill.style.transform = `scaleX(${progress.toFixed(3)})`;
    const clockEl = document.getElementById("aiTourClock");
    if (clockEl) clockEl.textContent = `${remSec}s`;
  }

  handleTourPause(paused) {
    const pauseBtn = document.getElementById("aiTourPause");
    const clockEl = document.getElementById("aiTourClock");
    if (pauseBtn) pauseBtn.textContent = paused ? "▶ Continuar" : "⏸ Pausar";
    if (clockEl && paused) clockEl.textContent = "Pausado";
  }

  reset() {
    if (this.isBusy) return;
    this.stopTour();
    this.history = [];
    this.isJobFitMode = false;
    this.clearAttachment();
    this.input.value = "";
    this.autoResizeInput();
    this.input.placeholder = "Pergunte ou cole uma vaga...";
    this.clearBtn.classList.remove("is-visible");
    this.clearHighlight();
    this.renderWelcome();
  }

  renderWelcome() {
    this.feed.innerHTML = "";
    this.appendBotMessage(
      "Posso **apresentar o portfólio automaticamente** seção por seção, explicar a arquitetura dos **7 projetos** ou cruzar seu perfil de vaga com a experiência do Rafael.",
      [
        { label: "▶ Iniciar apresentação automática", kind: "starter", run: () => this.startTour() },
        { label: "Avaliar aderência a uma vaga", kind: "starter", run: () => this.promptJobFit() },
        { label: "Quais projetos usam AWS?", kind: "starter", run: () => this.sendQuery("Quais projetos do Rafael usam AWS e como a arquitetura foi construída?") },
        { label: "Experiência com Python, SQL e ETL", kind: "starter", run: () => this.sendQuery("Qual é a experiência prática do Rafael com Python, SQL, pipelines de ETL e Power BI?") }
      ]
    );
  }

  promptJobFit() {
    this.isJobFitMode = true;
    this.clearBtn.classList.add("is-visible");
    this.input.placeholder = "Cole o link, texto ou anexe arquivo...";
    this.appendBotMessage(
      "Cole o **link público da vaga**, a **descrição em texto** ou **anexe/cole um arquivo** (`.pdf`, `.docx`, `.txt`, `.md`) — ou teste com um perfil rápido:",
      [
        { label: "Anexar arquivo da vaga", kind: "starter", run: () => this.fileInput.click() },
        { label: "Engenheiro de Dados Jr. (Python, SQL, AWS, ETL)", kind: "starter", run: () => this.evaluateRole("Engenheiro de Dados Júnior com Python, SQL, pipelines ETL, modelagem de dados e AWS (S3, Lambda, Lakehouse).") },
        { label: "Analista de Dados / BI (SQL, Power BI, Python)", kind: "starter", run: () => this.evaluateRole("Analista de Dados / BI com SQL avançado, Power BI, automação em Python e indicadores operacionais.") },
        { label: "Dev de Sistemas & Automação (TypeScript, Rust/Electron, IA)", kind: "starter", run: () => this.evaluateRole("Desenvolvedor de aplicações internas e automação com TypeScript, Node.js, apps desktop offline-first e integração com LLMs/IA.") }
      ]
    );
    this.input.focus();
  }

  buildJobFitPrompt(jobContent) {
    return [
      "Analise esta vaga para o Rafael (sempre em 3ª pessoa, chamando apenas de Rafael) usando EXATAMENTE estes 4 blocos em Markdown com lista de bullets:",
      "**Sobre a vaga:** resumo curto do cargo e escopo.",
      "**Pontos alinhados:**",
      "- liste de 2 a 4 pontos objetivos citando projetos, experiência ou certificações do Rafael",
      "**Pontos não alinhados:**",
      "- liste de 2 a 3 lacunas ou requisitos fora do perfil do Rafael",
      "**Nota de alinhamento:** XX/100 — justificativa direta em 1 frase.",
      "",
      `Vaga:\n${String(jobContent || "").trim().slice(0, 6000)}`
    ].join("\n");
  }

  evaluateRole(requirementsText, sourceLabel = null) {
    this.isJobFitMode = false;
    this.clearAttachment();
    this.input.placeholder = "Pergunte ou cole uma vaga...";

    const trimmed = String(requirementsText || "").trim();
    const preview = sourceLabel
      ? `Avaliar aderência · ${sourceLabel}`
      : trimmed.length > 240
        ? `Avaliar aderência: ${trimmed.slice(0, 240)}…`
        : `Avaliar aderência: ${trimmed}`;

    this.sendQuery(preview, this.buildJobFitPrompt(trimmed));
  }

  sleepWithAbort(ms, signal) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, ms);
      if (!signal) return;
      const onAbort = () => {
        clearTimeout(timer);
        reject(Object.assign(new Error("Aborted"), { name: "AbortError" }));
      };
      if (signal.aborted) onAbort();
      else signal.addEventListener("abort", onAbort, { once: true });
    });
  }

  isTransientError(res, data) {
    const errMsg = String((data && data.error) || "");
    return [429, 502, 503, 504].includes(res.status) || /503|502|504|429|unavailable|overloaded|temporar/i.test(errMsg);
  }

  async postToLambda(message, signal) {
    const toneNote = "(Chame-o só de Rafael) ";
    const sendOnce = async (text) => {
      const res = await fetch(this.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        signal,
        body: JSON.stringify({ message: text, history: this.history })
      });
      const data = await res.json().catch(() => ({}));
      return { res, data };
    };

    const sendWithRetry = async (text) => {
      let result = await sendOnce(text);
      const delays = [1200, 2400];
      for (const waitMs of delays) {
        if (result.res.ok || !this.isTransientError(result.res, result.data)) break;
        await this.sleepWithAbort(waitMs, signal);
        result = await sendOnce(text);
      }
      return result;
    };

    const fullMsg = `${toneNote}${message}`;
    let result = await sendWithRetry(fullMsg);

    if (!result.res.ok && result.res.status === 400 && fullMsg.length > 380) {
      const isJobFit = /Nota de alinhamento:/i.test(message);
      const compact = isJobFit
        ? `Em 3ª pessoa sobre o Rafael, use tópicos: **Sobre a vaga**, **Pontos alinhados** (bullets), **Pontos não alinhados** (bullets) e **Nota: XX/100**. Vaga: ${message.split("Vaga:\n").pop().replace(/\s+/g, " ").trim()}`.slice(0, 380)
        : message.replace(/\s+/g, " ").trim().slice(0, 380);
      result = await sendWithRetry(compact);
    }
    return result;
  }

  normalizeReply(rawReply) {
    return String(rawReply || "Aqui estão os detalhes encontrados no portfólio.")
      .replace(/Rafael Negrão de Souza/gi, "Rafael")
      .replace(/Rafael Negrão/gi, "Rafael");
  }

  async evaluateJobUrl(url, extraNote = "") {
    if (this.isBusy) return;
    this.isJobFitMode = false;
    this.input.placeholder = "Pergunte ou cole uma vaga...";

    this.setBusyState(true);
    this.abortController = new AbortController();
    const host = (() => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (_) { return "link da vaga"; } })();
    this.appendUserMessage(extraNote ? `${extraNote}\n${url}` : `Avaliar aderência · ${host}`);
    const typingRow = this.appendTypingIndicator();

    try {
      const pageText = await JobUrlExtractor.fetchText(url, this.abortController.signal);
      const combined = extraNote ? `${extraNote}\n${pageText}` : pageText;
      const apiPrompt = this.buildJobFitPrompt(combined);
      const { res, data } = await this.postToLambda(apiPrompt, this.abortController.signal);
      typingRow.remove();

      if (!res.ok) {
        const msg = this.isTransientError(res, data)
          ? "O modelo de IA está temporariamente sobrecarregado. Tente novamente em alguns segundos."
          : (data.error || "O assistente está temporariamente indisponível. Tente novamente em instantes.");
        this.appendBotMessage(msg, [{ label: "Tentar novamente", kind: "starter", run: () => this.evaluateJobUrl(url, extraNote) }]);
        return;
      }

      const reply = this.normalizeReply(data.reply);
      this.executeAction(data.action, extraNote || url);
      const links = this.buildContextualLinks(data.action, reply);
      this.appendBotMessage(reply, links);

      this.history.push({ role: "user", text: `Avaliar vaga (${host})` }, { role: "model", text: reply });
      if (this.history.length > 8) this.history = this.history.slice(-8);
    } catch (err) {
      typingRow.remove();
      if (err && err.name === "AbortError") {
        this.appendBotMessage("Leitura interrompida.");
      } else {
        this.appendBotMessage(
          `Não consegui ler automaticamente o link de **${host}** (alguns portais exigem login ou bloqueiam acesso externo). **Cole a descrição da vaga** aqui ou **anexe o PDF/DOCX** que eu avalio na hora!`,
          [{ label: "Anexar arquivo da vaga", kind: "starter", run: () => this.fileInput.click() }]
        );
      }
    } finally {
      this.abortController = null;
      this.setBusyState(false);
    }
  }

  askAboutProject(projectId) {
    const project = DATA.projects.find((item) => item.id === projectId);
    if (!project) return;
    if (this.tour.isActive()) {
      this.tour.stop(false);
      this.feed.innerHTML = "";
    }
    this.open();
    this.navigateToProject(project.id, false);
    const shortTitle = project.title.split("·")[0].trim();
    const displayMsg = `Como foi construído o projeto ${shortTitle}?`;
    const apiPrompt = `Explique tecnicamente o projeto ${project.title}: qual problema real resolve, arquitetura/stack (${project.stack.join(", ")}) e resultados alcançados.`;
    this.sendQuery(displayMsg, apiPrompt);
  }

  submitInput() {
    const raw = this.input.value.trim();
    if ((!raw && !this.attachedFile) || this.isBusy) return;
    this.input.value = "";
    this.autoResizeInput();

    if (this.tour.isActive()) {
      this.tour.stop(false);
      this.feed.innerHTML = "";
    }

    if (this.attachedFile) {
      const combined = raw
        ? `${this.attachedFile.text}\n\nObservação adicional:\n${raw}`
        : this.attachedFile.text;
      this.evaluateRole(combined, this.attachedFile.name);
      return;
    }

    const detectedUrl = JobUrlExtractor.findUrl(raw);
    if (detectedUrl) {
      const extraNote = raw.replace(detectedUrl, "").trim();
      this.evaluateJobUrl(detectedUrl, extraNote);
      return;
    }

    if (this.isJobFitMode) {
      this.evaluateRole(raw);
      return;
    }
    this.sendQuery(raw, raw);
  }

  appendUserMessage(text) {
    this.clearBtn.classList.add("is-visible");
    const row = document.createElement("div");
    row.className = "ai-msg ai-msg--user";
    row.innerHTML = `<div class="ai-bubble"><p>${MessageFormatter.escape(text)}</p></div>`;
    this.feed.appendChild(row);
    this.scrollToBottom();
  }

  appendTypingIndicator() {
    const row = document.createElement("div");
    row.className = "ai-msg ai-msg--bot";
    row.innerHTML = `<div class="ai-bubble"><span class="ai-typing" aria-label="Gerando resposta"><span></span><span></span><span></span></span></div>`;
    this.feed.appendChild(row);
    this.scrollToBottom();
    return row;
  }

  appendBotMessage(markdownText, actions = []) {
    const row = document.createElement("div");
    row.className = "ai-msg ai-msg--bot";
    const bubble = document.createElement("div");
    bubble.className = "ai-bubble";
    bubble.innerHTML = MessageFormatter.toHtml(markdownText);
    row.appendChild(bubble);

    if (actions.length) {
      const links = document.createElement("div");
      links.className = "ai-links";
      actions.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = act.kind === "link" ? "ai-chip ai-chip--link" : "ai-chip";
        btn.textContent = act.label;
        btn.addEventListener("click", () => act.run());
        links.appendChild(btn);
      });
      row.appendChild(links);
    }

    this.feed.appendChild(row);
    this.scrollToBottom();
  }

  scrollToBottom() {
    this.feed.scrollTop = this.feed.scrollHeight;
  }

  highlightElement(el, durationMs = 3600) {
    this.clearHighlight();
    if (!el) return;
    el.classList.add("is-ai-focus");
    this.focusTimer = setTimeout(() => el.classList.remove("is-ai-focus"), durationMs);
  }

  clearHighlight() {
    if (this.focusTimer) clearTimeout(this.focusTimer);
    document.querySelectorAll(".is-ai-focus").forEach((el) => el.classList.remove("is-ai-focus"));
  }

  navigateToProject(projectId, openGallery = false) {
    const idx = DATA.projects.findIndex((item) => item.id === projectId);
    if (idx < 0) return;
    this.scroller.scrollTo(1);
    this.blades.select(idx);
    const bladeEl = document.querySelector(`[data-blade="${idx}"]`);
    setTimeout(() => this.highlightElement(bladeEl), 450);
    if (openGallery) {
      setTimeout(() => window.PortfolioModal.open(projectId), 520);
    }
  }

  navigateToSection(sectionId) {
    const idx = this.scroller.sections.findIndex((s) => s.id === sectionId);
    if (idx < 0) return;
    this.scroller.scrollTo(idx);
    const highlightMap = {
      about: ".stack-panel",
      experience: "#experience .tl-item",
      education: "#education .tl-item",
      certifications: "#certifications .cert-card",
      contact: "#contact .contact-card"
    };
    const sel = highlightMap[sectionId];
    if (sel) {
      setTimeout(() => this.highlightElement(document.querySelector(sel)), 520);
    }
  }

  buildContextualLinks(action, replyText) {
    const links = [];
    const seen = new Set();
    const addLink = (key, label, run) => {
      if (seen.has(key) || links.length >= 3) return;
      seen.add(key);
      links.push({ label, kind: "link", run });
    };

    const lower = String(replyText || "").toLowerCase();
    const projectMatchers = [
      { id: "cashfy", keys: ["cashfy"] },
      { id: "tagify", keys: ["tagify"] },
      { id: "todocompanion", keys: ["todocompanion", "todo companion"] },
      { id: "tooling", keys: ["tooling control", "ferramental", "ferramentais"] },
      { id: "rumo", keys: ["rumo", "rotas", "held-karp"] },
      { id: "supplier-score", keys: ["supplier score"] },
      { id: "pulsar", keys: ["pulsar"] }
    ];

    if (action && action.openBlade) {
      const pr = DATA.projects.find((item) => item.id === action.openBlade);
      if (pr) {
        const name = pr.title.split("·")[0].trim();
        addLink(`gal-${pr.id}`, `Abrir galeria: ${name} ↗`, () => window.PortfolioModal.open(pr.id));
      }
    }

    for (const pm of projectMatchers) {
      if (pm.keys.some((k) => lower.includes(k))) {
        const pr = DATA.projects.find((item) => item.id === pm.id);
        if (!pr) continue;
        const name = pr.title.split("·")[0].trim();
        if (action && action.openBlade === pr.id) {
          addLink(`gal-${pr.id}`, `Abrir galeria: ${name} ↗`, () => window.PortfolioModal.open(pr.id));
        } else {
          addLink(`pr-${pr.id}`, `Ver projeto: ${name} →`, () => this.navigateToProject(pr.id, false));
        }
      }
    }

    const sectionMatchers = [
      { id: "experience", label: "Ver Experiência →", keys: ["cummins", "fg assessoria", "carreira", "experiência"] },
      { id: "education", label: "Ver Formação →", keys: ["poli-usp", "usp", "mackenzie", "mba", "formação"] },
      { id: "certifications", label: "Ver Certificações →", keys: ["aws re/start", "databricks", "snowflake", "certifica"] },
      { id: "contact", label: "Ir para Contato →", keys: ["linkedin", "whatsapp", "e-mail", "email", "contato"] }
    ];

    for (const sm of sectionMatchers) {
      if (sm.keys.some((k) => lower.includes(k))) {
        addLink(`sec-${sm.id}`, sm.label, () => this.navigateToSection(sm.id));
      }
    }

    return links;
  }

  executeAction(action, userPrompt) {
    if (!action || typeof action !== "object") return;
    const explicitNav = /\b(mostr|abr|ir para|lev[ae]|ver |veja|naveg|onde fica)\b/i.test(userPrompt);
    if (action.openBlade) {
      this.navigateToProject(action.openBlade, Boolean(action.openModal));
    } else if (action.openModal) {
      window.PortfolioModal.open(action.openModal);
    } else if (action.scrollTo && explicitNav) {
      this.navigateToSection(action.scrollTo);
    }
  }

  setBusyState(busy) {
    this.isBusy = busy;
    this.sendBtn.classList.toggle("is-stopping", busy);
    this.sendBtn.setAttribute("aria-label", busy ? "Interromper resposta" : "Enviar pergunta");
    this.sendBtn.setAttribute("title", busy ? "Interromper resposta" : "Enviar pergunta");
    this.sendBtn.innerHTML = busy
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`;
  }

  abortQuery() {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
  }

  async sendQuery(displayMessage, apiMessage = displayMessage) {
    if (!apiMessage || this.isBusy) return;

    this.setBusyState(true);
    this.abortController = new AbortController();
    this.appendUserMessage(displayMessage);
    const typingRow = this.appendTypingIndicator();

    try {
      const { res, data } = await this.postToLambda(apiMessage, this.abortController.signal);
      typingRow.remove();

      if (!res.ok) {
        const msg = this.isTransientError(res, data)
          ? "O modelo de IA está temporariamente sobrecarregado. Tente novamente em alguns segundos."
          : (data.error || "O assistente está temporariamente indisponível. Tente novamente em instantes.");
        this.appendBotMessage(msg, [{ label: "Tentar novamente", kind: "starter", run: () => this.sendQuery(displayMessage, apiMessage) }]);
        return;
      }

      const reply = this.normalizeReply(data.reply);
      this.executeAction(data.action, displayMessage);
      const links = this.buildContextualLinks(data.action, reply);
      this.appendBotMessage(reply, links);

      this.history.push({ role: "user", text: displayMessage }, { role: "model", text: reply });
      if (this.history.length > 8) this.history = this.history.slice(-8);
    } catch (err) {
      typingRow.remove();
      if (err && err.name === "AbortError") {
        this.appendBotMessage("Resposta interrompida.");
      } else {
        this.appendBotMessage("Não foi possível conectar ao assistente agora. Tente novamente em instantes.", [
          { label: "Tentar novamente", kind: "starter", run: () => this.sendQuery(displayMessage, apiMessage) }
        ]);
      }
    } finally {
      this.abortController = null;
      this.setBusyState(false);
    }
  }
}

class VisitCounterController {
  constructor(containerEl, countEl, apiUrl) {
    this.containerEl = containerEl;
    this.countEl = countEl;
    this.apiUrl = apiUrl;
    this.storageKey = "portfolio_unique_visit_v1";
  }

  async init() {
    if (!this.containerEl || !this.countEl || !this.apiUrl) return;
    let alreadyCounted = false;
    try { alreadyCounted = Boolean(localStorage.getItem(this.storageKey)); } catch (_) {}

    try {
      const res = await fetch(this.apiUrl, { method: alreadyCounted ? "GET" : "POST" });
      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.count !== "number") return;

      if (!alreadyCounted) {
        try { localStorage.setItem(this.storageKey, "1"); } catch (_) {}
      }
      this.countEl.textContent = data.count.toLocaleString("pt-BR");
      this.containerEl.hidden = false;
    } catch (_) {
      /* Keep hidden if counter API is unreachable */
    }
  }
}

/* Boot Controllers */
const AI_CHAT_API_URL = "https://4heuotfgqx2o6urxhpmsvngaxe0pebyn.lambda-url.us-east-2.on.aws/";
const VISIT_COUNTER_API_URL = "https://ftfw3wz54pjirm6e44jupupnuu0whorh.lambda-url.us-east-2.on.aws/";

const blades = new BladesShowcase(DATA.projects);
blades.render();
document.getElementById("bPrev").onclick = () => {
  if (window.portfolioAssistant && window.portfolioAssistant.tour.isActive()) window.portfolioAssistant.stopTour();
  blades.select(blades.active - 1);
};
document.getElementById("bNext").onclick = () => {
  if (window.portfolioAssistant && window.portfolioAssistant.tour.isActive()) window.portfolioAssistant.stopTour();
  blades.select(blades.active + 1);
};

renderStackTab(0);
new ConstellationCanvas("heroCanvas");
ThemeEffects.spotlight(".spot");
ThemeEffects.counterRoll("[data-count]");
const scroller = new FullPageScroller(document.querySelectorAll("main .fp-sec"));
window.portfolioAssistant = new PortfolioAssistant(AI_CHAT_API_URL, scroller, blades);
scroller.init();
window.portfolioAssistant.init();
new VisitCounterController(
  document.getElementById("visitCounter"),
  document.getElementById("visitCount"),
  VISIT_COUNTER_API_URL
).init();
