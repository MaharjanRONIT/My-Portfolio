import skills from "../data/skills";
import AnimateOnScroll from "./AnimateOnScroll";
import { motion } from "framer-motion";

function SkillCard({ category, emoji, items }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      className="group relative bg-card border border-base rounded-2xl p-6 hover:border-indigo-200 hover:shadow-lg transition-all duration-300"
    >
      {/* Card header */}
      <div className="flex items-center gap-3 mb-5">
        <span className="text-3xl">{emoji}</span>
        <h3 className="text-base font-bold text-primary">{category}</h3>
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className="text-xs font-medium bg-surface text-secondary px-3 py-1 rounded-full border border-base
      dark:bg-surface dark:text-secondary dark:hover:bg-indigo-600 dark:hover:text-white;"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold text-indigo-500 uppercase tracking-widest mb-2">
            What I Know
          </p>
          <h2 className="text-4xl font-bold text-primary">Skills</h2>
          <p className="text-muted mt-3 text-sm max-w-md mx-auto">
            Technologies and tools I've worked with across Web Development,
            Backend, and Quality Assurance.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group, index) => (
            <AnimateOnScroll key={group.category} delay={index * 100}>
              <SkillCard
                category={group.category}
                emoji={group.emoji}
                items={group.items}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
