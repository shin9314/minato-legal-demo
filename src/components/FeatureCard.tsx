import type { ComponentType, ReactNode } from "react";

type FeatureCardProps = {
  icon: ComponentType<{ size?: number }>;
  title: string;
  children: ReactNode;
};

export default function FeatureCard({ icon: Icon, title, children }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <span className="icon-box" aria-hidden="true">
        <Icon size={24} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
