"use client";

import {
  FaGithub,
  FaCertificate,
  FaLaptopCode,
  FaPenNib,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

import { highlights, type HighlightIcon } from "@/app/data/highlights";

const iconMap: Record<HighlightIcon, React.ReactNode> = {
  github: <FaGithub />,
  certificate: <FaCertificate />,
  code: <FaLaptopCode />,
  penNib: <FaPenNib />,
};

export default function AdditionalHighlights() {
  return (
    <section className="additional-section" id="highlights">
      <div className="additional-container">
        <motion.div
          className="additional-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="additional-kicker">Beyond Projects</p>

          <h2>
            Additional <span className="text-gradient-purple">Highlights</span>
          </h2>

          <p>
            A concise overview of my public work, verified credentials,
            problem-solving practice, and technical notes.
          </p>
        </motion.div>

        <div className="additional-grid">
          {highlights.map((item, index) => (
            <motion.article
              className="highlight-card"
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
            >
              <div className="highlight-card-top">
                <div className="highlight-icon">{iconMap[item.icon]}</div>

                <div>
                  <p className="highlight-label">{item.label}</p>
                  <h3>{item.title}</h3>
                </div>
              </div>

              <p className="highlight-description">{item.description}</p>

              <div className="highlight-bottom">
                <span className="highlight-meta">{item.meta}</span>

                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="highlight-link"
                  >
                    {item.linkLabel || "View"}
                    <FaExternalLinkAlt />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}