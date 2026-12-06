// All site copy lives here. Keep Google-internal details out:
// no revenue/hours figures, internal product or tool names, go/ links or CL numbers.

export const ACCENT = '#3DFFA2';
export const AUTOPLAY_MS = 5000;

export const WORLDS = [
  {
    id: 'ads', label: 'Ads', color: '#14E3C5', angle: 200,
    text: 'My core role at Google: I build production Gemini tools that help advertising teams across Asia-Pacific pitch, create and measure, and I work directly with the people who use them.',
    chips: ['Gemini', 'Customer-facing', 'Full-stack', 'Localization', 'Guardrails'],
  },
  {
    id: 'health', label: 'Health AI', color: ACCENT, angle: 320,
    text: 'On my 20% I contribute to Google Health’s open-source Medical Data Toolkit, which powers clinical coding in Aarogya Setu 2.0. I also built G-Pulse, which was selected for the Google Research Conference 2026.',
    chips: ['SNOMED-CT', 'ICD-10', 'FHIR', 'MedGemma', 'Safety evals'],
  },
  {
    id: 'genomics', label: 'Genomics', color: '#9BFFCE', angle: 60,
    text: 'I’m building an AI agent around DeepVariant, Google’s open-source variant caller. It helps scientists set up runs and work out why one failed.',
    chips: ['DeepVariant', 'ADK agents', 'Streaming', 'VCF / BAM'],
  },
  {
    id: 'swe', label: 'Software', color: '#F2F1EC', angle: 130,
    text: 'Underneath it all is software engineering: distributed services, agent backends, data pipelines and the interfaces people use, in Java, TypeScript and Python.',
    chips: ['Java', 'TypeScript · Angular', 'Python', 'SQL', 'GCP'],
  },
];

export const WORK = [
  { tag: 'Health AI · open source', title: 'Medical Data Toolkit', text: 'A clinical-code resolver that maps free-text vaccine records to SNOMED-CT and ICD-10, used in Aarogya Setu 2.0.', note: 'github.com/Google-Health ↗', hc: ACCENT, href: 'https://github.com/Google-Health/medical-data-toolkit' },
  { tag: 'Health AI · research', title: 'G-Pulse', text: 'A safety-first assistant that explains a person’s health reports over time in plain language.', note: 'Google Research Conference 2026', hc: ACCENT },
  { tag: 'Genomics · 20%', title: 'GenomeAgent', text: 'A streaming AI agent around DeepVariant that helps set up and debug variant-calling runs.', note: 'DeepVariant ↗', hc: '#9BFFCE', href: 'https://github.com/google/deepvariant' },
  { tag: 'Ads · core role', title: 'Gemini for ads teams', text: 'Full-stack work on Gemini platforms for pitching, creative analysis and measurement across Asia-Pacific.', note: 'Google · gTech Ads', hc: '#14E3C5' },
  { tag: 'Health · pre-Google', title: 'PostCare.AI', text: 'SMART on FHIR integrations with hospital record systems and a Llama 3 RAG assistant that cites its sources.', note: 'US · remote', hc: ACCENT },
  { tag: 'Agents · side project', title: 'NL-Query-Agent', text: 'An LLM agent that answers questions over lecture notes using vector indexing and retrieval.', note: 'GitHub ↗', hc: '#F2F1EC', href: 'https://github.com/ShristiSharan/NL-Query-Agent' },
  { tag: 'Health · hackathon', title: 'Mental Health Predictor', text: 'A predictive model that surfaces the factors behind mental-health outcomes in survey data. Built at Hacklytics.', note: 'GitHub ↗', hc: ACCENT, href: 'https://github.com/ShristiSharan/Hacklytics2023-MentalHealthPredictor' },
];

export const JOBS = [
  {
    when: 'Jul 2025 – now', org: 'Google', role: 'Software Engineer, gTech Ads',
    points: [
      'Build production Gemini platforms for pitching, creative analysis and measurement, used by advertising teams across Asia-Pacific.',
      'Shipped Japanese and Korean localization, structured-output enforcement and prompt-injection guardrails.',
      'Own projects end to end, from design docs and stakeholder syncs to UAT, launch and handover.',
      '20% projects: HealthAI India (open-source clinical coding) and DeepVariant (genomics agent).',
    ],
  },
  {
    when: 'Feb – Jun 2025', org: 'ixigo', role: 'Software Developer Intern',
    points: [
      'Built the TARA AI help-chat with live CMS integration, resolving customer queries 1.5× faster.',
      'Shipped real-time content APIs that made the travel app 30% more responsive.',
    ],
  },
  {
    when: 'Jul 2024 – Feb 2025', org: 'PostCare.AI', role: 'Full-Stack Developer Intern · US, remote',
    points: [
      'Implemented SMART on FHIR across EHR systems, with 50% faster data retrieval and 65% fewer integration bugs.',
      'Built a Llama 3 + RAG health assistant with source citations for a React Native clinical app.',
    ],
  },
];

export const AWARDS = [
  ['Google Research Conference: selected speaker', '2026'],
  ['Synergy Star Performer, gTech Ads', '2026'],
  ['ICPC Algo Queen, 77th nationally', '2023'],
  ['Google Code Jam, top 5K of 98K', '2023'],
];

export const RIBBON = ['Ads', 'Health AI', 'Genomics', 'Software', 'Open source', 'Agents', 'Research'];

export const SKILLS = ['Gemini', 'Gemma · MedGemma', 'ADK agents', 'RAG', 'LLM evals', 'Java', 'TypeScript', 'Angular', 'Python', 'SQL · BigQuery', 'FastAPI', 'GCP · Vertex AI', 'SMART on FHIR', 'SNOMED-CT', 'PyTorch', 'Docker'];

export const LINKS = {
  email: 'shristisharan05@gmail.com',
  github: 'https://github.com/ShristiSharan',
  linkedin: 'https://www.linkedin.com/in/shristi-sharan-605543227/',
  medium: 'https://medium.com/@shristisharan05',
  paper: 'https://doi.org/10.59667/sjoranm.v12i1.18',
};
