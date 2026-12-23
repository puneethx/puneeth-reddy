import { FiArrowUpRight, FiAward } from 'react-icons/fi'
import ClaudeCert from '../assets/claude_certified.jpg'
import ClaudePro from '../assets/cert_claude_pro.jpg'
import SapGenAI from '../assets/cert_sap_genai.jpg'
import SapBuild from '../assets/cert_sap_build.jpg'
import SapBtp from '../assets/cert_sap_btp.jpg'
import SpecularCard from './SpecularCard.jsx'
import './certifications.scss'

// Flagship credentials — rendered as large horizontal cards.
const featured = [
  {
    title: 'Claude Certified Architect — Professional',
    issuer: 'Anthropic',
    year: '2026',
    body: 'Enterprise-scale AI architecture, building on the Foundations credential — solution design, context engineering, integration architecture, evaluation & optimization, governance, security & risk, and stakeholder & lifecycle management. Not just how to build with Claude, but how to design, evaluate, and govern production AI at scale.',
    tags: ['AI Architecture', 'Context Engineering', 'Evaluation', 'Governance', 'Security & Risk', 'Lifecycle'],
    img: ClaudePro,
    href: 'https://www.credly.com/badges/dd043e82-5e73-4780-aa92-40428ac3deb5',
    hint: 'View the credential on Credly →',
  },
  {
    title: 'Claude Certified Architect — Foundations',
    issuer: 'Anthropic',
    year: '2025',
    body: 'Certified on designing and building production-grade applications with Claude — agentic AI workflows, RAG (Retrieval-Augmented Generation), Claude Code, the Claude Agent SDK, the Claude API, and MCP (Model Context Protocol).',
    tags: ['Agentic AI', 'RAG', 'Claude Code', 'Agent SDK', 'Claude API', 'MCP'],
    img: ClaudeCert,
    href: 'https://www.linkedin.com/posts/puneethx05_claude-anthropic-ai-activity-7485696948705095682-QgR7',
    hint: 'Read the announcement on LinkedIn →',
  },
]

// SAP BTP credential set — rendered as a compact grid.
const sapCerts = [
  {
    title: 'SAP Certified — SAP Generative AI Developer',
    issuer: 'SAP',
    year: '2026',
    body: 'SAP Business AI, SAP AI Core, SAP AI Launchpad, Generative AI Hub, and Large Language Models (LLMs).',
    tags: ['SAP AI Core', 'Generative AI Hub', 'LLMs', 'SAP BTP'],
    img: SapGenAI,
    href: 'https://www.credly.com/badges/bd2b5e83-5c87-42a4-8e8f-c1efad041af5',
  },
  {
    title: 'SAP Certified — SAP Build Developer',
    issuer: 'SAP',
    year: '2026',
    body: 'Building business apps with SAP Build Apps, SAP Build Process Automation, and SAP Build Work Zone — app integration, workflow automation, and API connectivity.',
    tags: ['SAP Build Apps', 'Process Automation', 'Work Zone', 'APIs'],
    img: SapBuild,
    href: 'https://www.credly.com/badges/02013f4c-9544-4644-9b16-0250f309e412',
  },
  {
    title: 'SAP Certified — SAP BTP Administrator',
    issuer: 'SAP',
    year: '2026',
    body: 'SAP BTP environment management, administration, application deployment, and cloud infrastructure across enterprise cloud solutions.',
    tags: ['SAP BTP', 'Administration', 'Deployment', 'Cloud'],
    img: SapBtp,
    href: 'https://www.credly.com/badges/5e3d2b06-5677-4501-a926-b7a30055c095',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="cert-sec">
      <div className="container">
        <div className="section-heading reveal">
          <span className="num">03 —</span>
          <h2>Certifications</h2>
          <div className="rule" />
        </div>

        <div className="cert-grid">
          {featured.map((c, i) => (
            <SpecularCard
              key={c.title}
              as="a"
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="cert-card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              radius={22}
              data-glow
            >
              <div className="cert-media">
                <img src={c.img} alt={c.title} />
                <div className="halo" />
                <div className="badge">
                  <FiAward /> Certified
                </div>
              </div>
              <div className="cert-body">
                <div className="issuer">
                  <span className="anth">
                    <span className="anth-dot" /> {c.issuer}
                  </span>
                  <span className="year">{c.year}</span>
                </div>
                <h3>
                  {c.title}
                  <FiArrowUpRight className="up" />
                </h3>
                <p>{c.body}</p>
                <div className="tags">
                  {c.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="linkedin-hint">{c.hint}</div>
              </div>
            </SpecularCard>
          ))}
        </div>

        <h3 className="cert-sub reveal">SAP BTP credentials</h3>

        <div className="sap-cert-grid">
          {sapCerts.map((c, i) => (
            <SpecularCard
              key={c.title}
              as="a"
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="cert-mini reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              radius={18}
              data-glow
            >
              <div className="mini-media">
                <img src={c.img} alt={c.title} />
                <div className="badge">
                  <FiAward /> Certified
                </div>
              </div>
              <div className="mini-body">
                <div className="issuer">
                  <span className="anth">
                    <span className="anth-dot" /> {c.issuer}
                  </span>
                  <span className="year">{c.year}</span>
                </div>
                <h4>
                  {c.title}
                  <FiArrowUpRight className="up" />
                </h4>
                <p>{c.body}</p>
                <div className="tags">
                  {c.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </SpecularCard>
          ))}
        </div>
      </div>
    </section>
  )
}
