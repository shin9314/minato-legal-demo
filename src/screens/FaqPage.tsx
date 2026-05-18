import CtaSection from "../components/CtaSection";
import FaqAccordion from "../components/FaqAccordion";
import PageHero from "../components/PageHero";
import { faqs } from "../data/faqs";

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="よくある質問"
        lead="初回相談、相談方法、必要書類、費用、専門家連携など、相談前によくいただく質問をまとめました。"
        image="/images/documents-laptop.png"
        alt="相談前に確認する書類とノートPC"
      />
      <section className="section section-muted">
        <div className="container narrow">
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
