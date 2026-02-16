"use client";
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div
        className="main-footer_pattern bg"
        style={{ backgroundImage: "url(/assets/images/background/footer-bg.png)" }}
      />
      <div className="auto-container">
        <div className="upper-box">
          <div className="newsltr-content-box">
            <h4>
              Subscribe to our newsletter & be informed <br />
              about news and offers
            </h4>
            <div className="newsletter-box ms-xl-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}>
                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required
                  />
                  <button type="submit" className="theme-btn fa fa-arrow-right" />
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="widgets-section">
          <div className="row clearfix">
            <div className="big-column col-lg-4 col-md-12">
              <div className="footer_column">
                <div className="footer-widget logo-widget">
                  <div className="footer-logo">
                    <Link href="/">
                      <img
                        src="/assets/images/logo.png"
                        alt="Logo"
                      />
                    </Link>
                  </div>
                  <p className="footer-text">
                    Phasellus ultricies aliquam volutpat ullam corper laoreet
                    neque, a lacinia curabitur lacinia mollis
                  </p>
                  <div className="btn-box mt-30">
                    <Link href="/page-contact" className="theme-btn btn-style-four">
                      <i className="icon-left fa fa-arrow-right" />
                      <span className="btn-title">Open your account</span>
                      <i className="icon-right fa fa-arrow-right" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="big-column col-lg-8 col-md-12">
              <div className="inner-column">
                <div className="row clearfix">
                  <div className="column col-lg-4 col-md-4">
                    <div className="footer-widget links-widget">
                      <h6 className="footer-title">Links</h6>
                      <ul className="footer-list">
                        <li><Link href="#">Trading Tools</Link></li>
                        <li><Link href="#">Pricing List</Link></li>
                        <li><Link href="#">Account Types</Link></li>
                        <li><Link href="#">MT4 Platform</Link></li>
                        <li><Link href="#">Mobile App</Link></li>
                        <li><Link href="#">Policies</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="column col-lg-4 col-md-4">
                    <div className="footer-widget links-widget">
                      <h6 className="footer-title">Explore</h6>
                      <ul className="footer-list">
                        <li><Link href="/page-about">About Us</Link></li>
                        <li><Link href="#">Careers</Link></li>
                        <li><Link href="#">Meet Our Team</Link></li>
                        <li><Link href="#">Process</Link></li>
                        <li><Link href="#">Mission & Vision</Link></li>
                        <li><Link href="#">Faq’s</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="column col-lg-4 col-md-4">
                    <div className="footer-widget links-widget">
                      <h6 className="footer-title">Download App</h6>
                      <div className="footer-buttons">
                        <Link href="#">
                          <i className="fa-brands fa-google-play" />
                          Get it on <br />
                          <span>Google Play</span>
                        </Link>
                        <Link href="#">
                          <i className="fa-brands fa-apple" />
                          Get it on <br />
                          <span>App Store</span>
                        </Link>
                      </div>
                      <ul className="footer-contact_list">
                        <li>
                          <i className="fa fa-envelope" />
                          <Link href="mailto:info@example.com">
                            info@example.com
                          </Link>
                        </li>
                        <li>
                          <i className="fa fa-phone" />
                          <Link href="tel:+20866660112">
                            +208-6666-0112
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="content-box">
            <div className="copyright">
              © All Copyright 2026 by kodesolution.com
            </div>
            <div className="footer_socials">
              <Link href="https://facebook.com" target="_blank">
                <i className="fa-brands fa-facebook-f" />
              </Link>
              <Link href="https://twitter.com" target="_blank">
                <i className="fa-brands fa-x-twitter" />
              </Link>
              <Link href="https://youtube.com" target="_blank">
                <i className="fa-brands fa-youtube" />
              </Link>
              <Link href="https://instagram.com" target="_blank">
                <i className="fa-brands fa-instagram" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
