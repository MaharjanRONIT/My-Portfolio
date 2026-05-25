import { useState } from "react";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";
import AnimateOnScroll from "./AnimateOnScroll";

const filters = ["All", "React", "QA", "JavaScript"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-24 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-2">
            My Work
          </p>
          <h2 className="text-4xl font-bold text-primary">Projects</h2>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`text-sm font-medium px-5 py-2 rounded-full border transition-all duration-200
                ${
                  activeFilter === filter
                    ? "bg-indigo-500 text-white border-indigo-500"
                    : "bg-card text-secondary border-base hover:border-indigo-300 hover:text-indigo-500"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project, index) => (
              <AnimateOnScroll key={project.id} delay={index * 100}>
                <ProjectCard project={project} />
              </AnimateOnScroll>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted py-12">
            No projects found for this filter.
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
