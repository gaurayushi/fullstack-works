"use client";

import { motion } from "framer-motion";
import { experiences } from "../../data/experience";
import ExperienceCard from "../cards/ExperienceCard";

export default function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="experience-kicker">Career Journey</p>
          <h2>
            Professional <span className="text-gradient-purple">Experience</span>
          </h2>
          <p>
            A timeline of my hands-on work across frontend, backend, React Native,
            Atlassian tooling, production debugging, and real-world feature delivery.
          </p>
        </motion.div>

        <div className="experience-timeline">
          <div className="timeline-line" />
          <motion.div
            className="timeline-line-fill"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {experiences.map((item, index) => (
            <motion.article
              className="experience-card"
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -36 : 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
            >
              <div className="timeline-dot" />
              <ExperienceCard item={item} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
