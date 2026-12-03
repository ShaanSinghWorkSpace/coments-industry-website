
function SectionHeader({
  eyebrow,
  title,
  description,
  alignment = "left",
  className = "",
}) {
  return (
    <div className={`section-header section-header-${alignment} ${className}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeader;
