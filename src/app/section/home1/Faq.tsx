'use client';
import React, { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "How can I start forex trading?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved from generation X is on the have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters.",
  },
  {
    id: 2,
    question: "Are my funds safe in Fodex?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved from generation X is on the have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters.",
  },
  {
    id: 3,
    question: "How to withdraw money from Fodex?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved from generation X is on the have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters.",
  },
  {
    id: 4,
    question: "Can I open multiple accounts?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved from generation X is on the have to be repudiated and annoyances accepted. The wise man therefore always holds in these matters.",
  },
];

const FaqSection = () => {
  const [activeId, setActiveId] = useState<number | null>(1);

  const toggleAccordion = (index: number) => {
    setActiveId((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section">
      <div
        className="faq_bg-1"
        style={{ backgroundImage: "url(/assets/images/background/faq-1.png)" }}
      ></div>
      <div
        className="faq_bg-2"
        style={{ backgroundImage: "url(/assets/images/background/faq-2.png)" }}
      ></div>

      <div className="auto-container">
        <div className="sec-title centered">
          <div className="sub-title mb-2">our faqs</div>
          <h2 className="tx-split-text split-in-left">Find answers questions</h2>
        </div>

        <div className="inner-container">
          <ul className="accordion-box">
            {faqData.map((faq) => (
              <li
                key={faq.id}
                className={`accordion block ${activeId === faq.id ? "active" : ""}`}
              >
                <div className="acc-btn" onClick={() => toggleAccordion(faq.id)}>
                  <div className="icon-outer">
                    <span
                      className={`icon icon-plus fa fa-plus ${
                        activeId === faq.id ? "hidden" : ""
                      }`}
                    ></span>
                    <span
                      className={`icon icon-minus fa fa-minus ${
                        activeId === faq.id ? "" : "hidden"
                      }`}
                    ></span>
                  </div>
                  {faq.question}
                </div>

                {/* Show content only if active */}
                {activeId === faq.id && (
                  <div className="acc-content" style={{ display: "block" }}>
                    <div className="content">
                      <div className="text">{faq.answer}</div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
