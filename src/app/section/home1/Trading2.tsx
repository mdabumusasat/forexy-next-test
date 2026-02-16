'use client';
import React from "react";
import Link from "next/link";

const tradingFeatures = [
  {
    id: 1,
    title: "Multiple charting",
    text: "The point using Lorem Ipsum <br /> is that it has a more.",
    delay: 150,
  },
  {
    id: 2,
    title: "Technical indicators",
    text: "The point using Lorem Ipsum <br /> is that it has a more.",
    delay: 300,
  },
];

const TradingTwoSection = () => {
  return (
    <section className="trading-two">
      <div
        className="trading-two_bg bg"
        style={{ backgroundImage: "url(/assets/images/background/trading-bg-1.png)" }}
      ></div>
      <div className="auto-container">
        <div className="row clearfix">
          <div className="col-lg-6">
            <div className="image-column">
              <div className="inner-column">
                <div className="image wow fadeInLeft" data-wow-delay="300ms">
                  <img src="/assets/images/resource/app.png" alt="Fodex App" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="content-column">
              <div className="inner-column">
                <div className="sec-title">
                  <div className="sub-title mb-2">fodex platform</div>
                  <h2 className="tx-split-text split-in-left">
                    Get exclusive <br className="d-none d-lg-block" /> tools with fodex
                  </h2>
                  <div className="text">
                    Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.
                  </div>
                </div>
                {tradingFeatures.map((feature) => (
                  <div key={feature.id} className="trading-block_two">
                    <div
                      className="trading-block_two-inner wow fadeInUp"
                      data-wow-delay={`${feature.delay}ms`}>
                      <div className="icon">
                        <i className="fa fa-check"></i>
                      </div>
                      {feature.title.split(" ").map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line} <br />
                        </React.Fragment>
                      ))}
                      <div
                        className="text"
                        dangerouslySetInnerHTML={{ __html: feature.text }}
                      ></div>
                    </div>
                  </div>
                ))}
                <div className="btn-box wow fadeInUp" data-wow-delay="450ms">
                  <Link href="/page-contact" className="theme-btn btn-style-three">
                    <i className="icon-left fa fa-arrow-right"></i>
                    <span className="btn-title">Start trading now</span>
                    <i className="icon-right fa fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TradingTwoSection;
