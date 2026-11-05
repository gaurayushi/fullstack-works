"use client";

import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import { SiGeeksforgeeks } from "react-icons/si";
import { motion } from "framer-motion";
import { GFG_URL, RESUME_URL } from "../../../data/links";

const footerLinks = [
  {
    label: "GitHub",
    href: "https://github.com/gaurayushi",
    icon: <FaGithub />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ayushi-gaur-72a060299",
    icon: <FaLinkedin />,
  },
  {
    label: "GeeksforGeeks",
    href: GFG_URL,
    icon: <SiGeeksforgeeks />,
  },
  {
    label: "Email",
    href: "mailto:gaurayushi74@gmail.com",
    icon: <FaEnvelope />,
  },
  {
    label: "Resume",
    href: RESUME_URL,
    icon: <FaFileAlt />,
  },
];

export default function Footer() {
  return (
    <footer className="footer-section" id="contact">
      <div className="footer-container">
        <motion.div
          className="footer-cta"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="footer-kicker">Let’s Connect</p>

          <h2>
            Open to <span className="text-gradient-purple">software engineering</span>{" "}
            opportunities.
          </h2>

          <p>
            I’m interested in frontend, React Native, full-stack, and
            product-focused engineering roles where I can build useful,
            production-ready applications.
          </p>

          <a className="footer-primary-btn" href="mailto:gaurayushi74@gmail.com">
            Get in touch
          </a>
        </motion.div>

        <div className="footer-bottom">
          <p>© 2026 Ayushi Gaur. Built with Next.js.</p>

          <div className="footer-socials">
            {footerLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
