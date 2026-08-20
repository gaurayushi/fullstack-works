"use client";

import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import ProjectCard from "../cards/ProjectCard";

export default function RecentProjects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="projects-kicker">Selected Projects</p>
          <h1>
            Featured <span className="text-gradient-purple">Work</span>
          </h1>
          <p>
            Real projects built around practical problems, product thinking, and clean development.
          </p>
        </motion.div>

        <div className="projects-card-row">
          {projects.map((project, index) => (
            <motion.article
              className={`minimal-project-card ${project.featured ? "is-featured" : ""}`}
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
