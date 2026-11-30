export type Category = 'agents' | 'security' | 'ml'
export type Link = { label: string; href: string }
export type ProjectLink = Link & { kind: 'github' | 'image' | 'video' }
export type Project = {
  id: string
  title: string
  category: Category
  tags: string[]
  description: string
  pipeline: string[]
  tone: 'blue' | 'lilac' | 'mint' | 'amber'
  span?: 'wide' | 'half'
  outcome?: string
  link: ProjectLink
}
export type StepKind = 'plan' | 'tool' | 'check'
export type Destination = 'work' | 'graph-rag' | 'now' | 'proof'
export type Replay = {
  id: string
  question: string
  steps: { kind: StepKind; call: string; result: string; ms: number }[]
  answer: string
  destination: Destination
  linkLabel: string
}

const github = 'https://github.com/avii2'
const company = 'SecNinjaz Technologies LLP'
const institute = 'IIT (ISM) Dhanbad'
const university = 'Central University of Rajasthan'
const deployment = {
  system: 'Hindi–English RAG assistant',
  device: 'NVIDIA DGX Spark',
  evaluation: 'In a 500-query evaluation, it cited sources in every non-refused answer and achieved 90% correct refusal.',
}
const repo = (name: string): ProjectLink => ({ kind: 'github', label: 'GitHub', href: `${github}/${name}` })
const projectImage = (label: string, file: string): ProjectLink => ({ kind: 'image', label, href: `/media/projects/${file}.webp` })
const legacyEvidence = (file: string) => '/media/evidence/' + encodeURIComponent(file.replace(/\.[^.]+$/u, '.webp'))
const certificate = (label: string, file: string): Link => ({ label, href: legacyEvidence(file) })

const projects: Project[] = [
  {
    id: 'graph-rag', title: 'Knowledge Graph RAG Engine', category: 'agents',
    tags: ['Graph RAG', 'LangChain'],
    description: 'Turns documents into a knowledge graph for entity-specific questions and broader thematic retrieval.',
    pipeline: ['Docs', 'Entities', 'Graph', 'Vector', 'Answer'], tone: 'blue', span: 'wide',
    outcome: 'Two retrieval modes: entity-specific and thematic.', link: repo('LangChain_Graph_RAG'),
  },
  {
    id: 'masterplay', title: 'MasterPlay', category: 'agents',
    tags: ['Research agent', 'ChromaDB'],
    description: 'A stateful video game research agent that retrieves from ChromaDB, scores its confidence, and falls back to Tavily web search.',
    pipeline: ['Query', 'Retrieve', 'Check', 'Report'], tone: 'lilac',
    outcome: 'Project evaluation reported 55% higher query coverage and 28% higher retrieval accuracy.',
    link: { kind: 'github', label: 'GitHub profile', href: github },
  },
  {
    id: 'federated-ids', title: 'Blockchain & Federated IDS', category: 'security',
    tags: ['Federated learning', 'Intrusion detection'],
    description: 'A simulation of intrusion detection at the edge. Leaf clients train locally and cluster heads record metadata to a ledger.',
    pipeline: ['Clients', 'Clusters', 'Ledger'], tone: 'mint', span: 'half',
    outcome: 'Three isolated training clusters in the simulation.', link: repo('BF_CFL_IDS'),
  },
  {
    id: 'rag-platform', title: 'RAG Chatbot Platform', category: 'agents',
    tags: ['FastAPI', 'Ollama'],
    description: 'A document chat backend with ingestion, embeddings, vector search, and inference.',
    pipeline: ['Upload', 'Embed', 'Retrieve', 'Respond'], tone: 'blue', span: 'half',
    outcome: 'Supports both local and API-based inference.', link: repo('RAG-AND-FAST-API-BASED-ChatBOT'),
  },
  {
    id: 'interview-coach', title: 'Interview Coaching Bot', category: 'agents',
    tags: ['Conversational AI', 'Coaching'],
    description: 'A conversational practice app that guides candidates through interview questions and gives feedback on their answers.',
    pipeline: ['Prompt', 'Answer', 'Feedback'], tone: 'lilac',
    link: projectImage('Project illustration', 'interview-coach'),
  },
  {
    id: 'homeobuddy', title: 'HomeoBuddy', category: 'agents',
    tags: ['Llama 2', 'Chat with PDFs'],
    description: 'A homeopathy information prototype using Llama 2 for chat and Mistral 7B for questions about uploaded PDFs.',
    pipeline: ['Question', 'Retrieve', 'Respond'], tone: 'mint',
    outcome: 'Automated assessments cut grading time by 70% in project evaluation.', link: repo('Medical_Chatbot'),
  },
  {
    id: 'stock-prediction', title: 'Stock Price Prediction', category: 'ml',
    tags: ['Time series', 'LSTM'],
    description: 'Trains a separate LSTM for each of six companies using historical closing prices.',
    pipeline: ['Close prices', 'LSTM', 'Forecast'], tone: 'amber',
    outcome: 'Uses 150 closing prices to forecast the next 96 observations.',
    link: repo('stock-price-prediction'),
  },
  {
    id: 'security-guide', title: 'Personal Security Guide', category: 'security',
    tags: ['Security education', 'Web'],
    description: 'A practical guide to reducing everyday digital risks and protecting personal accounts.',
    pipeline: ['Risk', 'Guidance', 'Action'], tone: 'blue', span: 'wide',
    link: projectImage('Project illustration', 'personal-security-guide'),
  },
]

const replays: Replay[] = [
  {
    id: 'builds', question: 'What does Anil build?',
    steps: [
      { kind: 'plan', call: 'read_profile()', result: 'AI/ML Engineer at SecNinjaz', ms: 210 },
      { kind: 'tool', call: 'find_projects()', result: 'Compliance agents, on-prem RAG, federated IDS', ms: 430 },
      { kind: 'check', call: 'verify_claims()', result: 'Matched to portfolio projects', ms: 180 },
    ],
    answer: 'Anil builds multi-agent compliance workflows and private LLM deployments. Explore his Graph RAG engine and MasterPlay research agent.',
    destination: 'work', linkLabel: 'Explore selected work',
  },
  {
    id: 'on-prem', question: 'Can he deploy LLMs on-prem?',
    steps: [
      { kind: 'plan', call: 'read_deployment_context()', result: 'Private infrastructure requirement identified', ms: 240 },
      { kind: 'tool', call: 'find_gpu_work()', result: `Deployment on ${deployment.device} found`, ms: 470 },
      { kind: 'check', call: 'verify_scope()', result: 'Citation and refusal metrics matched to 500 queries', ms: 150 },
    ],
    answer: `Yes. He deployed a ${deployment.system} on ${deployment.device}. ${deployment.evaluation}`,
    destination: 'now', linkLabel: 'See current work',
  },
  {
    id: 'rag', question: 'Show me his RAG work',
    steps: [
      { kind: 'plan', call: 'identify_retrieval_work()', result: 'Document retrieval and evaluation selected', ms: 190 },
      { kind: 'tool', call: 'read_project_index()', result: 'Graph RAG Engine and chatbot platform found', ms: 510 },
      { kind: 'check', call: 'verify_project_links()', result: 'Project links matched to portfolio', ms: 180 },
    ],
    answer: 'The Graph RAG Engine handles entity-level and thematic queries. His FastAPI platform handles document ingestion, vector search, and local or hosted inference.',
    destination: 'graph-rag', linkLabel: 'See the Graph RAG engine',
  },
  {
    id: 'fundamentals', question: 'How strong are his fundamentals?',
    steps: [
      { kind: 'plan', call: 'read_education()', result: 'M.Tech in Computer Science at IIT (ISM)', ms: 170 },
      { kind: 'tool', call: 'find_results()', result: 'GATE CS, SRMC and contest results found', ms: 380 },
      { kind: 'check', call: 'verify_evidence()', result: 'Academic and competition records matched', ms: 220 },
    ],
    answer: 'Anil earned a 7.92 CGPA in his M.Tech, scored in the 96th percentile in GATE CS, and ranked AIR 2 in SRMC 2025 Round 1.',
    destination: 'proof', linkLabel: 'See education and results',
  },
]

export const content = {
  person: {
    name: 'Anil Kumar',
    role: 'AI/ML Engineer',
    company,
    location: 'Delhi, India',
    email: 'anilkumar.iitism@gmail.com',
    portrait: '/media/anil-kumar.webp',
    resume: '/Anil-Kumar-AI-ML-Engineer.pdf',
    alumni: ['Indian Institute of Technology (ISM) Dhanbad', university],
    specialties: ['Agentic AI', 'Retrieval-augmented generation', 'On-prem LLMs', 'Federated learning'],
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anilkbarupal/' },
      { label: 'GitHub', href: github },
      { label: 'X', href: 'https://x.com/crazyiitian_avi' },
    ],
  },
  seo: {
    url: 'https://anilkb.surge.sh',
    title: 'Anil Kumar | Agentic AI & ML Engineer',
    description: 'Anil Kumar builds multi-agent compliance systems, grounded RAG pipelines, and bilingual LLM assistants deployed on premises.',
    image: '/media/og-anil.jpg',
    imageAlt: 'Anil Kumar, AI/ML Engineer, alongside a scripted agent execution trace',
  },
  nav: [
    { label: 'Work', id: 'work' }, { label: 'Approach', id: 'approach' },
    { label: 'Experience', id: 'experience' }, { label: 'Proof', id: 'proof' },
    { label: 'Contact', id: 'contact' },
  ],
  hero: {
    greeting: "Hi, I’m Anil Kumar",
    role: 'AI/ML Engineer at SecNinjaz Technologies',
    heading: ['I build AI', 'agents that'],
    phrases: ['plan before they act', 'read your documents', 'call real tools', 'check their own work', 'run on your own GPUs'],
    summary: 'I build multi-agent systems, RAG pipelines, and on-prem LLM deployments for teams that need to know what their AI is doing.',
    primary: 'See the work',
    secondary: 'GitHub profile',
    live: `Deployed a ${deployment.system} on ${deployment.device}`,
  },
  console: {
    title: 'Ask about Anil', caption: 'Scripted replay of an agent run.', idle: 'Idle', running: 'Running',
    done: 'Done in {seconds} s', error: 'Replay unavailable', traceLabel: 'Run trace', complete: 'Complete',
    answerLabel: 'Answer', kinds: { plan: 'Plan', tool: 'Tool', check: 'Check' }, replays,
  },
  now: {
    label: 'Now at SecNinjaz',
    heading: 'Right now I’m helping SecNinjaz turn into an AI-native company.',
    notes: [
      { title: 'Multi-agent compliance', description: 'Lead a four-person team building a LangGraph and RAG platform that automates 60% of ISO 9001 and DPDP compliance tasks in scope, with human review.' },
      { title: 'Bilingual on-prem RAG', description: `Deployed BGE-M3 and Sarvam-30B on ${deployment.device}. ${deployment.evaluation}` },
      { title: 'AURIS', description: 'Built an acoustic drone-detection proof of concept. It reached an F1 score of 0.85 and a 150 m detection range, with alert latency under 500 ms.' },
    ],
  },
  work: {
    label: 'Portfolio',
    heading: 'Selected work',
    summary: 'Agent workflows, retrieval systems, and applied ML, from source data to deployment.',
    tagLabel: 'Technologies', filterLabel: 'Filter projects', projectCount: '{count} projects displayed',
    filters: [
      { id: 'all', label: 'All' }, { id: 'agents', label: 'Agents and RAG' },
      { id: 'security', label: 'Security and federated' }, { id: 'ml', label: 'Machine learning' },
    ] as const,
    projects,
    moreHeading: 'More builds',
    more: [
      { title: 'Shared Wishlist App', description: 'A shared space to create and update wishlists.', link: repo('shared_wishlist_app') },
      { title: 'Property Listing Site', description: 'A full-stack app for browsing and publishing property listings.', link: repo('PropertyListingSite') },
      { title: 'HectoClash', description: 'Project walkthrough and demo.', link: { kind: 'video', label: 'Watch demo', href: 'https://youtu.be/qNSalS1NX8c' } },
      { title: 'First portfolio', description: 'My first personal website.', link: projectImage('View screenshot', 'first-portfolio') },
    ],
  },
  approach: {
    label: 'Engineering approach',
    heading: 'How I build an agent',
    stages: [
      { title: 'Scope the job', description: 'Define the decision, who owns it, and what a good result looks like.' },
      { title: 'Ground it', description: 'Connect trusted sources and carry their evidence into the answer.' },
      { title: 'Give it tools', description: 'Define typed inputs and outputs. Keep permissions narrow.' },
      { title: 'Check its work', description: 'Test retrieval, tool failures, and the cases that need a human.' },
      { title: 'Run it where data lives', description: 'Deploy on the right infrastructure and trace what happens in production.' },
    ],
    toolboxHeading: 'Toolbox',
    toolbox: [
      { title: 'Models and ML', tools: ['PyTorch', 'Hugging Face Transformers', 'Sarvam-30B', 'Federated learning'] },
      { title: 'Agents and retrieval', tools: ['LangGraph', 'LangChain', 'BGE-M3', 'ChromaDB', 'FAISS', 'Hybrid search', 'Reranking'] },
      { title: 'Backend and infra', tools: ['FastAPI', 'Docker', 'Git', 'Linux', 'PostgreSQL', deployment.device] },
      { title: 'Languages', tools: ['Python', 'C++', 'SQL', 'C'] },
    ],
  },
  experience: {
    label: 'Career and research', heading: 'Experience',
    roles: [
      { title: 'AI/ML Engineer', date: 'Mar 2026–now', organization: company, location: 'Delhi',
        description: 'Lead a four-person team building multi-agent compliance workflows. Independently deployed a bilingual RAG assistant on premises and built AURIS from stakeholder research.' },
      { title: 'Post-graduate researcher', date: 'Jul 2025–May 2026', organization: institute,
        description: 'Designed a blockchain-backed intrusion detection simulation and built clustered federated learning pipelines for heterogeneous edge clients.' },
      { title: 'Teaching Assistant, Advanced Databases', date: 'Jul–Dec 2025', organization: institute,
        description: 'Supported 180+ undergraduate students with advanced database concepts, practice sets, and evaluation.' },
      { title: 'Vice President, CSE Society', date: 'Feb 2025–Feb 2026', organization: institute,
        description: 'Led operations for 7+ flagship events and served 500+ participants across Yaadein, Udbhav, Agglomeration 2.0, and other department events.' },
    ],
  },
  proof: {
    label: 'Education and results', heading: 'Proof',
    panels: [
      {
        title: 'Education',
        items: [
          { label: 'M.Tech, Computer Science and Engineering', detail: `${institute} · Jul 2024–May 2026 · 7.92/10 CGPA. Semester SGPAs: 6.11, 8.23, 9.00, 9.00.` },
          { label: 'B.Tech, Computer Science and Engineering', detail: `${university} · Jul 2019–May 2023 · 7.1/10 CGPA` },
        ],
      },
      {
        title: 'Results',
        items: [
          { label: '96th percentile', detail: 'GATE CS 2024' },
          { label: 'AIR 2', detail: 'SRMC 2025 Round 1', href: legacyEvidence('srmc.png') },
          { label: '1st in problem statement', detail: 'Agglomeration 1.0 · 5th of 77 overall', href: 'https://drive.google.com/file/d/1N_KRh0dVqIJvnMObOLaJ_PMGClC6JR7X/view?usp=sharing' },
          { label: 'Amazon ML Summer School 2025', detail: 'Selected among the top 3,000 applicants in India', href: legacyEvidence('ML Summer School .png') },
          { label: '92.23 percentile', detail: 'JEE Main 2019' },
          { label: 'Qualified', detail: 'GATE Data Science and Artificial Intelligence 2024' },
        ],
      },
      {
        title: 'Competitive programming',
        items: [
          { label: 'Global rank 747', detail: 'TCS CodeVita Season 12' },
          { label: 'Codeforces Specialist', href: 'https://codeforces.com/profile/mr_barupal' },
          { label: 'CodeChef 4★', href: 'https://www.codechef.com/users/mr_barupal' },
          { label: 'LeetCode Knight' },
          { label: 'IIT Delhi Winter School', detail: 'Formal verification and program synthesis', href: 'https://drive.google.com/file/d/1VJFI4CEfcR9zgH70lkMT6_D4o_pl0Pf6/view?usp=sharing' },
        ],
      },
    ] as { title: string; items: { label: string; detail?: string; href?: string }[] }[],
    certificateHeading: 'Certificates',
    certificates: [
      certificate('Vice President, CSE Society', 'certificate_vp.jpeg'),
      certificate('AI Engineer', 'AI ENGINEER.png'),
      certificate('TATA Crucible Campus Quiz', 'TATA Crucible Campus Quiz.jpg'),
      certificate('Meta Hacker Cup 2025', 'meta25.png'),
      certificate('Meta Hacker Cup 2024', 'meta24.png'),
      certificate('Adobe India Hackathon', 'Adobe India Hackathon.jpg'),
      certificate('TCS Hackfest', 'TCSHackFest.png'),
      certificate('Code for Bharat Season 2', 'Code For Bharat Season 2 Hackathon.jpg'),
      certificate('TVS Credit EPIC 7', 'TVS_Credit_EPIC_7.jpg'),
      certificate('Generative AI', 'Generative Al.jpg'),
      certificate('C-DAC', 'cdac.png'),
      certificate('Changelog', 'changelog.png'),
      certificate('SRMC 2025', 'srmc.png'),
      certificate('CodeClash August', 'aug_CodeClash.jpg'),
      certificate('CodeClash, Lets Code Community', 'CodeClash_Lets_code_community.jpg'),
      certificate('Coding Engiverse', 'Coding_Engiversee..jpg'),
      certificate('AlgoQuiz', 'AlgoQuiz.jpg'),
      certificate('Amazon ML Summer School 2025 selection', 'ML Summer School .png'),
    ],
    eventsHeading: 'Events',
    events: [
      { title: 'IIT Delhi Winter School', description: 'Selected for a program on formal verification, constraint solvers, and program synthesis.', image: legacyEvidence('winter-school-iit-delhi.png'), alt: 'Attendees of the winter school at IIT Delhi', href: 'https://drive.google.com/file/d/1VJFI4CEfcR9zgH70lkMT6_D4o_pl0Pf6/view?usp=sharing' },
      { title: 'CSE Society event operations', description: 'Coordinated Yaadein ’25, Udbhav ’25, and Agglomeration 2.0 for 500+ participants.', image: legacyEvidence('organiser-udbhav.jpg'), alt: 'The Udbhav 2025 organizing team', href: 'https://drive.google.com/file/d/1QrKnw44rWQxpaTAO9PsP35Da_SMeozK0/view?usp=sharing' },
      { title: 'Agglomeration 1.0 Hackathon', description: 'Won the problem statement track and placed 5th of 77 teams overall.', image: legacyEvidence('Hackathon1.png'), alt: 'Team at the Agglomeration 1.0 hackathon', href: 'https://drive.google.com/file/d/1N_KRh0dVqIJvnMObOLaJ_PMGClC6JR7X/view?usp=sharing' },
      { title: 'M.Tech CSE class representative', description: 'Represented 50+ students and coordinated meetings and faculty communications from July 2024 to June 2025.', image: legacyEvidence('class-representative-batch-26.jpg'), alt: 'M.Tech class representative recognition', href: legacyEvidence('class-representative-batch-26.jpg') },
      { title: 'CSE Society recognition', description: 'Felicitated for serving as Vice President of the CSE Society.', image: legacyEvidence('vp_awarded.jpeg'), alt: 'Anil receiving recognition from the CSE Society', href: 'https://drive.google.com/drive/folders/1R6vVRRwmQTkBNcxADIoQn5KivVkXhlut?usp=sharing' },
      { title: 'CDSCO–IndiaAI Health Innovation Acceleration Hackathon', description: 'Independently designed and submitted an end-to-end solution.' },
      { title: 'SRMC 2025 Round 1', description: 'Ranked second nationally in the round organized by IIT Madras and IIT Bombay.', href: legacyEvidence('srmc.png') },
    ],
  },
  contact: {
    label: 'Contact', heading: 'Building something agentic? Tell me what it needs to decide.',
    copy: 'Copy email', copied: 'Email copied', copyError: 'Couldn’t copy. Select the email address to copy it.',
  },
  ui: {
    home: 'Back to top', resume: 'Resume', skip: 'Skip to main content', navigation: 'Main navigation',
    themeDark: 'Use dark theme', themeLight: 'Use light theme', menuOpen: 'Open menu', menuClose: 'Close menu',
    pipeline: 'Pipeline', evidence: 'View evidence', agentSummary: 'Agent-readable summary',
    showEvidence: 'Certificates and events',
  },
} as const
