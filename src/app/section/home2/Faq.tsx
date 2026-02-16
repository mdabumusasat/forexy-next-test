"use client";
import React, { useState } from "react";
import Link from "next/link";

const faqLeftData = [
  {
    question: "How can i start forex trading?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved.",
  },
  {
    question: "Is my funds are safe in fodex?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved.",
  },
  {
    question: "How to withdraw money from fodex?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved.",
  },
  {
    question: "Can i open multiple accounts?",
    answer:
      "Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved.",
  },
];

const faqRightData = [
  {
    title: "Currency converter",
    content:
      "It is a long established fact that a reader will be distracted by the readable content.",
  },
  {
    title: "Margin calculator",
    content:
      "It is a long established fact that a reader will be distracted by the readable content.",
  },
  {
    title: "Pip value calculator",
    content:
      "It is a long established fact that a reader will be distracted by the readable content.",
  },
];

const FaqSectionTwo = () => {
  const [activeLeft, setActiveLeft] = useState<number | null>(0);
  const [activeRight, setActiveRight] = useState<number | null>(null);

  return (
    <section className="faq-two">
        <div
            className="faq-two_bg"
            style={{ backgroundImage: `url(/assets/images/background/faq-two.png)` }}
        ></div>
        <div className="auto-container">
            <div className="inner-container">
                <div className="row clearfix">
                    <div className="col-lg-6">
                        <div className="faq-accordian-column mb-5 mb-lg-0">
                            <div className="inner-column wow fadeInUp" data-wow-delay="150ms">
                            <div className="sec-title">
                                <div className="sub-title mb-2">our faqs</div>
                                <h2 className="tx-split-text split-in-left">
                                Find answers to <br /> questions
                                </h2>
                            </div>
                            <ul className="accordion-box">
                                {faqLeftData.map((item, index) => (
                                <li
                                    key={index}
                                    className={`accordion block ${activeLeft === index ? "active-block" : ""}`}>
                                    <div
                                    className={`acc-btn ${activeLeft === index ? "active" : ""}`}
                                    onClick={() =>
                                        setActiveLeft(activeLeft === index ? null : index)
                                    }>
                                    <div className="icon-outer">
                                        <span className="icon icon-plus fa fa-plus"></span>
                                        <span className="icon icon-minus fa fa-minus"></span>
                                    </div>
                                    {item.question}
                                    </div>
                                    <div
                                    className="acc-content"
                                    style={{ display: activeLeft === index ? "block" : "none" }}>
                                    <div className="content">
                                        <div className="text">{item.answer}</div>
                                    </div>
                                    </div>
                                </li>
                                ))}
                            </ul>
                            </div>
                        </div>
                    </div>
                    <div className="faq-image-column col-lg-6">
                        <div className="inner-column">
                            <div
                            className="faq-two_image"
                            style={{ backgroundImage: `url(/assets/images/background/faq.jpg)` }}
                            ></div>
                            <div className="accordian-content wow fadeInUp" data-wow-delay="300ms">
                                <div className="title-box">
                                    <h4>Tools for Traders</h4>
                                    <div className="text">
                                    It is a long established fact that a reader will be distracted by the readable content.
                                    </div>
                                </div>
                                <ul className="accordion-box_two">
                                    {faqRightData.map((item, index) => (
                                        <li
                                        key={index}
                                        className={`accordion block ${activeRight === index ? "active-block" : ""}`}>
                                        <div
                                            className={`acc-btn ${activeRight === index ? "active" : ""}`}
                                            onClick={() =>
                                            setActiveRight(activeRight === index ? null : index)
                                            }>
                                            <div className="icon-outer">
                                            <span className="icon fa fa-arrow-right"></span>
                                            </div>
                                            {item.title}
                                        </div>
                                        <div
                                            className="acc-content"
                                            style={{ display: activeRight === index ? "block" : "none" }}>
                                            <div className="content">
                                            <div className="text">{item.content}</div>
                                            </div>
                                        </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="btn-box">
                                    <Link href="/page-contact" className="theme-btn btn-style-two">
                                        <i className="icon-left fa fa-arrow-right"></i>
                                        <span className="btn-title">Use the tools</span>
                                        <i className="icon-right fa fa-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default FaqSectionTwo;
