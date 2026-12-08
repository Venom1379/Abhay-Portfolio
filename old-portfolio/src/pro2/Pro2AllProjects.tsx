import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Images,
  Puzzle,
  Search,
} from 'lucide-react';
import './pro2.css';
import { ENT_PROFILE, ENT_PROJECTS, type EnterpriseProject } from './pro2Data';
import { navigateToPath } from '../utils/navigation';

const Pro2Modal = lazy(() =>
  import('./Pro2Modal').then((m) => ({ default: m.Pro2Modal }))
);

const STACK_FILTERS: Array<'All' | EnterpriseProject['stackGroup']> = [
  'All',
  'Laravel',
  'CodeIgniter',
  'React / Node',
  'WordPress',
  'Shopify',
  'Core PHP',
];

export function Pro2AllProjects() {
  const [selectedStack, setSelectedStack] = useState<'All' | EnterpriseProject['stackGroup']>('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<EnterpriseProject | null>(null);

  useEffect(() => {
    document.title = `Projects I Worked On (${ENT_PROJECTS.length}) — ${ENT_PROFILE.name}`;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENT_PROJECTS.filter((project) => {
      const matchesStack = selectedStack === 'All' || project.stackGroup === selectedStack;
      if (!matchesStack) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        project.overview.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedStack, query]);

  const stackCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ENT_PROJECTS.length };
    for (const p of ENT_PROJECTS) {
      counts[p.stackGroup] = (counts[p.stackGroup] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="pro2-root">
      <header className="ent-nav is-scrolled">
        <div className="ent-container">
          <div className="ent-nav-row">
            <a
              href="/pro-2"
              onClick={(e) => {
                e.preventDefault();
                navigateToPath('/pro-2');
              }}
              className="ent-brand"
            >
              <span className="ent-brand-mark">{ENT_PROFILE.initials}</span>
              <span>{ENT_PROFILE.name}</span>
            </a>

            <div className="ent-nav-actions">
              <a
                href="/pro-2"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath('/pro-2');
                }}
                className="ent-btn ent-btn-outline ent-btn-sm"
              >
                <ArrowLeft size={14} />
                Back to Portfolio
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath('/projects');
                }}
                className="ent-btn ent-btn-primary ent-btn-sm ent-desktop-cta"
              >
                Dark View
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="ent-section ent-section-alt" style={{ paddingTop: 112, borderTop: 'none' }}>
        <div className="ent-container">
          <div className="ent-kicker">Work Archive // {ENT_PROJECTS.length} Production Projects</div>
          <h1 className="ent-heading" style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>
            Production Projects I Worked On
          </h1>
          <p className="ent-lead" style={{ marginBottom: 28 }}>
            Full portfolio of production web platforms, migrations, Shopify storefronts, WordPress
            builds, AI integrations, and n8n workflows I built and maintained.
          </p>

          <div className="ent-directory-toolbar">
            <div className="ent-directory-filters" role="tablist" aria-label="Filter projects by stack">
              {STACK_FILTERS.map((stack) => (
                <button
                  key={stack}
                  type="button"
                  role="tab"
                  aria-selected={selectedStack === stack}
                  className={`ent-filter-pill ${selectedStack === stack ? 'active' : ''}`}
                  onClick={() => setSelectedStack(stack)}
                >
                  {stack} ({stackCounts[stack] || 0})
                </button>
              ))}
            </div>

            <div className="ent-search-wrap">
              <Search size={15} className="ent-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, Laravel, n8n, Shopify..."
                className="ent-search-input"
                aria-label="Search projects"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div
              style={{
                background: '#ffffff',
                border: '1px solid var(--ent-border)',
                borderRadius: 6,
                padding: '44px 24px',
                textAlign: 'center',
                marginTop: 24,
              }}
            >
              <p style={{ color: 'var(--ent-body)', marginBottom: 14 }}>
                No projects matched &ldquo;{query}&rdquo; in {selectedStack}.
              </p>
              <button
                type="button"
                className="ent-btn ent-btn-outline ent-btn-sm"
                onClick={() => {
                  setQuery('');
                  setSelectedStack('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="ent-directory-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="ent-directory-card">
                  <div className="ent-mockup">
                    <div className="ent-mockup-bar">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: '#cbd5e1',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          maxWidth: 220,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <span>{project.urlLabel}</span>
                        <ExternalLink size={11} />
                      </a>
                      <span style={{ color: '#93c5fd', fontWeight: 600 }}>{project.index}</span>
                    </div>
                    <div className="ent-mockup-screen" style={{ position: 'relative' }}>
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                      />
                      {project.screenshots && project.screenshots.length > 1 && (
                        <span className="ent-shot-badge">
                          <Images size={11} />
                          {project.screenshots.length} Screenshots
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="ent-directory-body">
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ent-blue)', marginBottom: 4 }}>
                      {project.index} &mdash; {project.sector}
                    </div>

                    <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ent-navy)', marginBottom: 8 }}>
                      {project.name}
                    </h2>

                    <p style={{ fontSize: 13.8, color: 'var(--ent-body)', lineHeight: 1.55, marginBottom: 12 }}>
                      {project.overview}
                    </p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
                      {project.keyFunctionality.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 13, color: 'var(--ent-body)' }}
                        >
                          <Check size={14} color="#0052cc" style={{ flexShrink: 0, marginTop: 3 }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="ent-tech-tags" style={{ marginTop: 0, marginBottom: 16 }}>
                      {project.technologies.map((tech) => (
                        <span key={tech} className="ent-tech-tag" style={{ fontSize: 12, padding: '4px 10px' }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto' }}>
                      <button
                        type="button"
                        className="ent-btn ent-btn-primary ent-btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        Project Details
                        <ArrowUpRight size={13} />
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ent-btn ent-btn-outline ent-btn-sm"
                      >
                        <ExternalLink size={13} />
                        Live Site
                      </a>

                      {project.extensionUrl && (
                        <a
                          href={project.extensionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="ent-btn ent-btn-outline ent-btn-sm"
                        >
                          <Puzzle size={13} />
                          Extension
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer
        style={{
          background: 'var(--ent-navy)',
          color: '#cbd5e1',
          padding: '28px 0',
        }}
      >
        <div
          className="ent-container"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, fontSize: 13.5 }}
        >
          <span>
            &copy; {new Date().getFullYear()} {ENT_PROFILE.name} &mdash; {ENT_PROFILE.position}
          </span>
          <div style={{ display: 'flex', gap: 18 }}>
            <a
              href="/pro-2"
              onClick={(e) => {
                e.preventDefault();
                navigateToPath('/pro-2');
              }}
              style={{ color: '#93c5fd', fontWeight: 600 }}
            >
              Back to Pro-2 Portfolio
            </a>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <Pro2Modal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContact={() => {
            setSelectedProject(null);
            navigateToPath('/pro-2');
            window.setTimeout(() => {
              document.getElementById('p2-contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 180);
          }}
        />
      </Suspense>
    </div>
  );
}

export default Pro2AllProjects;
