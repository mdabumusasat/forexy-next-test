"use client";
import React from "react";
import Link from "next/link";

type MarketItem = {
  title: string;
  image: string;
  link: string;
  delay: string;
};

const marketData: MarketItem[] = [
  {
    title: "Trade oil & gas",
    image: "/assets/images/resource/market-1.jpg",
    link: "/page-contact",
    delay: "150ms",
  },
  {
    title: "Trade gold & silver",
    image: "/assets/images/resource/market-2.jpg",
    link: "/page-about",
    delay: "300ms",
  },
  {
    title: "Trade forex & crypto",
    image: "/assets/images/resource/market-3.jpg",
    link: "/page-contact",
    delay: "450ms",
  },
];

const MarketTwo = () => {
  return (
    <section className="market-two">
        <div className="auto-container">
            <div className="sec-title text-center">
                <div className="sub-title mb-2">Trading markets</div>
                <h2 className="tx-split-text split-in-left">
                    Wide range of markets
                </h2>
            </div>
            <div className="row clearfix">
            {marketData.map((item, index) => (
                <div key={index} className="col-lg-4 col-sm-6">
                    <div className="market-block_two">
                        <div
                        className="market-block_two-inner wow fadeInUp"
                        data-wow-delay={item.delay}>
                        <div className="market-block_two-image">
                            <Link href={item.link}>
                            <img
                                src={item.image}
                                alt={item.title}
                            />
                            </Link>
                        </div>
                        <div className="market-block_two-content">
                            <h4>
                            <Link href={item.link}>{item.title}</Link>
                            </h4>
                            <div className="text">
                            Speed up your trading journey with our single-phase
                            assessment.
                            </div>
                            <div className="btn-box">
                            <Link
                                href="/page-about"
                                className="theme-btn btn-style-two">
                                <i className="icon-left fa fa-arrow-right" />
                                <span className="btn-title">Read more</span>
                                <i className="icon-right fa fa-arrow-right" />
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

export default MarketTwo;
