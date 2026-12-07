import { ReactNode } from "react";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  SiReact,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiHtml5,
  SiCss3,
  SiMicrosoftedge,
} from "react-icons/si";
import { Project, ProjectTechIcon } from "../../data/projects";
import Badge from "../common/Badge";
import ExternalButton from "../common/ExternalButton";

const techIconMap: Record<ProjectTechIcon, ReactNode> = {
  react: <SiReact />,
  tailwind: <SiTailwindcss />,
  vite: <SiVite />,
  node: <SiNodedotjs />,
  mongodb: <SiMongodb />,
  javascript: <SiJavascript />,
  typescript: <SiTypescript />,
  express: <SiExpress />,
  html: <SiHtml5 />,
  css: <SiCss3 />,
  edge: <SiMicrosoftedge />,
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const primaryLink = project.live || project.github;

  return (
    <>
      <div className="minimal-project-top">
        <div className="minimal-project-image">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.name} preview`}
              fill
              sizes="76px"
            />
          ) : (
            <span className="minimal-project-image-fallback">{project.name.charAt(0)}</span>
          )}
        </div>

        {primaryLink ? (
          <ExternalButton
            href={primaryLink}
            className="minimal-project-arrow"
            ariaLabel={`Open ${project.name}`}
          >
            <FaExternalLinkAlt />
          </ExternalButton>
        ) : (
          <button className="minimal-project-arrow is-disabled" disabled>
            <FaExternalLinkAlt />
          </button>
        )}
      </div>

      <div className="minimal-project-body">
        <p className="minimal-project-category">{project.category}</p>
        <h2>{project.name}</h2>
        <p className="minimal-project-description">{project.description}</p>

        <div className="minimal-project-tech">
          {project.tech.map((item) => (
            <Badge key={item.label}>
              {techIconMap[item.icon]}
              {item.label}
            </Badge>
          ))}
        </div>

        <div className="minimal-project-links">
          {project.github ? (
            <ExternalButton href={project.github}>
              <FaGithub />
              GitHub
            </ExternalButton>
          ) : null}

          {project.live ? (
            <ExternalButton href={project.live}>
              <FaExternalLinkAlt />
              View Project
            </ExternalButton>
          ) : null}
        </div>
      </div>
    </>
  );
}
