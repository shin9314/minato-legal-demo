import { Building2, Laptop, MapPin, PhoneCall } from "lucide-react";
import ContactForm from "../components/ContactForm";
import PageHero from "../components/PageHero";

const methods = [
  { icon: Building2, title: "来所相談", text: "大阪市北区西天満の事務所で、資料を確認しながらご相談いただけます。" },
  { icon: Laptop, title: "オンライン相談", text: "Zoomなどを利用し、遠方の方や来所が難しい方にも対応します。" },
  { icon: PhoneCall, title: "電話相談", text: "概要の確認や初回相談の日程調整をお電話で承ります。" },
  { icon: MapPin, title: "訪問相談", text: "事業所やご自宅への訪問が必要な場合もご相談ください。" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="お問い合わせ・相談予約"
        lead="初回相談は30分無料です。許認可申請、法人手続、契約書作成、在留資格、相続・遺言に関するご相談を承っています。"
        image="/images/contact-consultation.jpg"
        alt="行政書士が電話で相談予約を受け付ける様子"
      />
      <section className="section contact-page-section">
        <div className="container contact-page-grid">
          <div>
            <div className="method-grid">
              {methods.map((method) => {
                const Icon = method.icon;
                return (
                  <article className="method-card" key={method.title}>
                    <span className="icon-box" aria-hidden="true">
                      <Icon size={23} />
                    </span>
                    <h2>{method.title}</h2>
                    <p>{method.text}</p>
                  </article>
                );
              })}
            </div>
            <img
              className="contact-photo"
              src="/images/office-interior.png"
              alt="明るい相談室と書類を置いたテーブル"
            />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
