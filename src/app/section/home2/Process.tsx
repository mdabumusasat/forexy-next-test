"use client";
import React from "react";

const processSteps = [
  {
    number: "01",
    title: "Open your \n account",
    iconClass: "flaticon-forex-Layer_1",
    delay: "150ms",
  },
  {
    number: "02",
    title: "Select a \n currency pair",
    iconClass: "flaticon-forex-Layer_1-1",
    delay: "300ms",
  },
  {
    number: "03",
    title: "Analyse the \n market",
    iconClass: "flaticon-forex-Layer_1-2",
    delay: "450ms",
  },
  {
    number: "04",
    title: "Trade & make \n money",
    iconClass: "flaticon-forex-Layer_1-3",
    delay: "600ms",
  },
];

const ProcessSection = () => {
  return (
    <section className="process-section">
      <div
        className="process-bg"
        style={{ backgroundImage: `url(/assets/images/background/process-bg.png)` }}
      ></div>
      <div className="auto-container">
        <div className="sec-title">
          <div className="content-box-upper">
            <div className="left-box">
              <div className="sub-title style-two mb-2">how it works</div>
              <h2 className="tx-split-text split-in-left">
                Start trading on your <br /> terms
              </h2>
            </div>
            <div className="right-box">
              <div className="text">
                Bring to the table win-win survival strategies to ensure
                <br />
                proactive domination. at the end of the day, going
                <br />
                forward, a new normal that has evolved.
              </div>
            </div>
          </div>
        </div>
        <div className="row clearfix">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="process-block_one col-lg-3 col-sm-6">
              <div
                className="process-block_one-inner wow fadeInUp"
                data-wow-delay={step.delay}>
                <div className="process-block_one-icon-outer">
                  <div className="process-block_one-number">
                    {step.number}
                  </div>
                  <div
                    className={`process-block_one-icon ${step.iconClass}`}
                  ></div>
                </div>
                <h5 className="process-block_one-title">
                  {step.title.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
