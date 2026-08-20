import { ExperienceItem } from "../../data/experience";
import Badge from "../common/Badge";

type ExperienceCardProps = {
  item: ExperienceItem;
};

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <div className="experience-card-inner">
      <div className="experience-top-row">
        <div>
          <p className="experience-type">{item.type}</p>
          <h3>{item.role}</h3>
          <p className="experience-company">{item.company}</p>
        </div>

        <span className="experience-period">{item.period}</span>
      </div>

      <p className="experience-summary">{item.summary}</p>

      <ul className="experience-points">
        {item.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="experience-stack">
        {item.stack.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </div>
  );
}
