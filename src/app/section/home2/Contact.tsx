"use client";
import React from "react";
import Link from "next/link";

const clientLogos = [
  "/assets/images/clients/1.png",
  "/assets/images/clients/2.png",
  "/assets/images/clients/3.png",
  "/assets/images/clients/4.png",
  "/assets/images/clients/5.png",
];

const supportBoxes = [
  {
    title: "24/7 support",
    icon: "flaticon-forex-Layer_1-15",
    delay: 150,
    link: "/page-contact",
  },
  {
    title: "Expert Member",
    icon: "flaticon-forex-Layer_1-13",
    delay: 300,
    link: "/page-contact",
  },
];

const contactUsers = [
  "/assets/images/resource/author-2.png",
  "/assets/images/resource/author-3.png",
  "/assets/images/resource/author-4.png",
  "/assets/images/resource/author-5.png",
];

const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="auto-container">
        <div className="inner-container wow fadeInUp" data-wow-delay="150ms">
          <div
            className="contact-shadow"
            style={{ backgroundImage: "url(/assets/images/background/contact-shadow.png)" }}
          ></div>
          <div className="client-section">
            <div className="outer-box">
              <div className="title-box">
                <h5 className="title tx-split-text split-in-left">
                  Trusted By <br /> Top Companies
                </h5>
                <i className="icon fa fa-arrow-up-right"></i>
              </div>
              <div className="marquee-box">
                <div className="marquee">
                  {Array(3)
                    .fill(null)
                    .map((_, idx) =>
                      clientLogos.map((logo, i) => (
                        <div className="client-block" key={`${idx}-${i}`}>
                          <div className="inner-box">
                            <figure className="image">
                              <img src={logo} alt={`Client ${i + 1}`} />
                            </figure>
                          </div>
                        </div>
                      ))
                    )}
                </div>
              </div>
            </div>
          </div>
          <div className="row clearfix">
            <div className="col-lg-6">
              <div className="info-column">
                <div className="inner-column">
                  <div className="sec-title light">
                    <div className="sub-title style-two mb-2">contact with us</div>
                    <h2 className="tx-split-text split-in-left">
                      Have issues? let’s talk <br /> with fodex team
                    </h2>
                    <div className="text">
                      Pellentesque egestas orci felis, eu maximus metus vulputate sit amet <br />
                      curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.
                    </div>
                  </div>
                  {supportBoxes.map((box, idx) => (
                    <div className="support-box" key={idx}>
                      <div
                        className="support-box_inner wow fadeInUp"
                        data-wow-delay={`${box.delay}ms`}>
                        <div className="content-box">
                          <div className="icon">
                            <span className={box.icon}></span>
                          </div>
                          <h5 className="title">{box.title}</h5>
                        </div>
                        <Link href={box.link} className="arrow fa fa-arrow-right"></Link>
                      </div>
                    </div>
                  ))}
                  <div className="image-box wow fadeInUp" data-wow-delay="150ms">
                    <img
                      src="/assets/images/resource/contact.png"
                      alt="Contact"
                    />
                    <div className="contact-users">
                      <ul className="content-box">
                        {contactUsers.map((user, idx) => (
                          <li key={idx}>
                            <img src={user} alt={`User ${idx + 1}`} />
                          </li>
                        ))}
                      </ul>
                      <i>1.5k Happy Users</i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="form-column">
                <div className="inner-column">
                  <div className="contact-form wow fadeInUp" data-wow-delay="150ms">
                    <form method="post" action="#" id="contact-form">
                      <div className="row clearfix">
                        <div className="form-group col-lg-12">
                          <input type="text" name="username" placeholder="Full Name" required />
                        </div>
                        <div className="form-group col-md-6">
                          <input type="email" name="email" placeholder="Email Address" required />
                        </div>
                        <div className="form-group col-md-6">
                          <input type="text" name="phone" placeholder="Phone" required />
                        </div>
                        <div className="form-group col-lg-12">
                          <input type="text" name="subject" placeholder="I’m looking for" required />
                        </div>
                        <div className="form-group col-lg-12">
                          <textarea name="message" placeholder="Your Message"></textarea>
                        </div>
                        <div className="form-group col-lg-12">
                          <button
                            type="submit"
                            className="theme-btn btn-style-one"
                            data-loading-text="Please wait...">
                            <i className="icon-left fa fa-arrow-right"></i>
                            <span className="btn-title">Send message</span>
                            <i className="icon-right fa fa-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
