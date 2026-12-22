export interface ArenaEntry {
  slug: string
  title: string
  event: string
  year: string
  category: 'PODIUM' | 'FINALIST' | 'ATTEMPT' | 'LAB'
  outcome: string
  outcomeStatus: 'Award Winner' | 'Finalist' | 'Submitted' | 'Did Not Advance' | 'Active Prototype'
  role: string
  teamName: string
  teamSize?: string
  sprintDuration: string
  synopsis: string
  keyTheme: string
  image: string
  heroImage?: string
  verificationLinks: {
    label: string
    url: string
    type: 'github' | 'slides' | 'certificate' | 'demo' | 'paper'
  }[]
  tags: string[]
  challenge: {
    briefing: string
    formalStatement: string
    sprintConstraints: {
      timeLimit: string
      constraints: string[]
      pressureFactors: string[]
    }
  }
  leadership: {
    title: string
    responsibilities: string[]
    highPressureDecisions: {
      dilemma: string
      decision: string
      rationale: string
    }[]
  }
  solution: {
    summary: string
    stack: string[]
    architectureOverview: string
    dataPipelines: string[]
    codeSnippet?: {
      title: string
      language: string
      code: string
      explanation: string
    }
  }
  retrospective: {
    whatWorked: string[]
    whatFailed: string[]
    engineeringTakeaways: string[]
  }
  deepDive: {
    title: string
    subtitle: string
    description: string
    components: {
      name: string
      metricOrDetail: string
      notes: string
    }[]
    highlightCallout?: string
  }
}

export const ARENA_ENTRIES: ArenaEntry[] = [
  {
    slug: 'smartpark',
    title: 'SmartPark OGF',
    event: 'IEEE Computer Society R10 Summer School 2026 Mini Ideathon',
    year: '2026',
    category: 'PODIUM',
    outcome: '🏆 3rd Place Winner',
    outcomeStatus: 'Award Winner',
    role: 'Team Leader',
    teamName: 'HungryBeast',
    sprintDuration: 'Mini Ideathon during the four-day Summer School',
    synopsis: 'A predictive parking proposal for One Galle Face that combines demand forecasting, fair prorated billing, computer-vision occupancy insights, and an offline-capable driver experience.',
    keyTheme: 'Predictive parking, fair billing, and computer-vision-assisted operations.',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1400&auto=format&fit=crop&q=85',
    tags: ['Predictive Parking', 'Computer Vision', 'Fair Billing', 'Offline PWA', 'IEEE CS R10'],
    verificationLinks: [
      { label: 'GitHub Repository', url: 'https://github.com/shanaya-mahendran/SmartPark', type: 'github' }
    ],
    challenge: {
      briefing: 'The proposal describes One Galle Face visitors facing high parking charges, limited guidance, no advance occupancy prediction, and billing that rounds partial hours upward. It cites a documented Rs. 750 charge for a 2-hour-15-minute visit.',
      formalStatement: 'Design a predictive parking ecosystem that forecasts demand 30 minutes ahead, allocates capacity across three parking levels, applies fair prorated billing, and supports an offline-capable driver experience.',
      sprintConstraints: {
        timeLimit: 'Mini Ideathon held during the four-day IEEE CS R10 Summer School',
        constraints: [
          'The zero-budget proposal uses simulated IoT data rather than installing physical parking sensors.',
          'The system combines a predictive engine, agent-based decision flow, computer vision, and operational dashboards.',
          'The driver-facing experience is designed as an offline-capable Progressive Web App.'
        ],
        pressureFactors: [
          'Performance figures in the proposal are projected targets, not field-measured results.',
          'The proposal relies on simulated data for evaluation and does not document a live OGF deployment.'
        ]
      }
    },
    leadership: {
      title: 'Team Leadership',
      responsibilities: [
        'Led team HungryBeast during the IEEE CS R10 Summer School Mini Ideathon.',
        'Presented SmartPark OGF, a predictive parking concept for One Galle Face.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How could the concept demonstrate parking intelligence without purchasing and installing physical sensors?',
          decision: 'Use simulated IoT data and add a computer-vision layer for CCTV-based occupancy, queue, and anomaly insights.',
          rationale: 'The proposal keeps the build within a zero-budget scope while describing how the sensing-to-dashboard flow could work.'
        },
        {
          dilemma: 'How could parking fees avoid charging visitors for a full extra hour when they stayed only part of it?',
          decision: 'Use prorated billing and validate proposed actions against fairness and policy rules.',
          rationale: 'The proposal directly addresses the documented complaint about rounded-up parking charges.'
        }
      ]
    },
    solution: {
      summary: 'SmartPark OGF combines 30-minute demand forecasts, a six-agent decision loop, a parallel computer-vision agent, operational dashboards, and fair prorated billing in an offline-capable parking concept.',
      stack: ['Python', 'scikit-learn', 'YOLOv8n', 'OpenCV', 'Next.js', 'Progressive Web App', 'SQLite', 'Supabase', 'Service Workers', 'IndexedDB'],
      architectureOverview: 'The proposal sends simulated IoT and CCTV-derived telemetry through a stream processor and predictive engine. Monitor, Planner, Validator, Action, Dashboard, and Feedback functions form the decision loop, while a Vision Agent supplies occupancy, queue, and anomaly signals. Outputs include a driver PWA, mall dashboard, signage, and billing flow.',
      dataPipelines: [
        'Simulated sensor and CCTV inputs are normalized into a telemetry stream.',
        'The predictive engine estimates occupancy and demand up to 30 minutes ahead.',
        'The Vision Agent extracts occupancy changes, queue estimates, and anomaly signals.',
        'Agent decisions feed the driver PWA, mall dashboard, signage, and prorated billing flow.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal ties the concept to documented parking complaints and a specific receipt example.',
        'The architecture connects forecasting, operational decisions, computer vision, and visitor-facing guidance.',
        'The design includes offline support and prorated billing as explicit product requirements.'
      ],
      whatFailed: [
        'The proposal presents target performance figures as projections rather than measured results.',
        'The documented work does not establish a live deployment or validation with physical parking sensors at OGF.'
      ],
      engineeringTakeaways: [
        'Keep projected performance targets distinct from measured outcomes.',
        'Validate simulated computer-vision and demand-forecasting results against real operating data before deployment.',
        'Connect technical architecture to the visitor problems the product is meant to solve.'
      ]
    },
    deepDive: {
      title: 'Predictive Parking and the Agent Decision Loop',
      subtitle: 'How SmartPark OGF connects sensing, decisions, and visitor guidance',
      description: 'The proposal combines short-horizon demand forecasting with agent-based policy checks and a parallel vision layer, then routes approved actions to both mall operations and drivers.',
      components: [
        {
          name: 'Demand prediction',
          metricOrDetail: '30-minute forecast horizon',
          notes: 'The Planner uses historical patterns and current telemetry to anticipate parking demand.'
        },
        {
          name: 'Vision layer',
          metricOrDetail: 'YOLOv8n and OpenCV',
          notes: 'CCTV-derived signals support occupancy, queue estimation, and anomaly detection.'
        },
        {
          name: 'Fair billing',
          metricOrDetail: 'Prorated parking charges',
          notes: 'The billing design avoids rounding a partial hour up to a full additional hour.'
        }
      ],
      highlightCallout: 'HungryBeast placed third in the IEEE Computer Society R10 Summer School Mini Ideathon.'
    }
  },
  {
    slug: 'smart-travel',
    title: 'Smart Travel · Earth',
    event: 'The Oracle Challenge (Cre8X 3.0) | BCS Student Chapter, KDU',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Not Selected',
    outcomeStatus: 'Did Not Advance',
    role: 'UI/UX Designer',
    teamName: 'Legacy Aurora',
    sprintDuration: 'Round 01 mini task (18-20 September 2026)',
    synopsis: 'A vision for Sri Lanka 2100 that unifies five transport modes in an accessible mobility platform, with multimodal journeys, hazard reporting, and weather-aware rerouting.',
    keyTheme: 'Sustainable, accessible multimodal transportation for Sri Lanka in 2100.',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1400&auto=format&fit=crop&q=85',
    tags: ['Multimodal Mobility', 'Sustainable Transport', 'Accessibility', 'Sri Lanka 2100', 'The Oracle Challenge'],
    verificationLinks: [
      { label: 'GitHub Project Archive', url: 'https://github.com/shanaya-mahendran/Smart-Travel-Cre8X', type: 'github' }
    ],
    challenge: {
      briefing: 'Under the theme “IMAGINE 2100. DESIGN WHAT COMES NEXT.”, The Oracle Challenge invited teams to imagine transportation in Sri Lanka in 2100 and design a future-facing mobility concept.',
      formalStatement: 'Design a sustainable and accessible multimodal mobility experience for Sri Lanka 2100, connecting future transport modes in a single traveler journey.',
      sprintConstraints: {
        timeLimit: 'Round 01 mini task, 18-20 September 2026',
        constraints: [
          'The concept combines eVTOL, MagLev, autonomous rapid transit, HyperTube, and GetIn shared pods.',
          'The traveler experience includes journey planning, live map context, and accessible itinerary information.',
          'Weather disruption handling is represented through simulated monsoon rerouting.'
        ],
        pressureFactors: [
          'The concept explores how distinct future transport modes can connect within one journey.',
          'Accessibility and disruption support are considered alongside multimodal trip planning.'
        ]
      }
    },
    leadership: {
      title: 'UI/UX Design',
      responsibilities: [
        'Designed the Smart Travel · Earth concept for the Legacy Aurora team.',
        'Mapped the multimodal journey experience across five future transport modes.',
        'Included accessible itinerary information, step-free access details, and hazard reporting in the traveler experience.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can a traveler understand a complex route that spans several future transport modes?',
          decision: 'Present the trip as a multimodal journey timeline alongside a live radar map.',
          rationale: 'The timeline makes the sequence of transport connections legible while the map provides spatial context.'
        },
        {
          dilemma: 'How should the journey experience support travelers with different accessibility needs?',
          decision: 'Provide a text itinerary with step-free access details.',
          rationale: 'Accessibility information is surfaced as part of trip planning rather than being left implicit.'
        }
      ]
    },
    solution: {
      summary: 'Smart Travel · Earth is a sustainable multimodal mobility concept for Sri Lanka 2100, pairing a journey timeline and live radar map with traveler hazard reporting, Oracle AI insights, and simulated monsoon rerouting.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas 2D', 'MapLibre GL JS', 'Web Audio API', 'Progressive Web App'],
      architectureOverview: 'The UI/UX concept brings eVTOL, MagLev, autonomous rapid transit, HyperTube, and GetIn shared pods into one traveler-facing experience. Journey planning, live map context, hazard reporting, AI insights, simulated weather rerouting, and accessible text directions support the trip from planning through travel.',
      dataPipelines: [
        'Plan a multimodal journey across eVTOL, MagLev, autonomous rapid transit, HyperTube, and GetIn shared pods.',
        'Show route progress and spatial context through a journey timeline and live radar map.',
        'Surface traveler-submitted hazards and Oracle AI insights in the travel experience.',
        'Demonstrate monsoon-aware rerouting with simulated disruption data.',
        'Provide a readable text itinerary with step-free access information.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The concept connects five future transport modes in one multimodal journey.',
        'The interface combines map-based context with an accessible text itinerary.',
        'Simulated monsoon rerouting and traveler hazard reporting address disruption as part of the travel experience.'
      ],
      whatFailed: [
        'The submission was not selected to advance beyond Round 01.',
        'Rerouting is presented as a simulation rather than a live transport operations integration.'
      ],
      engineeringTakeaways: [
        'Keep the multimodal journey understandable as travelers move between transport systems.',
        'Make accessibility and disruption information visible within the primary trip-planning flow.',
        'Treat future transport integrations and AI insights as a concept unless validated by operational services.'
      ]
    },
    deepDive: {
      title: 'A Connected Journey for Sri Lanka 2100',
      subtitle: 'Five future transport modes, one traveler experience',
      description: 'Smart Travel · Earth frames future mobility around the traveler: connect transport modes, explain each leg, provide accessible directions, and respond to simulated weather disruption.',
      components: [
        {
          name: 'Future transport modes',
          metricOrDetail: '5 modes',
          notes: 'eVTOL, MagLev, autonomous rapid transit, HyperTube, and GetIn shared pods are brought into one multimodal concept.'
        },
        {
          name: 'Traveler experience',
          metricOrDetail: 'Timeline, radar map, and text itinerary',
          notes: 'The interface combines route sequence and map context with step-free access information.'
        },
        {
          name: 'Disruption support',
          metricOrDetail: 'Simulated monsoon rerouting',
          notes: 'Weather-aware route changes are demonstrated as a simulation, not a live operational integration.'
        }
      ],
      highlightCallout: 'Legacy Aurora was not selected to advance beyond Round 01 of The Oracle Challenge.'
    }
  },
  {
    slug: 'passion-discovery-engine',
    title: 'The Passion Discovery Engine',
    event: "IntelliCon '26 Buildathon | AIESEC in SLIIT",
    year: '2026',
    category: 'FINALIST',
    outcome: 'Top 16 Finalist',
    outcomeStatus: 'Finalist',
    role: 'Full-Stack Developer',
    teamName: 'HungryBeast',
    teamSize: '4 members',
    sprintDuration: 'Three weeks (20 September-11 October 2026)',
    synopsis: 'A mobile-first career discovery platform where Sri Lankan students explore real study and career paths through AI-guided work simulations and adaptive skill mapping.',
    keyTheme: 'Experiential career exploration for students navigating major education and career choices.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1400&auto=format&fit=crop&q=85',
    tags: ['Career Discovery', 'AI Simulations', 'Education', 'Sri Lanka', 'IntelliCon 2026'],
    verificationLinks: [],
    challenge: {
      briefing: 'Sri Lankan students make high-impact A/L stream, degree, and career choices with little structured, hands-on exposure to what those paths involve. The submission focused first on A/L completers waiting to enter university.',
      formalStatement: 'Help students make more informed career and study choices by letting them experience realistic work scenarios, reflect on their decisions, and discover skills to develop.',
      sprintConstraints: {
        timeLimit: 'Three-week Buildathon, 20 September-11 October 2026',
        constraints: [
          'The initial product scope focused on A/L completers in the post-exam gap year.',
          'The proposal planned three pilot simulation areas: IT/Product, Management, and Bio Science.',
          'The platform was planned as mobile-first with English and Sinhala support.'
        ],
        pressureFactors: [
          'Whether students would complete multi-day simulations remained to be tested with beta users.',
          'Tuition-centre distribution and corporate sponsorship interest were still unvalidated.'
        ]
      }
    },
    leadership: {
      title: 'Full-Stack Development',
      responsibilities: [
        'Contributed as the full-stack developer on the four-member HungryBeast team.',
        'Worked on a submission that combined AI-guided career simulations with adaptive skill mapping and peer cohorts.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How could the first version stay focused while serving students at several education decision points?',
          decision: 'The initial product scope targeted A/L completers in the gap year, with O/L and current A/L students treated as future expansion segments.',
          rationale: 'The report identifies segment dilution as a risk and prioritizes validation with one clear initial audience.'
        }
      ]
    },
    solution: {
      summary: 'The concept pairs conversational AI career simulations with skill mapping based on students’ work and decisions, then recommends focused learning and peer support.',
      stack: ['Next.js', 'React', 'Tailwind CSS', 'Gemini 2.0 Flash', 'Groq', 'Vercel AI SDK', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
      architectureOverview: 'A mobile-first web platform was planned with an AI simulation layer using Gemini 2.0 Flash and Groq through the Vercel AI SDK, a Node.js and Express backend, and Supabase for PostgreSQL, authentication, and real-time peer cohorts.',
      dataPipelines: [
        'Students work through role-play scenarios based on real tasks in selected careers.',
        'The system evaluates demonstrated strengths and gaps from their reasoning and decisions.',
        'Personalized micro-learning recommendations target identified skill gaps.',
        'Local peer cohorts provide shared support and accountability.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The Gate 1 report documented primary research with 28 survey responses and five interviews.',
        'The team selected a clear first audience and connected the proposed simulations to student research.'
      ],
      whatFailed: [
        'The report notes that actual completion of multi-day simulations had not yet been tested.',
        'Tuition-centre partnerships and corporate sponsorship interest still needed validation.'
      ],
      engineeringTakeaways: [
        'Test real user behaviour rather than relying only on stated interest.',
        'Keep the first product focused on one audience before expanding to adjacent segments.',
        'Use beta feedback to improve simulation quality and measure completion.'
      ]
    },
    deepDive: {
      title: 'Research-Led Career Simulations',
      subtitle: 'A focused first step for students in the university-entry gap year',
      description: 'The proposal uses early research to define its beachhead audience, then centers the product around experiential simulations rather than static career descriptions.',
      components: [
        {
          name: 'Problem research',
          metricOrDetail: '28 survey responses and 5 interviews',
          notes: 'Primary research documented in the Gate 1 submission.'
        },
        {
          name: 'Initial audience',
          metricOrDetail: 'A/L completers awaiting university',
          notes: 'The MVP focuses on students in the post-exam gap year.'
        },
        {
          name: 'Pilot career areas',
          metricOrDetail: 'IT/Product, Management, Bio Science',
          notes: 'Three pilot simulation scenarios were planned for the initial product.'
        }
      ],
      highlightCallout: "HungryBeast reached the top 16 finalists at IntelliCon '26 Buildathon."
    }
  },
  {
    slug: 'waypoint-dispatch-intelligence',
    title: 'Waypoint Dispatch Intelligence',
    event: 'Tech-Triathlon 2026 Designathon | Waypoint Group',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Not Selected',
    outcomeStatus: 'Did Not Advance',
    role: 'Team Lead & Full-Stack Developer',
    teamName: 'Legacy Aurora',
    sprintDuration: 'Five-day Designathon phase',
    synopsis: 'A shared delivery-operations concept connecting dispatchers, drivers, loaders, and store managers through role-specific views of one delivery record.',
    keyTheme: 'Shared situational awareness for delivery operations.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&auto=format&fit=crop&q=85',
    tags: ['Delivery Operations', 'Four User Roles', 'Offline-First', 'Designathon', 'Waypoint Group'],
    verificationLinks: [],
    challenge: {
      briefing: 'The design blueprint frames Waypoint Group’s core issue as fragmented information, not simply logistics. Dispatchers plan from spreadsheets, drivers report by paper and phone, loaders use stale lists, and store managers lack delivery confirmation and reliable ETAs.',
      formalStatement: 'Create a shared source of truth for deliveries, with role-specific workflows that help teams plan, load, update, and confirm deliveries even when drivers lose connectivity.',
      sprintConstraints: {
        timeLimit: 'Five-day Designathon phase',
        constraints: [
          'The proposal was grounded in analysis of more than 90,000 delivery records.',
          'Fresh deliveries had to arrive before 8 AM, within a 270-minute Fresh trip budget.',
          'The Designathon scope excluded route optimization, real-time traffic maps, multi-depot coordination, consumer tracking, and inventory management.'
        ],
        pressureFactors: [
          'Drivers in hill-country routes face intermittent connectivity, so the mobile workflow must work offline and sync later.',
          'Dispatch plans must account for vehicle capacity, trip budgets, van-only outlets, mall delivery windows, and deferral history.'
        ]
      }
    },
    leadership: {
      title: 'Team Lead & Full-Stack Developer',
      responsibilities: [
        'Led team Legacy Aurora and contributed as its full-stack developer.',
        'Developed the product strategy around shared delivery awareness across four operational roles.',
        'Defined role-specific screen flows and degraded-connectivity scenarios for the Designathon submission.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'Should the Designathon concept prioritize route optimization or the information gaps affecting each delivery role?',
          decision: 'Focused the design on a shared delivery record and four role-specific workflows, leaving route optimization to a separate competition phase.',
          rationale: 'The submission prioritizes the information fracture identified in its data analysis and keeps the five-day scope focused.'
        },
        {
          dilemma: 'How should the driver workflow behave on routes with poor mobile coverage?',
          decision: 'Designed an offline-first route view with local progress updates and automatic sync when connectivity returns.',
          rationale: 'The blueprint highlights hill-country delays and connectivity loss as operating conditions, not exceptional cases.'
        }
      ]
    },
    solution: {
      summary: 'The concept gives dispatchers a command dashboard, drivers an offline-first route app, loaders a live reverse-order loading list, and store managers delivery status, ETAs, and receipt confirmation.',
      stack: [],
      architectureOverview: 'Each role works from a shared delivery record. Dispatchers create plans and assign vehicles, loaders confirm items and flag shortages, drivers record arrivals or issues with offline sync, and store managers track ETAs and confirm receipts.',
      dataPipelines: [
        'Dispatchers plan orders against vehicle capacity, trip budgets, time windows, and deferral history.',
        'Loaders use the current plan to confirm items in reverse delivery order and report shortages.',
        'Drivers record arrivals, issues, and proof of delivery, saving updates offline until synchronization is available.',
        'Store managers receive delivery status and ETA updates and confirm receipt or report discrepancies.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The blueprint reframed the challenge around information silos and a shared delivery record.',
        'Four role-specific interfaces were grounded in Sri Lankan locations, devices, and connectivity conditions.',
        'The submission explicitly scoped out features that did not fit the five-day Designathon phase.'
      ],
      whatFailed: [
        'The team was not selected to advance to the next stage.',
        'The blueprint lists persona validation and an interactive prototype as planned next steps, not completed submission evidence.'
      ],
      engineeringTakeaways: [
        'A shared domain record can coordinate multiple interfaces without forcing every role into one workflow.',
        'Offline support should be designed around real route conditions and synchronization recovery.',
        'Explicit scope exclusions can keep a multi-role concept focused within a short design phase.'
      ]
    },
    deepDive: {
      title: 'One Delivery, Four Role-Specific Views',
      subtitle: 'A shared operational record from planning through receipt',
      description: 'The design centers all four users on the same delivery while presenting only the actions and context each role needs.',
      components: [
        {
          name: 'Research base',
          metricOrDetail: '90,000+ delivery records',
          notes: 'The proposal uses historical delivery data to define operating constraints and failure patterns.'
        },
        {
          name: 'Role coverage',
          metricOrDetail: 'Dispatcher, driver, loader, store manager',
          notes: 'Each role receives a focused workflow tied to the same delivery status and ETA.'
        },
        {
          name: 'Connectivity handling',
          metricOrDetail: 'Offline driver updates',
          notes: 'Route details and progress updates remain available without signal and sync when service returns.'
        }
      ],
      highlightCallout: 'Legacy Aurora was not selected to advance beyond the Tech-Triathlon 2026 Designathon.'
    }
  },
  {
    slug: 'pathfinder-ai',
    title: 'PathfinderAI',
    event: 'InnovaX 1.0',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Proposal Submitted',
    outcomeStatus: 'Submitted',
    role: 'Team Member',
    teamName: 'Legacy Aurora',
    sprintDuration: 'InnovaX 1.0 proposal phase',
    synopsis: 'A proposed B2B2C recruitment and skill-verification platform that replaces static resume screening with adaptive roleplay interviews and job simulations, giving employers competency scorecards and candidates actionable practice feedback.',
    keyTheme: 'Demonstrated workplace capability, fairer hiring, and candidate growth.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&auto=format&fit=crop&q=85',
    tags: ['Agentic AI', 'Recruitment', 'Skill Verification', 'Candidate Feedback', 'InnovaX 1.0'],
    verificationLinks: [],
    challenge: {
      briefing: 'The proposal identifies a trust and verification gap in recruitment: resume keyword matching can miss practical capability, while candidates often receive little guidance after rejection and employers have limited time for individualized assessment.',
      formalStatement: 'Design a scalable way for employers to assess role-relevant reasoning and workplace skills while giving candidates a safe environment for practice and constructive feedback.',
      sprintConstraints: {
        timeLimit: '10-day prototype window described for the proposed Phase 2',
        constraints: [
          'The proposed system uses adaptive, job-description-based interviews and situational simulations rather than resume keywords alone.',
          'A multi-agent workflow is proposed to generate contextual follow-up questions and evaluate responses against employer-provided rubrics.',
          'Speech-to-text is planned as a mocked demonstration integration for the Phase 2 prototype; the core workflow is text-based.'
        ],
        pressureFactors: [
          'Candidate and employer needs must be served without making hiring decisions autonomously.',
          'The proposal identifies fairness, data privacy, model costs, and safeguards against unbounded agent questioning as design constraints.'
        ]
      }
    },
    leadership: {
      title: 'Team Member',
      responsibilities: [
        'Contributed to Legacy Aurora’s PathfinderAI proposal for InnovaX 1.0.',
        'The proposal defines a candidate and recruiter experience around adaptive roleplay, competency feedback, and skill development.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can an assessment respond to a candidate’s reasoning instead of relying on a fixed list of questions?',
          decision: 'Propose an Interrogator Agent that selects contextual follow-up questions and an Evaluation Agent that scores responses against professional rubrics.',
          rationale: 'The proposal argues that adaptive dialogue and situational decisions are needed to explore workplace competence beyond static tests.'
        },
        {
          dilemma: 'How can automated assessment support recruitment without taking consequential decisions away from people?',
          decision: 'Keep AI-generated scorecards advisory and hiring decisions under human control.',
          rationale: 'Human oversight is a stated responsible-AI safeguard in the submitted proposal.'
        }
      ]
    },
    solution: {
      summary: 'PathfinderAI proposes adaptive interview and job-simulation sessions that generate employer-facing competency scorecards and candidate-facing growth roadmaps. Candidates can also use the platform to practice without sharing a profile with an employer.',
      stack: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Python FastAPI', 'Node.js', 'LangGraph', 'OpenAI / Gemini APIs', 'ChromaDB', 'PostgreSQL'],
      architectureOverview: 'The proposed LangGraph workflow ingests job descriptions, competency rubrics, resumes, and candidate responses. An Interrogator Agent generates context-aware questions and pushback; an Evaluation Agent compares responses with employer-provided rubrics. The system proposes separate outputs for HR and the candidate. Whisper-based Sinhala and Tamil support is described as a localization feature, with speech-to-text mocked for the proposed Phase 2 demonstration.',
      dataPipelines: [
        'Ingest a job description, employer competency rubric, candidate profile, and interview response.',
        'Use role context and prior responses to generate situational questions and follow-ups.',
        'Evaluate reasoning against the supplied rubric and produce an advisory competency scorecard.',
        'Give candidates strengths, improvement areas, and tailored practice exercises.',
        'In practice mode, revisit weaker skill areas with bounded, progressively tailored exercises.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal identifies distinct needs for recruiters and candidates and gives each a separate output.',
        'It describes an adaptive multi-agent workflow rather than treating a general chatbot as the assessment.',
        'Human oversight, bounded interview turns, privacy controls, and bias mitigation are included as responsible-AI safeguards.'
      ],
      whatFailed: [
        'PathfinderAI is documented here as a submitted proposal; no completed product, deployment, or judging outcome has been reported.'
      ],
      engineeringTakeaways: [
        'Keep assessment grounded in employer-provided criteria and make scorecards advisory.',
        'Separate employer evaluation from candidate practice and feedback.',
        'Mocked integrations and proposal-stage architecture should be clearly distinguished from implemented features.'
      ]
    },
    deepDive: {
      title: 'Adaptive Skill Verification with Human Oversight',
      subtitle: 'A proposed two-sided recruitment and candidate-growth loop',
      description: 'PathfinderAI uses contextual roleplay to explore candidate reasoning, then turns the session into separate employer and candidate outputs while leaving final hiring decisions with people.',
      components: [
        {
          name: 'Interrogator Agent',
          metricOrDetail: 'Contextual follow-up questions',
          notes: 'The proposed agent responds to earlier answers with relevant follow-ups and situational pushback.'
        },
        {
          name: 'Evaluation Agent',
          metricOrDetail: 'Employer-provided rubrics',
          notes: 'The proposal grounds competency feedback in job criteria and semantic reasoning rather than accent or demographic markers.'
        },
        {
          name: 'Candidate growth loop',
          metricOrDetail: 'Practice and tailored exercises',
          notes: 'Candidates receive improvement feedback and can revisit weaker skill areas; sharing a profile with an employer is optional.'
        },
        {
          name: 'Human oversight',
          metricOrDetail: 'Advisory AI scorecards',
          notes: 'The proposal reserves final hiring decisions and rejections for human decision-makers.'
        }
      ],
      highlightCallout: 'Legacy Aurora submitted the PathfinderAI proposal to InnovaX 1.0.'
    }
  },
  {
    slug: 'sdg-sprints-2026',
    title: 'SDG Sprints 2026',
    event: 'SDG Sprints 2026 | Stage 02',
    year: '2026',
    category: 'FINALIST',
    outcome: 'Proceeding to Stage 03 (Top 10)',
    outcomeStatus: 'Finalist',
    role: 'Team Member',
    teamName: 'Legacy Aurora',
    sprintDuration: 'Stage 02; advancing to Stage 03',
    synopsis: 'Legacy Aurora is proceeding to Stage 03 among the Top 10 with four solution proposals: CivicLens for civic reporting, DigiEdu for offline digital learning, EcoChain Lanka for community recycling, and SkillLink Lanka for informal-worker services.',
    keyTheme: 'Four SDG-aligned proposals for civic services, digital learning, circular recovery, and decent work.',
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1400&auto=format&fit=crop&q=85',
    tags: ['SDG Sprints 2026', 'CivicLens', 'DigiEdu', 'EcoChain Lanka', 'SkillLink Lanka', 'Stage 03', 'Top 10'],
    verificationLinks: [],
    challenge: {
      briefing: 'Legacy Aurora prepared four Stage 02 solution proposals addressing civic-service accountability, offline digital literacy, recycling coordination, and verification and access for informal workers.',
      formalStatement: 'Advance four distinct concepts that apply digital tools to public services, equitable learning, circular material recovery, and decent work.',
      sprintConstraints: {
        timeLimit: 'Stage 02; proceeding to Stage 03 among the Top 10 teams',
        constraints: [
          'The entry comprises four distinct proposal concepts, not one shared deployed platform.',
          'Each solution considers practical access constraints such as intermittent connectivity, low-cost devices, or participation without a smartphone.',
          'External integrations, projected outcomes, and proposed technologies are not represented as completed deployments.'
        ],
        pressureFactors: [
          'Civic reporting and service workflows depend on local-authority participation and transparent case handling.',
          'Education, recycling, and informal-worker concepts must account for language, privacy, verification, and digital-access needs.',
          'The shared competition status is Top 10 proceeding to Stage 03; it does not mean the four concepts are completed products.'
        ]
      }
    },
    leadership: {
      title: 'Team Member',
      responsibilities: [
        'Contributed to Legacy Aurora proposals for all four SDG Sprints Stage 02 solutions.',
        'Worked across concepts for civic reporting, offline digital learning, verified recycling, and informal-worker services.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can CivicLens turn duplicate reports into useful council work without losing public visibility?',
          decision: 'Propose geospatial grouping into shared tickets with status tracking, escalation, and public scorecards.',
          rationale: 'The service concept links citizen reports to accountable follow-through instead of treating reports as isolated submissions.'
        },
        {
          dilemma: 'How can DigiEdu and EcoChain serve people with limited connectivity or device access?',
          decision: 'Propose offline learning on-device and QR-sticker access to recycling pickups without requiring a household phone number.',
          rationale: 'Both concepts are designed around existing access constraints rather than assuming continuous app and data use.'
        },
        {
          dilemma: 'How can SkillLink build trust without excluding experienced workers who lack formal credentials?',
          decision: 'Propose tiered verification combining work evidence and community endorsements with formal checks where available.',
          rationale: 'Multiple evidence levels recognize practical experience while keeping the source of each verification visible.'
        }
      ]
    },
    solution: {
      summary: 'One Stage 02 entry covering CivicLens, DigiEdu, EcoChain Lanka, and SkillLink Lanka. The four proposals address civic reporting, offline digital literacy, QR-verified recycling, and a verified informal-worker marketplace.',
      stack: [],
      architectureOverview: 'These are four separate proposed systems with different technical designs, not one shared application. CivicLens proposes a web-first civic reporting PWA and council workflow; DigiEdu proposes offline lesson delivery and progress sync; EcoChain Lanka proposes household and collector pickup coordination; SkillLink Lanka proposes worker verification, communication, and payment workflows. Their technologies and third-party integrations remain proposals, not claims of deployed systems.',
      dataPipelines: [
        'CivicLens: citizen reports and optional images are proposed for validation, geospatial duplicate grouping, council ticketing, SLA escalation, and public service reporting.',
        'DigiEdu: learners download lessons, complete offline quizzes and simulations, save progress locally, and sync when connected; trainers receive workshop resources.',
        'EcoChain Lanka: households request pickups, nearby collectors are matched, QR codes or PINs verify collection, and recycler pricing informs routes and recovery records.',
        'SkillLink Lanka: workers submit identity and skill evidence, customers discover nearby providers, and masked communication, proposed escrow, ratings, and dispute support connect the service lifecycle.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The four proposals cover distinct community needs while sharing attention to access, trust, and practical workflows.',
        'Each concept connects a digital interaction to an operational process such as council response, trainer support, verified collection, or completed work.',
        'The proposals distinguish planned capabilities and integrations from verified deployment outcomes.'
      ],
      whatFailed: [
        'All four are proposal-stage concepts; the supplied material does not report completed deployments or measured impact.',
        'Several concepts depend on external partners or integrations, including councils, credential providers, and payment services, that would need validation.'
      ],
      engineeringTakeaways: [
        'Design for real access constraints such as offline use, low-end devices, language preferences, and non-smartphone participation.',
        'Make verification, status tracking, and responsibility visible wherever a service crosses between people and institutions.',
        'Treat proposed integrations and impact targets as hypotheses until tested with partners and users.'
      ]
    },
    deepDive: {
      title: 'Four Solutions Advancing Together',
      subtitle: 'Legacy Aurora proposals for SDG Sprints 2026 Stage 02',
      description: 'The combined entry brings four distinct concepts into one competition story, from public-service reporting and digital learning to circular recovery and informal work.',
      components: [
        {
          name: 'CivicLens',
          metricOrDetail: 'Civic reporting and council accountability',
          notes: 'A web-first reporting concept with computer-vision report validation, PostGIS duplicate clustering, council tickets, SLA escalation, and public scorecards. Proposed tools include Next.js, FastAPI, PostgreSQL/PostGIS, Redis, and Celery.'
        },
        {
          name: 'DigiEdu',
          metricOrDetail: 'Offline-first bilingual digital learning',
          notes: 'A rural and estate-community learning PWA with Sinhala and Tamil lessons, audio, quizzes, guided simulations, and trainer resources. Proposed tools include Workbox, service workers, IndexedDB, FastAPI, and PostgreSQL/Supabase.'
        },
        {
          name: 'EcoChain Lanka',
          metricOrDetail: 'QR-verified community recycling',
          notes: 'A network connecting households, informal collectors, scrap yards, and brands through pickup verification, routing, local pricing, and recovery reporting. Proposed tools include Next.js PWA, FastAPI, PostGIS, OpenStreetMap/OSRM, and IndexedDB.'
        },
        {
          name: 'SkillLink Lanka',
          metricOrDetail: 'Verified marketplace for informal trades',
          notes: 'A mobile-first worker portfolio and service marketplace proposing tiered verification, masked communication, LankaQR escrow, ratings, and dispute support. Proposed tools include Next.js PWA, FastAPI, PostgreSQL/PostGIS, WebSockets, and WebRTC.'
        }
      ],
      highlightCallout: 'Legacy Aurora is among the Top 10 teams proceeding to Stage 03.'
    }
  },
  {
    slug: 'heros',
    title: 'HEROS',
    event: 'Artemia | IEEE WIE Student Branch Affinity Group, University of Sri Jayewardenepura',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Reached Round 2',
    outcomeStatus: 'Did Not Advance',
    role: 'Team Member',
    teamName: 'HungryBeast',
    teamSize: '3 members',
    sprintDuration: 'November 2026',
    synopsis: 'HEROS (Her Empowerment, Resilience & Safety Operating System) proposes a community-powered women’s safety ecosystem connecting users to verified, trained nearby Safe Points, with incident reporting, safety maps, assistance requests, and institutional insights.',
    keyTheme: 'Women’s safety through trusted local support and community intelligence.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1400&auto=format&fit=crop&q=85',
    tags: ['Women’s Safety', 'Community Support', 'Safe Points', 'Safety Intelligence', 'Artemia'],
    verificationLinks: [],
    challenge: {
      briefing: 'The proposal identifies a gap between a person feeling unsafe and receiving practical nearby help. Existing safety tools often depend on an SOS message to a distant contact or service, while incidents and repeated hotspots remain disconnected from local support.',
      formalStatement: 'Design a community-powered safety ecosystem that connects women to verified, trained nearby venues and turns anonymized reports into actionable community safety information.',
      sprintConstraints: {
        timeLimit: 'November 2026 competition phases',
        constraints: [
          'The concept links assistance requests to verified Safe Points with staff training, written response protocols, and periodic compliance review.',
          'The proposed mobile experience includes safety maps, incident reporting, Safe Point discovery, journey monitoring, and support resources.',
          'The proposal describes a complete UI/UX concept and clickable prototype for a mobile app and institutional dashboard.'
        ],
        pressureFactors: [
          'Safe Point participation must be verified and maintained; venue registration alone is not represented as a guarantee of safety.',
          'Risk levels and AI-generated insights are presented as decision support with confidence and reasons, not as a promise of safety.',
          'Community reports require validation and corroboration to limit false or misleading map signals.'
        ]
      }
    },
    leadership: {
      title: 'Team Member',
      responsibilities: [
        'Contributed to the HEROS proposal as part of the three-member HungryBeast team.',
        'Worked on a concept for locally accessible assistance and community-powered safety intelligence.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can safety support move beyond sharing a location after an emergency begins?',
          decision: 'Connect the user’s assistance request to nearby Safe Points whose staff are verified and trained to follow a response protocol.',
          rationale: 'The concept focuses on connecting digital alerts to physical local support, while requiring ongoing partner checks.'
        },
        {
          dilemma: 'How can a safety map communicate useful risk information without promising that a place or route is safe?',
          decision: 'Show risk levels, confidence, and reasons as visible decision support, and use corroboration and validation for reports.',
          rationale: 'The proposal explicitly avoids presenting AI or community data as a silent guarantee of safety.'
        }
      ]
    },
    solution: {
      summary: 'HEROS proposes a mobile safety app and institutional dashboard connecting users with verified Safe Points, community incident reporting and heatmaps, journey monitoring, and broader wellbeing and opportunity resources.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'PostGIS', 'MapLibre', 'OpenStreetMap', 'Gemini API', 'Figma', 'FigJam'],
      architectureOverview: 'The proposed mobile app presents a live safety map, nearby Safe Points, and a low-stress assistance flow. A partner dashboard supports institutions and city authorities with safety intelligence. The concept lists Next.js, Tailwind CSS, TypeScript, Supabase with PostgreSQL/PostGIS, MapLibre/OpenStreetMap, and Gemini API as its conceptual stack; its described competition deliverables are design artifacts and a clickable prototype.',
      dataPipelines: [
        'Users view the safety map and request help from a nearby verified Safe Point.',
        'The selected venue receives an assistance request and follows its staff response protocol.',
        'A trusted contact can be alerted when the user opts in.',
        'Anonymized incident reports contribute to community safety maps and institutional insights.',
        'AI-generated risk information is displayed with confidence and rationale for human interpretation.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal frames safety as access to nearby support, not only live location tracking or an SOS button.',
        'It treats Safe Point verification, staff training, and ongoing compliance as necessary parts of the service.',
        'The concept includes safeguards against treating AI risk estimates or community reports as guarantees.'
      ],
      whatFailed: [
        'HungryBeast reached Round 2 of Artemia but was not selected for the Final.',
        'The proposal describes a planned clickable prototype and pilot activities; it does not report a live Safe Point network or deployed service.'
      ],
      engineeringTakeaways: [
        'Connect digital alerts to operationally prepared local responders, and make partner readiness visible.',
        'Present safety intelligence with uncertainty and explanation rather than as an assurance.',
        'Test high-stress flows with intended users and validate community-report safeguards before real-world use.'
      ]
    },
    deepDive: {
      title: 'From Safety Alerts to Local Support',
      subtitle: 'A proposed community response network for women',
      description: 'HEROS centers the safety journey on finding prepared nearby support, then uses privacy-aware incident information to help communities and institutions understand recurring needs.',
      components: [
        {
          name: 'SafeConnect',
          metricOrDetail: 'Verified Safe Points',
          notes: 'Participating venues are proposed to verify and train staff and follow a written response protocol, with periodic compliance review.'
        },
        {
          name: 'HERGUARD',
          metricOrDetail: 'Incident reporting and heatmaps',
          notes: 'Reports contribute to an anonymized community safety layer, with validation and corroboration safeguards.'
        },
        {
          name: 'SafeJourney',
          metricOrDetail: 'Journey monitoring and assistance',
          notes: 'The proposed journey flow includes nearby Safe Point discovery, route context, and assistance requests.'
        },
        {
          name: 'Visible AI decision support',
          metricOrDetail: 'Risk, confidence, and reasons',
          notes: 'The proposal says AI insights should explain their confidence and rationale and never be presented as a guarantee of safety.'
        }
      ],
      highlightCallout: 'HungryBeast reached Round 2 but did not advance to the Final.'
    }
  },
  {
    slug: 'exportready-ai',
    title: 'ExportReady AI',
    event: 'DevFest 2026 | Track 4: Future of Work',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Not Selected',
    outcomeStatus: 'Did Not Advance',
    role: 'Full-Stack Developer',
    teamName: 'HungryBeasts',
    sprintDuration: 'December 10, 2026',
    synopsis: 'A proposed shipment workspace for small Sri Lankan exporters that extracts document values with page-level evidence, checks consistency with deterministic rules, and tracks issues through a readiness hand-off pack.',
    keyTheme: 'Human-reviewed AI document readiness for small exporters.',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1400&auto=format&fit=crop&q=85',
    tags: ['Export Readiness', 'Document AI', 'Future of Work', 'Human Review', 'DevFest 2026'],
    verificationLinks: [],
    challenge: {
      briefing: 'Small exporters assemble shipment packs from multiple documents that repeat buyer, goods, quantity, package, weight, and reference data. Manual comparisons can miss conflicts until the pack reaches a forwarder, bank, or buyer, creating correction and re-issue work.',
      formalStatement: 'Propose a human-reviewed workspace that helps small Sri Lankan exporters prepare a complete, internally consistent shipment document pack before hand-off.',
      sprintConstraints: {
        timeLimit: 'DevFest 2026 competition, December 10, 2026',
        constraints: [
          'Extracted values are paired with page-level evidence so reviewers can check the source document.',
          'Deterministic code compares shared shipment facts; AI is proposed for reading documents and explaining discrepancies.',
          'Evaluation targets use synthetic packs and are hypotheses to test, not measured product results.'
        ],
        pressureFactors: [
          'The proposal must make document conflicts and their source evidence understandable to human reviewers.',
          'AI extraction errors and disagreement between independent reading paths should be visible for review.',
          'The concept is an internal readiness aid, not legal, customs, tariff, or clearance advice.'
        ]
      }
    },
    leadership: {
      title: 'Full-Stack Developer',
      responsibilities: [
        'Contributed to the ExportReady AI proposal as a Full-Stack Developer on team HungryBeasts.',
        'Worked on the proposed shipment-document workspace and its review-to-handoff workflow.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can the system compare documents without trusting generative AI to make exact consistency decisions?',
          decision: 'Use AI to read and explain document content, then perform exact cross-document comparisons in deterministic code.',
          rationale: 'Separating extraction from comparison makes mismatches traceable and keeps the checks reproducible.'
        },
        {
          dilemma: 'How can the proposal avoid presenting document readiness as regulatory or customs approval?',
          decision: 'Define ExportReady AI as an internal readiness tool and keep the final review and decision with people.',
          rationale: 'The proposal explicitly excludes legal, customs, tariff, and clearance advice.'
        }
      ]
    },
    solution: {
      summary: 'ExportReady AI proposes a per-shipment workspace to extract fields from export documents with page evidence, run deterministic cross-document checks, manage discrepancies, and prepare a readiness report and CHA hand-off pack.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Gemini API', 'OCR and PDF parsing', 'Cloud Run'],
      architectureOverview: 'The proposed system stores shipment documents, extracts structured values with source-page evidence, compares related fields using deterministic rules, and routes discrepancies to human review. Gemini and a separate text-layer or OCR path are proposed to expose extraction disagreements. The stack and evaluation goals are proposal-stage designs, not claims of a deployed implementation.',
      dataPipelines: [
        'An exporter creates a shipment and uploads its invoice, packing list, purchase order, draft transport document, and applicable certificates.',
        'Document-reading paths extract shipment fields and retain page-level evidence for reviewer verification.',
        'Deterministic checks compare shared facts and identify mismatches or missing information.',
        'Reviewers resolve issues and track pack readiness before generating a hand-off report for a Customs House Agent.',
        'A synthetic test set is proposed to measure planted-mismatch detection, false alerts, field accuracy, and review time.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal separates probabilistic document reading from deterministic comparison and human decisions.',
        'Page-level evidence and visible extraction disagreements give reviewers a way to verify important values.',
        'The evaluation plan distinguishes targets and hypotheses from measured results.'
      ],
      whatFailed: [
        'HungryBeasts was not selected in the DevFest 2026 competition.',
        'The submitted work is a project proposal and implementation plan; it does not establish a deployed product or validated performance.'
      ],
      engineeringTakeaways: [
        'Keep extracted values linked to the source page so humans can verify them.',
        'Use deterministic rules for exact comparisons and reserve AI for tasks that need interpretation.',
        'Report false alerts and reviewer workload alongside detection targets when evaluating document systems.'
      ]
    },
    deepDive: {
      title: 'Evidence-Linked Document Readiness',
      subtitle: 'A proposal for exporter-side shipment checks',
      description: 'ExportReady AI moves document comparisons earlier in the shipment workflow, showing reviewers what conflicts and where each extracted value came from.',
      components: [
        {
          name: 'Shipment Truth Ledger',
          metricOrDetail: 'Shared shipment facts',
          notes: 'The proposal represents document values as claims and resolves conflicts against a designated source of truth.'
        },
        {
          name: 'Dual-path extraction',
          metricOrDetail: 'AI plus text-layer or OCR',
          notes: 'Disagreement between the reading paths is treated as a flag for review rather than silently resolved.'
        },
        {
          name: 'Root-cause routing',
          metricOrDetail: 'Actionable discrepancy review',
          notes: 'The workspace aims to identify which document needs correction instead of only reporting that two values differ.'
        },
        {
          name: 'Paperless Pack Preflight',
          metricOrDetail: 'Completeness and legibility checks',
          notes: 'The proposed preflight checks pack completeness, document order, legibility, and visible signature evidence before hand-off.'
        }
      ],
      highlightCallout: 'The DevFest proposal was not selected. Its performance targets remain hypotheses to test.'
    }
  },
  {
    slug: 'coolnest',
    title: 'CoolNest',
    event: 'NEXUS 2026 Ideathon | Intelligent & Digital Warehouse Innovation Challenge | Rotaract Club of University of Moratuwa',
    year: '2026',
    category: 'FINALIST',
    outcome: 'Top 6 Finalist',
    outcomeStatus: 'Finalist',
    role: 'Team Lead',
    teamName: 'Legacy Aurora',
    sprintDuration: 'Round 1: November 2026; Round 2: December 1-14, 2026',
    synopsis: 'A warehouse decision-layer proposal that estimates produce batch shelf life, prioritizes crop-compatible storage and dispatch, and coordinates cooling around spoilage risk and electricity tariffs.',
    keyTheme: 'Nature-inspired, shelf-life-aware cold-chain operations and energy management.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&auto=format&fit=crop&q=85',
    tags: ['Warehouse Innovation', 'Cold Chain', 'Post-Harvest Loss', 'Nature-Inspired Control', 'NEXUS 2026'],
    verificationLinks: [],
    challenge: {
      briefing: 'The NEXUS challenge asks teams to combine intelligent digital technology with strategies learned from nature to rethink warehouse operations. CoolNest focuses on temperature-sensitive storage for perishable produce, where batch spoilage risk, crop compatibility, fixed cooling, and electricity tariffs interact.',
      formalStatement: 'Design a decision layer for cold rooms that estimates remaining shelf life from crop and temperature history, prioritizes safe storage and dispatch, and coordinates cooling while respecting crop temperature limits and tariff periods.',
      sprintConstraints: {
        timeLimit: 'Round 1 proposal window in November 2026; Round 2 ran December 1-14, 2026',
        constraints: [
          'The proposal treats its representative warehouse and shared-room profiles as assumptions, not audited facility data.',
          'Crop-specific safe temperature bands and ethylene compatibility are hard constraints for storage and slotting.',
          'Round 2 validation is framed as reproducible simulation; proposed KPI results are hypotheses, not field measurements.'
        ],
        pressureFactors: [
          'Cooling demand must balance produce quality and safety limits against time-of-use electricity prices.',
          'Honeybee-inspired threshold diversity is a testable control design, not a claim that biological behavior directly solves refrigeration.',
          'The system is designed to work alongside existing warehouse systems and spreadsheets through CSV input and output.'
        ]
      }
    },
    leadership: {
      title: 'Team Lead',
      responsibilities: [
        'Led Legacy Aurora’s CoolNest entry for the NEXUS 2026 Ideathon.',
        'Directed the proposal around batch-level shelf-life estimates, crop-compatible storage, and tariff-aware cooling control.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can dispatch prioritize produce at risk instead of following arrival order alone?',
          decision: 'Estimate remaining shelf life from crop and temperature history, then propose earliest-expiry-first slotting and picking with crop-compatibility rules.',
          rationale: 'Risk-based dispatch addresses batch deterioration while safe temperature bands and ethylene compatibility remain hard constraints.'
        },
        {
          dilemma: 'How can cooling respond to changing spoilage risk without ignoring energy tariffs or product safety?',
          decision: 'Use diverse honeybee-inspired response thresholds across cooling zones, shift the thresholds with tariff periods, and let hard safety limits override cost.',
          rationale: 'The proposal makes threshold diversity and tariff shifting testable while explicitly preserving a safety override.'
        }
      ]
    },
    solution: {
      summary: 'CoolNest proposes a warehouse decision layer combining temperature-history shelf-life estimates, crop-compatible slotting and picking, and decentralized cooling-zone controls influenced by batch risk and time-of-use tariffs.',
      stack: [],
      architectureOverview: 'The Round 1 proposal planned a Python simulator using NumPy, pandas, and SciPy, a Streamlit dashboard, CSV integration, and pytest. It describes these as planned Round 2 tools; the supplied documents do not verify which implementation components were completed. The simulator plan compares six policies on identical random seeds and reports simulation results under stated assumptions, not field measurements.',
      dataPipelines: [
        'Record crop, quantity, harvest time, ripeness, and temperature history for each batch.',
        'Estimate remaining shelf life from crop parameters and accumulated temperature exposure.',
        'Recommend storage zones and dispatch order while checking safe temperature bands and ethylene compatibility.',
        'Use batch risk and tariff periods as inputs to distributed cooling-zone thresholds, with safety limits overriding cost.',
        'Compare baseline and CoolNest policies through reproducible warehouse scenarios and sensitivity tests.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal connects batch-level spoilage risk to storage, dispatch, and cooling decisions rather than treating them as separate problems.',
        'It identifies assumptions, evidence limitations, and the difference between simulation results and real-world measurements.',
        'The honeybee analogy is translated into a testable diversity-of-thresholds control mechanism, with a simpler ablation for comparison.'
      ],
      whatFailed: [
        'The Round 1 proposal uses assumed warehouse profiles and planned simulator scenarios; it does not report audited operating data or field results.',
        'The proposed spoilage and energy-savings targets remain hypotheses that depend on calibrated crop data, actual tariffs, and available cooling capacity.'
      ],
      engineeringTakeaways: [
        'Keep temperature safety and crop compatibility as hard constraints when optimizing storage and energy cost.',
        'Compare nature-inspired controllers with simpler baselines and ablations before claiming an advantage.',
        'Label simulation assumptions and targets clearly, and calibrate them with operator data before deployment.'
      ]
    },
    deepDive: {
      title: 'Shelf-Life-Aware Cold-Room Decisions',
      subtitle: 'A proposal connecting produce risk to storage and cooling',
      description: 'CoolNest links each batch’s predicted remaining life to compatible storage placement, dispatch priority, and a cooling response that adapts to both risk and tariff period.',
      components: [
        {
          name: 'Shelf-life engine',
          metricOrDetail: 'Temperature-history Q10 model',
          notes: 'The proposal estimates cumulative deterioration from crop-specific parameters and changing temperature, and calls for sensitivity testing where parameters are uncertain.'
        },
        {
          name: 'Crop-aware slotting and picking',
          metricOrDetail: 'Remaining-life priority',
          notes: 'Shorter-life batches are prioritized while safe temperature bands and separation of ethylene-producing and ethylene-sensitive crops are enforced.'
        },
        {
          name: 'Honeybee-inspired zone agents',
          metricOrDetail: 'Diverse response thresholds',
          notes: 'Distributed cooling stages respond progressively to batch risk; tariff periods shift the response, while safety limits override cost.'
        },
        {
          name: 'Reproducible policy simulator',
          metricOrDetail: 'Six proposed policy comparisons',
          notes: 'The Round 1 plan proposes identical scenario seeds, a simpler-controller ablation, sensitivity tests, and explicit reporting of simulation assumptions.'
        }
      ],
      highlightCallout: 'Legacy Aurora reached the Top 6 finalist stage of the NEXUS 2026 Ideathon.'
    }
  },
  {
    slug: 'startline',
    title: 'StartLine',
    event: 'SpiritX 2.0 | First Round Proposal | MoraSpirit, University of Moratuwa',
    year: '2026',
    category: 'ATTEMPT',
    outcome: 'Proposal Submitted',
    outcomeStatus: 'Submitted',
    role: 'Team Lead',
    teamName: 'Legacy Aurora',
    teamSize: '3 members',
    sprintDuration: 'Proposal submitted December 3, 2026',
    synopsis: 'An offline-first Athlete Passport proposal for Sri Lankan school and university sport, combining referral-based screening, event heat-risk guidance, heat-exposure tracking, and longitudinal performance records for talent discovery.',
    keyTheme: 'Athlete safety, heat preparedness, and equitable talent identification.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1000&auto=format&fit=crop&q=80',
    heroImage: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1400&auto=format&fit=crop&q=85',
    tags: ['Athlete Safety', 'Heat Risk', 'Athlete Passport', 'Offline-First', 'Sports Technology'],
    verificationLinks: [],
    challenge: {
      briefing: 'StartLine addresses two problems the proposal identifies in school sport: health and heat risks around strenuous events, and promising athletes from less-resourced schools being overlooked. The proposal notes that its incident evidence is based on reported cases rather than a complete national registry.',
      formalStatement: 'Propose a low-cost, offline-first athlete record that supports pre-event referral screening, locally calibrated heat actions, and fairer visibility of athlete development without making medical diagnoses.',
      sprintConstraints: {
        timeLimit: 'SpiritX 2.0 First Round proposal submission; submitted December 3, 2026',
        constraints: [
          'The proposal targets children and young athletes, so guardian consent and separation of health answers from performance records are core requirements.',
          'Screening is a referral trigger, not a diagnosis or proof that an athlete is safe; a green result means no listed flags were found.',
          'The planned mobile workflow must work offline and support paper forms, low-data synchronization, and Sinhala, Tamil, and English.'
        ],
        pressureFactors: [
          'Heat thresholds need review and local calibration with medical and meteorological advisers rather than copying foreign cut-offs.',
          'Event organisers should see only operational screening status, not clinical answers.',
          'Talent shortlists must avoid public named rankings of children and remain limited to authorized, consenting recipients.'
        ]
      }
    },
    leadership: {
      title: 'Team Lead',
      responsibilities: [
        'Led Legacy Aurora’s StartLine proposal for SpiritX 2.0.',
        'Coordinated a concept that links athlete safety workflows with long-term, equitable talent identification.'
      ],
      highPressureDecisions: [
        {
          dilemma: 'How can screening help organizers respond to risk without implying that an app can certify a student as medically safe?',
          decision: 'Use questionnaire outcomes as referral triggers, state the limits of a green result, and keep clinical details visible only to authorized reviewers.',
          rationale: 'The proposal positions StartLine as decision support, never diagnosis or clearance.'
        },
        {
          dilemma: 'How can event heat guidance be useful in Sri Lankan conditions without misapplying overseas thresholds?',
          decision: 'Propose locally reviewed heat tiers using weather data where available, with on-site thermometer and hygrometer readings for pilot comparison.',
          rationale: 'Local calibration and medical and meteorological review are required before the thresholds can guide event decisions.'
        },
        {
          dilemma: 'How can the passport surface talent without exposing children or rewarding only already well-resourced schools?',
          decision: 'Use improvement and district or zone context for restricted shortlists, with consent and no public named leaderboard.',
          rationale: 'The proposed approach aims to make progress visible while limiting health-data exposure and unequal access.'
        }
      ]
    },
    solution: {
      summary: 'StartLine proposes three core modules: referral-based pre-participation screening, event heat-risk guidance with acclimatization tracking, and an Athlete Passport for results and standard field tests. Talent shortlists are designed for authorized officers, not public rankings.',
      stack: [],
      architectureOverview: 'The proposal plans an Android app built with React Native and local SQLite for offline screening, heat flags, and data entry; printable forms support schools with limited devices. A REST service using Node.js or Python and PostgreSQL would sync records. Weather data could come from the Department of Meteorology or an open API, with manual thermometer and hygrometer readings as a fallback. These are proposed design choices, not a claim of a deployed application.',
      dataPipelines: [
        'A parent and student complete a short screening questionnaire; flagged answers trigger medical referral and are separated from organizer-facing status.',
        'Event heat guidance combines forecast conditions or manually entered readings with locally reviewed actions such as added water and shade breaks, schedule changes, or postponement.',
        'The passport tracks heat-exposed sessions and flags athletes in their first 14 days of exposure, with extra caution during the first days.',
        'Authorized staff enter meet results and standard field tests on-device or on paper, then sync when connectivity returns.',
        'With appropriate consent, improvement and district or zone context support restricted talent shortlists; clinical answers are not shared with talent officers.'
      ]
    },
    retrospective: {
      whatWorked: [
        'The proposal connects athlete safety and talent development through one longitudinal record while keeping their data access separate.',
        'Offline operation, paper fallback, multilingual support, and on-site heat readings reflect resource and connectivity constraints.',
        'Medical review, local heat calibration, consent, and the limits of screening are treated as first-order design requirements.'
      ],
      whatFailed: [
        'The submitted document is a proposal and does not report a deployed prototype, school pilot, or measured safety outcomes.',
        'Medical thresholds, heat tiers, data-protection obligations, and operational partners require expert review and validation before pilot use.'
      ],
      engineeringTakeaways: [
        'Health-related decision support must communicate uncertainty and never present a screening result as medical clearance.',
        'Separate sensitive health data from operational and performance records, especially when working with minors.',
        'Build offline and paper workflows into the core design when serving schools with uneven device and network access.'
      ]
    },
    deepDive: {
      title: 'Safety-First Athlete Passport',
      subtitle: 'A proposal connecting event safety with athlete development',
      description: 'StartLine links pre-event referral screening and heat preparedness with a private record of results and field tests, so athlete development can be seen over time without making medical claims.',
      components: [
        {
          name: 'Pre-participation screening',
          metricOrDetail: 'Green, amber, or red referral flags',
          notes: 'A parent-supported questionnaire highlights answers that need medical review. It does not diagnose, and a green result means only that no listed flags were found.'
        },
        {
          name: 'Event heat-risk guidance',
          metricOrDetail: 'Locally reviewed action tiers',
          notes: 'Forecast heat, humidity, and sun conditions inform plain-language event actions, with local medical and meteorological review and manual readings for calibration.'
        },
        {
          name: 'Heat-exposure counter',
          metricOrDetail: 'First 14 days of exposure',
          notes: 'The proposed passport records heat-exposed sessions and highlights early exposure days for additional caution.'
        },
        {
          name: 'Athlete Passport',
          metricOrDetail: 'Results, field tests, and restricted shortlists',
          notes: 'Performance records support improvement and district or zone context for authorized talent officers, while clinical answers remain separate and named child rankings are not public.'
        }
      ],
      highlightCallout: 'Legacy Aurora submitted the StartLine proposal to SpiritX 2.0 on December 3, 2026.'
    }
  },
]
