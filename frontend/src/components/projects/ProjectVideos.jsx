
const projectVideos = [
  {
    id: "store7",
    title: "Installation Highlight 01",
    src: "/assets/videos/Store7.mp4",
  },
  {
    id: "store9",
    title: "Installation Highlight 02",
    src: "/assets/videos/Store9.mp4",
  },
  {
    id: "store14",
    title: "Installation Highlight 03",
    src: "/assets/videos/Store14.mp4",
  },
];

function ProjectVideos() {
  return (
    <section className="project-videos-section section">
      <div className="container">
        <div className="projects-section-heading">
          <div>
            <span className="section-eyebrow">
              BEYOND PHOTOGRAPHS
            </span>
            <h2>Installation in motion.</h2>
          </div>
        </div>

        <div className="project-videos-grid">
          {projectVideos.map((video) => (
            <article className="project-video-card" key={video.id}>
              <video
                controls
                preload="metadata"
                playsInline
                aria-label={video.title}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <h3>{video.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectVideos;
