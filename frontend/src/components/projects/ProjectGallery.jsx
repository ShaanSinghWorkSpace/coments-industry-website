
import ProjectCard from "./ProjectCard";

function ProjectGallery({ projects }) {
  return (
    <div className="projects-grid">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}

export default ProjectGallery;
