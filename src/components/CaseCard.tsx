import Button from "./Button";

type CaseItem = {
  id: string;
  title: string;
  image: string;
  alt: string;
  summary: string;
  info: string[][];
};

type CaseCardProps = {
  item: CaseItem;
  compact?: boolean;
};

export default function CaseCard({ item, compact = false }: CaseCardProps) {
  return (
    <article className={`case-card ${compact ? "is-compact" : ""}`}>
      <img src={item.image} alt={item.alt} />
      <div className="case-card-body">
        <span>事例{item.id}</span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {!compact ? (
          <dl>
            {item.info.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {compact ? (
          <Button href="/cases" variant="text">
            事例を見る
          </Button>
        ) : null}
      </div>
    </article>
  );
}
