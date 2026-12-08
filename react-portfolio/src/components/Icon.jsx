import { BR, GL } from '../icons.js';

const STICKER = {
  Python: '/assets/skills/python.png',
  Git: '/assets/skills/git.png',
  Linux: '/assets/skills/linux.png',
  SQL: '/assets/skills/sql.png',
  PyTorch: '/assets/skills/pytorch.png',
  'Hugging Face': '/assets/skills/huggingface.png',
  Transformers: '/assets/skills/transformers.png',
  LLMs: '/assets/skills/llms.png',
  RAG: '/assets/skills/rag.png',
  'Agentic AI': '/assets/skills/agentic-ai.png',
  LangChain: '/assets/skills/langchain.png',
  LangGraph: '/assets/skills/langgraph.png',
  'Multi-Agent Systems': '/assets/skills/multi-agent.png',
  ChromaDB: '/assets/skills/chromadb.png',
  PostgreSQL: '/assets/skills/postgresql.png',
  'Semantic Search': '/assets/skills/semantic-search.png',
  'Vector Retrieval': '/assets/skills/vector-retrieval.png',
  'Hybrid Search': '/assets/skills/hybrid-search.png',
  FastAPI: '/assets/skills/fastapi.png',
  'REST APIs': '/assets/skills/rest-apis.png',
  Docker: '/assets/skills/docker.png',
  'Backend System Design': '/assets/skills/backend-design.png',
  Playwright: '/assets/skills/playwright.png',
  'VS Code': '/assets/skills/vscode.png',
  React: '/assets/skills/react.png',
  TypeScript: '/assets/skills/typescript.png',
  JavaScript: '/assets/skills/javascript.png',
};

export default function Icon({ name }) {
  if (STICKER[name]) {
    return <img className="sk-sticker" src={STICKER[name]} alt="" aria-hidden="true" draggable={false} />;
  }
  if (BR[name]) {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill={BR[name].h} d={BR[name].p} /></svg>;
  }
  if (GL[name]) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#1d1114" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true" dangerouslySetInnerHTML={{ __html: GL[name] }} />
    );
  }
  return null;
}
