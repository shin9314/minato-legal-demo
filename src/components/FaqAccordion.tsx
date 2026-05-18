type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
  limit?: number;
};

export default function FaqAccordion({ items, limit }: FaqAccordionProps) {
  const displayItems = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <div className="faq-list">
      {displayItems.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary>
            <span>Q</span>
            {item.question}
          </summary>
          <div className="faq-answer">
            <span>A</span>
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
