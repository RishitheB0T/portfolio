// All text on the site lives here. The GitHub profile README uses the same wording.

export const person = {
  name: 'Rishikesh Kallapally',
  lead: 'Backend and full-stack developer working in Java, Spring Boot and React.',
  sub: 'Final-year B.Tech in Electronics and Instrumentation Engineering at NIT Silchar, graduating in 2027. I also work on embedded C and control systems.',
}

export const links = {
  github: 'https://github.com/RishitheB0T',
  linkedin: 'https://www.linkedin.com/in/rishikesh-kallapally-b2683428a/',
  email: 'rishikeshkallapally@gmail.com',
  source: 'https://github.com/RishitheB0T/portfolio',
}

export type Project = {
  name: string
  meta: string
  what: string
  spec: [string, string][]
  stack: string
  repo?: string
  demo?: string
  plot?: boolean
}

const gh = (repo: string) => `https://github.com/RishitheB0T/${repo}`

export const software: Project[] = [
  {
    name: 'placement-prep',
    meta: 'Full stack with AI features, 2026',
    what: 'A campus placement platform for students, recruiters and the placement cell. Students see only the drives they qualify for, track each application, and get AI feedback on their resume against the job description.',
    spec: [
      ['Tests', '342 passing'],
      ['REST endpoints', '36'],
      ['Access', 'JWT with four roles'],
      ['Search', 'pgvector and full-text'],
      ['AI', 'Resume feedback, tool calling'],
    ],
    stack: 'Java 21, Spring Boot 4, Spring Security, Spring AI, PostgreSQL, pgvector, React 19, TypeScript, Docker',
    repo: gh('placement-prep'),
  },
  {
    name: 'product-catalog-service',
    meta: 'Backend and storefront, 2026',
    what: 'A product catalog API with a React storefront. Search indexes were chosen from measured query plans on 100,000 products, and product details are cached in Redis.',
    spec: [
      ['Cached reads', 'About 3.3× faster'],
      ['Redis outage', 'Falls back to MySQL'],
      ['Tests', '110 backend, 39 frontend'],
      ['Status', 'Phase 13 of 16'],
    ],
    stack: 'Java 21, Spring Boot 4, Spring Data JPA, MySQL, Redis, Flyway, React, TypeScript, Docker Compose',
    repo: gh('product-catalog-service'),
  },
  {
    name: 'hotel-rate-comparator',
    meta: 'Backend workflow, 2026',
    what: 'Searches two hotel suppliers in parallel and returns the cheapest rate. A Temporal workflow handles slow and failing suppliers, retries and cancellation.',
    spec: [
      ['Time limit', '5 s per supplier'],
      ['Retries', '3 attempts with backoff'],
      ['Equal prices', 'Supplier A wins'],
      ['Tests', 'On a real Temporal server'],
    ],
    stack: 'TypeScript, Node.js, Express, Temporal, React, Vite, Jest, Vitest',
    repo: gh('hotel-rate-comparator'),
  },
  {
    name: 'olist-customer-experience-analytics',
    meta: 'Data analysis, 2026',
    what: 'An analysis of what is linked with unhappy customers on a Brazilian marketplace, using 99,441 real orders. Cleaned in PostgreSQL, analysed in SQL and Python, and summarised in Power BI.',
    spec: [
      ['Late orders', 'Unhappy 2.10× as often'],
      ['Unhappy buyers', 'Reorder 0.74× as often'],
      ['Seller pilot', '5 of 24 sellers, via PuLP'],
      ['Dashboard', 'Power BI, three pages'],
    ],
    stack: 'SQL, PostgreSQL, Python, pandas, SciPy, PuLP, Power BI, Excel',
    repo: gh('olist-customer-experience-analytics'),
  },
]

export const alsoOnGithub = [
  {
    name: 'study-assistant',
    what: 'a React app that makes flashcards and quizzes from notes and checks every AI answer before showing it',
    repo: gh('study-assistant'),
    demo: 'https://study-assistant-rho-ten.vercel.app',
  },
  {
    name: 'tiny-reasoner',
    what: 'a 4.3M-parameter language model written from scratch in PyTorch',
    repo: gh('tiny-reasoner'),
  },
]

export const embedded: Project[] = [
  {
    name: 'RL_PID',
    meta: 'Final-year team project, 2026',
    what: "A PPO agent that retunes a PID controller while it runs. It beats published tuning rules and the original paper's agent on three unstable processes, and it runs on an STM32F407.",
    spec: [
      ['Test case', 'Hardest process, 5 seeds'],
      ['Overshoot', '33.1% (paper: 99.7%)'],
      ['ISE', '1.17 (paper: 11.27)'],
      ['On the chip', '45 KB flash, 3.7 KB RAM'],
    ],
    stack: 'Python, PyTorch, Stable-Baselines3, C, STM32F407, Renode',
    repo: gh('RL_PID'),
    plot: true,
  },
  {
    name: 'EdgeMind',
    meta: 'Research internship, SN Bose program, NIT Silchar, May to July 2026',
    what: 'Vibration fault detection that runs on the microcontroller. An on-chip FFT turns accelerometer data into features, and a decision tree trained in Python and exported to C classifies each window.',
    spec: [
      ['Board', 'STM32F407, LIS3DSH'],
      ['Features', '256-point FFT, CMSIS-DSP'],
      ['Classifier', 'Decision tree in C'],
      ['Code', 'Not public yet'],
    ],
    stack: 'C, STM32 HAL, CMSIS-DSP, Python, scikit-learn, SciPy',
  },
  {
    name: 'kestrel-rtos',
    meta: 'Personal project, 2026',
    what: 'A small real-time operating system for ARM Cortex-M4, written from scratch in C and assembly, with isolated tasks and a runtime for int8 neural networks.',
    spec: [
      ['Scheduling', 'Preemptive, 32 priorities'],
      ['Isolation', 'MPU, unprivileged tasks'],
      ['int8 CNN', '98.33%, same as float'],
      ['Tests', '24 on-target, QEMU in CI'],
    ],
    stack: 'C, Thumb-2 assembly, Cortex-M4, QEMU, GitHub Actions',
    repo: gh('kestrel-rtos'),
  },
]

export const about =
  'Most of my work is backend and full-stack development: Java and Spring Boot on the server, React and TypeScript in the browser. Through my degree in Electronics and Instrumentation, I also write embedded C for STM32 microcontrollers and work on control systems.'

export const facts: [string, string][] = [
  ['Education', 'B.Tech, Electronics and Instrumentation Engineering, NIT Silchar, 2023 to 2027. CGPA 9.01.'],
  ['Internship', 'Research intern, SN Bose Summer Internship Program, NIT Silchar, May to July 2026.'],
  ['Problem solving', '400+ DSA problems in Java and C++ on LeetCode and TUF+.'],
  ['Activities', 'Vice-Captain of the NIT Silchar Kho-Kho team. Chess, rated 1500+ on Chess.com.'],
]

export const tools: [string, string][] = [
  ['Languages', 'Java, C, C++, Python, TypeScript, SQL'],
  ['Backend', 'Spring Boot, Spring Security, Spring AI, Spring Data JPA, Flyway, Node.js, Express, Temporal'],
  ['Frontend', 'React, Vite, Tailwind CSS, Vitest, Testing Library'],
  ['Data and ML', 'PostgreSQL, pgvector, MySQL, Redis, pandas, SciPy, Power BI, PyTorch, scikit-learn'],
  ['Embedded', 'STM32 (Cortex-M4), CMSIS-DSP, STM32 HAL, QEMU, Renode'],
  ['Engineering', 'Git, Docker, GitHub Actions, nginx, JUnit, Testcontainers, Postman'],
]
