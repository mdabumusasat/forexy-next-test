"use client";
import React from "react";
import Link from "next/link";

type PricingItem = {
  id: number;
  baseCurrency: string;
  quoteCurrency: string;
  flag1: string;
  flag2: string;
  rate: string;
  sellPrice: string;
  buyPrice: string;
  delay: number;
  graph: string;
  link: string;
};

const pricingData: PricingItem[] = [
  {
    id: 1,
    baseCurrency: "eur",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-1.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 0,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
  {
    id: 2,
    baseCurrency: "cad",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-3.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 100,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
  {
    id: 3,
    baseCurrency: "aud",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 200,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
  {
    id: 4,
    baseCurrency: "aud",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 300,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
  {
    id: 5,
    baseCurrency: "aud",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-4.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 400,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
  {
    id: 6,
    baseCurrency: "eur",
    quoteCurrency: "usd",
    flag1: "/assets/images/icons/flag-1.png",
    flag2: "/assets/images/icons/flag-2.png",
    rate: "+0.16",
    sellPrice: "$1.03780",
    buyPrice: "$1.03680",
    delay: 500,
    graph: "/assets/images/icons/graph.svg",
    link: "/page-about",
  },
];

const PricingSection = () => {
  return (
    <section className="pricing-one pt-120 mt-0">
      <div className="auto-container">
        <div className="row clearfix">
          {pricingData.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <div className="pricing-block_one wow fadeInUp" data-wow-delay={`${item.delay}ms`}>
                <div className="inner-box">
                  <div className="upper-box">
                    <div className="name">
                      <div className="image-1">
                        <img src={item.flag1} alt={item.baseCurrency} />
                      </div>
                      <span className="before-none">{item.baseCurrency}</span>
                      <span>{item.quoteCurrency}</span>
                      <div className="image-2">
                        <img src={item.flag2} alt={item.quoteCurrency} />
                      </div>
                    </div>
                    <div className="rates">{item.rate}</div>
                  </div>
                  <div className="lower-box">
                    <div className="content-box">
                      <div className="trade">Sell <span>{item.sellPrice}</span></div>
                      <div className="trade">Buy <span className="up">{item.buyPrice}</span></div>
                    </div>
                    <div className="trades">
                      <div className="content-box2">
                        <div className="graph">
                          <img src={item.graph} alt="Graph" />
                        </div>
                        <Link href={item.link} className="theme-btn btn-style-two py-2">
                          <i className="icon-left fa fa-arrow-right"></i>
                          <span className="btn-title">Trade</span>
                          <i className="icon-right fa fa-arrow-right"></i>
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

export default PricingSection;
