import CtaSection from "../components/CtaSection";
import PageHero from "../components/PageHero";
import PriceTable from "../components/PriceTable";
import { priceCategories, priceNote } from "../data/prices";

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="料金表"
        lead="ご相談内容ごとに、報酬額の目安を掲載しています。正式な費用は、内容と必要書類を確認したうえでお見積りします。"
        image="/images/service-contract.jpg"
        alt="契約書とノートPCを確認する行政書士"
      />
      <section className="section pricing-page">
        <div className="container">
          <p className="price-note">{priceNote}</p>
          <div className="price-grid">
            {priceCategories.map((category) => (
              <PriceTable key={category.category} title={category.category} rows={category.rows} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
