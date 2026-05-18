import {
  Building2,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Handshake,
  UsersRound,
} from "lucide-react";
import Button from "../components/Button";
import CaseCard from "../components/CaseCard";
import CtaSection from "../components/CtaSection";
import FaqAccordion from "../components/FaqAccordion";
import FeatureCard from "../components/FeatureCard";
import FlowSteps from "../components/FlowSteps";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { cases } from "../data/cases";
import { faqs } from "../data/faqs";
import { flowSteps } from "../data/flow";
import { digestPrices, priceNote } from "../data/prices";
import { services } from "../data/services";
import { stats } from "../data/site";

const features = [
  {
    icon: Building2,
    title: "企業法務・許認可に強い",
    text: "会社設立、建設業許可、契約書作成など、事業運営に必要な手続きを幅広く支援。中小企業・個人事業主の継続的な法務手続きにも対応しています。",
  },
  {
    icon: ClipboardList,
    title: "初回相談から完了まで分かりやすい",
    text: "専門用語をできるだけ使わず、必要な書類、手続きの流れ、費用の目安を分かりやすくご説明します。初めての方でも安心してご相談いただける体制を整えています。",
  },
  {
    icon: UsersRound,
    title: "法人・個人どちらにも対応",
    text: "企業の許認可・契約書作成から、個人のお客様の相続・遺言手続きまで、幅広いご相談に対応しています。",
  },
  {
    icon: Handshake,
    title: "他士業との連携",
    text: "必要に応じて、司法書士、税理士、弁護士、社会保険労務士などの専門家と連携。お客様の状況に応じて、適切な専門家へつなぐ体制を整えています。",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              <span>手続きの不安を、</span>
              <span>確かな道筋へ。</span>
            </h1>
            <p>
              許認可申請・法人手続・相続まで、
              <br />
              事業と暮らしの法務手続きを支えます。
            </p>
            <div className="hero-actions">
              <Button href="/contact">初回相談を予約する</Button>
              <Button href="/services" variant="outline">
                取扱業務を見る
              </Button>
            </div>
            <div className="hero-badges" aria-label="事務所の主な実績">
              <span>初回相談30分無料</span>
              <span>年間相談件数420件</span>
              <span>大阪市北区・全国対応可</span>
            </div>
          </div>
          <div className="hero-media">
            <img src="/images/hero-consultation.png" alt="行政書士に相談するビジネスパーソン" />
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div>
            <SectionHeading label="Introduction" title="事業と暮らしの手続きを、分かりやすく整理します。" />
            <p>
              行政書士法人みなと綜合法務事務所は、大阪市北区を拠点に、許認可申請、法人手続、契約書作成、在留資格、相続・遺言手続をサポートする行政書士事務所です。
            </p>
            <p>
              中小企業・個人事業主の事業運営に関わる手続きから、ご家族の相続に関する書類作成まで、分かりやすく丁寧に対応します。
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                法人手続から個人相談まで一つずつ整理
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                来所・オンライン・電話・訪問に対応
              </li>
            </ul>
          </div>
          <img src="/images/documents-laptop.png" alt="契約書とノートPCを確認するデスク" />
        </div>
      </section>

      <section id="features" className="section section-muted">
        <div className="container">
          <SectionHeading label="Features" title="事務所の特徴" align="center" />
          <div className="feature-grid">
            {features.map((feature) => (
              <FeatureCard key={feature.title} icon={feature.icon} title={feature.title}>
                {feature.text}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-split">
            <SectionHeading
              label="Services"
              title="取扱業務"
              lead="許認可申請、法人手続、契約書作成、在留資格、相続・遺言まで、事業と暮らしに関わる法務手続きを幅広くサポートします。"
            />
            <Button href="/services" variant="text">
              業務一覧へ
            </Button>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <strong>
                {item.value}
                <small>{item.unit}</small>
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-split">
            <SectionHeading label="Cases" title="解決事例ダイジェスト" />
            <Button href="/cases" variant="text">
              事例一覧へ
            </Button>
          </div>
          <div className="case-grid">
            {cases.map((item) => (
              <CaseCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section pricing-digest">
        <div className="container pricing-digest-grid">
          <div>
            <SectionHeading label="Pricing" title="料金表ダイジェスト" />
            <p className="note-text">{priceNote}</p>
            <Button href="/pricing" variant="outline">
              料金表を見る
            </Button>
          </div>
          <div className="digest-price-list">
            {digestPrices.map(([label, price]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading label="Flow" title="ご相談の流れ" align="center" />
          <FlowSteps steps={flowSteps} />
        </div>
      </section>

      <section className="section representative-section">
        <div className="container representative-grid">
          <img src="/images/representative.jpg" alt="代表行政書士 宮原拓真のプロフィール写真" />
          <div>
            <SectionHeading label="Message" title="代表挨拶" />
            <p>行政手続や書類作成は、普段の生活や事業の中で何度も経験するものではありません。</p>
            <p>
              私たちは、そうした不安を一つずつ整理し、必要な手続きを分かりやすく、着実に進めることを大切にしています。
            </p>
            <p className="signature">代表行政書士　宮原 拓真</p>
            <Button href="/about" variant="text">
              事務所案内へ
            </Button>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container faq-home-grid">
          <div>
            <SectionHeading label="FAQ" title="よくある質問" />
            <p>ご相談前に不安を感じやすい点をまとめました。</p>
            <Button href="/faq" variant="text">
              FAQ一覧へ
            </Button>
          </div>
          <FaqAccordion items={faqs} limit={5} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
