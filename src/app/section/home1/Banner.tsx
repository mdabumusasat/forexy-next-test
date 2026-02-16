'use client';

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const BannerSection = () => {
  return (
    <section className="banner-section">
      <div
        className="shadow-1"
        style={{ backgroundImage: "url(/assets/images/banner/shadow-1.png)" }}
      ></div>
      <div
        className="shadow-2"
        style={{ backgroundImage: "url(/assets/images/banner/shadow-2.png)" }}
      ></div>
      <div className="auto-container">
        <div className="inner-container">
          <div className="banner-info">
            <div className="banner-info_inner">
              <div className="left-box">
                <div className="text">
                  <i>
                    <img src="/assets/images/banner/vector-3.svg" alt="vector" />
                  </i>
                  Trade with Confidence – Get Funded Today
                </div>
              </div>
              <div className="right-box">
                4.6
                <div className="banner-rating">
                  <span className="fa fa-star"></span>
                  <span className="fa fa-star"></span>
                  <span className="fa fa-star"></span>
                  <span className="fa fa-star"></span>
                  <span className="fa fa-star"></span>
                </div>
                <i>Top-Rated by 5 Million Traders</i>
              </div>
            </div>
          </div>
          <Swiper
            className="banner-swiper"
            modules={[Navigation]}
            loop
            navigation={{
              prevEl: ".swiper-button-prev",
              nextEl: ".swiper-button-next",
            }}>
            <SwiperSlide className="banner-slide">
              <div className="outer-box">
                <div className="inner-box">
                  <div className="bg bg-slide-1"></div>
                  <div className="row">
                    <div className="col-xl-8">
                      <div className="content-column">
                        <div className="inner-column">
                          <h1 className="title animate-2">
                            Best Tools <br />
                            for <span>successful</span> Trading
                          </h1>
                          <div className="text animate-3">
                            An award-winning CEO agency with disciplines in
                            digital marketing and website development. Focused
                            understanding.
                          </div>
                          <div className="btn-box animate-4">
                            <Link
                              href="/page-about"
                              className="theme-btn btn-style-one">
                              <i className="icon-left fa fa-arrow-right"></i>
                              <span className="btn-title">Start trading</span>
                              <i className="icon-right fa fa-arrow-right"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4">
                      <div className="image-column">
                        <div className="inner-column">
                          <div className="text-circle-box">
                            <div className="outer-circle">
                              <div className="rotating-ring">
                                <svg viewBox="0 0 250 250">
                                  <defs>
                                    <path
                                      id="textcircle1"
                                      d="M125,125 m-95,0 a95,95 0 1,1 190,0 a95,95 0 1,1 -190,0"
                                    />
                                  </defs>
                                  <text>
                                    <textPath href="#textcircle1">
                                      explore more • explore more • explore more •
                                    </textPath>
                                  </text>
                                </svg>
                              </div>
                              <div className="center-icon">
                                <i className="fal fa-arrow-up-right"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide className="banner-slide">
              <div className="outer-box">
                <div className="inner-box">
                  <div className="bg bg-slide-1"></div>
                  <div className="row">
                    <div className="col-xl-8">
                      <div className="content-column">
                        <div className="inner-column">
                          <h1 className="title animate-2">
                            Best Tools <br />
                            for <span>successful</span> Trading
                          </h1>
                          <div className="text animate-3">
                            An award-winning CEO agency with disciplines in
                            digital marketing and website development. Focused
                            understanding.
                          </div>
                          <div className="btn-box animate-4">
                            <Link
                              href="/page-about"
                              className="theme-btn btn-style-one">
                              <i className="icon-left fa fa-arrow-right"></i>
                              <span className="btn-title">Start trading</span>
                              <i className="icon-right fa fa-arrow-right"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-4">
                      <div className="image-column">
                        <div className="inner-column">
                          <div className="text-circle-box">
                            <div className="outer-circle">
                              <div className="rotating-ring">
                                <svg viewBox="0 0 250 250">
                                  <defs>
                                    <path id="textcircle"
                                      d="M125,125 m-95,0 a95,95 0 1,1 190,0 a95,95 0 1,1 -190,0" />
                                  </defs>
                                  <text>
                                    <textPath href="#textcircle" startOffset="0%">
                                      explore more • explore more • explore more •
                                    </textPath>
                                  </text>
                                </svg>
                              </div>
                              <div className="center-icon">
                                <i className="fal fa-arrow-up-right"></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
          <div className="nav-box">
            <div className="swiper-button-prev">
              <span className="icon fa fa-angle-left"></span>
            </div>
            <div className="swiper-button-next">
              <span className="icon fa fa-angle-right"></span>
            </div>
          </div>
          <div className="bottom-box">
            <div className="vector-icon">
              <img src="/assets/images/banner/vector-2.svg" alt="vector" />
            </div>
            <div className="text">
              No. of trades <br /> opened last month
            </div>
            <div className="totals">8 Million</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
