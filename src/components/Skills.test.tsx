import { render, screen } from '@testing-library/react';
import { Skills } from './Skills';

describe('Skills', () => {
  beforeEach(() => {
    render(<Skills />);
  });

  it('renders the skills section', () => {
    expect(document.querySelector('#skills')).toBeInTheDocument();
  });

  it('renders all skill category groups', () => {
    expect(screen.getByText('Programming Languages')).toBeInTheDocument();
    expect(screen.getByText('AI & RAG Engineering')).toBeInTheDocument();
    expect(screen.getByText('Frontend & UI Engineering')).toBeInTheDocument();
    expect(screen.getByText('Backend & Data Architecture')).toBeInTheDocument();
    expect(screen.getByText('Cloud & DevOps')).toBeInTheDocument();
    expect(screen.getByText('Cybersecurity & Engineering Tools')).toBeInTheDocument();
  });

  it('renders specific full-stack, data, and payment skills', () => {
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Java')).toBeInTheDocument();
    expect(screen.getByText('MaryUI')).toBeInTheDocument();
    expect(screen.getByText('Filament 4')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
    expect(screen.getByText('DynamoDB')).toBeInTheDocument();
    expect(screen.getByText('Stripe')).toBeInTheDocument();
    expect(screen.getByText('Playwright')).toBeInTheDocument();
    expect(screen.getByText('NestJS')).toBeInTheDocument();
    expect(screen.getByText('Prisma ORM')).toBeInTheDocument();
    expect(screen.getByText('Drizzle ORM')).toBeInTheDocument();
    expect(screen.getByText('Burp Suite')).toBeInTheDocument();
  });

  it('renders modern Cloud, DevOps observability, and MCP skills', () => {
    expect(screen.getByText('Kubernetes')).toBeInTheDocument();
    expect(screen.getByText('OpenTelemetry')).toBeInTheDocument();
    expect(screen.getByText('Jaeger Tracing')).toBeInTheDocument();
    expect(screen.getByText('Prometheus')).toBeInTheDocument();
    expect(screen.getByText('Grafana')).toBeInTheDocument();
    expect(screen.getByText('Render')).toBeInTheDocument();
    expect(screen.getByText('Railway')).toBeInTheDocument();
    expect(screen.getByText('Model Context Protocol (MCP)')).toBeInTheDocument();
  });

  it('renders audited AI retrieval and workflow skills without deprecated or generic buzzwords', () => {
    expect(screen.getByText('RAG Architecture')).toBeInTheDocument();
    expect(screen.getByText('Agentic Workflows')).toBeInTheDocument();
    expect(screen.getByText('Structured Outputs')).toBeInTheDocument();
    expect(screen.getByText('SQLite FTS5 (BM25)')).toBeInTheDocument();
    expect(screen.getByText('pgvector Embeddings')).toBeInTheDocument();
    expect(screen.getByText('Hybrid RRF Search')).toBeInTheDocument();
    expect(screen.getByText('FastAPI AI Sidecars')).toBeInTheDocument();

    expect(screen.queryByText('Function Calling & Tool Use')).not.toBeInTheDocument();
    expect(screen.queryByText('Pinecone & ChromaDB')).not.toBeInTheDocument();
    expect(screen.queryByText('LangChain / LangGraph')).not.toBeInTheDocument();
  });

  it('renders custom icon elements without error', () => {
    const shadcnElement = screen.getByAltText('shadcn/ui');
    expect(shadcnElement).toBeInTheDocument();
    expect(screen.getByText('shadcn/ui')).toBeInTheDocument();
  });
});
