import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ExternalLink,
  Images,
  Maximize2,
  Puzzle,
  Search,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { navigateToPath } from '../utils/navigation';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const STACK_FILTERS: Array<'All' | ProjectCaseStudy['stackGroup']> = [
  'All',
  'Laravel',
  'CodeIgniter',
  'React / Node',
  'WordPress',
  'Shopify',
  'Core PHP',
];

export function AllProjectsPage() {
  const [selectedStack, setSelectedStack] = useState<'All' | ProjectCaseStudy['stackGroup']>('All');
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    document.title = `Projects I Worked On (${PROJECTS.length}) — ${PROFILE.name}`;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesStack = selectedStack === 'All' || project.stackGroup === selectedStack;
      if (!matchesStack) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.technicalSolution.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedStack, query]);

  const stackCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      counts[p.stackGroup] = (counts[p.stackGroup] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="all-projects-page">
      <header className="site-nav scrolled">
        <div className="container">
          <div className="nav-row">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToPath('/');
              }}
              className="nav-brand"
            >
              <span className="nav-mark">{PROFILE.initials}</span>
              <span>{PROFILE.name}</span>
            </a>

            <div className="nav-actions">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath('/');
                }}
                className="btn btn-secondary btn-sm"
              >
                <ArrowLeft size={14} />
                Back to Portfolio
              </a>
              <a
                href="/pro-2/projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath('/pro-2/projects');
                }}
                className="btn btn-primary btn-sm nav-desktop-cta"
              >
                Corporate View
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: 112, paddingBottom: 88 }}>
        <div className="container">
          <div className="section-kicker">
            <span>Work Archive // {PROJECTS.length} Production Projects</span>
          </div>
          <h1 className="section-title" style={{ marginBottom: 12 }}>
            Production Projects I Worked On
          </h1>
          <p className="section-desc" style={{ marginBottom: 28 }}>
            All web applications, backend modules, Chrome extensions, Shopify storefronts, and n8n
            workflows I built and contributed to across my Web Developer experience.
          </p>

          <div className="directory-toolbar">
            <div className="directory-filters" role="tablist" aria-label="Filter projects by stack">
              {STACK_FILTERS.map((stack) => (
                <button
                  key={stack}
                  type="button"
                  role="tab"
                  aria-selected={selectedStack === stack}
                  className={`flow-pill-btn ${selectedStack === stack ? 'active' : ''}`}
                  onClick={() => setSelectedStack(stack)}
                >
                  {stack} ({stackCounts[stack] || 0})
                </button>
              ))}
            </div>

            <div className="directory-search-wrap">
              <Search size={15} className="directory-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, Laravel, n8n, Shopify..."
                className="field-input directory-search-input"
                aria-label="Search projects"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="surface-panel" style={{ textAlign: 'center', padding: '48px 24px', marginTop: 24 }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>
                No projects matched &ldquo;{query}&rdquo; in {selectedStack}.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setQuery('');
                  setSelectedStack('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="all-projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="directory-project-card">
                  <div className="mockup-browser">
                    <div className="chrome-bar">
                      <div className="chrome-dots">
                        <span style={{ background: '#ef4444' }} />
                        <span style={{ background: '#f59e0b' }} />
                        <span style={{ background: '#10b981' }} />
                      </div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="chrome-url"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          maxWidth: 210,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <span>{project.browserUrl}</span>
                        <ExternalLink size={10} />
                      </a>
                    </div>
                    <div className="mockup-screen" style={{ position: 'relative' }}>
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        style={{ objectPosition: 'top center' }}
                      />
                      {project.screenshots && project.screenshots.length > 1 && (
                        <span className="shot-count-badge font-mono">
                          <Images size={11} />
                          {project.screenshots.length} Screenshots
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="directory-card-body">
                    <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--accent-sky)', marginBottom: 4 }}>
                      {project.index} // {project.category}
                    </div>

                    <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{project.name}</h2>

                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 12 }}>
                      {project.technicalSolution}
                    </p>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 14 }}>
                      {project.keyFeatures.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 12.8, color: 'var(--text-secondary)' }}
                        >
                          <Check size={13} color="var(--accent-sky)" style={{ flexShrink: 0, marginTop: 3 }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="focus-pill"
                          style={{ fontSize: 11, padding: '3px 9px' }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto' }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Maximize2 size={13} />
                        Project Details
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <ExternalLink size={13} />
                        Live Site
                      </a>

                      {project.extensionUrl && (
                        <a
                          href={project.extensionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary btn-sm"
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
          borderTop: '1px solid var(--border-subtle)',
          padding: '28px 0',
          background: 'var(--bg-surface)',
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}
        >
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.
          </span>
          <div style={{ display: 'flex', gap: 16, fontSize: 13.5 }}>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToPath('/');
              }}
              style={{ color: 'var(--accent-sky)', fontWeight: 600 }}
            >
              Back to Main Portfolio
            </a>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDiscuss={() => {
            setSelectedProject(null);
            navigateToPath('/');
            window.setTimeout(() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 180);
          }}
        />
      </Suspense>
    </div>
  );
}

export default AllProjectsPage;
