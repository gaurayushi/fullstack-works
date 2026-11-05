"use client";

import { useState } from "react";
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGeeksforgeeks } from "react-icons/si";
import { EMAIL_ADDRESS, GFG_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/data/links";

const socialLinks = [
  {
    label: "GitHub",
    href: GITHUB_URL,
    icon: <FaGithub />,
    className: "left-1/2 top-0 -translate-x-1/2 -translate-y-16",
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: <FaLinkedinIn />,
    className: "right-0 top-1/2 translate-x-16 -translate-y-1/2",
  },
  {
    label: "Email",
    href: `mailto:${EMAIL_ADDRESS}`,
    icon: <FaEnvelope />,
    className: "left-1/2 bottom-0 -translate-x-1/2 translate-y-16",
  },
  {
    label: "Resume",
    href: RESUME_URL,
    icon: <FaFileAlt />,
    className: "left-0 top-1/2 -translate-x-16 -translate-y-1/2",
  },
  {
    label: "GeeksforGeeks",
    href: GFG_URL,
    icon: <SiGeeksforgeeks />,
    className: "left-8 top-0 -translate-x-10 -translate-y-10",
  },
];

const SocialOrbit = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="group relative mt-10 flex h-40 w-72 items-center justify-center sm:h-44 sm:w-80"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <div className="pointer-events-none absolute inset-7 rounded-full border border-purple/10 bg-purple/[0.03] opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-focus-within:scale-105 group-focus-within:opacity-100" />
      <div className="pointer-events-none absolute inset-12 rounded-full border border-white/[0.08] opacity-0 transition-all duration-700 group-hover:rotate-45 group-hover:opacity-100 group-focus-within:rotate-45 group-focus-within:opacity-100" />

      {socialLinks.map((item, index) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={`absolute z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#120D1B]/90 text-lg text-white-100 opacity-0 shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-500 hover:border-purple/70 hover:bg-[#241633] hover:text-white hover:shadow-[0_0_24px_rgba(192,132,252,0.30)] group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 ${
            isOpen ? "opacity-100" : ""
          } ${item.className}`}
          style={{ transitionDelay: `${index * 55}ms` }}
        >
          {item.icon}
        </a>
      ))}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative z-30 inline-flex h-14 min-w-56 items-center justify-center rounded-full border border-purple/40 bg-[#08070D] px-7 text-sm font-semibold text-white shadow-[0_0_40px_rgba(168,85,247,0.18)] transition-all duration-300 hover:border-purple hover:bg-[#181020] hover:shadow-[0_0_48px_rgba(192,132,252,0.28)]"
        aria-expanded={isOpen}
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple/20 via-violet-400/10 to-blue-400/20 opacity-70" />
        <span className="relative">Connect With Me</span>
      </button>
    </div>
  );
};

export default SocialOrbit;
