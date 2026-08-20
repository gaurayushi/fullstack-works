"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { FaReact, FaServer, FaCode, FaDatabase, FaTools, FaLink } from "react-icons/fa";
import { technologyGroups, TechnologyIcon } from "../../data/technologies";
import Badge from "../common/Badge";

const iconMap: Record<TechnologyIcon, ReactNode> = {
  frontend: <FaReact />,
  backend: <FaServer />,
  languages: <FaCode />,
  database: <FaDatabase />,
  tools: <FaTools />,
  atlassian: <FaLink />,
};

export default function TechnologyTools() {
  return (
    <section id="skills" className="technology-section">
      <div className="technology-container">
        <motion.div
          className="technology-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="technology-kicker">Skills & Technologies</p>
          <h2>Technologies & Tools</h2>
          <p>
            A practical stack I use to build production-ready web, mobile,
            backend, and internal tooling systems.
          </p>
        </motion.div>

        <div className="technology-grid">
          {technologyGroups.map((group, index) => (
            <motion.article
              className="technology-card"
              key={group.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
            >
              <div className="technology-card-head">
                <span className="technology-icon">{iconMap[group.icon]}</span>
                <h3>{group.title}</h3>
                <span className="technology-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="technology-tags">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
