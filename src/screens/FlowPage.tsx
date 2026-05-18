import CtaSection from "../components/CtaSection";
import FlowSteps from "../components/FlowSteps";
import PageHero from "../components/PageHero";
import { flowSteps } from "../data/flow";

export default function FlowPage() {
  return (
    <>
      <PageHero
        title="ご相談の流れ"
        lead="お問い合わせから結果のご報告、継続サポートまで、初めての方にも分かりやすく進めます。"
        image="/images/contact-consultation.jpg"
        alt="相談予約のため電話対応を行う行政書士"
      />
      <section className="section">
        <div className="container">
          <FlowSteps steps={flowSteps} detailed />
        </div>
      </section>
      <CtaSection />
    </>
  );
}
