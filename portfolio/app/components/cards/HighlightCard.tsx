import { ReactNode } from "react";

type HighlightCardProps = {
  icon: ReactNode;
  label: string;
  title: string;
  description: string;
  meta: string;
};

export default function HighlightCard({
  icon,
  label,
  title,
  description,
  meta,
}: HighlightCardProps) {
  return (
    <article className="highlight-card">
      <div className="highlight-card-top">
        <div className="highlight-icon">{icon}</div>

        <div>
          <p className="highlight-label">{label}</p>
          <h3>{title}</h3>
        </div>
      </div>

      <p className="highlight-description">{description}</p>

      <span className="highlight-meta">{meta}</span>
    </article>
  );
}
