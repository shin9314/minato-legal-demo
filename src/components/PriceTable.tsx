type PriceTableProps = {
  title: string;
  rows: string[][];
};

export default function PriceTable({ title, rows }: PriceTableProps) {
  return (
    <section className="price-block" aria-labelledby={`price-${title}`}>
      <h2 id={`price-${title}`}>{title}</h2>
      <div className="table-scroll">
        <table className="price-table">
          <thead>
            <tr>
              <th scope="col">業務</th>
              <th scope="col">報酬目安</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, price]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
