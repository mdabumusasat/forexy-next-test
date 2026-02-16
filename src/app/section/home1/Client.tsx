'use client';
import React from "react";

const clients = [
  "/assets/images/clients/1.png",
  "/assets/images/clients/2.png",
  "/assets/images/clients/3.png",
  "/assets/images/clients/4.png",
  "/assets/images/clients/5.png",
  "/assets/images/clients/1.png",
  "/assets/images/clients/2.png",
  "/assets/images/clients/3.png",
  "/assets/images/clients/4.png",
  "/assets/images/clients/5.png",
];

const ClientSection = () => {
  return (
    <section className="client-section">
      <div className="auto-container">
        <div className="outer-box">
          <div className="title-box">
            <h5 className="title tx-split-text split-in-left">
              Trusted By <br />Top Companies
            </h5>
            <i className="icon fa fa-arrow-up-right"></i>
          </div>

          <div className="marquee-box">
            <div className="marquee">
              {clients.map((logo, index) => (
                <div key={index} className="client-block">
                  <div className="inner-box">
                    <figure className="image">
                      <img src={logo} alt={`Client ${index + 1}`} />
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ClientSection;
