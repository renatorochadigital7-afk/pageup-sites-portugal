import { ArrowUpRight, LockKeyhole } from "lucide-react";
import type { Project } from "../../content/pageupPortugal";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function domainFor(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isPhoto = project.kind === "photo";

  return (
    <a
      className={`project-card${project.localLabel ? " project-card--local" : ""}`}
      href={project.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} — abrir projecto em nova janela`}
    >
      <div className={`project-card__visual${isPhoto ? " project-card__visual--photo" : ""}`}>
        {!isPhoto && (
          <div className="project-card__chrome" aria-hidden="true">
            <span className="project-card__dots"><i /><i /><i /></span>
            <span className="project-card__domain"><LockKeyhole size={10} />{domainFor(project.url)}</span>
            <ArrowUpRight className="project-card__chrome-arrow" size={13} />
          </div>
        )}
        <img
          src={`/portfolio/${project.image}`}
          alt={
            isPhoto
              ? `Fotografia de projecto: ${project.name}`
              : `Captura do website ${project.name}`
          }
          loading="lazy"
          decoding="async"
        />
        {isPhoto && <span className="project-card__photo-label">Fotografia do projeto</span>}
        {project.localLabel && <span className="project-card__local-label">{project.localLabel}</span>}
        <span className="project-card__number">{String(index + 1).padStart(2, "0")} <i>/ 12</i></span>
        <span className="project-card__open" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
      <div className="project-card__details">
        <div>
          <h3>{project.name}</h3>
          <p>{project.category}</p>
        </div>
        <span className="project-card__action" aria-hidden="true">
          Ver projeto <ArrowUpRight size={15} />
        </span>
      </div>
    </a>
  );
}
