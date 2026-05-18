import Button from "../components/Button";
import CtaSection from "../components/CtaSection";
import FlowSteps from "../components/FlowSteps";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { flowSteps } from "../data/flow";

export default function ServiceDetail({ service }) {
  return (
    <>
      <PageHero title={service.title} lead={service.lead} image={service.image} alt={service.alt} />
      <section className="section">
        <div className="container detail-grid">
          <div className="detail-main">
            <SectionHeading label="Support" title="対応内容" />
            <ul className="list-grid">
              {service.contents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {service.note ? <p className="attention-note">{service.note}</p> : null}
          </div>
          <aside className="detail-side">
            <h2>このようなお悩みに対応</h2>
            <ul>
              {service.worries.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button href="/contact">相談する</Button>
          </aside>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionHeading label="Flow" title="サポートの流れ" align="center" />
          <FlowSteps steps={flowSteps} />
        </div>
      </section>
      <section className="section related-price">
        <div className="container">
          <SectionHeading label="Pricing" title="関連料金" />
          <div className="digest-price-list">
            {service.relatedPrices.map(([label, price]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
          <p className="note-text">
            表示料金は報酬額の目安です。申請手数料、証明書取得費用、登録免許税等の実費は別途必要となる場合があります。
          </p>
          <Button href="/pricing" variant="outline">
            料金表を見る
          </Button>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
