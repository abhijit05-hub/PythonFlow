interface SectionPageProps {
  eyebrow: string;
  title: string;
  description: string;
  cards: {
    icon: string;
    title: string;
    description: string;
    label: string;
  }[];
}

export default function SectionPage({
  eyebrow,
  title,
  description,
  cards,
}: SectionPageProps) {
  return (
    <div className="content">
      <section className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </section>

      <section className="stats">
        {cards.map((card) => (
          <article className="stat-card" key={card.title}>
            <div className="stat-icon purple">
              <span>{card.icon}</span>
            </div>

            <div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="eyebrow">{card.label}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}