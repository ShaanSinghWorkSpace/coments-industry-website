
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

import { projects } from "../data/projectsData";
import ProjectGallery from "../components/projects/ProjectGallery";

function Projects() {
  const visibleProjects = projects.filter(
    (project) => project.coverImage
  );

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="container projects-hero-inner">
          <span className="section-eyebrow">
            OUR WORK / PROJECTS
          </span>

          <h1>
            Built for business.
            <br />
            <span>Made to be seen.</span>
          </h1>

          <p>
            Explore completed commercial display and equipment
            installations by Coments Industry.
          </p>

          <div className="projects-hero-bottom">
            <span>
              {visibleProjects.length.toString().padStart(2, "0")}
              {" "}PROJECT COLLECTIONS
            </span>

            <a href="#project-gallery">
              Explore installations <FiArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <section
        className="projects-gallery-section section"
        id="project-gallery"
      >
        <div className="container">
          <div className="projects-section-heading">
            <div>
              <span className="section-eyebrow">
                SELECTED INSTALLATIONS
              </span>

              <h2>Projects that speak for themselves.</h2>
            </div>

            <p>
              A look at selected store installations and
              commercial display setups.
            </p>
          </div>

          <ProjectGallery projects={visibleProjects} />
        </div>
      </section>

      <section className="projects-cta">
        <div className="container projects-cta-inner">
          <div>
            <span className="section-eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's build something
              <br />
              <span>that works for you.</span>
            </h2>
          </div>

          <Link to="/contact" className="projects-cta-button">
            Discuss your requirements <FiArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Projects;
