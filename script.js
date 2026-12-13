(() => {
  // ==========
  // Published Benchmark Data (SBCCI 2026 & IEEE ICECS 2026)
  // ==========
  const BENCHMARKS = {
    fps: {
      unit: 'FPS',
      max: 365,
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
      max: 55,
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
      max: 2150,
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
      max: 1.0,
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

  // ==========
  // BibTeX Database
  // ==========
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
  year      = {2026}
}`,
    cfstif: `@inproceedings{linares2025cfstif,
  title     = {Evaluation of Coarse-to-Fine Spatio-Temporal Information Fusion ({CF-STIF}) Network},
  author    = {Linares, Luis Carlos Rodrigues and Kreisler, Gilberto and Palomino, Daniel and Corr{\\^e}a, Guilherme and Zatt, Bruno},
  booktitle = {2025 IEEE 16th Latin American Symposium on Circuits and Systems (LASCAS)},
  year      = {2025}
}`
  };

  // ==========
  // Bilingual Dictionary (EN / PT-BR)
  // ==========
  const I18N = {
    en: {
      nav_lab: 'Visual Lab',
      nav_projects: 'Projects',
      nav_publications: 'Publications',
      nav_experience: 'Experience',
      nav_skills: 'Skills',
      nav_contact: 'Contact',
      hero_status: 'Open to Machine Learning, Computer Vision & Software Engineering roles',
      hero_subtitle: 'Control & Automation Engineering (UFPel) · ML Researcher @ ViTech (CNPq) · Software Development Intern @ Contronic',
      hero_desc: 'I design and compress deep neural networks for real-time <strong>Video Quality Enhancement (VQE)</strong>, turning heavy vision architectures into hardware-friendly, energy-efficient models validated through GPU telemetry—alongside building production software systems.',
      hero_cta_projects: 'Explore Projects',
      hero_cta_papers: 'View 4 Publications',
      metric_papers: 'International IEEE / SBC Papers',
      metric_params: 'Parameters Pruned (STDF)',
      metric_fps: 'Real RTX A6000 FPS Gain',
      metric_energy: 'Energy Saved per Frame',
      lab_eyebrow: 'Interactive Research Demo',
      lab_title: 'Visual Quality & Hardware Benchmark Lab',
      lab_lead: 'Inspect real frame crops from our published papers on MFQEv2 (HEVC QP37) and explore NVIDIA RTX A6000 telemetry across resolutions.',
      slider_title: 'Before / After Artifact Removal',
      slider_sub: 'Drag the handle to compare HEVC QP37 input against our pruned models.',
      bench_title: 'RTX A6000 Telemetry & Quality',
      bench_sub: 'Published results comparing Original STDF, L1-STDF, and TE-STDF.',
      tab_energy: 'Energy (J)',
      proj_eyebrow: 'Engineering & Research Work',
      proj_title: 'Featured Projects',
      proj_te_desc: 'First-order Taylor-expansion importance estimation (|w · ∇L|) for structural pruning of Spatio-Temporal Deformable Fusion networks. Preserves dense weight matrices, U-Net skip symmetry, and deformable offset geometry without test-set leakage.',
      proj_l1_desc: 'Hardware-friendly structured L1-norm filter pruning applied across both STDF and Quality Enhancement modules. Eliminates entire convolutional filters so theoretical FLOPs reductions translate directly into real-time speedup and energy savings.',
      proj_nvml_title: 'GPU Hardware Telemetry & Inference Profiling',
      proj_nvml_desc: 'Automated NVIDIA NVML benchmarking suite built to isolate system I/O overhead via direct VRAM injection and strict CPU-GPU synchronization. Monitors real-time FPS, Joules per frame, SM clock, and power draw to diagnose GPU starvation and memory fragmentation.',
      proj_lc_title: 'LC-STDF & Interactive Benchmark Analytics',
      proj_lc_desc: 'Explored semi-structured Filter-in-Filter (stripe-wise) pruning with a two-stage Bayesian Optimization + Binary Search pipeline for sparsity hyperparameter selection, paired with interactive Power BI dashboards to compare physical throughput and video fidelity.',
      pub_eyebrow: 'Peer-Reviewed Research',
      pub_title: 'Publications',
      pub_lead: '4 international conference papers published at IEEE and SBC venues (3 as first author), developed at ViTech (UFPel) in collaboration with EIDOS Lab (University of Turin).',
      first_author: 'First Author',
      co_author: 'Co-Author',
      copy_bib: 'Copy BibTeX',
      exp_eyebrow: 'Background',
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
      skills_eyebrow: 'Capabilities',
      skills_title: 'Technical Skills & Languages',
      skill_cat_ai: 'Deep Learning & Computer Vision',
      skill_cat_opt: 'Model Compression & GPU Systems',
      skill_cat_sw: 'Programming & Tools',
      skill_cat_lang: 'Languages',
      lang_pt: 'Portuguese',
      lang_en: 'English',
      lang_es: 'Spanish',
      lvl_native: 'Native',
      lvl_fluent: 'Advanced / Fluent',
      lvl_inter: 'Intermediate',
      contact_eyebrow: 'Get in Touch',
      contact_title: "Let's build efficient AI & software together",
      contact_desc: 'Currently seeking opportunities in Machine Learning Engineering, Computer Vision, Video Processing, and Software Development. Feel free to reach out via email or LinkedIn.',
      copy_email: 'Copy Email',
      toast_bib: 'BibTeX copied to clipboard!',
      toast_email: 'Email copied: lcrlinares@gmail.com'
    },
    pt: {
      nav_lab: 'Lab Visual',
      nav_projects: 'Projetos',
      nav_publications: 'Publicações',
      nav_experience: 'Experiência',
      nav_skills: 'Habilidades',
      nav_contact: 'Contato',
      hero_status: 'Aberto a oportunidades em Machine Learning, Visão Computacional e Engenharia de Software',
      hero_subtitle: 'Engenharia de Controle e Automação (UFPel) · Pesquisador de IA @ ViTech (CNPq) · Estagiário de Desenvolvimento @ Contronic',
      hero_desc: 'Projeto e comprimo redes neurais profundas para <strong>Aprimoramento de Qualidade de Vídeo (VQE)</strong> em tempo real, transformando arquiteturas pesadas em modelos eficientes e sustentáveis validados por telemetria em GPU — além de atuar no desenvolvimento de software.',
      hero_cta_projects: 'Ver Projetos',
      hero_cta_papers: 'Ver 4 Publicações',
      metric_papers: 'Artigos Internacionais IEEE / SBC',
      metric_params: 'Parâmetros Podados (STDF)',
      metric_fps: 'Ganho Real de FPS (RTX A6000)',
      metric_energy: 'Economia de Energia por Quadro',
      lab_eyebrow: 'Demonstração Interativa',
      lab_title: 'Laboratório Visual & Benchmarks em Hardware',
      lab_lead: 'Compare os recortes reais dos artigos no dataset MFQEv2 (HEVC QP37) e explore a telemetria coletada na GPU NVIDIA RTX A6000.',
      slider_title: 'Antes / Depois — Remoção de Artefatos',
      slider_sub: 'Arraste o controle para comparar o vídeo HEVC QP37 com nossos modelos podados.',
      bench_title: 'Telemetria RTX A6000 & Qualidade',
      bench_sub: 'Resultados publicados comparando STDF Original, L1-STDF e TE-STDF.',
      tab_energy: 'Energia (J)',
      proj_eyebrow: 'Pesquisa & Engenharia',
      proj_title: 'Projetos em Destaque',
      proj_te_desc: 'Estimação de importância por série de Taylor de primeira ordem (|w · ∇L|) para poda estruturada em redes STDF. Preserva matrizes densas, simetria de skip connections na U-Net e geometria da convolução deformável sem vazamento de dados.',
      proj_l1_desc: 'Poda estruturada baseada em Norma-L1 aplicada nos módulos STDF e Quality Enhancement. Remove filtros inteiros para que a redução teórica em GFLOPs se converta diretamente em ganho real de FPS e economia de energia.',
      proj_nvml_title: 'Telemetria de Hardware & Profiling de Inferência em GPU',
      proj_nvml_desc: 'Suíte automatizada de benchmarking com NVIDIA NVML usando injeção direta na VRAM e sincronização estrita CPU-GPU. Monitora FPS real, Joules por quadro, clock SM e potência para mapear gargalos como GPU starvation e fragmentação de memória.',
      proj_lc_title: 'LC-STDF & Analytics Interativo de Benchmarks',
      proj_lc_desc: 'Investigação de poda semiestruturada Filter-in-Filter (stripe-wise) com otimização em dois estágios (Otimização Bayesiana + Busca Binária) para seleção de esparsidade, acompanhada de dashboards interativos no Power BI.',
      pub_eyebrow: 'Produção Científica',
      pub_title: 'Publicações',
      pub_lead: '4 artigos em conferências internacionais IEEE e SBC (3 como primeiro autor), desenvolvidos no ViTech (UFPel) em colaboração com o EIDOS Lab (Universidade de Turim).',
      first_author: 'Primeiro Autor',
      co_author: 'Coautor',
      copy_bib: 'Copiar BibTeX',
      exp_eyebrow: 'Trajetória',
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
      skills_eyebrow: 'Competências',
      skills_title: 'Habilidades Técnicas & Idiomas',
      skill_cat_ai: 'Deep Learning & Visão Computacional',
      skill_cat_opt: 'Compressão de Modelos & Sistemas GPU',
      skill_cat_sw: 'Programação & Ferramentas',
      skill_cat_lang: 'Idiomas',
      lang_pt: 'Português',
      lang_en: 'Inglês',
      lang_es: 'Espanhol',
      lvl_native: 'Nativo',
      lvl_fluent: 'Avançado / Fluente',
      lvl_inter: 'Intermediário',
      contact_eyebrow: 'Contato',
      contact_title: 'Vamos construir IA eficiente e software de impacto',
      contact_desc: 'Atualmente em busca de oportunidades em Engenharia de Machine Learning, Visão Computacional, Processamento de Vídeo e Desenvolvimento de Software. Fique à vontade para entrar em contato por e-mail ou LinkedIn.',
      copy_email: 'Copiar E-mail',
      toast_bib: 'BibTeX copiado!',
      toast_email: 'E-mail copiado: lcrlinares@gmail.com'
    }
  };

  let currentLang = localStorage.getItem('lang') || 'en';
  let currentMetric = 'fps';

  // ==========
  // Toast helper
  // ==========
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // ==========
  // Theme Toggle
  // ==========
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ==========
  // Language Toggle
  // ==========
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

    renderBenchmarkChart(currentMetric);
    updateSliderImages();
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'pt' : 'en');
  });

  // ==========
  // Mobile Nav
  // ==========
  const navLinks = document.getElementById('navLinks');
  document.getElementById('menuToggle').addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ==========
  // Interactive Before/After Visual Slider
  // ==========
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

  function updateSliderImages() {
    const seq = seqSelect.value;
    const model = modelSelect.value;
    imgBefore.src = `assets/crops/${seq}_HEVC.png`;
    imgAfter.src = `assets/crops/${seq}_${model}.png`;
    afterLabel.textContent = MODEL_META[model].label;
    sliderCaption.textContent = MODEL_META[model][currentLang];
  }

  let isDragging = false;
  function handlePointer(clientX) {
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(pct);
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

  // ==========
  // Interactive Benchmark Chart
  // ==========
  const chartEl = document.getElementById('benchChart');
  const benchSummary = document.getElementById('benchSummary');

  function formatVal(val, metric) {
    if (metric === 'psnr') return `+${val.toFixed(3)}`;
    if (metric === 'gflops') return val >= 100 ? val.toFixed(1) : val.toFixed(2);
    return val.toFixed(2);
  }

  function renderBenchmarkChart(metric) {
    currentMetric = metric;
    const data = BENCHMARKS[metric];
    benchSummary.textContent = data.summary[currentLang];

    chartEl.innerHTML = data.rows.map((row) => {
      const rowMax = metric === 'psnr' ? 1.0 : Math.max(row.orig, row.l1, row.te);
      const wOrig = Math.max(6, (row.orig / rowMax) * 100);
      const wL1 = Math.max(6, (row.l1 / rowMax) * 100);
      const wTe = Math.max(6, (row.te / rowMax) * 100);
      return `
        <div class="bar-group">
          <div class="bar-group-head">
            <span class="bar-res">${row.res}</span>
            <span class="bar-delta">${row.delta}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-orig" style="width:${wOrig}%"></div></div>
            <span class="bar-val">${formatVal(row.orig, metric)}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-l1" style="width:${wL1}%"></div></div>
            <span class="bar-val">${formatVal(row.l1, metric)}</span>
          </div>
          <div class="bar-row">
            <div class="bar-track"><div class="bar-fill fill-te" style="width:${wTe}%"></div></div>
            <span class="bar-val">${formatVal(row.te, metric)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('.tab-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBenchmarkChart(btn.getAttribute('data-metric'));
    });
  });

  // ==========
  // Copy BibTeX & Email
  // ==========
  async function copyText(text, toastKey) {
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
    showToast(I18N[currentLang][toastKey]);
  }

  document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bib');
      if (BIBTEX[key]) copyText(BIBTEX[key], 'toast_bib');
    });
  });

  document.getElementById('copyEmailBtn').addEventListener('click', () => {
    copyText('lcrlinares@gmail.com', 'toast_email');
  });

  // Init
  setSliderPosition(50);
  applyLanguage(currentLang);
})();
