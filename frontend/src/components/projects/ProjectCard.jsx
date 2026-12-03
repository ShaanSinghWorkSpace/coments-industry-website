
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

function ProjectCard({ project, index = 0 }) {
  if (!project.coverImage) return null;

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`project-card project-card-${index % 2}`}
    >
      <div className="project-card-image">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
        />

        <span className="project-card-arrow">
          <FiArrowUpRight />
        </span>
      </div>

      <div className="project-card-info">
        <div>
          <span className="project-category">
            {project.category}
          </span>

          <h3>{project.title}</h3>

          <p>{project.client}</p>
        </div>

        <span className="project-view-link">
          View project <FiArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export default ProjectCard;
