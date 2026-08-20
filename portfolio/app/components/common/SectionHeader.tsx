type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  highlightedText?: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  highlightedText,
  description,
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      <p className="section-kicker">{eyebrow}</p>

      <h2>
        {title}
        {highlightedText ? (
          <>
            {" "}
            <span className="text-gradient-purple">{highlightedText}</span>
          </>
        ) : null}
      </h2>

      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
