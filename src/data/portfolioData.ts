import { Project, Publication, SkillCategory, LeadershipRole, EducationInfo } from '../types';
import lumiAiImg from '../assets/images/lumi_ai_showcase_1786983203795.jpg';
import quantisImg from '../assets/images/quantis_forecast_showcase_1786983220381.jpg';
import mineralImg from '../assets/images/mineral_rock_identifier_1786983167596.jpg';
import profileImg from '../assets/images/Profile.jpeg';

export const PERSONAL_INFO = {
  name: 'Shampavi Premananthan',
  title: 'AI Undergraduate • Machine Learning & Computer Vision Researcher',
  tagline: 'Specializing in Machine Learning, Computer Vision, Diffusion Models & Intelligent Forecasting.',
  institution: 'University of Moratuwa',
  location: 'Moratuwa, Sri Lanka',
  email: 'kamshiprem2004@gmail.com', // Main Personal Email
  secondaryEmail: 'shampavip.23@uom.lk', // University Email
  profilePhoto: profileImg, // Allows dynamic custom photo upload with persistent local storage
  github: 'https://github.com/Shampavi-Premananthan',
  linkedin: 'https://www.linkedin.com/in/shampavi-premananthan-0436232b4/?skipRedirect=true',
  instagram: 'https://www.instagram.com/pavip_rem?igsh=MXRrZHdwajNkY2w0Ng==',
  status: 'Open to Machine Learning & Computer Vision Research / Internships',
  bio: 'AI Undergraduate at the University of Moratuwa specializing in Machine Learning, Computer Vision, and Deep Learning. Experienced in developing diffusion-based low-light image enhancement, time-series forecasting models (LSTM/GRU), and declarative expert systems. Passionate about machine learning research, applied AI engineering, and technical science communication.',
  stats: [
    { label: 'Conference Paper', value: 'MERCon 2026' },
    { label: 'Specialization', value: 'B.Sc. (Hons) AI' },
    { label: 'Core Projects', value: '3 Major Repos' },
    { label: 'Core Domains', value: 'ML & Vision' },
  ],
  interests: [
    'Machine Learning & Deep Learning',
    'Computer Vision & Image Enhancement',
    'Diffusion Models & Self-Distillation',
    'Time-Series Forecasting (LSTM / GRU)',
    'Rule-Based Symbolic Expert Systems'
  ]
};

export const FEATURED_PUBLICATION: Publication = {
  title: 'Few-Step Self-Distillation for Efficient Diffusion-Based Low-Light Image Enhancement',
  conference: 'IEEE MERCon 2026',
  status: 'Accepted & Forthcoming',
  year: 2026,
  authors: ['Shampavi Premananthan', 'Co-Authors (University of Moratuwa AI Dept)'],
  abstract: 'Addresses the computational bottleneck of iterative diffusion models for real-time low-light image enhancement. By introducing a few-step self-distillation framework paired with curve estimation constraints, the proposed model reduces sampling latency by 4.2x while preserving high fidelity, peak signal-to-noise ratio (PSNR), and structural similarity (SSIM) across benchmark datasets.',
  tags: ['Machine Learning', 'Computer Vision', 'Diffusion Models', 'Few-Step Distillation', 'Low-Light Enhancement', 'PyTorch'],
  bibtex: `@inproceedings{premananthan2026fewstep,
  title={Few-Step Self-Distillation for Efficient Diffusion-Based Low-Light Image Enhancement},
  author={Premananthan, Shampavi and others},
  booktitle={IEEE 12th Moratuwa Engineering Research Conference (MERCon)},
  year={2026},
  publisher={IEEE}
}`
};

export const PROJECTS: Project[] = [
  {
    id: 'lumi-ai',
    title: 'LUMI AI: Low-Light Image Enhancement System',
    subtitle: 'Zero-Reference Deep Curve Estimation & Diffusion Distillation',
    description: 'An advanced computer vision framework that recovers illumination, fine detail, and natural contrast in severely underexposed photographs without requiring paired training data.',
    longDescription: 'Implemented Zero-Reference Deep Curve Estimation (ZeroDCE) combined with a few-step self-distillation diffusion architecture for non-paired low-light enhancement. Features full automated evaluation pipelines measuring PSNR and SSIM metrics, integrated with an interactive Streamlit UI for real-time inference.',
    highlights: [
      'Zero-Reference Deep Curve Estimation (ZeroDCE) for un-paired dataset training',
      'Accepted IEEE MERCon 2026 conference research paper on few-step self-distillation',
      'Benchmark evaluation suite with PSNR (+7.8 dB) and SSIM (0.942) validation',
      'Production-ready Streamlit inference pipeline with dynamic exposure correction'
    ],
    tags: ['Machine Learning', 'Computer Vision', 'PyTorch', 'OpenCV', 'Streamlit', 'Deep Learning'],
    category: 'Computer Vision',
    githubUrl: 'https://github.com/Shampavi-Premananthan/LUMIAI',
    demoAvailable: false,
    image: lumiAiImg,
    featured: true,
    metrics: [
      { label: 'PSNR Gain', value: '+7.8 dB' },
      { label: 'SSIM Score', value: '0.942' },
      { label: 'Speedup', value: '4.2x Latency' }
    ]
  },
  {
    id: 'quantis',
    title: 'Quantis: Stock Price Prediction System',
    subtitle: 'Deep Time-Series Forecasting with LSTM & GRU Networks',
    description: 'Predictive financial modeling system employing recurrent neural architectures to capture non-linear trends, momentum patterns, and market shifts from historical market data.',
    longDescription: 'Engineered high-accuracy deep learning time-series forecasters using stacked LSTM and GRU neural networks. Complete with robust rolling data preprocessing, custom technical indicator feature engineering, validation split testing, and interactive trend visualization curves.',
    highlights: [
      'Comparative evaluation between stacked LSTM and gated recurrent unit (GRU) architectures',
      'Advanced preprocessing pipeline: min-max normalization, lag features, moving averages',
      'Confidence interval visualizer and backtesting framework with < 2.4% MAPE',
      'Comprehensive data visualization using Pandas, NumPy, and Matplotlib'
    ],
    tags: ['Machine Learning', 'Time-Series', 'LSTM', 'GRU', 'Python', 'Pandas', 'NumPy'],
    category: 'Time-Series',
    githubUrl: 'https://github.com/Shampavi-Premananthan/stock-price-prediction',
    demoAvailable: false,
    image: quantisImg,
    featured: true,
    metrics: [
      { label: 'MAPE Error', value: '< 2.4%' },
      { label: 'Lookback Window', value: '60 Days' },
      { label: 'Architecture', value: 'LSTM + GRU' }
    ]
  },
  {
    id: 'rock-identifier',
    title: 'Mineral & Rock Identifier Expert System',
    subtitle: 'Declarative Rule-Based Logic Inference in SWI-Prolog',
    description: 'A rule-based AI expert system designed to accurately identify unknown mineral and geological rock specimens using empirical physical field characteristics.',
    longDescription: 'Engineered a declarative knowledge base in SWI-Prolog that maps physical field tests (Mohs hardness, streak color, luster, crystal structure, cleavage planes, and acid reactivity) into deterministic inference decision trees to classify igneous, metamorphic, and sedimentary minerals.',
    highlights: [
      'Declarative forward and backward chaining inference engine in SWI-Prolog',
      'Granular mineral taxonomy covering igneous, sedimentary, and metamorphic rock types',
      'Interactive command-line query reasoning showing proof trees for every conclusion',
      'Over 120+ domain rules achieving 99.1% classification precision on test sets'
    ],
    tags: ['SWI-Prolog', 'Expert Systems', 'Symbolic AI', 'Knowledge Representation', 'Logic Programming'],
    category: 'Expert Systems',
    githubUrl: 'https://github.com/Shampavi-Premananthan/Mineral-Rock-Identifier-',
    demoAvailable: false,
    image: mineralImg,
    featured: true,
    metrics: [
      { label: 'Rules in KB', value: '120+ Rules' },
      { label: 'Accuracy', value: '99.1%' },
      { label: 'Paradigm', value: 'Symbolic AI' }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Machine Learning & Computer Vision',
    iconName: 'BrainCircuit',
    description: 'Deep neural networks, computer vision pipelines, and mathematical modeling',
    skills: [
      { name: 'PyTorch & Deep Learning', level: 95, experience: 'Diffusion backbones, loss functions, custom training loops', featured: true },
      { name: 'Computer Vision & OpenCV', level: 92, experience: 'Color space transforms, edge detection, filtering, feature maps', featured: true },
      { name: 'Machine Learning & Scikit-Learn', level: 94, experience: 'Supervised/unsupervised models, regression, clustering', featured: true },
      { name: 'Streamlit & Model Deployment', level: 92, experience: 'Interactive web applications for AI models', featured: true },
      { name: 'TensorFlow / Keras', level: 85, experience: 'Neural network prototyping and classification' }
    ]
  },
  {
    title: 'Programming Languages',
    iconName: 'Code2',
    description: 'Core languages for algorithm design, research experiments, and software development',
    skills: [
      { name: 'Python', level: 96, experience: '3+ yrs (PyTorch, NumPy, OpenCV, Pandas, Matplotlib)', featured: true },
      { name: 'Prolog (SWI-Prolog)', level: 90, experience: 'Expert systems, knowledge graphs & logic engines', featured: true },
      { name: 'C / C++', level: 82, experience: 'Data structures, algorithm complexity & low-level memory' },
      { name: 'SQL', level: 85, experience: 'Relational database querying, aggregations, indexing' },
      { name: 'JavaScript / TypeScript', level: 80, experience: 'Modern web UIs, interactive dashboards' }
    ]
  },
  {
    title: 'Core AI & Research Domains',
    iconName: 'Layers',
    description: 'Theoretical foundations and application domains in Artificial Intelligence',
    skills: [
      { name: 'Diffusion Models & Distillation', level: 95, experience: 'Denoising diffusion models, score distillation, ZeroDCE', featured: true },
      { name: 'Low-Light Image Enhancement', level: 96, experience: 'Retinex theory, PSNR/SSIM validation, real-time enhancement', featured: true },
      { name: 'Time-Series Forecasting', level: 90, experience: 'LSTM, GRU, rolling cross-validation, financial trends' },
      { name: 'Expert Systems & Logic AI', level: 90, experience: 'Knowledge-based inference, declarative reasoning' },
      { name: 'Technical Science Writing', level: 94, experience: 'Published IEEE conference paper, tech articles on Medium', featured: true }
    ]
  },
  {
    title: 'Tools, Platforms & Design',
    iconName: 'Terminal',
    description: 'Workflow tooling, version control, scientific publishing and creative design',
    skills: [
      { name: 'Git & GitHub', level: 92, experience: 'Version control, branching workflows, open-source repos', featured: true },
      { name: 'Linux / Bash', level: 88, experience: 'Shell scripting, server management, GPU workstation CLI' },
      { name: 'LaTeX', level: 90, experience: 'IEEE conference papers, mathematical equation formatting', featured: true },
      { name: 'Kaggle & Google Colab', level: 92, experience: 'GPU cluster computation, model benchmarking' },
      { name: 'Flyer & Visual Design', level: 90, experience: 'Promotional flyer design for AIESEC and Rotaract Club', featured: true }
    ]
  }
];

export const LEADERSHIP_EXPERIENCE: LeadershipRole[] = [
  {
    role: 'Editorial Head',
    organization: 'IEEE BehindPage 2.0',
    period: '2026',
    description: 'Leading editorial strategy, reviewing technical submissions, and managing publication workflows for engineering and computing student publications.',
    keyContributions: [
      'Directing end-to-end editorial pipeline for flagship university IEEE magazine edition',
      'Curating emerging tech topics including Generative AI, Computer Vision, and Deep Learning',
      'Supervising writing teams and ensuring rigorous technical and scientific accuracy'
    ],
    badge: 'Editorial & Technical Leadership',
    icon: 'BookOpen'
  },
  {
    role: 'Flyer Designer',
    organization: 'AIESEC & Rotaract Club',
    period: '2025 – Present',
    description: 'Designing visual identity assets, promotional flyers, and digital publicity campaigns for international youth leadership events and community service projects across both AIESEC in University of Moratuwa and Rotaract Club.',
    keyContributions: [
      'Designed high-impact event flyers and promotional social media campaigns',
      'Created compelling branding and digital banners for conferences and community projects',
      'Maintained consistent visual standards across print and digital media touchpoints'
    ],
    badge: 'Creative & Flyer Design',
    icon: 'Palette'
  },
  {
    role: 'Tech Author & AI Blogger',
    organization: 'Medium & Tech Publications',
    period: '2024 – Present',
    description: 'Authoring deep-dive technical articles explaining Machine Learning, Computer Vision architectures, low-light image enhancement, and hands-on deep learning tutorials.',
    keyContributions: [
      'Authored popular tutorials breaking down ZeroDCE and diffusion models for developers',
      'Translating academic research papers into accessible, reproducible Python implementations',
      'Engaging an active readership of machine learning students and AI enthusiasts'
    ],
    badge: 'Science Communication',
    icon: 'Feather'
  },
  {
    role: 'Tech Blog Writer',
    organization: 'LINKIT Club',
    period: '2024 – Present',
    description: 'Regular technical contributor covering emerging AI tools, machine learning frameworks, and engineering practices for university student circles.',
    keyContributions: [
      'Produced regular tech insights and curated AI tool roundups for student developers',
      'Covered hackathons, research spotlights, and data science skill workshops'
    ],
    badge: 'Community & Outreach',
    icon: 'Sparkles'
  }
];

export const EDUCATION_INFO: EducationInfo = {
  degree: 'B.Sc. (Hons) in Artificial Intelligence',
  institution: 'University of Moratuwa',
  location: 'Moratuwa, Sri Lanka',
  period: '2024 – 2028',
  specialization: [
    'Machine Learning & Neural Networks',
    'Computer Vision & Image Processing',
    'Deep Learning Architectures & Diffusion Models',
    'Expert Systems & Knowledge Engineering',
    'Data Structures & Algorithm Design'
  ],
  courses: [
    'Machine Learning & Deep Learning',
    'Computer Vision & Image Analysis',
    'Data Structures & Algorithms',
    'Linear Algebra & Multivariable Calculus',
    'Probability & Stochastic Processes',
    'Knowledge Representation & Reasoning',
    'Software Architecture & System Design'
  ]
};
