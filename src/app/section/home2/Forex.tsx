"use client";
import React from "react";
import Link from "next/link";

type Feature = {
  title: string;
  icon: string;
  delay?: string;
};

const features: Feature[] = [
  {
    title: "Friendly & expert",
    icon: "flaticon-forex-Layer_1-13",
  },
  {
    title: "Demo account",
    icon: "flaticon-forex-Layer_1-14",
  },
  {
    title: "Quick support",
    icon: "flaticon-forex-Layer_1-15",
    delay: "450ms",
  },
  {
    title: "Best profit split",
    icon: "flaticon-forex-Layer_1-16",
    delay: "600ms",
  },
];

const ForexOne = () => {
  return (
    <section className="forex-one">
        <div
            className="forex-one_bg bg"
            style={{ backgroundImage: "url(/assets/images/background/3.jpg)" }}
        />
        <div className="auto-container">
            <div className="upper-content-box">
                <div className="sec-title light">
                    <div className="sub-title style-two mb-2">Why fodex</div>
                    <h2 className="tx-split-text split-in-left">
                    Few reason to <br /> choose this platform
                    </h2>
                </div>
                <div className="circle">
                    <div className="text-circle-box2">
                    <div className="outer-circle">
                        <div className="rotating-ring">
                        <svg viewBox="0 0 250 250">
                            <defs>
                            <path
                                id="textcircle"
                                d="M125,125 m-95,0 a95,95 0 1,1 190,0 a95,95 0 1,1 -190,0"
                            />
                            </defs>
                            <text>
                            <textPath href="#textcircle" startOffset="0%">
                                explore more • explore more • explore more •
                            </textPath>
                            </text>
                        </svg>
                        </div>

                        <div className="center-icon">
                        <i className="fal fa-arrow-up-right" />
                        </div>
                    </div>
                    </div>
                </div>
            </div>
            <div className="content">
                <ul
                    className="list-style-three wow fadeInUp"
                    data-wow-delay="150ms">
                    <li><i className="fa fa-check" /> Automated Trading</li>
                    <li><i className="fa fa-check" /> High-Frequency Trading</li>
                    <li><i className="fa fa-check" /> Technical Analysis</li>
                    <li><i className="fa fa-check" /> Shared Account</li>
                </ul>
                <div className="arrow">
                    <img
                    src="/assets/images/icons/arrow-2.svg"
                    alt="Arrow"
                    />
                </div>
                <div
                    className="forex-one_buttons wow fadeInUp"
                    data-wow-delay="300ms">
                    <Link href="#">
                    <i className="fa-brands fa-google-play fa-fw" />
                    Get in on <br />
                    <span>Google Play</span>
                    </Link>
                    <Link href="#">
                    <i className="fa-brands fa-apple" />
                    Get in on <br />
                    <span>App Store</span>
                    </Link>
                </div>
            </div>
            <div className="inner-container">
            <div className="row clearfix">
                {features.map((item, index) => (
                <div
                    key={index}
                    className="col-xl-3 col-lg-4 col-sm-6">
                    <div
                    className={`forex-block_one ${
                        index === features.length - 1 ? "last" : ""
                    }`}>
                    <div
                        className={`forex-block_one-inner ${
                        item.delay ? "wow fadeInUp" : ""
                        }`}
                        data-wow-delay={item.delay}>
                        <div className="icon">
                        <span className={item.icon} />
                        </div>
                        <div className="content-box">
                        <h5 className="title">{item.title}</h5>
                        <div className="text">
                            Find forex trading information
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>
    </section>
  );
};

export default ForexOne;
