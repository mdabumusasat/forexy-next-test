"use client";
import React, { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};
const FaqSection = ({ className = "" }: { className?: string }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs: FaqItem[] = [
    {
      question: "What services do you provide for immigration?",
      answer: "We offer visa consultation, eligibility assessment, document preparation, application submission, and post-approval support for student, work, family, and permanent residency visas.",
    },
    {
      question: "How do I know which visa is right for me?",
      answer: "We provide consultations to determine the best visa type based on your profile and goals.",
    },
    {
      question: "Do you guarantee visa approval?",
      answer: "No one can guarantee approval, but we guide you through a complete and correct process to maximize your chances.",
    },
    {
      question: "How long does the visa process take?",
      answer: "Visa processing times vary by type and country, typically ranging from a few weeks to several months.",
    },
    {
      question: "What documents will I need?",
      answer: "Common documents include passport, application forms, financial statements, educational records, and supporting letters depending on the visa type.",
    },
  ];

  const mid = Math.ceil(faqs.length / 2);
  const leftFaqs = faqs.slice(0, mid);
  const rightFaqs = faqs.slice(mid);

  return (
    <section className={`faq-eight pt-90 pb-120 pb-md-80 ${className}`}>
      <div className="auto-container">
        <div className="row">
          <ul className="accordion-box_four style-three col-lg-6 mb-md-50">
            {leftFaqs.map((faq, index) => (
              <li key={index} className="accordion block">
                <div className="acc-btn" onClick={() => toggleAccordion(index)}>
                  <div className="icon-outer">
                    <span className="icon icon-plus fa-classic fa-solid fa-plus"></span>
                    <span className="icon icon-minus fa-classic fa-solid fa-minus"></span>
                  </div>
                  {index + 1}. {faq.question}
                </div>
                <div
                  className="acc-content"
                  style={{ display: activeIndex === index ? "block" : "none" }}
                >
                  <div className="content">
                    <div className="text">{faq.answer}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {/* Right Column */}
          <ul className="accordion-box_four style-three col-lg-6">
            {rightFaqs.map((faq, index) => (
              <li key={index + mid} className="accordion block">
                <div
                  className="acc-btn"
                  onClick={() => toggleAccordion(index + mid)}>
                  <div className="icon-outer">
                    <span className="icon icon-plus fa-classic fa-solid fa-plus"></span>
                    <span className="icon icon-minus fa-classic fa-solid fa-minus"></span>
                  </div>
                  {index + 1 + mid}. {faq.question}
                </div>
                <div
                  className="acc-content"
                  style={{
                    display: activeIndex === index + mid ? "block" : "none",
                  }}>
                  <div className="content">
                    <div className="text">{faq.answer}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
