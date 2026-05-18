import CtaSection from "../components/CtaSection";
import PageHero from "../components/PageHero";
import { cases } from "../data/cases";

export default function CasesPage() {
  return (
    <>
      <PageHero
        title="解決事例"
        lead="許認可、法人手続、在留資格、相続手続など、相談内容に応じて資料整理から書類作成まで支援した事例を紹介します。"
        image="/images/case-construction.jpg"
        alt="行政手続の書類とノート"
      />
      <section className="section cases-page">
        <div className="container case-list">
          {cases.map((item) => (
            <article className="case-detail-card" key={item.id}>
              <img src={item.image} alt={item.alt} />
              <div>
                <span>事例{item.id}</span>
                <h2>{item.title}</h2>
                <dl>
                  {item.info.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {item.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
