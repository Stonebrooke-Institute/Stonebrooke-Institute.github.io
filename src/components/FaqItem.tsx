import { useId, useState, type ReactNode } from 'react';

export function FaqItem({ question, children, initiallyOpen = false }: {
  question: ReactNode; children: ReactNode; initiallyOpen?: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const id = useId();
  return (
    <div className={`faq-item faq-disclosure${open ? ' is-open' : ''}`}>
      <h2>
        <button id={`${id}-question`} className="faq-question" type="button" aria-expanded={open}
          aria-controls={`${id}-answer`} onClick={() => setOpen((value) => !value)}>
          <span>{question}</span><span className="faq-plus" aria-hidden="true" />
        </button>
      </h2>
      <div className="faq-answer" id={`${id}-answer`} role="region" aria-labelledby={`${id}-question`}
        aria-hidden={!open} inert={!open}>
        <div className="faq-answer__inner">{children}</div>
      </div>
    </div>
  );
}
