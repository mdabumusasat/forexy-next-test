"use client";
import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const BannerTwo = () => {
  return (
    <section className="banner-two">
      <div className="color-layer"></div>
      <div
        className="pattern-layer"
        style={{ backgroundImage: "url(/assets/images/banner/pattern-1.png)" }}
      />
      <div
        className="pattern-layer-two"
        style={{ backgroundImage: "url(/assets/images/banner/pattern-2.png)" }}
      />
      <div
        className="graph-layer icon-bounce"
        style={{ backgroundImage: "url(/assets/images/banner/graph-1.png)" }}
      />
      <div
        className="shadow-layer"
        style={{ backgroundImage: "url(/assets/images/banner/shadow-3.png)" }}
      />
      <div className="inner-container">
        <Swiper
          className="banner-swiper"
          modules={[Navigation]}
          loop
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <BannerSlide />
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <BannerSlide />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default BannerTwo;

/* =============================
   Reusable Slide Component
============================= */

const BannerSlide = () => {
  return (
    <div className="banner-slide">
      <div className="auto-container">
        <div className="outer-box">
          <div className="inner-box">
            <div className="row">
              <div className="col-xl-5">
                <div className="image-column">
                  <div className="inner-column">
                    <div
                      className="shadow-layer-two"
                      style={{
                        backgroundImage:
                          "url(/assets/images/banner/shadow-4.png)",
                      }}
                    />
                    <figure className="image d-none d-xl-block">
                      <img
                        src="/assets/images/banner/image-1.png"
                        alt="Banner Image"
                      />
                    </figure>
                  </div>
                </div>
              </div>
              <div className="col-xl-7">
                <div className="content-column">
                  <div className="inner-column">
                    <h1 className="title animate-2">
                      Powerful <span>Market</span> Insights
                    </h1>
                    <div className="text animate-3">
                      Setting the standard in global online forex trading with
                      <br />
                      innovation, trust, and expertise.
                    </div>
                    <div className="btn-box animate-4">
                      <Link
                        href="/page-contact"
                        className="theme-btn btn-style-one">
                        <i className="icon-left fa fa-arrow-right" />
                        <span className="btn-title">Start a project</span>
                        <i className="icon-right fa fa-arrow-right" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom-box">
          <div className="text">
            <div className="count-box">
              <span className="count-text">2.8</span>
              <sub>b</sub>
            </div>
          </div>
          <div className="market">
            Market <br /> capitalization
          </div>
          <div className="icon flaticon-forex-Layer_1-20"></div>
        </div>
      </div>
    </div>
  );
};
