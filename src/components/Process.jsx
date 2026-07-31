import { process } from "../data/content";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section className="section process" id="percurso">
      <Reveal>
        <p className="section__eyebrow">{process.eyebrow}</p>
        <h2 className="section__title">{process.title}</h2>
        <ol className="process-list">
          {process.steps.map((step) => (
            <li key={step.n} className="process-step">
              <span className="process-step__n" aria-hidden="true">
                {step.n}
              </span>
              <div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
