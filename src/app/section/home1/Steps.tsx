'use client';
import React, { useState } from "react";
import ModalVideo from 'react-modal-video';
import Link from "next/link";

const stepsData = [
  {
    id: 1,
    title: "Open your account",
    text: "The a long established fact that a reader will be distracted the readable content of page when looking at layout the point of using lorem Ipsum less normal distribution of letters.",
    btnText: "Open an a/c"
  },
  {
    id: 2,
    title: "Analyse the Market",
    text: "The a long established fact that a reader will be distracted the readable content of page when looking at layout the point of using lorem Ipsum less normal distribution of letters.",
    btnText: "Open an a/c"
  },
  {
    id: 3,
    title: "Trade & make money",
    text: "The a long established fact that a reader will be distracted the readable content of page when looking at layout the point of using lorem Ipsum less normal distribution of letters.",
    btnText: "Open an a/c"
  }
];

const StepsSection = () => {
  const [isOpen, setOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  return (
    <>
    <section className="steps-section">
      <div className="steps-one_bg bg" style={{ backgroundImage: "url(/assets/images/background/step-bg.png)" }}></div>
      <div className="auto-container">
        <div className="row clearfix">
          <div className="col-lg-4">
            <div className="title-column">
              <div className="inner-column">
                <div className="sec-title">
                  <div className="sub-title style-three mb-2">how it works</div>
                  <h2 className="tx-split-text split-in-left">
                    Learn in 3 easy steps how to start trading
                  </h2>
                  <div className="text">
                    Pellentesque egestas orci felis, eu maximus metus vulputate
                    sit amet curabitur pulvinar nisi mauris, eget ultricies enim
                    dignissim blandit.
                  </div>
                </div>
                <div className="steps-play-box">
                  <div className="arrow d-none d-xl-block">
                    <img src="/assets/images/icons/arrow-1.svg" alt="Arrow" />
                  </div>
                  <a
                    className="play-now-two"
                    onClick={() => setOpen(true)}
                    data-fancybox="gallery">
                    <i className="icon fa-solid fa-play"></i>
                    <span className="ripple"></span>
                  </a>
                  <div className="play">PLAY VIDEO</div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="title-column">
              <div className="outer-box">
                {stepsData.map((step) => (
                  <div
                    key={step.id}
                    className={`step-block_one ${activeStep === step.id ? "active" : "inactive"}`}
                    onClick={() => setActiveStep(step.id)}
                    style={{ cursor: "pointer" }}>
                    <div className="inner-box">
                      <div className="steps-block_one-bg bg" style={{ backgroundImage: "url(/assets/images/background/step-bg-1.png)" }}></div>
                      <div className="content-box">
                        <div className="post-number">
                          <span>{step.id.toString().padStart(2, "0")}</span>
                        </div>
                        <div className="icon">
                          <span className="flaticon-forex-Layer_1-2"></span>
                        </div>
                        <h4 className="title">
                          <Link href="/page-contact">{step.title}</Link>
                        </h4>

                        {activeStep === step.id && (
                          <>
                            <div className="text">{step.text}</div>
                            <div className="btn-box">
                              <Link href="/page-contact" className="theme-btn btn-style-one">
                                <i className="icon-left fa fa-arrow-right"></i>
                                <span className="btn-title">{step.btnText}</span>
                                <i className="icon-right fa fa-arrow-right"></i>
                              </Link>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="content-box-hover">
                        <div className="content-box-number">{step.id}</div>
                        <h4 className="title">
                          <Link href="/page-contact">{step.title}</Link>
                        </h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="Fvae8nxzVz4" onClose={() => setOpen(false)} />
    </>
  );
};

export default StepsSection;
