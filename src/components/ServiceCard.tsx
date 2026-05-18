import Button from "./Button";

type ServiceCardItem = {
  shortTitle: string;
  summary: string;
  href: string;
  image: string;
  alt: string;
};

type ServiceCardProps = {
  service: ServiceCardItem;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card">
      <img src={service.image} alt={service.alt} />
      <div className="service-card-body">
        <h3>{service.shortTitle}</h3>
        <p>{service.summary}</p>
        <Button href={service.href} variant="text">
          詳しく見る
        </Button>
      </div>
    </article>
  );
}
