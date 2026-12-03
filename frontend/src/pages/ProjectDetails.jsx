
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

import {
  projects,
  getProjectBySlug,
} from "../data/projectsData";

import ProjectLightbox from "../components/projects/ProjectLightbox";
import "../styles/projects.css";

function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  const [activeImage, setActiveImage] = useState(null);

  if (!project) {
    return (
      <main className="container section project-not-found">
        <h1>Project not found</h1>
        <Link to="/projects">
          <FiArrowLeft /> Back to projects
        </Link>
      </main>
    );
  }

  const otherProjects = projects.filter(
    (item) =>
      item.slug !== project.slug && item.coverImage
  );

  return (
    <main className="project-detail-page">
      <section className="project-detail-hero">
        <div className="container">
          <Link to="/projects" className="project-back-link">
            <FiArrowLeft /> All projects
          </Link>

          <span className="section-eyebrow">
            {project.category} / PROJECT
          </span>

          <h1>{project.title}</h1>

          <p>{project.description}</p>

          {project.coverImage && (
            <button
              className="project-detail-cover"
              onClick={() => setActiveImage(0)}
              aria-label="Open project cover image"
            >
              <img
                src={project.coverImage}
                alt={project.title}
              />
            </button>
          )}
        </div>
      </section>

      <section className="project-information section">
        <div className="container project-information-grid">
          <div>
            <span className="section-eyebrow">
              PROJECT OVERVIEW
            </span>
            <h2>Installation details</h2>
          </div>

          <div className="project-information-content">
            <div className="project-meta">
              <span>CLIENT</span>
              <strong>{project.client}</strong>
            </div>

            <div className="project-meta">
              <span>CATEGORY</span>
              <strong>{project.category}</strong>
            </div>

            <div className="project-meta">
              <span>LOCATION</span>
              <strong>{project.location}</strong>
            </div>

            <div className="project-meta">
              <span>EQUIPMENT</span>
              <div className="project-equipment-list">
                {project.equipment.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-detail-gallery section">
        <div className="container">
          <div className="projects-section-heading">
            <div>
              <span className="section-eyebrow">
                THE INSTALLATION
              </span>
              <h2>Project photographs</h2>
            </div>

            <p>
              Explore the installation from different angles.
              Select any photograph to view it in detail.
            </p>
          </div>

          <div className="project-detail-images">
            {project.images.map((image, index) => (
              <button
                key={image.src || index}
                className="project-detail-image"
                onClick={() => setActiveImage(index)}
                disabled={!image.src}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="project-next-section">
        <div className="container">
          <span className="section-eyebrow">
            EXPLORE MORE
          </span>

          <div className="project-next-grid">
            {otherProjects.slice(0, 2).map((item) => (
              <Link
                to={`/projects/${item.slug}`}
                key={item.id}
                className="project-next-card"
              >
                <img src={item.coverImage} alt={item.title} />
                <div>
                  <span>{item.client}</span>
                  <h3>{item.title}</h3>
                  <FiArrowUpRight />
                </div>
              </Link>
            ))}
          </div>

          <Link to="/projects" className="project-all-link">
            View all projects <FiArrowUpRight />
          </Link>
        </div>
      </section>

      {activeImage !== null && (
        <ProjectLightbox
          images={project.images}
          activeIndex={activeImage}
          onClose={() => setActiveImage(null)}
          onChange={setActiveImage}
        />
      )}
    </main>
  );
}

export default ProjectDetails;
