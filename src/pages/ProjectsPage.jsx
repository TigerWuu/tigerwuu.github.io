import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import { projectCategories, projectStages } from '../data/projects.js';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeStageId, setActiveStageId] = useState(projectStages[0].id);
  const [lightbox, setLightbox] = useState({ items: [], index: null });

  const highlightId = searchParams.get('highlight');
  const sectionParam = searchParams.get('section');

  const filteredStages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectStages
      .map((stage) => ({
        ...stage,
        projects: stage.projects.filter((p) => {
          const matchCat =
            selectedCategory === 'All' || p.categories.includes(selectedCategory);
          const matchQuery =
            !q ||
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.categories.some((c) => c.toLowerCase().includes(q)) ||
            p.meta.some((m) => m.value.toLowerCase().includes(q));
          return matchCat && matchQuery;
        }),
      }))
      .filter((stage) => stage.projects.length > 0);
  }, [selectedCategory, query]);

  const totalCount = useMemo(
    () => filteredStages.reduce((acc, s) => acc + s.projects.length, 0),
    [filteredStages]
  );

  // Scrollspy with IntersectionObserver
  useEffect(() => {
    const sections = filteredStages
      .map((s) => document.getElementById(`stage-${s.id}`))
      .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveStageId(visible[0].target.id.replace('stage-', ''));
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [filteredStages]);

  // Handle deep-link scroll from Global Search
  useEffect(() => {
    if (highlightId || sectionParam) {
      setSelectedCategory('All');
      setQuery('');
      const targetId = highlightId ? `project-${highlightId}` : `stage-${sectionParam}`;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
    }
  }, [highlightId, sectionParam]);

  const scrollToStage = (stageId) => {
    setActiveStageId(stageId);
    const el = document.getElementById(`stage-${stageId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Group sidebar stages cleanly
  const sidebarGroups = useMemo(() => {
    const result = [];
    let currentGroup = '__init__';
    for (const stage of filteredStages) {
      if (stage.group !== currentGroup) {
        currentGroup = stage.group;
        result.push({ group: stage.group, stages: [stage] });
      } else {
        result[result.length - 1].stages.push(stage);
      }
    }
    return result;
  }, [filteredStages]);

  return (
    <div>
      <Masthead
        title="My Projects"
        subtitle="Various kinds of projects I've done in the university"
      />

      <div className="projects-layout">
        {/* Desktop sticky sidebar */}
        <aside className="projects-sidebar" aria-label="Project timeline navigation">
          {sidebarGroups.map((grp, i) => (
            <div key={`${grp.group || 'top'}-${i}`}>
              {grp.group && (
                <div className="projects-sidebar-group">{grp.group}</div>
              )}
              {grp.stages.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  className={`projects-sidebar-link ${activeStageId === stage.id ? 'active' : ''}`}
                  onClick={() => scrollToStage(stage.id)}
                >
                  <span>{stage.label}</span>
                  <span className="badge rounded-pill bg-secondary bg-opacity-25 text-reset">
                    {stage.projects.length}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </aside>

        <div>
          {/* Mobile sticky horizontal pill bar */}
          <nav className="projects-mobile-nav" aria-label="Project stages">
            {filteredStages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className={`pill-btn ${activeStageId === stage.id ? 'active' : ''}`}
                onClick={() => scrollToStage(stage.id)}
              >
                {stage.shortLabel} ({stage.projects.length})
              </button>
            ))}
          </nav>

          {/* Filter & Search Bar */}
          <div className="filter-bar">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <div className="position-relative flex-grow-1" style={{ maxWidth: 380 }}>
                <i
                  className="fa-solid fa-magnifying-glass text-muted position-absolute top-50 translate-middle-y"
                  style={{ left: 14, fontSize: '0.88rem' }}
                />
                <input
                  type="search"
                  className="form-control form-control-sm rounded-pill ps-5 pe-3 py-2"
                  placeholder="Filter projects (ROS, PX4, RL, SolidWorks...)"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (highlightId) setSearchParams({});
                  }}
                />
              </div>
              <div className="small text-muted fw-medium">
                Showing <strong className="text-dark">{totalCount}</strong> project
                {totalCount === 1 ? '' : 's'}
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    if (highlightId) setSearchParams({});
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredStages.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 border">
              <i className="fa-regular fa-folder-open fa-2x text-muted mb-2" />
              <p className="text-muted mb-3">No projects match your current filter.</p>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary rounded-pill px-4"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredStages.map((stage) => (
              <section
                key={stage.id}
                id={`stage-${stage.id}`}
                className="project-stage-section"
              >
                <div className="d-flex align-items-baseline justify-content-between border-bottom pb-2 mb-3">
                  <div>
                    {stage.group && (
                      <div className="small text-uppercase fw-bold text-primary" style={{ letterSpacing: '0.06em' }}>
                        {stage.group}
                      </div>
                    )}
                    <h2 className="font-display display-6 mb-0 text-dark">{stage.label}</h2>
                  </div>
                  <span className="badge rounded-pill bg-dark bg-opacity-10 text-dark px-3 py-2">
                    {stage.projects.length} project{stage.projects.length === 1 ? '' : 's'}
                  </span>
                </div>

                <div className="project-grid">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {stage.projects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        highlighted={highlightId === project.id}
                        onOpenLightbox={(items, index) => setLightbox({ items, index })}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <LightboxModal
        items={lightbox.items}
        index={lightbox.index}
        onClose={() => setLightbox({ items: [], index: null })}
        onNavigate={(nextIndex) => setLightbox((prev) => ({ ...prev, index: nextIndex }))}
      />
    </div>
  );
}
