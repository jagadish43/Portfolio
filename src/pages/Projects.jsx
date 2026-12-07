import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { useState } from "react";
import EditorialSection from "../components/EditorialSection";
import data from "../data/data.json";
import { toPublicPath } from "../utils/publicPath";

const projects = [...data.projects.main, ...data.projects.minor];
const initialProjectCount = 3;

function ProjectImages({ images, title }) {
  const [active, setActive] = useState(0);
  const count = images.length;

  function move(direction) {
    setActive((index) => (index + direction + count) % count);
  }

  return (
    <div className="project-gallery" role="group" aria-label={`Illustrations for ${title}`}>
      <div className="project-gallery-window">
        <div className="project-gallery-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {images.map((image, index) => (
            <img key={image.src} src={toPublicPath(image.src)} alt={image.alt}
              aria-hidden={index !== active} loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
      {count > 1 && (
        <div className="project-gallery-controls">
          <button type="button" onClick={() => move(-1)} aria-label={`Previous image for ${title}`}>
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <span aria-live="polite">{active + 1} / {count}</span>
          <button type="button" onClick={() => move(1)} aria-label={`Next image for ${title}`}>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function Project({ project }) {
  const { title, desc, tech, github, live, images } = project;

  return (
    <article className={images?.length ? "project project--with-gallery" : "project"}>
      <div className="project-copy">
        <h3>{title}</h3>
        <p>{desc}</p>
        <p className="project-tech">{tech.join(" · ")}</p>
        {(live?.trim() || github?.trim()) && (
          <div className="project-links">
            {live?.trim() && (
              <a className="portfolio-link project-demo" href={live} target="_blank" rel="noreferrer" aria-label={`Live demo for ${title}`}>
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {github?.trim() && (
              <a className="portfolio-link" href={github} target="_blank" rel="noreferrer" aria-label={`Source code for ${title}`}>
                <Github size={15} aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        )}
      </div>
      {images?.length > 0 && <ProjectImages images={images} title={title} />}
    </article>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false);

  return (
    <EditorialSection id="projects" title="Projects">
      <div className="project-list">
        {projects.slice(0, initialProjectCount).map((project) => <Project key={project.title} project={project} />)}
      </div>
      {projects.length > initialProjectCount && (
        <>
          <div id="additional-projects" hidden={!expanded}>
            {expanded && projects.slice(initialProjectCount).map((project) => <Project key={project.title} project={project} />)}
          </div>
          <button type="button" className="portfolio-pill project-toggle" aria-expanded={expanded}
            aria-controls="additional-projects" onClick={() => setExpanded(!expanded)}>
            {expanded ? "View fewer projects" : "View more projects"}
          </button>
        </>
      )}
    </EditorialSection>
  );
}
