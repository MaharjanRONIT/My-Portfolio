import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  const { title, description, tags, github, live, featured } = project;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative bg-card border border-base rounded-2xl p-6 hover:border-indigo-200 hover:shadow-lg transition-all duration-300"
    >
      {/* Featured badge */}
      {featured && (
        <span className="absolute top-4 right-4 text-xs font-semibold bg-indigo-50 text-indigo-500 px-3 py-1 rounded-full">
          Featured
        </span>
      )}

      {/* Title */}
      <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-indigo-500 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-secondary leading-relaxed mb-4">
        {description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium bg-surface text-secondary px-3 py-1 rounded-full border border-base"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary transition-colors group"
          >
            <FaGithub
              size={16}
              className="group-hover:scale-110 transition-transform"
            />
            GitHub
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-indigo-400 hover:text-indigo-500 transition-colors"
          >
            Live Demo ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default ProjectCard;
