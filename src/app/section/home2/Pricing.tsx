"use client";
import React from "react";
import Link from "next/link";

type PricingItem = {
  pair: [string, string];
  flag1: string;
  flag2: string;
  rate: string;
  sell: string;
  buy: string;
  delay: string;
};

const pricingData: PricingItem[] = [
  {
    pair: ["eur", "usd"],
    flag1: "/assets/images/icons/flag-1.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sell: "$1.03780",
    buy: "$1.03680",
    delay: "300ms",
  },
  {
    pair: ["cad", "usd"],
    flag1: "/assets/images/icons/flag-3.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sell: "$1.03780",
    buy: "$1.03680",
    delay: "450ms",
  },
  {
    pair: ["aud", "usd"],
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sell: "$1.03780",
    buy: "$1.03680",
    delay: "600ms",
  },
  {
    pair: ["aud", "usd"],
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sell: "$1.03780",
    buy: "$1.03680",
    delay: "750ms",
  },
  {
    pair: ["aud", "usd"],
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sell: "$1.03780",
    buy: "$1.03680",
    delay: "900ms",
  },
];

const PricingOne = () => {
  return (
    <section className="pricing-one">
      <div
        className="pricing-one_bg bg"
        style={{
          backgroundImage:
            "url(/assets/images/background/price-bg-1.png)",
        }}/>
      <div className="auto-container">
        <div className="row clearfix">
          <div className="col-lg-4 col-md-12">
            <div className="title-column">
              <div
                className="inner-column wow fadeInUp"
                data-wow-delay="150ms">
                <div className="sec-title">
                  <div className="sub-title mb-2">Popular Pairs</div>
                  <h2 className="tx-split-text split-in-left">
                    Pricing list <br className="d-none d-lg-block" /> in market
                  </h2>
                </div>
              </div>
            </div>
          </div>
          {pricingData.map((item, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="pricing-block_one">
                <div
                  className="inner-box wow fadeInUp"
                  data-wow-delay={item.delay}>
                  <div className="upper-box">
                    <div className="name">
                      <div className="image-1">
                        <img
                          src={item.flag1}
                          alt={item.pair[0]}
                        />
                      </div>
                      <span className="before-none">
                        {item.pair[0]}
                      </span>
                      <span>{item.pair[1]}</span>
                      <div className="image-2">
                        <img
                          src={item.flag2}
                          alt={item.pair[1]}
                        />
                      </div>
                    </div>
                    <div className="rates">{item.rate}</div>
                  </div>
                  <div className="lower-box">
                    <div className="content-box">
                      <div className="trade">
                        Sell <span>{item.sell}</span>
                      </div>
                      <div className="trade">
                        Buy <span className="up">{item.buy}</span>
                      </div>
                    </div>
                    <div className="trades">
                      <div className="content-box2">
                        <div className="graph">
                          <img
                            src="/assets/images/icons/graph.svg"
                            alt="Graph"
                          />
                        </div>
                        <Link
                          href="/page-about"
                          className="pricing-btn">
                          <i className="icon-left fa fa-arrow-right" />
                          <span className="btn-title">Trade</span>
                          <i className="icon-right fa fa-arrow-right" />
                        </Link>
                      </div>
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

export default PricingOne;
