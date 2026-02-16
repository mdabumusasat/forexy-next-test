"use client";
import React, { useState } from "react";
import Link from "next/link";

const faqData = [
  {
    question: "Is my technology allowed on tech?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some form, injected humour or randomised words believable.",
  },
  {
    question: "How to soft launch your business?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some form, injected humour or randomised words believable.",
  },
  {
    question: "How to turn visitors into contributors?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some form, injected humour or randomised words believable.",
  },
  {
    question: "How can I find my solutions?",
    answer:
      "There are many variations of passages the majority have suffered alteration in some form, injected humour or randomised words believable.",
  },
  {
    question: "How long does the service process take?",
    answer:
      "Service timelines depend on project scope, but we ensure fast delivery with consistent quality and support.",
  },
];

const ServicesDetails = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="services-details">
      <div className="container">
        <div className="row">
          <div className="col-xl-4 col-lg-4">
            <div className="service-sidebar">
              <div className="sidebar-widget service-sidebar-single">
                <div className="sidebar-service-list">
                  <ul>
                    {[
                      "Web Development",
                      "UI/UX Design",
                      "Digital Marketing",
                      "Product Design",
                      "Branding & Illustration",
                      "Mobile Solutions",
                    ].map((item, index) => (
                      <li key={index} className={index === 1 ? "current" : ""}>
                        <Link href="/page-service-details">
                          <i className="fas fa-angle-right"></i>
                          <span>{item}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="service-details-help">
                  <h2 className="help-title">
                    Contact with <br /> us for any <br /> advice
                  </h2>
                  <div className="help-icon">
                    <span className="lnr-icon-phone-handset"></span>
                  </div>
                  <div className="help-contact">
                    <p>Need help? Talk to an expert</p>
                    <Link href="#">+892 (123) 112 - 9999</Link>
                  </div>
                </div>
                <div className="sidebar-widget service-sidebar-single mt-4">
                  <div className="service-sidebar-single-btn">
                    <Link href="#" className="theme-btn d-grid">
                      <span className="btn-title">
                        <span className="fas fa-file-pdf"></span> download pdf file
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-8 col-lg-8">
            <div className="services-details__content">
              <img src="/assets/images/resource/service-details.jpg" alt="Service Details" />
              <h3 className="mt-4">Service Overview</h3>
              <p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the ndustry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make </p>
              <p>When an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged Lorem ipsum dolor sit amet consec tetur adipis icing elit  </p>
            <div className="content mt-40">
              <div className="text">
                <h3>Service Center</h3>
                <p>Lorem ipsum is simply free text used by copytyping refreshing. Neque porro est qui dolorem ipsum quia quaed inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            <blockquote className="blockquote-one">Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod remaining essentially unchanged Lorem ipsum dolor sit amet consec tetur</blockquote>
              </div>
              <div className="feature-list mt-4">
                <div className="row clearfix">
                  <div className="col-lg-6 col-md-6 col-sm-12 column">
                    <img className="mb-3" src="/assets/images/resource/service-d1.jpg" alt="images" />
                    <p>Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-12 column">
                    <img className="mb-3" src="/assets/images/resource/service-d2.jpg" alt="images" />
                    <p>Lorem ipsum dolor sit amet consec adipis elit Dolor repellat pariatur temporibus doloribus hic conse quatur copy typing refreshing</p>
                  </div>
                </div>
              </div>
            </div>
              <ul className="accordion-box">
                {faqData.map((faq, index) => (
                  <li
                    key={index}
                    className={`accordion block px-0 ${
                      activeIndex === index ? "active-block" : ""
                    }`}>
                    <div
                      className={`acc-btn ${
                        activeIndex === index ? "active" : ""
                      }`}
                      onClick={() =>
                        setActiveIndex(activeIndex === index ? -1 : index)
                      }>
                      {faq.question}
                      <div className="icon fa fa-plus"></div>
                    </div>
                    {activeIndex === index && (
                      <div className="acc-content current">
                        <div className="content">
                          <div className="text mw-100">{faq.answer}</div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesDetails;
