export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

export type Project = {
  title: string
  tag: string
  description: string
  pic: string
  live_link?: string
  github_repos: string[]
  highlights: string[]
  stack: string[]
}

export const DETAILS: Project[] = [
  {
    title: "Persona RAG — AI Chatbot",
    tag: "Retrieval-Augmented Generation",
    description:
      "A conversational agent that represents me as a person. It answers questions about my background, projects, and skills by retrieving grounded context from a pgvector store before generating a response, so answers stay accurate instead of hallucinated.",
    pic: "/images/projects/persona-rag.jpg",
    live_link: "http://51.20.138.83/",
    github_repos: [],
    highlights: [
      "Built a RAG pipeline over a personal knowledge base (resume, projects, writing) embedded and stored in Postgres via pgvector.",
      "Designed the retrieval layer to fetch top-k relevant chunks per query before passing context to the LLM for generation.",
      "Deployed the full stack to a cloud instance for live, always-on access rather than a local-only demo.",
    ],
    stack: ["Python", "pgvector", "PostgreSQL", "LLMs", "RAG", "FastAPI"],
  },
  {
    title: "AI-Powered GitHub Documentation Generator",
    tag: "Generative AI · Developer Tooling",
    description:
      "A generative AI application that automates software documentation by combining repository context, pull request metadata, and code diffs to produce accurate, up-to-date README files.",
    pic: "/images/projects/github-docs.jpg",
    live_link: "http://16.170.143.81:3000/",
    github_repos: [],
    highlights: [
      "Integrated GitHub OAuth and repository APIs for secure access to repos, pull requests, commit history, and existing docs.",
      "Designed a RAG pipeline that extracts relevant repository information, code changes, and developer discussion for context-aware generation.",
      "Built a production-ready full-stack architecture with React/Next.js and FastAPI for ongoing documentation maintenance across repos.",
    ],
    stack: ["Next.js", "React", "FastAPI", "RAG", "GitHub API"],
  },
  {
    title: "House Price Prediction",
    tag: "Applied Machine Learning",
    description:
      "An end-to-end regression pipeline benchmarking multiple models on a structured housing dataset, deployed behind a REST inference API for real-time predictions.",
    pic: "/images/projects/house-price.jpg",
    live_link: "https://house-price-predictor-clt8t4yqk-mirzamds-projects.vercel.app/",
    github_repos: ["https://github.com/MirzaMD/House_Price_Predictor", "https://github.com/MirzaMD/House_Price_Predictor_backend"],
    highlights: [
      "Benchmarked Linear Regression, Random Forest, Gradient Boosting, and a Neural Network on 13,320 records using K-fold cross-validation, reaching R² = 0.93.",
      "Engineered domain-relevant features and applied scaling/normalization to improve generalization.",
      "Shipped preprocessing, training, tuning, evaluation, and serialization as one reproducible pipeline behind a REST API.",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "REST API"],
  },
  {
    title: "Full-Stack Retail / Media Application",
    tag: "Full-Stack Engineering",
    description:
      "A modular full-stack application with session-based authentication and a containerized deployment, built for a performance-optimized, scalable experience.",
    pic: "/images/projects/retail-media.jpg",
    live_link: "https://real-media.vercel.app/",
    github_repos: ["https://github.com/MirzaMD/mediaFrontend", "https://github.com/MirzaMD/mediaBackend"],
    highlights: [
      "Built modular REST APIs with Express.js and MongoDB.",
      "Implemented session-based authentication with Passport.js and Express-session.",
      "Containerized the full application with Docker for consistent dev and deployment environments.",
    ],
    stack: ["Next.js", "Express.js", "MongoDB", "Docker", "Passport.js"],
  },
]

// Positions for the hero vector-space graph — spread around the center
// (MH) node like retrieved embeddings in vector space.
export const GRAPH_NODES = DETAILS.map((p, i) => {
  const angle = (i / DETAILS.length) * Math.PI * 2
  const radius = 2.1
  return {
    id: p.title,
    label: p.title,
    href: `/second/projects/${slugify(p.title)}`,
    position: [
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.6,
      Math.sin(angle * 1.3) * 0.8,
    ] as [number, number, number],
  }
})
