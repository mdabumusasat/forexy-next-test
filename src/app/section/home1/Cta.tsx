'use client';
import React from "react";
import Link from "next/link";

const CTASection = () => {
  return (
    <section
      className="cta-section"
      style={{ backgroundImage: "url(/assets/images/background/cta-bg.jpg)" }}
    >
      <div
        className="cta-pattern"
        style={{ backgroundImage: "url(/assets/images/background/cta-1.png)" }}
      ></div>
      <div className="auto-container">
        <div className="row clearfix">
          {/* Content Column */}
          <div className="col-lg-7">
            <div className="content-column">
              <div className="inner-column wow fadeInUp" data-wow-delay="150ms">
                <div className="sec-title light">
                  <div className="sub-title style-two">Get it now for free</div>
                  <h2 className="tx-split-text split-in-left">
                    Trade forex & crypto from <br /> your phone
                  </h2>
                </div>
                <div className="cta-buttons">
                  <Link href="#" className="google-play-btn">
                    <i className="fa-brands fa-google-play fa-fw"></i>
                    Get in on <br />
                    <span>Google Play</span>
                  </Link>
                  <Link href="#" className="app-store-btn">
                    <i className="fa-brands fa-apple"></i>
                    Get in on <br />
                    <span>App Store</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-5">
            <div className="image-column">
              <div className="inner-column">
                <div
                  className="cta-shadow"
                  style={{ backgroundImage: "url(/assets/images/background/cta-shadow.png)" }}
                ></div>
                <div className="circle"></div>
                <div className="free icon-bounce">
                  get <br /> free <br /> 1 usd
                </div>
                <div className="image wow fadeInRight" data-wow-delay="300ms">
                  <img src="/assets/images/resource/app-1.png" alt="App Preview" />
                </div>
                <div className="bar-code icon-bounce">
                  <img src="/assets/images/icons/bar-code.png" alt="QR Code" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
