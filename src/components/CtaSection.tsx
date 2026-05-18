import Button from "./Button";

export default function CtaSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-inner">
        <div>
          <h2 id="cta-title">手続きに関する不安を、まずは一度ご相談ください。</h2>
          <p>初回相談は30分無料です。必要な手続きや費用の目安を分かりやすくご案内します。</p>
        </div>
        <div className="cta-actions">
          <Button href="/contact">初回相談を予約する</Button>
          <Button href="/pricing" variant="outline">
            料金表を見る
          </Button>
        </div>
      </div>
    </section>
  );
}
