"use client";

import { useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaHome,
  FaLayerGroup,
  FaUser,
} from "react-icons/fa";

const navItems = [
  { label: "About", href: "#about", icon: <FaHome /> },
  { label: "Skills", href: "#skills", icon: <FaCode /> },
  { label: "Projects", href: "#projects", icon: <FaLayerGroup /> },
  { label: "Experience", href: "#experience", icon: <FaBriefcase /> },
  { label: "Highlights", href: "#highlights", icon: <FaUser /> },
  { label: "Contact", href: "#contact", icon: <FaEnvelope /> },
];

export default function FloatingNav() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <header className="site-header">
      <nav className="site-nav">
        <a href="#about" className="nav-brand" aria-label="Ayushi Gaur home">
          <span className="nav-brand-avatar">
            {photoFailed ? (
              <span>AG</span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/images/Ayushi.jpeg"
                alt="Ayushi Gaur"
                onError={() => setPhotoFailed(true)}
              />
            )}
          </span>
          <span className="nav-brand-copy">
            <p className="nav-brand-title">Ayushi Gaur</p>
            <p className="nav-brand-role">Associate Software Engineer</p>
          </span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a href={item.href} key={item.label}>
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>

        <span className="nav-hire-btn">Let&apos;s Connect</span>
      </nav>
    </header>
  );
}