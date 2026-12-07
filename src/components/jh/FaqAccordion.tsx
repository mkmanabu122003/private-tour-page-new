import type { ReactNode } from "react";

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

interface FaqAccordionProps {
  items: FaqItem[];
  /** Index of the item open on load. Default: none. */
  openIndex?: number;
}

/**
 * FAQ list built on <details>, so answers are in the prerendered HTML even
 * while closed. FAQPage JSON-LD stays with the page that owns the questions.
 */
export const FaqAccordion = ({ items, openIndex }: FaqAccordionProps) => (
  <div className="jh-faq">
    {items.map((item, i) => (
      <details key={item.question} open={i === openIndex}>
        <summary>{item.question}</summary>
        <div className="jh-faq__answer">{item.answer}</div>
      </details>
    ))}
  </div>
);
