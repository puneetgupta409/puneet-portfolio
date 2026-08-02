import "./SectionHeader.css";

type SectionHeaderProps = {
  subtitle: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  subtitle,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="section-header">

      <span className="section-header__subtitle">
        {subtitle}
      </span>

      <h2 className="section-header__title">
        {title}
      </h2>

      {description && (
        <p className="section-header__description">
          {description}
        </p>
      )}

    </div>
  );
}