"use client";
import React from "react";
import Link from "next/link";

const services = [
  {
    id: 1,
    title: "Trade oil & gas",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-1.jpg",
    delay: "100ms",
  },
  {
    id: 2,
    title: "Trade gold & silver",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-2.jpg",
    delay: "200ms",
  },
  {
    id: 3,
    title: "Trade forex & crypto",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-3.jpg",
    delay: "300ms",
  },
  {
    id: 4,
    title: "Trade gold & silver",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-2.jpg",
    delay: "350ms",
  },
  {
    id: 5,
    title: "Trade forex & crypto",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-3.jpg",
    delay: "400ms",
  },
  {
    id: 6,
    title: "Trade oil & gas",
    text: "Speed up your trading journey with our single-phase assessment.",
    image: "/assets/images/resource/market-1.jpg",
    delay: "450ms",
  },
];

const ServiceSection = () => {
  return (
    <section className="service-section pt-120 pb-90">
      <div className="auto-container">
        <div className="row">
          {services.map((service) => (
            <div key={service.id} className="col-lg-4 col-sm-6">
              <div className="market-block_two">
                <div
                  className="market-block_two-inner wow fadeInUp"
                  data-wow-delay={service.delay}>
                  <div className="market-block_two-image">
                    <Link href="/page-contact">
                      <img src={service.image} alt={service.title} />
                    </Link>
                  </div>
                  <div className="market-block_two-content">
                    <h4>
                      <Link href="/page-contact">{service.title}</Link>
                    </h4>
                    <div className="text">{service.text}</div>
                    <div className="btn-box">
                      <Link href="/page-service-details" className="theme-btn btn-style-two">
                        <i className="icon-left fa fa-arrow-right"></i>
                        <span className="btn-title">Read more</span>
                        <i className="icon-right fa fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
