"use client";
import React from "react";
import Link from "next/link";

type TradingItem = {
  title: string;
  icon: string;
  delay: string;
};

const tradingData: TradingItem[] = [
  {
    title: "What is forex <br/> trading?",
    icon: "flaticon-forex-Layer_1-7",
    delay: "150ms",
  },
  {
    title: "How to trade <br/> forex?",
    icon: "flaticon-forex-Layer_1-8",
    delay: "300ms",
  },
  {
    title: "Why select <br/> fodex?",
    icon: "flaticon-forex-Layer_1-9",
    delay: "450ms",
  },
  {
    title: "When to <br/> start forex?",
    icon: "flaticon-forex-Layer_1-10",
    delay: "600ms",
  },
];

const TradingThree = () => {
  return (
    <section className="trading-three">
        <div className="auto-container">
            <div className="sec-title text-center">
            <div className="sub-title mb-2">forex trading</div>
            <h2 className="tx-split-text split-in-left">
                Where winning trades begin
            </h2>
            </div>
            <div className="row clearfix">
            {tradingData.map((item, index) => (
                <div key={index} className="col-lg-3 col-sm-6">
                <div className="trading-block_three">
                    <div
                    className="trading-block_three-inner wow fadeInUp"
                    data-wow-delay={item.delay}
                    >
                    <div
                        className="trading-block_three-pattern"
                        style={{
                        backgroundImage:
                            "url(/assets/images/background/trade-1-bg.png)",
                        }}
                    />
                    <div
                        className="trading-block_three-hover"
                        style={{
                        backgroundImage:
                            "url(/assets/images/background/trade-1-bg-hover.png)",
                        }}
                    />
                    <div className="content-box">
                        <h5
                        dangerouslySetInnerHTML={{ __html: item.title }}
                        />
                        <div
                        className={`trading-block_three-icon ${item.icon}`}
                        />
                    </div>
                    <div className="text">
                        Find forex trading fault with a man who chooses.
                    </div>
                    <Link
                        href="/page-about"
                        className="theme-btn btn-style-two-small">
                        <i className="icon-left fa fa-arrow-right" />
                        <span className="btn-title">Trade</span>
                        <i className="icon-right fa fa-arrow-right" />
                    </Link>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
};

export default TradingThree;
