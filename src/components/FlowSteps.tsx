type FlowStep = {
  title: string;
  text?: string;
};

type FlowStepsProps = {
  steps: FlowStep[];
  detailed?: boolean;
};

export default function FlowSteps({ steps, detailed = false }: FlowStepsProps) {
  return (
    <ol className={`flow-steps ${detailed ? "is-detailed" : ""}`}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.title}</h3>
            {detailed ? <p>{step.text}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
