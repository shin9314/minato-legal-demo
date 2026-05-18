type PageHeroProps = {
  title: string;
  lead?: string;
  image?: string;
  alt?: string;
};

export default function PageHero({ title, lead, image, alt = "" }: PageHeroProps) {
  return (
    <section className={`page-hero ${image ? "has-image" : ""}`}>
      <div className="container page-hero-inner">
        <div>
          <h1>{title}</h1>
          {lead ? <p>{lead}</p> : null}
        </div>
        {image ? (
          <img src={image} alt={alt} />
        ) : null}
      </div>
    </section>
  );
}
