import CtaSection from "../components/CtaSection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        title="取扱業務"
        lead="許認可申請、法人手続、契約書作成、在留資格、相続・遺言まで、事業と暮らしに関わる法務手続きを幅広くサポートします。"
        image="/images/office-interior.png"
        alt="大阪市内を望む明るい相談室"
      />
      <section className="section">
        <div className="container">
          <SectionHeading label="Services" title="ご相談内容に合わせて、必要な手続きを整理します。" />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
