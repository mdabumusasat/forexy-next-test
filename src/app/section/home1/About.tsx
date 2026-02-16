'use client';

import React from "react";
import Link from "next/link";

const AboutSection = () => {
  return (
    <section
      className="about-section"
      style={{ backgroundImage: "url(/assets/images/resource/about-1_bg.png)" }}>
      <div
        className="about-shadow-1"
        style={{ backgroundImage: "url(/assets/images/resource/about-shadow.png)" }}
      ></div>
      <div
        className="about-shadow-2"
        style={{ backgroundImage: "url(/assets/images/resource/about-shadow_1.png)" }}
      ></div>
      <div className="title_box">
        <div className="auto-container">
          <div className="sec-title light z-1">
            <div className="sub-title mb-2">About Us</div>
            <h2 className="tx-split-text split-in-left">
              Fast markets demand <br /> steady partners
            </h2>
          </div>
        </div>
      </div>
      <div className="contents_box">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="column col-lg-9">
              <div className="row clearfix">
                <div
                  className="col-lg-6 col-md-10 wow fadeInLeft"
                  data-wow-delay="300ms">
                  <div className="image-column">
                    <div className="inner-column">
                      <div className="image-box">
                        <div className="circle-border"></div>
                        <figure className="image now-in-view">
                          <img
                            src="/assets/images/resource/about-1.jpg"
                            alt="About"
                          />
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="col-lg-6 wow fadeInRight"
                  data-wow-delay="300ms">
                  <div className="content-column">
                    <div className="inner-column">
                      <div className="about-one_text">
                        And you spend over half of it on non-core functions like
                        Following up for Payments or Writing Proposals from
                        scratch or sending Manual Updates to your Clients.
                      </div>
                      <ul className="list-style-two">
                        <li>
                          <i className="fa fa-check"></i>
                          Ultra fast trade execution
                        </li>
                        <li>
                          <i className="fa fa-check"></i>
                          Trading from a smartphone or tablet
                        </li>
                        <li>
                          <i className="fa fa-check"></i>
                          No dealing desk, no requotes
                        </li>
                      </ul>
                      <div className="about-one_options">
                        <div className="row clearfix">
                          <div className="col-md-6 col-lg-12">
                            <div className="app-one">
                              <div className="icon">
                                <span className="flaticon-forex-Frame-1"></span>
                              </div>
                              <div>Download android App</div>
                            </div>
                          </div>
                          <div className="col-md-6 col-lg-12">
                            <div className="app-one">
                              <div className="icon">
                                <span className="flaticon-forex-Frame"></span>
                              </div>
                              <div>Download App For IOS</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="about-one_button mb-3">
                        <Link
                          href="/page-about"
                          className="theme-btn btn-style-one">
                          <i className="icon-left fa fa-arrow-right"></i>
                          <span className="btn-title">Explore more</span>
                          <i className="icon-right fa fa-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="column col-lg-3 col-md-10">
              <ul className="list-style-three">
                <li>
                  <i className="fa fa-check"></i>
                  The Swing Trader
                </li>
                <li>
                  <i className="fa fa-check"></i>
                  Scalper
                </li>
                <li>
                  <i className="fa fa-check"></i>
                  Day Trader
                </li>
                <li>
                  <i className="fa fa-check"></i>
                  Position Trader
                </li>
              </ul>
              <div className="image-box_two now-in-view">
                <img
                  src="/assets/images/resource/about-2.jpg"
                  alt="About Secondary"
                />
              </div>
              <div className="about-one_stats">
                <img
                  src="/assets/images/resource/about-stats.png"
                  alt="Stats"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
