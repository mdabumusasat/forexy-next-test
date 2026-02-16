"use client";
import React from "react";
import Link from "next/link";

export default function ContactSection() {
  return (
    <>
      <section className="contact-details">
        <div className="container">
          <div className="row">
            <div className="col-xl-7 col-lg-6">
              <div className="section-title mb-30">
                <h2 className="title split-text split-in-right">
                  Feel free to write
                </h2>
              </div>
              <form id="contact_form" name="contact_form">
                <div className="row">
                  <div className="col-sm-6 mb-3">
                    <input
                      name="form_name"
                      className="form-control"
                      type="text"
                      placeholder="Enter Name"
                    />
                  </div>
                  <div className="col-sm-6 mb-3">
                    <input
                      name="form_email"
                      className="form-control"
                      type="email"
                      placeholder="Enter Email"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-sm-6 mb-3">
                    <input
                      name="form_subject"
                      className="form-control"
                      type="text"
                      placeholder="Enter Subject"
                    />
                  </div>
                  <div className="col-sm-6 mb-3">
                    <input
                      name="form_phone"
                      className="form-control"
                      type="text"
                      placeholder="Enter Phone"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <textarea
                    name="form_message"
                    className="form-control"
                    rows={7}
                    placeholder="Enter Message"
                  ></textarea>
                </div>
                <div className="mb-5">
                  <button type="submit" className="theme-btn btn-style-one mb-2 mb-sm-0 me-2" data-loading-text="Please wait...">
                    <i className="icon-left fa fa-arrow-right"></i>
                    <span className="btn-title">Send message</span>
                    <i className="icon-right fa fa-arrow-right"></i>
                  </button>
                  <button type="reset" className="theme-btn btn-style-two" data-loading-text="Please wait...">
                    <i className="icon-left fa fa-arrow-right"></i>
                    <span className="btn-title">Reset</span>
                    <i className="icon-right fa fa-arrow-right"></i>
                  </button>
                </div>
              </form>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="contact-details__right">
                <div className="section-title mb-30">
                  <h2 className="title split-text split-in-right">
                    Get in touch with us
                  </h2>
                  <div className="text mt-3">
                    Lorem ipsum is simply free text available dolor sit amet consectetur notted adipisicing elit sed do eiusmod tempor incididunt simply dolore magna.
                  </div>
                </div>
                <ul className="list-unstyled contact-details__info space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="icon">
                      <span className="lnr-icon-phone-plus"></span>
                    </div>
                    <div className="text">
                      <h4>Have any question?</h4>
                      <Link href="#">
                        <span>Free</span> +92 (020)-9850
                      </Link>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="icon">
                      <span className="lnr-icon-envelope1"></span>
                    </div>
                    <div className="text">
                      <h4>Write email</h4>
                      <Link href="#">
                        needhelp@company.com
                      </Link>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="icon">
                      <span className="lnr-icon-location"></span>
                    </div>
                    <div className="text">
                      <h4>Visit anytime</h4>
                      <span>66 Brooklyn Golden Street, New York</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <iframe  className="map w-100" src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
      </section>
    </>
  );
}
