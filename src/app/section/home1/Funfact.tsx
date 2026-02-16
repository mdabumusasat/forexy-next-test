'use client';
import React from "react";
import CounterUp from "../../components/elements/CounterUp";

const counters = [
  { value: 228 },  
  { value: 918 }, 
  { value: 89 }, 
  { value: 21 }, 
];
const FunFactSection = () => {
  return (
    <section className="funfact-section">
      <div className="auto-container">
        <div className="funfact-title">
          Achievements of our Company
        </div>
        <div className="inner-container">
          <div className="fact-counter">
            <div className="row">
              <div className="col-xl-3 col-sm-6 wow fadeInUp">
                <div className="counter-block">
                  <div className="inner-box">
                    <div className="icon-box">
                      <i className="icon flaticon-forex-Layer_1-16"></i>
                    </div>
                    <div className="count-box">
                      <span
                        className="count-text">
                        <CounterUp end={counters[0].value} />
                      </span>
                      k
                    </div>
                    <div className="text">
                      <i className="icon fa fa-arrow-right"></i>
                      Active traders
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-xl-3 col-sm-6 wow fadeInUp"
                data-wow-delay="300ms">
                <div className="counter-block">
                  <div className="inner-box">
                    <div className="icon-box">
                      <i className="icon flaticon-forex-Layer_1-20"></i>
                    </div>
                    <div className="count-box">
                      <span
                        className="count-text">
                        <CounterUp end={counters[0].value} />
                      </span>
                      K
                    </div>
                    <div className="text">
                      <i className="icon fa fa-arrow-right"></i>
                      Market capital
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="col-xl-3 col-sm-6 wow fadeInUp"
                data-wow-delay="600ms">
                <div className="counter-block">
                  <div className="inner-box">
                    <div className="icon-box">
                      <i className="icon flaticon-forex-Layer_1-21"></i>
                    </div>
                    <div className="count-box">
                      <span
                        className="count-text">
                       <CounterUp end={counters[0].value} />
                      </span>
                      M
                    </div>
                    <div className="text">
                      <i className="icon fa fa-arrow-right"></i>
                      Total revenue
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="column col-xl-3 col-sm-6 wow fadeInUp"
                data-wow-delay="900ms">
                <div className="counter-block">
                  <div className="inner-box">
                    <div className="icon-box">
                      <i className="icon flaticon-forex-Layer_1-22"></i>
                    </div>
                    <div className="count-box">
                      <span
                        className="count-text">
                        <CounterUp end={counters[0].value} />
                      </span>
                      +
                    </div>
                    <div className="text">
                      <i className="icon fa fa-arrow-right"></i>
                      Total revenue
                    </div>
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

export default FunFactSection;
