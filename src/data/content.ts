// All text on the site lives here. The GitHub profile README uses the same wording
// (scripts/content.json in the RishitheB0T/RishitheB0T repository).

export const person = {
  name: 'Rishikesh Kallapally',
  lead: 'Embedded software developer working in C on ARM Cortex-M microcontrollers.',
  sub: 'I also build full-stack apps and machine-learning projects. Final-year B.Tech in Electronics and Instrumentation Engineering at NIT Silchar, graduating in 2027.',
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
  plot?: boolean
}

export type Group = { id: string; title: string; note: string; items: Project[] }

const gh = (repo: string) => `https://github.com/RishitheB0T/${repo}`

export const groups: Group[] = [
  {
    id: 'embedded',
    title: 'Embedded software',
    note: 'C on ARM Cortex-M microcontrollers, from bare metal and CAN to a small real-time OS.',
    items: [
      {
        name: 'RL_PID',
        meta: 'Final-year team project, 2026',
        what: "A reinforcement-learning PID controller running in C on an STM32F407. A small neural network retunes the PID gains while the loop runs, and it beats the original paper's agent on three unstable processes.",
        spec: [
          ['Four agents in', '109 KB flash, 32 KB RAM'],
          ['Decision time', 'About 0.57 ms at 168 MHz'],
          ['On-chip results', 'Match Python exactly'],
          ['Live control', 'From the browser over SWD'],
          ['Hardest process', 'Overshoot 33.1% (paper: 99.7%)'],
        ],
        stack: 'C, ARM GCC, STM32 HAL, SWD (pyOCD), Renode, Python, PyTorch, Stable-Baselines3',
        repo: gh('RL_PID'),
        plot: true,
      },
      {
        name: 'virtual-ecu',
        meta: 'Personal project, 2026',
        what: 'A virtual ECU in C: a controller on a 10 ms and 100 ms task scheduler talks to a plant model over a virtual CAN bus, with rest-bus simulation, FMU co-simulation and a live dashboard that flags anomalies.',
        spec: [
          ['Scheduler', '10 ms and 100 ms cyclic tasks'],
          ['Bus', 'Virtual CAN with a DBC database'],
          ['Layers', 'Driver, communication, app'],
          ['Co-simulation', 'FMI 2.0 FMUs'],
          ['Pipeline', 'GitHub Actions and Jenkins'],
        ],
        stack: 'C, CMake, SocketCAN, FMI 2.0, Python, Docker, GitHub Actions, Jenkins',
        repo: gh('virtual-ecu'),
      },
      {
        name: 'EdgeMind',
        meta: 'Research internship, SN Bose program, NIT Silchar, May to July 2026',
        what: 'Vibration fault detection that runs on the microcontroller. An on-chip FFT turns accelerometer data into features, and a decision tree trained in Python and exported to C classifies each window.',
        spec: [
          ['Board', 'STM32F407, LIS3DSH'],
          ['Features', '256-point FFT with CMSIS-DSP'],
          ['Classifier', 'Decision tree in plain C'],
          ['Code', 'Not public yet'],
        ],
        stack: 'C, STM32 HAL, CMSIS-DSP, UART, Python, scikit-learn, SciPy',
      },
      {
        name: 'kestrel-rtos',
        meta: 'Personal project, 2026',
        what: 'A small real-time operating system for ARM Cortex-M4, written from scratch in C and assembly, with isolated tasks and a runtime for int8 neural networks.',
        spec: [
          ['Scheduling', 'Preemptive, 32 priority levels'],
          ['Isolation', 'Unprivileged tasks behind the MPU'],
          ['Locking', 'Mutexes with priority inheritance'],
          ['int8 CNN', '98.33%, same as float'],
        ],
        stack: 'C, Thumb-2 assembly, Cortex-M4, QEMU, GitHub Actions',
        repo: gh('kestrel-rtos'),
      },
      {
        name: 'embedded-labs',
        meta: 'Personal project, 2026',
        what: 'Hands-on labs in embedded C: bare-metal Cortex-M firmware written on bare registers and run in QEMU, CAN on Linux, and ISO-TP and UDS diagnostics written from scratch.',
        spec: [
          ['Bare metal', 'Startup code, linker script, drivers'],
          ['Peripherals', 'UART, GPIO, SysTick, NVIC, SPI'],
          ['CAN', 'SocketCAN, DBC, ISO-TP, UDS'],
          ['Debugging', 'gdb, map files, -O0 vs -O2'],
        ],
        stack: 'C, ARM GCC, QEMU, gdb, SocketCAN, Python',
        repo: gh('embedded-labs'),
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Full stack',
    note: 'Backend and web apps in Java, Spring Boot, TypeScript and React.',
    items: [
      {
        name: 'placement-prep',
        meta: 'Full stack with AI features, 2026',
        what: 'A campus placement platform for students, recruiters and the placement cell. Students see only the drives they qualify for, track each application, and get AI feedback on their resume against the job description.',
        spec: [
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
          ['Search', 'Indexes from measured query plans'],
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
          ['Cancel', 'Stops both supplier calls'],
        ],
        stack: 'TypeScript, Node.js, Express, Temporal, React, Vite, Jest, Vitest',
        repo: gh('hotel-rate-comparator'),
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI and data',
    note: 'Machine learning, a language model and data analysis in Python.',
    items: [
      {
        name: 'tiny-reasoner',
        meta: 'Personal project, 2026',
        what: 'A 4.3M-parameter language model written from scratch in PyTorch and trained on a CPU to solve maths step by step, then improved with reinforcement learning (GRPO).',
        spec: [
          ['Hardest level', '52% to 96% with GRPO'],
          ['LoRA', 'New skill 0% to 99.7%'],
          ['KV cache', '3.0× faster at batch 1'],
          ['int8', '3.7× smaller, same accuracy'],
        ],
        stack: 'Python, PyTorch, FastAPI, Docker',
        repo: gh('tiny-reasoner'),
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
    ],
  },
]

export const alsoOnGithub = {
  name: 'study-assistant',
  what: 'a React app that makes flashcards and quizzes from notes and checks every AI answer before showing it',
  repo: gh('study-assistant'),
  demo: 'https://study-assistant-rho-ten.vercel.app',
}

export const about =
  'Most of my work is embedded software: C for ARM Cortex-M microcontrollers, from bare-metal drivers, CAN and on-chip signal processing to a small real-time OS. I also build full-stack apps with Java, Spring Boot and React, and machine-learning projects in Python.'

export const facts: [string, string][] = [
  ['Education', 'B.Tech, Electronics and Instrumentation Engineering, NIT Silchar, 2023 to 2027. CGPA 9.01.'],
  ['Internship', 'Research intern, SN Bose Summer Internship Program, NIT Silchar, May to July 2026.'],
  ['Problem solving', '500+ DSA problems in C++ and Java on LeetCode and TUF+.'],
  ['Activities', 'Vice-Captain of the NIT Silchar Kho-Kho team. Chess, rated 1500+ on Chess.com.'],
]

export const tools: [string, string][] = [
  [
    'Embedded',
    'ARM Cortex-M (STM32F407), bare-metal C, STM32 HAL, CMSIS-DSP, RTOS, UART, SPI, SWD, CAN (SocketCAN, DBC, ISO-TP, UDS), FMI co-simulation, ARM GCC, gdb, QEMU, Renode',
  ],
  ['Languages', 'C, C++, Java, Python, TypeScript, SQL'],
  ['Backend', 'Spring Boot, Spring Security, Spring AI, Node.js, Express, Temporal, PostgreSQL, MySQL, Redis'],
  ['Frontend', 'React, Vite, Tailwind CSS'],
  ['AI and data', 'PyTorch, Stable-Baselines3, scikit-learn, pandas, SciPy, pgvector, Power BI'],
  ['Engineering', 'Git, CMake, Docker, GitHub Actions, Jenkins, nginx, JUnit, Postman'],
  ['Fundamentals', 'Operating systems, computer architecture, data structures and algorithms, computer networks, DBMS'],
]
