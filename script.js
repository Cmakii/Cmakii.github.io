(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  // ==========================================================================
  // Published Benchmark Data (SBCCI 2026 & IEEE ICECS 2026)
  // ==========================================================================
  const BENCHMARKS = {
    fps: {
      unit: 'FPS',
      summary: {
        en: 'NVIDIA RTX A6000 throughput: +65.8% avg FPS (L1-STDF) and +64.1% avg FPS (TE-STDF).',
        pt: 'Throughput na NVIDIA RTX A6000: +65,8% FPS médio (L1-STDF) e +64,1% FPS médio (TE-STDF).'
      },
      rows: [
        { res: '416×240', orig: 211.9, l1: 352.54, te: 356.06, delta: '+67.9% / +66.5%' },
        { res: '832×480', orig: 57.1, l1: 95.77, te: 95.93, delta: '+68.8% / +66.9%' },
        { res: '1280×720', orig: 25.19, l1: 41.56, te: 41.62, delta: '+66.4% / +63.8%' },
        { res: '1920×1080', orig: 11.16, l1: 18.12, te: 18.13, delta: '+63.4% / +61.5%' },
        { res: '2560×1600', orig: 5.62, l1: 9.10, te: 9.10, delta: '+62.3% / +61.7%' }
      ]
    },
    energy: {
      unit: 'J/frame',
      summary: {
        en: 'Lower is better · NVML telemetry: -40.7% avg energy/frame (L1-STDF) and -39.0% (TE-STDF).',
        pt: 'Menor é melhor · Telemetria NVML: -40,7% energia média/quadro (L1-STDF) e -39,0% (TE-STDF).'
      },
      rows: [
        { res: '416×240', orig: 1.44, l1: 0.87, te: 0.83, delta: '-41.3% / -40.1%' },
        { res: '832×480', orig: 5.36, l1: 2.99, te: 3.25, delta: '-44.1% / -39.3%' },
        { res: '1280×720', orig: 11.77, l1: 7.16, te: 7.14, delta: '-40.0% / -38.5%' },
        { res: '1920×1080', orig: 26.99, l1: 16.39, te: 16.39, delta: '-39.7% / -38.9%' },
        { res: '2560×1600', orig: 52.96, l1: 32.64, te: 32.72, delta: '-38.4% / -38.2%' }
      ]
    },
    gflops: {
      unit: 'GFLOPs',
      summary: {
        en: 'Lower is better · Consistent -66.4% GFLOPs and -68.27% parameters (0.3645M → 0.1157M).',
        pt: 'Menor é melhor · Redução constante de -66,4% em GFLOPs e -68,27% em parâmetros (0,3645M → 0,1157M).'
      },
      rows: [
        { res: '416×240', orig: 50.40, l1: 16.94, te: 16.94, delta: '-66.4%' },
        { res: '832×480', orig: 201.61, l1: 67.75, te: 67.75, delta: '-66.4%' },
        { res: '1280×720', orig: 465.24, l1: 156.34, te: 156.34, delta: '-66.4%' },
        { res: '1920×1080', orig: 1046.80, l1: 351.77, te: 351.77, delta: '-66.4%' },
        { res: '2560×1600', orig: 2067.76, l1: 694.86, te: 694.86, delta: '-66.4%' }
      ]
    },
    psnr: {
      unit: 'dB',
      summary: {
        en: 'Higher is better · Avg ΔPSNR over HEVC QP37: +0.776 dB (STDF), +0.716 dB (TE-STDF), +0.676 dB (L1-STDF).',
        pt: 'Maior é melhor · ΔPSNR médio sobre HEVC QP37: +0,776 dB (STDF), +0,716 dB (TE-STDF), +0,676 dB (L1-STDF).'
      },
      rows: [
        { res: '2560×1600', orig: 0.930, l1: 0.806, te: 0.840, delta: 'TE: -0.090 dB' },
        { res: '1920×1080', orig: 0.675, l1: 0.574, te: 0.625, delta: 'TE: -0.050 dB' },
        { res: '1280×720', orig: 0.927, l1: 0.852, te: 0.871, delta: 'TE: -0.055 dB' },
        { res: '832×480', orig: 0.673, l1: 0.568, te: 0.613, delta: 'TE: -0.060 dB' },
        { res: '416×240', orig: 0.816, l1: 0.714, te: 0.752, delta: 'TE: -0.064 dB' }
      ]
    }
  };

  // ==========================================================================
  // BibTeX Database
  // ==========================================================================
  const BIBTEX = {
    testdf: `@inproceedings{linares2026testdf,
  title     = {{TE-STDF}: Gradient-Guided Structural Pruning for Lightweight Video Enhancement},
  author    = {Linares, Luis Carlos and Kreisler, Gilberto and Palomino, Daniel and Zatt, Bruno and Fiandrotti, Attilio and Corr{\\^e}a, Guilherme},
  booktitle = {2026 IEEE 33rd International Conference on Electronics, Circuits and Systems (ICECS)},
  year      = {2026}
}`,
    l1stdf: `@inproceedings{linares2026l1stdf,
  title     = {{L1-STDF}: L1-Norm Based Filter Pruning for Efficient Compressed Video Quality Enhancement},
  author    = {Linares, Luis Carlos and Kreisler, Gilberto and Palomino, Daniel and Zatt, Bruno and Fiandrotti, Attilio and Corr{\\^e}a, Guilherme},
  booktitle = {2026 39th SBC/SBMicro/IEEE Symposium on Integrated Circuits and Systems Design (SBCCI)},
  year      = {2026},
  doi       = {10.1109/SBCCI69725.2026.11706741}
}`,
    lcstdf: `@inproceedings{kreisler2026lcstdf,
  title     = {Low-Complexity Spatio-Temporal Deformable Fusion for Compressed Video Quality Enhancement},
  author    = {Kreisler, Gilberto and Linares, Luis Carlos and Palomino, Daniel and Zatt, Bruno and Fiandrotti, Attilio and Corr{\\^e}a, Guilherme},
  booktitle = {2026 IEEE 17th Latin America Symposium on Circuits and Systems (LASCAS)},
  pages     = {1--5},
  year      = {2026},
  doi       = {10.1109/LASCAS67804.2026.11457115}
}`,
    cfstif: `@inproceedings{linares2025cfstif,
  title     = {Evaluation of Coarse-to-Fine Spatio-Temporal Information Fusion ({CF-STIF}) Network},
  author    = {Linares, Luis Carlos Rodrigues and Kreisler, Gilberto and Palomino, Daniel and Corr{\\^e}a, Guilherme and Zatt, Bruno},
  booktitle = {2025 IEEE 16th Latin American Symposium on Circuits and Systems (LASCAS)},
  year      = {2025},
  doi       = {10.1109/LASCAS64004.2025.10966353}
}`
  };

  // ==========================================================================
  // Bilingual Dictionary (EN / PT-BR) — Edit texts here!
  // ==========================================================================
  const I18N = {
    en: {
      nav_lab: 'Visual Lab',
      nav_projects: 'Projects',
      nav_publications: 'Publications',
      nav_experience: 'Experience',
      nav_skills: 'Skills',
      nav_contact: 'Contact',
      hero_role: 'Control & Automation Engineering (UFPel) · ML Researcher at ViTech (CNPq) · Software Development Intern at Contronic',
      hero_desc: 'I design and compress deep neural networks for <mark class="editorial-hl">computer vision and video processing</mark>, turning heavy architectures into lightweight, hardware-friendly, energy-efficient models for real-time deployment.',
      hero_availability: 'Currently available for Machine Learning, Computer Vision, and Software Engineering roles.',
      hero_cta_projects: 'Explore Projects',
      hero_cta_papers: '4 Publications',
      stage_caption: 'Dense structured channel pruning preserving U-Net skip connections and deformable offset geometry.',
      metric_papers: 'IEEE / SBC Papers',
      metric_params: 'Params Pruned',
      metric_fps: 'Avg FPS Gain',
      metric_energy: 'Energy / Frame',
      lab_title: 'Visual Quality & Hardware Lab',
      lab_lead: 'Inspect real frame crops from our published papers on MFQEv2 (HEVC QP37) and explore live-animated NVIDIA RTX A6000 telemetry across five resolutions.',
      slider_title: 'Artifact Removal Inspector',
      slider_sub: 'Drag across the frame to compare HEVC QP37 input against our pruned models.',
      bench_title: 'RTX A6000 Telemetry & Quality',
      bench_sub: 'Published results comparing Original STDF, L1-STDF, and TE-STDF.',
      tab_energy: 'Energy (J)',
      proj_title: 'Selected Projects',
      proj_lead: 'Open-source PyTorch implementations, hardware telemetry tooling, and model compression studies backed by peer-reviewed results.',
      proj_te_desc: 'First-order Taylor-expansion importance estimation (|w · ∇L|) for structural pruning of Spatio-Temporal Deformable Fusion networks. Preserves dense weight matrices, U-Net skip symmetry, and deformable offset geometry without test-set leakage.',
      proj_l1_desc: 'Hardware-friendly structured L1-norm filter pruning applied across both STDF and Quality Enhancement modules. Eliminates entire convolutional filters so theoretical FLOPs reductions translate directly into real-time speedup and energy savings.',
      proj_nvml_title: 'GPU Hardware Telemetry & Inference Profiling',
      proj_nvml_desc: 'Automated NVIDIA NVML benchmarking suite isolating system I/O overhead via direct VRAM injection and strict CPU-GPU synchronization. Tracks real-time FPS, Joules per frame, SM clock, and power draw to expose GPU starvation and memory fragmentation.',
      proj_lc_title: 'LC-STDF & Interactive Benchmark Analytics',
      proj_lc_desc: 'Investigated semi-structured Filter-in-Filter (stripe-wise) pruning with a two-stage Bayesian Optimization and Binary Search pipeline for sparsity selection, paired with interactive Power BI dashboards comparing physical throughput and visual fidelity.',
      pull_quote: '“Theoretical GFLOPs reductions only matter when dense channel geometry translates into measurable GPU throughput and lower Joules per frame.”',
      pull_quote_src: 'Core thesis across L1-STDF (SBCCI 2026) & TE-STDF (IEEE ICECS 2026)',
      pub_title: 'Publications',
      pub_lead: '4 peer-reviewed international conference papers at IEEE and SBC venues (3 as first author), developed at ViTech (UFPel) in collaboration with EIDOS Lab (University of Turin).',
      first_author: 'First Author',
      co_author: 'Co-Author',
      copy_bib: 'BibTeX',
      exp_title: 'Experience & Education',
      exp_contronic_role: 'Software Development Intern',
      exp_contronic_date: 'Aug 2026 – Present',
      exp_contronic_b1: 'Developing and maintaining software applications and computational information systems in an industrial automation environment.',
      exp_contronic_b2: 'Supporting IT infrastructure, internal tooling, and cross-functional engineering workflows.',
      exp_vitech_role: 'Undergraduate Researcher — Machine Learning (CNPq Scholar)',
      exp_vitech_date: 'Aug 2023 – Present',
      exp_vitech_b1: 'Designed, trained, and evaluated deep learning CNN architectures (STDF, CF-STIF) for HEVC compressed video quality enhancement.',
      exp_vitech_b2: 'Implemented structured and semi-structured neural network pruning pipelines (L1-norm, first-order Taylor expansion, stripe-wise pruning) reducing parameters by 68.27% and GFLOPs by 66.4%.',
      exp_vitech_b3: 'Built GPU hardware profiling and NVML energy telemetry pipelines, authoring 4 international IEEE/SBC publications in partnership with EIDOS Lab (University of Turin).',
      edu_degree: 'B.S. in Control and Automation Engineering',
      edu_gpa: '<strong>GPA:</strong> 8.4 / 10.0 · Scientific Initiation Scholarship supported by CNPq.',
      edu_extra: 'Complementary coursework in Intellectual Property for Tech-Based Businesses (INPI, 107h) and Signal Processing / AI research seminars.',
      skills_title: 'Technical Skills & Languages',
      skill_cat_ai: 'Deep Learning & Vision',
      skill_cat_opt: 'Compression & GPU Systems',
      skill_cat_sw: 'Programming & Tools',
      skill_cat_lang: 'Languages',
      lang_pt: 'Portuguese',
      lang_en: 'English',
      lang_es: 'Spanish',
      lvl_native: 'Native',
      lvl_fluent: 'Advanced / Fluent',
      lvl_inter: 'Intermediate',
      contact_title: "Let's build efficient AI & software together",
      contact_desc: 'Open to opportunities in Machine Learning Engineering, Computer Vision, Video Processing, and Software Development. Reach out directly by email or LinkedIn.',
      copy_email: 'Copy Email',
      toast_bib: 'BibTeX copied to clipboard',
      toast_email: 'Email copied: lcrlinares@gmail.com'
    },
    pt: {
      nav_lab: 'Lab Visual',
      nav_projects: 'Projetos',
      nav_publications: 'Publicações',
      nav_experience: 'Experiência',
      nav_skills: 'Habilidades',
      nav_contact: 'Contato',
      hero_role: 'Engenharia de Controle e Automação (UFPel) · Pesquisador de IA no ViTech (CNPq) · Estagiário de Desenvolvimento na Contronic',
      hero_desc: 'Projeto e comprimo redes neurais profundas para <mark class="editorial-hl">visão computacional e processamento de vídeo</mark>, transformando arquiteturas pesadas em modelos leves, eficientes em energia e prontos para execução em tempo real.',
      hero_availability: 'Atualmente aberto a oportunidades em Machine Learning, Visão Computacional e Engenharia de Software.',
      hero_cta_projects: 'Explorar Projetos',
      hero_cta_papers: '4 Publicações',
      stage_caption: 'Poda estruturada densa preservando skip connections da U-Net e geometria dos offsets deformáveis.',
      metric_papers: 'Artigos IEEE / SBC',
      metric_params: 'Parâmetros Podados',
      metric_fps: 'Ganho Médio FPS',
      metric_energy: 'Energia / Quadro',
      lab_title: 'Laboratório Visual & Benchmarks',
      lab_lead: 'Inspecione recortes reais dos artigos publicados no dataset MFQEv2 (HEVC QP37) e explore a telemetria animada na NVIDIA RTX A6000 em cinco resoluções.',
      slider_title: 'Inspetor de Remoção de Artefatos',
      slider_sub: 'Arraste sobre o quadro para comparar o vídeo HEVC QP37 com nossos modelos podados.',
      bench_title: 'Telemetria RTX A6000 & Qualidade',
      bench_sub: 'Resultados publicados comparando STDF Original, L1-STDF e TE-STDF.',
      tab_energy: 'Energia (J)',
      proj_title: 'Projetos em Destaque',
      proj_lead: 'Implementações open-source em PyTorch, ferramentas de telemetria em hardware e estudos de compressão de modelos com validação científica.',
      proj_te_desc: 'Estimação de importância por série de Taylor de primeira ordem (|w · ∇L|) para poda estruturada em redes STDF. Preserva matrizes densas, simetria de skip connections na U-Net e geometria da convolução deformável sem vazamento de dados.',
      proj_l1_desc: 'Poda estruturada baseada em Norma-L1 aplicada nos módulos STDF e Quality Enhancement. Remove filtros inteiros para que a redução teórica em GFLOPs se converta diretamente em ganho real de FPS e economia de energia.',
      proj_nvml_title: 'Telemetria de Hardware & Profiling de Inferência em GPU',
      proj_nvml_desc: 'Suíte automatizada de benchmarking com NVIDIA NVML usando injeção direta na VRAM e sincronização estrita CPU-GPU. Monitora FPS real, Joules por quadro, clock SM e potência para expor gargalos como GPU starvation e fragmentação de memória.',
      proj_lc_title: 'LC-STDF & Analytics Interativo de Benchmarks',
      proj_lc_desc: 'Investigação de poda semiestruturada Filter-in-Filter (stripe-wise) com otimização em dois estágios (Otimização Bayesiana + Busca Binária) para seleção de esparsidade, acompanhada de dashboards interativos no Power BI.',
      pull_quote: '“Reduções teóricas de GFLOPs só importam quando a geometria densa se converte em throughput real na GPU e menos Joules por quadro.”',
      pull_quote_src: 'Tese central em L1-STDF (SBCCI 2026) & TE-STDF (IEEE ICECS 2026)',
      pub_title: 'Publicações',
      pub_lead: '4 artigos revisados por pares em conferências internacionais IEEE e SBC (3 como primeiro autor), desenvolvidos no ViTech (UFPel) em colaboração com o EIDOS Lab (Universidade de Turim).',
      first_author: 'Primeiro Autor',
      co_author: 'Coautor',
      copy_bib: 'BibTeX',
      exp_title: 'Experiência & Formação',
      exp_contronic_role: 'Estagiário de Desenvolvimento de Software',
      exp_contronic_date: 'Ago 2026 – Presente',
      exp_contronic_b1: 'Desenvolvimento e manutenção de aplicações de software e sistemas de informação computacionais em ambiente de automação industrial.',
      exp_contronic_b2: 'Suporte a infraestrutura de TI, ferramentas internas e fluxos multidisciplinares de engenharia.',
      exp_vitech_role: 'Pesquisador de Iniciação Científica — Machine Learning (Bolsista CNPq)',
      exp_vitech_date: 'Ago 2023 – Presente',
      exp_vitech_b1: 'Desenvolvimento, treinamento e avaliação de redes convolucionais profundas (STDF, CF-STIF) para aprimoramento de vídeo comprimido em HEVC.',
      exp_vitech_b2: 'Implementação de pipelines de poda estruturada e semiestruturada (Norma-L1, série de Taylor, stripe-wise), reduzindo parâmetros em 68,27% e GFLOPs em 66,4%.',
      exp_vitech_b3: 'Criação de rotinas de profiling de GPU e telemetria energética (NVML), com 4 publicações internacionais IEEE/SBC em parceria com o EIDOS Lab (Universidade de Turim).',
      edu_degree: 'Bacharelado em Engenharia de Controle e Automação',
      edu_gpa: '<strong>Coeficiente de Rendimento:</strong> 8,4 / 10,0 · Bolsista de Iniciação Científica pelo CNPq.',
      edu_extra: 'Formação complementar em Propriedade Intelectual para Negócios de Base Tecnológica (INPI, 107h) e seminários em Processamento de Sinais e IA.',
      skills_title: 'Habilidades Técnicas & Idiomas',
      skill_cat_ai: 'Deep Learning & Visão',
      skill_cat_opt: 'Compressão & Sistemas GPU',
      skill_cat_sw: 'Programação & Ferramentas',
      skill_cat_lang: 'Idiomas',
      lang_pt: 'Português',
      lang_en: 'Inglês',
      lang_es: 'Espanhol',
      lvl_native: 'Nativo',
      lvl_fluent: 'Avançado / Fluente',
      lvl_inter: 'Intermediário',
      contact_title: 'Vamos construir IA eficiente e software de impacto',
      contact_desc: 'Aberto a oportunidades em Engenharia de Machine Learning, Visão Computacional, Processamento de Vídeo e Desenvolvimento de Software. Entre em contato diretamente por e-mail ou LinkedIn.',
      copy_email: 'Copiar E-mail',
      toast_bib: 'BibTeX copiado',
      toast_email: 'E-mail copiado: lcrlinares@gmail.com'
    }
  };

  let currentLang = localStorage.getItem('lang') || 'en';
  let currentMetric = 'fps';

  // ==========================================================================
  // Toast Notification
  // ==========================================================================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // ==========================================================================
  // Theme Toggle (with Smooth Icon Morph)
  // ==========================================================================
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ==========================================================================
  // Language Toggle
  // ==========================================================================
  const langToggle = document.getElementById('langToggle');
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });

    langToggle.innerHTML = lang === 'en'
      ? '<span class="lang-active">EN</span><span class="sep">/</span><span>PT</span>'
      : '<span>EN</span><span class="sep">/</span><span class="lang-active">PT</span>';

    renderBenchmarkChart(currentMetric, false);
    updateSliderCaption();
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'pt' : 'en');
  });

  // ==========================================================================
  // Mobile Navigation
  // ==========================================================================
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ==========================================================================
  // 3D Hero Cursor Parallax + Subtle Project Card Tilt (60 FPS rAF)
  // ==========================================================================
  if (!prefersReducedMotion && !isTouchDevice) {
    const heroSection = document.querySelector('.hero');
    const heroCard = document.getElementById('heroParallax');
    if (heroSection && heroCard) {
      let targetX = 0, targetY = 0;
      let currX = 0, currY = 0;
      let rafId = null;

      function animateHeroParallax() {
        currX += (targetX - currX) * 0.1;
        currY += (targetY - currY) * 0.1;
        heroCard.style.transform = `rotateX(${currY.toFixed(3)}deg) rotateY(${currX.toFixed(3)}deg)`;

        if (Math.abs(targetX - currX) > 0.01 || Math.abs(targetY - currY) > 0.01) {
          rafId = requestAnimationFrame(animateHeroParallax);
        } else {
          rafId = null;
        }
      }

      heroSection.addEventListener('pointermove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetX = nx * 11;
        targetY = -ny * 9;
        if (!rafId) rafId = requestAnimationFrame(animateHeroParallax);
      });

      heroSection.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
        if (!rafId) rafId = requestAnimationFrame(animateHeroParallax);
      });
    }

    // Subtle magnetic 3D tilt on project cards
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg) translate3d(0, -3px, 0)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ==========================================================================
  // Number Pop-In (Ease-Out Count-Up on Hero Metrics)
  // ==========================================================================
  function animateNumber(el, target, decimals, prefix = '', suffix = '', duration = 850) {
    if (prefersReducedMotion) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      el.textContent = `${prefix}${val.toFixed(decimals)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
    }
    requestAnimationFrame(tick);
  }

  setTimeout(() => {
    document.querySelectorAll('.stat-num[data-count]').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      animateNumber(el, target, decimals, prefix, suffix, 900);
    });
  }, prefersReducedMotion ? 0 : 760);

  // ==========================================================================
  // Group Scroll Reveal (Fade Overlapping Elements as One Group)
  // ==========================================================================
  const revealGroups = document.querySelectorAll('.reveal-group');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          if (entry.target.contains(document.getElementById('benchChart'))) {
            triggerBarDraw();
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealGroups.forEach((g) => observer.observe(g));
  } else {
    revealGroups.forEach((g) => g.classList.add('is-visible'));
  }

  // ==========================================================================
  // Interactive Before/After Visual Slider + Skeleton Reveal
  // ==========================================================================
  const stage = document.getElementById('compareStage');
  const beforeWrap = document.getElementById('beforeWrap');
  const divider = document.getElementById('compareDivider');
  const imgBefore = document.getElementById('imgBefore');
  const imgAfter = document.getElementById('imgAfter');
  const afterLabel = document.getElementById('afterLabel');
  const sliderCaption = document.getElementById('sliderCaption');
  const seqSelect = document.getElementById('seqSelect');
  const modelSelect = document.getElementById('modelSelect');

  const MODEL_META = {
    TE_STDF: {
      label: 'TE-STDF',
      en: 'MFQEv2 · HEVC QP37 · TE-STDF retains +0.716 dB ΔPSNR with 68.27% fewer parameters.',
      pt: 'MFQEv2 · HEVC QP37 · TE-STDF mantém +0,716 dB de ΔPSNR com 68,27% menos parâmetros.'
    },
    L1_STDF: {
      label: 'L1-STDF',
      en: 'MFQEv2 · HEVC QP37 · L1-STDF delivers +65.8% FPS and -40.7% energy with 68.27% fewer parameters.',
      pt: 'MFQEv2 · HEVC QP37 · L1-STDF entrega +65,8% de FPS e -40,7% de energia com 68,27% menos parâmetros.'
    },
    STDF: {
      label: 'Original STDF',
      en: 'MFQEv2 · HEVC QP37 · Unpruned STDF-R3 baseline (0.3645M params, 1046.8 GFLOPs @ 1080p).',
      pt: 'MFQEv2 · HEVC QP37 · Baseline STDF-R3 original (0,3645M parâmetros, 1046,8 GFLOPs em 1080p).'
    },
    RAW: {
      label: 'RAW (GT)',
      en: 'MFQEv2 · Uncompressed ground-truth reference frame vs. HEVC HM 16.5 LDP QP37.',
      pt: 'MFQEv2 · Quadro original sem compressão (Ground Truth) vs. HEVC HM 16.5 LDP QP37.'
    }
  };

  let sliderPct = 50;
  function setSliderPosition(pct) {
    sliderPct = Math.max(0, Math.min(100, pct));
    beforeWrap.style.clipPath = `inset(0 ${100 - sliderPct}% 0 0)`;
    divider.style.left = `${sliderPct}%`;
    stage.setAttribute('aria-valuenow', Math.round(sliderPct));
  }

  function updateSliderCaption() {
    const model = modelSelect.value;
    afterLabel.textContent = MODEL_META[model].label;
    sliderCaption.textContent = MODEL_META[model][currentLang];
  }

  function loadImagePair(beforeSrc, afterSrc) {
    stage.classList.add('is-loading');
    const p1 = new Promise((res) => {
      const i = new Image();
      i.onload = i.onerror = res;
      i.src = beforeSrc;
    });
    const p2 = new Promise((res) => {
      const i = new Image();
      i.onload = i.onerror = res;
      i.src = afterSrc;
    });
    Promise.all([p1, p2]).then(() => {
      imgBefore.src = beforeSrc;
      imgAfter.src = afterSrc;
      requestAnimationFrame(() => stage.classList.remove('is-loading'));
    });
  }

  function updateSliderImages() {
    const seq = seqSelect.value;
    const model = modelSelect.value;
    updateSliderCaption();
    loadImagePair(`assets/crops/${seq}_HEVC.png`, `assets/crops/${seq}_${model}.png`);
  }

  let isDragging = false;
  function handlePointer(clientX) {
    const rect = stage.getBoundingClientRect();
    setSliderPosition(((clientX - rect.left) / rect.width) * 100);
  }

  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    stage.setPointerCapture(e.pointerId);
    handlePointer(e.clientX);
  });
  stage.addEventListener('pointermove', (e) => {
    if (isDragging) handlePointer(e.clientX);
  });
  stage.addEventListener('pointerup', () => { isDragging = false; });
  stage.addEventListener('pointercancel', () => { isDragging = false; });
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setSliderPosition(sliderPct - 5);
    if (e.key === 'ArrowRight') setSliderPosition(sliderPct + 5);
  });

  seqSelect.addEventListener('change', updateSliderImages);
  modelSelect.addEventListener('change', updateSliderImages);

  // ==========================================================================
  // Animated Telemetry Benchmark Chart (GPU scaleX + Live Number Pop-In)
  // ==========================================================================
  const chartEl = document.getElementById('benchChart');
  const benchSummary = document.getElementById('benchSummary');

  function formatVal(val, metric) {
    if (metric === 'psnr') return `+${val.toFixed(3)}`;
    if (metric === 'gflops') return val >= 100 ? val.toFixed(1) : val.toFixed(2);
    return val.toFixed(2);
  }

  function triggerBarDraw() {
    requestAnimationFrame(() => {
      chartEl.querySelectorAll('.bar-fill').forEach((bar, idx) => {
        bar.style.transitionDelay = `${Math.min(idx * 24, 240)}ms`;
        bar.classList.add('is-drawn');
      });
    });
  }

  function renderBenchmarkChart(metric, animate = true) {
    currentMetric = metric;
    const data = BENCHMARKS[metric];
    benchSummary.textContent = data.summary[currentLang];

    chartEl.innerHTML = data.rows.map((row) => {
      const rowMax = metric === 'psnr' ? 1.0 : Math.max(row.orig, row.l1, row.te);
      const wOrig = Math.max(6, (row.orig / rowMax) * 100);
      const wL1 = Math.max(6, (row.l1 / rowMax) * 100);
      const wTe = Math.max(6, (row.te / rowMax) * 100);
      const drawnClass = animate ? '' : 'is-drawn';
      return `
        <div class="bar-group">
          <div class="bar-group-head">
            <span class="bar-res mono">${row.res}</span>
            <span class="bar-delta mono">${row.delta}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-orig ${drawnClass}" style="width:${wOrig}%"></div></div>
            <span class="bar-val mono" data-val="${row.orig}">${formatVal(row.orig, metric)}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-l1 ${drawnClass}" style="width:${wL1}%"></div></div>
            <span class="bar-val mono" data-val="${row.l1}">${formatVal(row.l1, metric)}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-te ${drawnClass}" style="width:${wTe}%"></div></div>
            <span class="bar-val mono" data-val="${row.te}">${formatVal(row.te, metric)}</span>
          </div>
        </div>
      `;
    }).join('');

    if (animate) {
      triggerBarDraw();
      if (!prefersReducedMotion) {
        chartEl.querySelectorAll('.bar-val[data-val]').forEach((el) => {
          const target = parseFloat(el.dataset.val);
          const decimals = metric === 'psnr' ? 3 : (metric === 'gflops' && target >= 100 ? 1 : 2);
          const prefix = metric === 'psnr' ? '+' : '';
          animateNumber(el, target, decimals, prefix, '', 520);
        });
      }
    }
  }

  document.querySelectorAll('.tab-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-pill').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderBenchmarkChart(btn.getAttribute('data-metric'), true);
    });
  });

  // ==========================================================================
  // Copy BibTeX & Email with Icon Swap + Animated Success Checkmark
  // ==========================================================================
  async function copyWithFeedback(button, text, toastKey) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }

    button.classList.add('is-copied');
    showToast(I18N[currentLang][toastKey]);

    clearTimeout(button._copyTimer);
    button._copyTimer = setTimeout(() => {
      button.classList.remove('is-copied');
    }, 1800);
  }

  document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bib');
      if (BIBTEX[key]) copyWithFeedback(btn, BIBTEX[key], 'toast_bib');
    });
  });

  document.getElementById('copyEmailBtn').addEventListener('click', (e) => {
    copyWithFeedback(e.currentTarget, 'lcrlinares@gmail.com', 'toast_email');
  });

  // ==========================================================================
  // Initial Boot
  // ==========================================================================
  setSliderPosition(50);
  applyLanguage(currentLang);
  updateSliderImages();
  if (prefersReducedMotion) triggerBarDraw();
})();
