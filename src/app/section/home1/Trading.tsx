import React from "react";
import Link from "next/link";

const TradingSection = () => {
  return (
    <section className="trading-section">
        <div
            className="trading-one_bg bg"
            style={{
            backgroundImage: "url(/assets/images/background/trading-one_bg.png)",
            }}
        ></div>
        <div className="sec-title text-center">
            <div className="sub-title mb-2">Account Types</div>
            <h2 className="tx-split-text split-in-left">
            Fodex trading accounts
            </h2>
        </div>
        <div className="auto-container">
            <div className="row clearfix">
                <div className="col-lg-4 col-md-6">
                    <div className="trading-block_one">
                    <div
                        className="trading-block_one-inner wow fadeInUp"
                        data-wow-delay="150ms">
                        <div className="upper-box">
                        <div className="bg bg-img">
                            <img
                            src="/assets/images/background/trading-bg.png"
                            alt="background"/>
                        </div>
                        <div className="icon">
                            <span className="flaticon-forex-Layer_1-16"></span>
                        </div>
                        <h4 className="trading-block_one-title">
                            Standard a/c
                        </h4>
                        <div className="trading-block_one-text">
                            Speed up your trading journey with our single-phase
                            assessment.
                        </div>
                        </div>
                        <div className="lower-box">
                        <ul className="trading-one_list">
                            <li>
                            Initial Deposit <span>$100</span>
                            </li>
                            <li>
                            Leverage Up to <span>1:3000</span>
                            </li>
                            <li>
                            Order Volume <span>0.01 - 500 lots</span>
                            </li>
                            <li>
                            Spread <span>Fixed from 3 pips</span>
                            </li>
                        </ul>
                        <div className="btn-box text-center mt-30">
                            <Link href="/page-contact" className="btn-style-seven">
                            <span className="btn-title">
                                Open your account
                            </span>
                            <span className="icon-wrap">
                                <span className="icon-left">
                                <i className="fa-solid fa-arrow-right"></i>
                                </span>
                                <span className="icon-right">
                                <i className="fa-solid fa-arrow-right"></i>
                                </span>
                            </span>
                            </Link>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="trading-block_one">
                    <div
                        className="trading-block_one-inner wow fadeInUp"
                        data-wow-delay="300ms">
                        <div className="upper-box">
                        <div className="bg bg-img">
                            <img
                            src="/assets/images/background/trading-bg.png"
                            alt="background"/>
                        </div>
                        <div className="icon">
                            <span className="flaticon-forex-Layer_1-17"></span>
                        </div>
                        <h4 className="trading-block_one-title">
                            Commission a/c
                        </h4>
                        <div className="trading-block_one-text">
                            Speed up your trading journey with our single-phase
                            assessment.
                        </div>
                        </div>
                        <div className="lower-box">
                            <ul className="trading-one_list">
                                <li>
                                Initial Deposit <span>$100</span>
                                </li>
                                <li>
                                Leverage Up to <span>1:3000</span>
                                </li>
                                <li>
                                Order Volume <span>0.01 - 500 lots</span>
                                </li>
                                <li>
                                Spread <span>Fixed from 3 pips</span>
                                </li>
                            </ul>
                            <div className="btn-box text-center mt-30">
                                <Link href="/page-contact" className="btn-style-seven">
                                <span className="btn-title">
                                    Open your account
                                </span>
                                <span className="icon-wrap">
                                    <span className="icon-left">
                                    <i className="fa-solid fa-arrow-right"></i>
                                    </span>
                                    <span className="icon-right">
                                    <i className="fa-solid fa-arrow-right"></i>
                                    </span>
                                </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="trading-block_one">
                    <div
                        className="trading-block_one-inner wow fadeInUp"
                        data-wow-delay="450ms">
                        <div className="upper-box">
                        <div className="bg bg-img">
                            <img
                            src="/assets/images/background/trading-bg.png"
                            alt="background"
                            />
                        </div>
                        <div className="icon">
                            <span className="flaticon-forex-Layer_1-18"></span>
                        </div>
                        <h4 className="trading-block_one-title">
                            Stp pro a/c
                        </h4>
                        <div className="trading-block_one-text">
                            Speed up your trading journey with our single-phase
                            assessment.
                        </div>
                        </div>
                        <div className="lower-box">
                            <ul className="trading-one_list">
                                <li>
                                Initial Deposit <span>$100</span>
                                </li>
                                <li>
                                Leverage Up to <span>1:3000</span>
                                </li>
                                <li>
                                Order Volume <span>0.01 - 500 lots</span>
                                </li>
                                <li>
                                Spread <span>Fixed from 3 pips</span>
                                </li>
                            </ul>
                            <div className="btn-box text-center mt-30">
                                <Link href="/page-contact" className="btn-style-seven">
                                <span className="btn-title">
                                    Open your account
                                </span>
                                <span className="icon-wrap">
                                    <span className="icon-left">
                                    <i className="fa-solid fa-arrow-right"></i>
                                    </span>
                                    <span className="icon-right">
                                    <i className="fa-solid fa-arrow-right"></i>
                                    </span>
                                </span>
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

export default TradingSection;
