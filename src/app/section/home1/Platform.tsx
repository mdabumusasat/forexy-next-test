'use client';
import React, {useState} from "react";
import ModalVideo from 'react-modal-video';

const PlatformSection = () => {
    const [isOpen, setOpen] = useState(false);
  return (
    <>
    <section className="platform-section">
      <div
        className="platform-one_bg bg"
        style={{ backgroundImage: "url(/assets/images/background/platform-1.png)" }}
      ></div>
      <div
        className="platform-one_bg-2 bg"
        style={{ backgroundImage: "url(/assets/images/background/platform-2.png)" }}
      ></div>
      <div
        className="platform-one_bg-3 bg"
        style={{ backgroundImage: "url(/assets/images/background/platform-3.jpg)" }}
      ></div>
      <div className="auto-container">
        <div className="sec-title light">
          <div className="d-sm-flex justify-content-sm-between aligns-item-sm-center flex-sm-wrap">
            <div className="left-box">
              <div className="sub-title style-two mb-2">
                Why fodex
              </div>
              <h2 className="tx-split-text split-in-left">
                Few reason to <br /> choose this platform
              </h2>
            </div>
            <div className="right-box">
              <a
                onClick={() => setOpen(true)}
                className="play-now"
                data-fancybox="gallery"
                data-caption="">
                Play
                <i
                  className="icon fas fa-play p-0"
                  aria-hidden="true"
                ></i>
              </a>
              <span>
                Play this video for <br /> forex success
              </span>
            </div>
          </div>
        </div>
        <div className="row clearfix">
          <div className="col-lg-7">
            <div className="image-column">
              <div
                className="image w-100 wow fadeInUp"
                data-wow-delay="150ms">
                <img
                  src="/assets/images/resource/forex.jpg"
                  alt="Forex trading"/>
                <div className="guide-outer">
                  <div className="inner">
                    <h4>
                      Expert guidance <br />
                      for financial <br />
                      rise!
                    </h4>
                    <div className="text-right">
                      <span className="icon">
                        <img
                          src="/assets/images/icons/eye.svg"
                          alt="Eye icon"/>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="content-column">
              <div className="inner-column">
                <div className="platform-block_one">
                  <div
                    className="platform-block_one-inner wow fadeInUp"
                    data-wow-delay="150ms">
                    <div className="icon">
                      <span className="flaticon-forex-Layer_1-13"></span>
                    </div>
                    <div className="content-box">
                      <h5 className="title">
                        Friendly & expert
                      </h5>
                      <div className="text">
                        Pellentesque egestas orci felis, eu maximus
                        metus vulputate sit amet curabitur pulvinar
                        nisi mauris, eget ultricies enim dignissim
                        blandit.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="platform-block_one">
                  <div
                    className="platform-block_one-inner wow fadeInUp"
                    data-wow-delay="300ms">
                    <div className="icon">
                      <span className="flaticon-forex-Layer_1-14"></span>
                    </div>
                    <div className="content-box">
                      <h5 className="title">
                        Demo accounts
                      </h5>
                      <div className="text">
                        Pellentesque egestas orci felis, eu maximus
                        metus vulputate sit amet curabitur pulvinar
                        nisi mauris, eget ultricies enim dignissim
                        blandit.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="platform-block_one">
                  <div
                    className="platform-block_one-inner wow fadeInUp"
                    data-wow-delay="450ms">
                    <div className="icon">
                      <span className="flaticon-forex-Layer_1-15"></span>
                    </div>
                    <div className="content-box">
                      <h5 className="title">
                        Quick fast support
                      </h5>
                      <div className="text">
                        Pellentesque egestas orci felis, eu maximus
                        metus vulputate sit amet curabitur pulvinar
                        nisi mauris, eget ultricies enim dignissim
                        blandit.
                      </div>
                    </div>
                  </div>
                </div>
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

export default PlatformSection;
