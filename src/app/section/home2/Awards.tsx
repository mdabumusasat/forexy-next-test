"use client";
import React from "react";
import Link from "next/link";

type Award = {
  year: number;
  title: string;
  iconSrc: string;
  delay: number; 
};

const awards: Award[] = [
  { year: 1998, title: "Top Forex Dubai Expo Award", iconSrc: "/assets/images/icons/awards.png", delay: 150 },
  { year: 2010, title: "Top Forex Dubai Expo Award", iconSrc: "/assets/images/icons/awards.png", delay: 300 },
  { year: 2016, title: "Top Forex Dubai Expo Award", iconSrc: "/assets/images/icons/awards.png", delay: 450 },
  { year: 2021, title: "Top Forex Dubai Expo Award", iconSrc: "/assets/images/icons/awards.png", delay: 600 },
];

const AwardsSection = () => {
  return (
    <section className="awards-one">
      <div className="auto-container">
        <div className="inner-container">
          <div className="row clearfix">
            <div className="col-xl-5">
              <div className="title-column mb-5 mb-xl-0">
                <div className="inner-column wow fadeInUp" data-wow-delay="150ms">
                  <div className="sec-title">
                    <div className="sub-title mb-2">fodex awards</div>
                    <h2 className="tx-split-text split-in-left">
                      We’re celebrating excellence through our awards
                    </h2>
                    <div className="text">
                      Bring to the table win-win survival strategies to ensure proactive domination. At the end of the day, going forward, a new normal that has evolved.
                    </div>
                  </div>
                  <div className="awards-info">
                    <div className="text">Account that suits your trading <br /> styles</div>
                    <div>
                      <div className="award-block_one mb-20">
                        <div className="icon"><i className="flaticon-forex-booking-1"></i></div>
                        <h5 className="title">Easier & faster <br /> trading</h5>
                      </div>
                      <div className="award-block_one">
                        <div className="icon"><i className="flaticon-forex-Layer_1-4"></i></div>
                        <h5 className="title">Our users 100% <br /> satisfied</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-7">
              <div className="content-column">
                <div className="inner-column">
                  {awards.map((award) => (
                    <div className="award-block_two" key={award.year}>
                      <div
                        className="award-block_two-inner wow fadeInUp"
                        data-wow-delay={`${award.delay}ms`} >
                        <div className="small-year">
                          <div className="features-count">{award.year}</div>
                          <span>
                            <img
                              src={award.iconSrc}
                              alt={`Award ${award.year}`}
                            />
                          </span>
                        </div>
                        <div className="content-box">
                          <div className="year">{award.year}</div>
                          <div className="text">{award.title}</div>
                          <Link href="/page-contact" className="arrow theme-btn">
                            <i className="fa-classic fa-solid fa-arrow-right fa-fw"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
