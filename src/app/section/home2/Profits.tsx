"use client";
import React, {useState} from "react";
import Link from "next/link";
import ModalVideo from 'react-modal-video';

type ProfitsSectionProps = {
  className?: string;
};

const ProfitsSection: React.FC<ProfitsSectionProps> = ({ className = "" }) => {
    const [isOpen, setOpen] = useState(false);
  return (
    <>
    <section className={`profits-one ${className}`}>
      <div
        className="profits-bg"
        style={{ backgroundImage: `url(/assets/images/background/profits-bg.png)` }}
      ></div>
      <div className="auto-container">
        <div className="inner-container">
          <div className="row clearfix">
            <div className="col-xl-6 d-none d-xl-block">
              <div className="image-column">
                <div className="inner-column">
                  <div className="image wow fadeInLeft" data-wow-delay="150ms">
                    <img src="/assets/images/resource/profit.png" alt="Profit" />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="content-column">
                <div className="inner-column">
                  <div className="sec-title">
                    <div className="sub-title mb-2">Withdraw easily</div>
                    <h2 className="tx-split-text split-in-left">
                      Unlock profits faster. <br /> Earn more, quicker
                    </h2>
                  </div>
                  <div className="profit-blocks">
                    <div className="row clearfix">
                      <div className="profit-block_one col-md-6">
                        <div
                          className="profit-block_one-inner wow fadeInUp"
                          data-wow-delay="150ms">
                          <div className="icon">
                            <i className="fa fa-check"></i>
                          </div>
                          <div className="content-box">
                            <h5 className="title">Bank transfer</h5>
                            <div className="text">
                              Turpis egestas pretiu enean pharetra magna ac
                              placerat amet. Sit amet luctus.
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="profit-block_one col-md-6">
                        <div
                          className="profit-block_one-inner wow fadeInUp"
                          data-wow-delay="300ms">
                          <div className="icon">
                            <i className="fa fa-check"></i>
                          </div>
                          <div className="content-box">
                            <h5 className="title">Transfer to wallet</h5>
                            <div className="text">
                              Turpis egestas pretiu enean pharetra magna ac
                              placerat amet. Sit amet luctus.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="btn-box animate-4 wow fadeInUp"
                    data-wow-delay="450ms">
                    <Link href="/page-about" className="theme-btn btn-style-three">
                      <i className="icon-left fa fa-arrow-right"></i>
                      <span className="btn-title">Start a project</span>
                      <i className="icon-right fa fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="forex-box"
            style={{ backgroundImage: `url(/assets/images/background/forex-bg.jpg)` }}>
            <div className="image icon-bounce">
              <img src="/assets/images/resource/fodex.png" alt="Fodex" />
            </div>
            <div className="forex-play-box">
              <div className="arrow">
                <img src="/assets/images/icons/arrow-4.svg" alt="Arrow" />
              </div>
              <a
                className="play-now-two"
                onClick={() => setOpen(true)}
                data-fancybox="gallery"
                data-caption="">
                <i className="icon fa-solid fa-play"></i>
                <span className="ripple"></span>
              </a>
              <div className="play">PLAY VIDEO</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="Fvae8nxzVz4" onClose={() => setOpen(false)} />
    </>
  );
};

export default ProfitsSection;
