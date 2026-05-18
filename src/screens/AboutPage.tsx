import CtaSection from "../components/CtaSection";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { officeOverview, site } from "../data/site";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="事務所案内"
        lead="大阪市北区西天満を拠点に、事業と暮らしに関わる行政手続・書類作成を支援しています。"
        image="/images/office-city.png"
        alt="大阪市北区の都市型オフィスビル"
      />
      <section className="section about-section">
        <div className="container profile-grid">
          <img src="/images/representative.jpg" alt="代表行政書士 宮原拓真" />
          <div>
            <SectionHeading label="Profile" title="代表プロフィール" />
            <h3>{site.representative}</h3>
            <p className="profile-kana">{site.representativeKana}　41歳</p>
            <p>
              大学卒業後、事業会社の管理部門で契約書管理、許認可手続、行政対応を経験。その後、行政書士資格を取得し、2019年に大阪市北区で個人事務所を開業。
            </p>
            <p>
              創業当初は会社設立や建設業許可を中心に対応。中小企業からの紹介が増える中で、契約書作成、在留資格、相続手続へ対応範囲を拡大。
            </p>
            <p>
              2024年に行政書士法人化し、現在は中小企業・個人事業主・個人のお客様に向けて、許認可と書類手続を中心とした綜合法務サービスを提供している。
            </p>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container message-layout">
          <SectionHeading label="Message" title="代表メッセージ" />
          <div className="message-card">
            <p>行政手続や書類作成は、普段の生活や事業の中で何度も経験するものではありません。</p>
            <p>
              そのため、多くの方が「何から始めればよいのか分からない」「どの書類が必要なのか不安」「役所に聞いても説明が難しい」と感じています。
            </p>
            <p>
              私たちは、そうした不安を一つずつ整理し、必要な手続きを分かりやすく、着実に進めることを大切にしています。
            </p>
            <p>
              許認可申請、法人手続、契約書作成、相続手続など、事業と暮らしに関わる手続きを通じて、お客様が本来取り組むべき仕事や生活に集中できるよう支えてまいります。
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading label="Office" title="事務所概要" />
          <div className="table-scroll">
            <table className="office-table">
              <tbody>
                {officeOverview.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
