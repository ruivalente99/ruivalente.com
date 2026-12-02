export type Locale = "en" | "pt";

export interface TranslationDictionary {
  header: {
    search: string;
    searchPlaceholder: string;
    theme: string;
    language: string;
    animations: string;
    animationsEnabled: string;
    animationsDisabled: string;
    contactMe: string;
  };
  theme: {
    appearance: string;
    mode: string;
    light: string;
    dark: string;
    system: string;
    palettes: string;
    darkSide: string;
    dracula: string;
    retro: string;
    forest: string;
    sunset: string;
    cyberpunk: string;
    pink: string;
  };
  bento: {
    profile: {
      title: string;
      role: string;
      experience: string;
      location: string;
      status: string;
      downloadCv: string;
      viewProfile: string;
      sendEmail: string;
      downloadBoringResume: string;
      shortResume: string;
      pdfNewTab: string;
    };
    hobbies: {
      title: string;
      gaming: string;
      music: string;
      photography: string;
      reading: string;
      coffee: string;
      tech: string;
    };
    stack: {
      title: string;
      viewAll: string;
      subtitle: string;
      formatLabel: string;
      showIcons: string;
      showText: string;
      icons: string;
      text: string;
    };
    experience: {
      title: string;
      viewAll: string;
      present: string;
    };
    education: {
      title: string;
      viewAll: string;
      masters: string;
      bachelors: string;
    };
    projects: {
      title: string;
      viewAll: string;
      demo: string;
      source: string;
      featured: string;
      all: string;
      previous: string;
      next: string;
      details: string;
      sourceLabel: string;
      newTab: string;
    };
    github: {
      title: string;
      viewProfile: string;
      onGithubNewTab: string;
      contribs: string;
      repos: string;
      followers: string;
      publicBadge: string;
      pinnedDescription: string;
      recentCadence: string;
    };
  };
  contact: {
    title: string;
    description: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    cancel: string;
    sending: string;
    send: string;
    successTitle: string;
    successDesc: string;
    errorTitle: string;
    errorFallback: string;
  };
  command: {
    searchPlaceholder: string;
    noResults: string;
    navigation: string;
    projects: string;
    themes: string;
    actions: string;
    home: string;
    about: string;
    experience: string;
    education: string;
    stack: string;
    certificates: string;
    easterEggs: string;
    allProjects: string;
    downloadResume: string;
    downloadResumeDesc: string;
    toggleLanguage: string;
    allCategory: string;
    experienceCategory: string;
    copyLink: string;
    copyLinkDesc: string;
    githubProfile: string;
    sendEmail: string;
    sendEmailDesc: string;
    navigate: string;
    select: string;
    close: string;
    linkCopied: string;
    linkCopiedDesc: string;
    copyFailed: string;
    copyFailedDesc: string;
    themesHeading: string;
    toolsSuffix: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
  common: {
    back: string;
    backToPrevious: string;
    technologies: string;
    overview: string;
    highlights: string;
    writtenBy: string;
    aboutAuthor: string;
    opensNewTab: string;
  };
  pages: {
    projects: {
      badge: string;
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
    };
    experience: {
      badge: string;
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
    };
    education: {
      badge: string;
      title: string;
      subtitle: string;
      degreesHeading: string;
      degreesCountLabel: string;
      certsHeading: string;
      certsCountLabel: string;
      credential: string;
    };
    certificates: {
      badge: string;
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      issuedBy: string;
      verify: string;
    };
    stack: {
      badge: string;
      title: string;
      subtitle: string;
      cardsMode: string;
      tagsMode: string;
      toolSingular: string;
      toolPlural: string;
    };
    easterEggs: {
      badge: string;
      title: string;
      subtitle: string;
    };
  };
}

export const translations: Record<Locale, TranslationDictionary> = {
  en: {
    header: {
      search: "search",
      searchPlaceholder: "type a command or search...",
      theme: "theme",
      language: "language",
      animations: "block animations",
      animationsEnabled: "assembly animations enabled",
      animationsDisabled: "assembly animations disabled",
      contactMe: "contact me",
    },
    theme: {
      appearance: "appearance",
      mode: "mode",
      light: "light",
      dark: "dark",
      system: "system",
      palettes: "color themes",
      darkSide: "dark side",
      dracula: "dracula",
      retro: "retro",
      forest: "forest",
      sunset: "sunset",
      cyberpunk: "cyberpunk",
      pink: "pink",
    },
    bento: {
      profile: {
        title: "profile",
        role: "frontend software engineer",
        experience: "4+ years experience",
        location: "portugal",
        status: "available for projects",
        downloadCv: "download cv",
        viewProfile: "view profile",
        sendEmail: "send email to",
        downloadBoringResume: "download boring resume",
        shortResume: "resume",
        pdfNewTab: "(pdf, opens in new tab)",
      },
      hobbies: {
        title: "hobbies",
        gaming: "gaming",
        music: "music",
        photography: "photography",
        reading: "reading",
        coffee: "coffee",
        tech: "tech & hardware",
      },
      stack: {
        title: "tech stack",
        viewAll: "view all",
        subtitle: "core technologies and daily engineering tools",
        formatLabel: "stack display format",
        showIcons: "show skill icons",
        showText: "show skill text",
        icons: "icons",
        text: "text",
      },
      experience: {
        title: "experience",
        viewAll: "view all",
        present: "present",
      },
      education: {
        title: "education",
        viewAll: "view all",
        masters: "master's degree",
        bachelors: "bachelor's degree",
      },
      projects: {
        title: "featured projects",
        viewAll: "view all",
        demo: "demo",
        source: "github",
        featured: "featured",
        all: "all",
        previous: "previous projects",
        next: "next projects",
        details: "details",
        sourceLabel: "source",
        newTab: "(opens in new tab)",
      },
      github: {
        title: "github activity",
        viewProfile: "view profile",
        onGithubNewTab: " on github (opens in new tab)",
        contribs: "contribs",
        repos: "repos",
        followers: "followers",
        publicBadge: "public",
        pinnedDescription: "offline-first react 19 document editor & component library",
        recentCadence: "recent commit cadence",
      },
    },
    contact: {
      title: "get in touch",
      description: "send me a message and i'll get back to you as soon as possible.",
      name: "name",
      namePlaceholder: "your name",
      email: "email",
      emailPlaceholder: "your.email@example.com",
      subject: "subject",
      subjectPlaceholder: "what's this about?",
      message: "message",
      messagePlaceholder: "tell me more about your project or question...",
      cancel: "cancel",
      sending: "sending...",
      send: "send message",
      successTitle: "message sent successfully!",
      successDesc: "thank you for your message. i'll get back to you soon.",
      errorTitle: "failed to send message",
      errorFallback: "something went wrong. please try again later.",
    },
    command: {
      searchPlaceholder: "search commands or jump to section...",
      noResults: "no results found.",
      navigation: "navigation",
      projects: "projects",
      themes: "themes",
      actions: "actions",
      home: "home",
      about: "about",
      experience: "experience",
      education: "education",
      stack: "tech stack",
      certificates: "certificates",
      easterEggs: "easter eggs",
      allProjects: "projects catalog",
      downloadResume: "download resume",
      downloadResumeDesc: "get a pdf copy of my resume",
      toggleLanguage: "switch language to portuguese",
      allCategory: "all",
      experienceCategory: "experience",
      copyLink: "copy portfolio link",
      copyLinkDesc: "copy url to share with others",
      githubProfile: "view github profile",
      sendEmail: "send email",
      sendEmailDesc: "email@ruivalente.com",
      navigate: "navigate",
      select: "select",
      close: "close",
      linkCopied: "link copied",
      linkCopiedDesc: "portfolio url copied to clipboard.",
      copyFailed: "copy failed",
      copyFailedDesc: "could not copy link to clipboard.",
      themesHeading: "themes & appearance",
      toolsSuffix: "tools and technologies",
    },
    footer: {
      builtWith: "engineered with next.js 16, react 19, and tailwind css",
      rights: "all rights reserved",
    },
    common: {
      back: "back",
      backToPrevious: "back to previous view",
      technologies: "technologies",
      overview: "overview",
      highlights: "highlights",
      writtenBy: "written by",
      aboutAuthor: "about the author",
      opensNewTab: "(opens in new tab)",
    },
    pages: {
      projects: {
        badge: "featured engineering",
        title: "featured software projects",
        subtitle:
          "a comprehensive portfolio of production platforms, open-source systems, and developer tools built with react, typescript, and modern web frameworks.",
        emptyTitle: "no projects found",
        emptyDesc: "projects will appear here when available.",
      },
      experience: {
        badge: "career path",
        title: "professional experience",
        subtitle:
          "progressive software engineering career with expertise in react, typescript, and modern component systems.",
        emptyTitle: "no experience data found",
        emptyDesc: "experience information will appear here when available.",
      },
      education: {
        badge: "academic background",
        title: "education & qualifications",
        subtitle:
          "academic degrees, certifications, and specialized technical qualifications.",
        degreesHeading: "academic degrees",
        degreesCountLabel: "degrees",
        certsHeading: "certifications",
        certsCountLabel: "certified",
        credential: "credential",
      },
      certificates: {
        badge: "verified credentials",
        title: "certificates & certifications",
        subtitle:
          "professional development and continuous learning through industry-recognized certifications.",
        emptyTitle: "no certificates found",
        emptyDesc: "certificates will appear here when available.",
        issuedBy: "issued by",
        verify: "view certificate",
      },
      stack: {
        badge: "engineering stack",
        title: "technical arsenal & tooling",
        subtitle:
          "curated frameworks, programming languages, system utilities, and autonomous ai agents driving my daily engineering practice.",
        cardsMode: "cards",
        tagsMode: "tags",
        toolSingular: "tool",
        toolPlural: "tools",
      },
      easterEggs: {
        badge: "hidden features",
        title: "easter eggs & secrets",
        subtitle:
          "interactive keyboard secrets, terminal commands, and alternate themes hidden across the portfolio.",
      },
    },
  },
  pt: {
    header: {
      search: "pesquisar",
      searchPlaceholder: "digite um comando ou pesquise...",
      theme: "tema",
      language: "idioma",
      animations: "animações de blocos",
      animationsEnabled: "animações de montagem ativadas",
      animationsDisabled: "animações de montagem desativadas",
      contactMe: "contactar",
    },
    theme: {
      appearance: "aparência",
      mode: "modo",
      light: "claro",
      dark: "escuro",
      system: "sistema",
      palettes: "temas de cor",
      darkSide: "lado negro",
      dracula: "dracula",
      retro: "retro",
      forest: "floresta",
      sunset: "pôr do sol",
      cyberpunk: "cyberpunk",
      pink: "rosa",
    },
    bento: {
      profile: {
        title: "perfil",
        role: "engenheiro de software frontend",
        experience: "4+ anos de experiência",
        location: "portugal",
        status: "disponível para projetos",
        downloadCv: "descarregar cv",
        viewProfile: "ver perfil",
        sendEmail: "enviar email para",
        downloadBoringResume: "descarregar currículo",
        shortResume: "currículo",
        pdfNewTab: "(pdf, abre num novo separador)",
      },
      hobbies: {
        title: "passatempos",
        gaming: "jogos",
        music: "música",
        photography: "fotografia",
        reading: "leitura",
        coffee: "café",
        tech: "hardware e tecnologia",
      },
      stack: {
        title: "stack tecnológica",
        viewAll: "ver tudo",
        subtitle: "tecnologias principais e ferramentas de engenharia diárias",
        formatLabel: "formato de visualização da stack",
        showIcons: "mostrar ícones de tecnologias",
        showText: "mostrar texto de tecnologias",
        icons: "ícones",
        text: "texto",
      },
      experience: {
        title: "experiência",
        viewAll: "ver tudo",
        present: "presente",
      },
      education: {
        title: "educação",
        viewAll: "ver tudo",
        masters: "mestrado",
        bachelors: "licenciatura",
      },
      projects: {
        title: "projetos em destaque",
        viewAll: "ver todos",
        demo: "demo",
        source: "código",
        featured: "destaques",
        all: "todos",
        previous: "projetos anteriores",
        next: "próximos projetos",
        details: "detalhes",
        sourceLabel: "código",
        newTab: "(abre num novo separador)",
      },
      github: {
        title: "atividade github",
        viewProfile: "ver perfil",
        onGithubNewTab: " no github (abre num novo separador)",
        contribs: "commits",
        repos: "repos",
        followers: "seguidores",
        publicBadge: "público",
        pinnedDescription: "editor de documentos e biblioteca de componentes react 19 offline-first",
        recentCadence: "ritmo de commits recente",
      },
    },
    contact: {
      title: "entra em contacto",
      description: "envia-me uma mensagem e responderei assim que possível.",
      name: "nome",
      namePlaceholder: "o teu nome",
      email: "email",
      emailPlaceholder: "o.teu.email@exemplo.com",
      subject: "assunto",
      subjectPlaceholder: "qual é o assunto?",
      message: "mensagem",
      messagePlaceholder: "conta-me mais sobre o teu projeto ou questão...",
      cancel: "cancelar",
      sending: "a enviar...",
      send: "enviar mensagem",
      successTitle: "mensagem enviada com sucesso!",
      successDesc: "obrigado pela tua mensagem. responderei em breve.",
      errorTitle: "erro ao enviar mensagem",
      errorFallback: "algo correu mal. tenta novamente mais tarde.",
    },
    command: {
      searchPlaceholder: "pesquisar comandos ou navegar...",
      noResults: "nenhum resultado encontrado.",
      navigation: "navegação",
      projects: "projetos",
      themes: "temas",
      actions: "ações",
      home: "início",
      about: "sobre",
      experience: "experiência",
      education: "educação",
      stack: "stack tecnológica",
      certificates: "certificados",
      easterEggs: "segredos",
      allProjects: "catálogo de projetos",
      downloadResume: "descarregar currículo",
      downloadResumeDesc: "obter uma cópia em pdf do currículo",
      toggleLanguage: "mudar idioma para inglês",
      allCategory: "tudo",
      experienceCategory: "experiência",
      copyLink: "copiar ligação do portfólio",
      copyLinkDesc: "copiar url para partilhar",
      githubProfile: "ver perfil github",
      sendEmail: "enviar email",
      sendEmailDesc: "email@ruivalente.com",
      navigate: "navegar",
      select: "selecionar",
      close: "fechar",
      linkCopied: "ligação copiada",
      linkCopiedDesc: "url do portfólio copiado para a área de transferência.",
      copyFailed: "erro ao copiar",
      copyFailedDesc: "não foi possível copiar a ligação.",
      themesHeading: "temas e aparência",
      toolsSuffix: "ferramentas e tecnologias",
    },
    footer: {
      builtWith: "desenvolvido com next.js 16, react 19 e tailwind css",
      rights: "todos os direitos reservados",
    },
    common: {
      back: "voltar",
      backToPrevious: "voltar à vista anterior",
      technologies: "tecnologias",
      overview: "visão geral",
      highlights: "destaques",
      writtenBy: "escrito por",
      aboutAuthor: "sobre o autor",
      opensNewTab: "(abre num novo separador)",
    },
    pages: {
      projects: {
        badge: "engenharia em destaque",
        title: "projetos de software em destaque",
        subtitle:
          "um portfólio abrangente de plataformas em produção, sistemas open-source e ferramentas de programação com react, typescript e frameworks web modernos.",
        emptyTitle: "nenhum projeto encontrado",
        emptyDesc: "os projetos serão apresentados aqui quando disponíveis.",
      },
      experience: {
        badge: "percurso profissional",
        title: "experiência profissional",
        subtitle:
          "carreira progressiva em engenharia de software com foco em react, typescript e sistemas de componentes modernos.",
        emptyTitle: "sem dados de experiência",
        emptyDesc: "a informação de experiência aparecerá aqui quando disponível.",
      },
      education: {
        badge: "percurso académico",
        title: "educação e qualificações",
        subtitle: "graus académicos, certificações e qualificações técnicas especializadas.",
        degreesHeading: "graus académicos",
        degreesCountLabel: "graus",
        certsHeading: "certificações",
        certsCountLabel: "certificados",
        credential: "credencial",
      },
      certificates: {
        badge: "credenciais verificadas",
        title: "certificados e certificações",
        subtitle:
          "desenvolvimento profissional e aprendizagem contínua através de certificações reconhecidas pela indústria.",
        emptyTitle: "nenhum certificado encontrado",
        emptyDesc: "os certificados serão apresentados aqui quando disponíveis.",
        issuedBy: "emitido por",
        verify: "ver certificado",
      },
      stack: {
        badge: "stack de engenharia",
        title: "arsenal técnico e ferramentas",
        subtitle:
          "frameworks, linguagens de programação, utilitários de sistema e agentes de ia autónomos que impulsionam a minha prática diária.",
        cardsMode: "cartões",
        tagsMode: "etiquetas",
        toolSingular: "ferramenta",
        toolPlural: "ferramentas",
      },
      easterEggs: {
        badge: "funcionalidades ocultas",
        title: "easter eggs e segredos",
        subtitle:
          "segredos de teclado interativos, comandos de terminal e temas alternativos escondidos pelo portfólio.",
      },
    },
  },
};
