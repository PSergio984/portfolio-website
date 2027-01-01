import { render, screen, fireEvent } from '@testing-library/react';
import { Experience } from './Experience';

describe('Experience', () => {
  beforeEach(() => {
    render(<Experience />);
  });

  it('renders the OJT experience section', () => {
    expect(document.querySelector('#experience')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'OJT Experience' })).toBeInTheDocument();
  });

  it('renders all three internships in chronological order with companies and timestamps', () => {
    const headings = document.querySelectorAll('#experience article h3');
    expect(headings).toHaveLength(3);
    expect(headings[0]).toHaveTextContent('Software Engineering Intern');
    expect(headings[1]).toHaveTextContent('Full Stack Engineer (Lead Intern)');
    expect(headings[2]).toHaveTextContent('Full-Stack AI Engineer Intern');

    expect(screen.getByText('Mashup Garage')).toBeInTheDocument();
    expect(screen.getByText('[OCT 20 – DEC 18, 2026]')).toBeInTheDocument();

    expect(screen.getByText('Nexvision Innovations Inc.')).toBeInTheDocument();
    expect(screen.getByText('FlyRank AI')).toBeInTheDocument();
    expect(screen.getAllByText('[JUL – SEPT 2026]').length).toBeGreaterThanOrEqual(2);
  });

  it('renders OJT department, skills developed, sample works, and reflections', () => {
    expect(screen.getByText('Software Development Dept.')).toBeInTheDocument();
    expect(screen.getAllByText('Skills & Competencies Developed')).toHaveLength(3);
    expect(screen.getByText('Technical Leadership')).toBeInTheDocument();
    expect(screen.getByText('Backend AI Engineering Program Dept.')).toBeInTheDocument();
    expect(screen.getByText('Software Engineering Dept.')).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Sample Works on OJT' })).toBeInTheDocument();
    expect(screen.getByText('Statutory Payroll & Timekeeping Engines')).toBeInTheDocument();
    expect(
      screen.getByAltText('Client-branded multi-tenant HRIS login page with tenant name redacted'),
    ).toHaveAttribute('src', '/assets/ojt/hris-login-redacted.webp');

    expect(screen.getByRole('heading', { name: 'Reflections' })).toBeInTheDocument();
    expect(screen.getByText(/Twelve weeks at Nexvision closed the gap/i)).toBeInTheDocument();
    expect(screen.getByText(/carried that discipline into my Mashup Garage/i)).toBeInTheDocument();
  });

  it('summarizes the work and NDA context accurately without private repo leaks', () => {
    expect(
      screen.getByText(/mission-critical enterprise HRIS features under NDA/i),
    ).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(
      /bernwy-frontend-new|bernwy-backend-v2|\bokra\b/i,
    );
  });

  it('renders verified Mashup Garage, Nexvision, and FlyRank accomplishments without metric duplication', () => {
    expect(screen.getByText(/out-of-order Stripe webhook provenance/i)).toBeInTheDocument();
    expect(screen.getByText(/pg_advisory_xact_lock/i)).toBeInTheDocument();
    expect(screen.getByText(/43\+ merged PRs/i)).toBeInTheDocument();

    expect(
      screen.getByText(/Architected DOLE-compliant payroll & timekeeping engines/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/statutory deductions \(SSS, PhilHealth, Pag-IBIG\)/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/night differential calculations/i)).toBeInTheDocument();

    expect(screen.getByText(/FastAPI AI microservices combining hybrid BM25/i)).toBeInTheDocument();
    expect(screen.getByText(/~65%/i)).toBeInTheDocument();
    expect(screen.queryByText(/81\.8% to 86\.4% Top-1/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/78 pytest integration tests/i)).not.toBeInTheDocument();
  });

  it('renders verified program proofs with proof buttons and modal preview', () => {
    expect(screen.getByText('Verified Program Proofs')).toBeInTheDocument();
    expect(screen.getByText('Backend AI Engineering Internship Program')).toBeInTheDocument();
    expect(screen.getByText('ID: FR-D11-28D6B-6AC8A')).toBeInTheDocument();
    expect(screen.getByText('AI Fluency Internship Program')).toBeInTheDocument();
    expect(screen.getByText('ID: FR-D11-8C634-C586C')).toBeInTheDocument();

    const proofBtns = screen.getAllByRole('button', { name: /proof/i });
    expect(proofBtns.length).toBeGreaterThanOrEqual(2);

    fireEvent.click(proofBtns[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByText(/Backend AI Engineering Internship Program \(FR-D11-28D6B-6AC8A\)/i),
    ).toBeInTheDocument();

    const closeBtn = screen.getByLabelText('Close proof preview');
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(proofBtns[1]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByText(/AI Fluency Internship Program \(FR-D11-8C634-C586C\)/i),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
