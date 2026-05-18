type SectionHeadingProps = {
  label?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ label, title, lead, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${align === "center" ? "is-center" : ""}`}>
      {label ? <p className="section-label">{label}</p> : null}
      <h2>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}
