import { projects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="section-container">
      <SectionHeading
        eyebrow="Portfolio"
        title="All projects"
        description={`${projects.length} projects from my degree and personal work, covering web, cloud, APIs, and mobile.`}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
