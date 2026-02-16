"use client";
import React from "react";
import Link from "next/link";

const newsData = [
  {
    id: 1,
    image: "/assets/images/resource/news-1.jpg",
    delay: "100ms",
  },
  {
    id: 2,
    image: "/assets/images/resource/news-2.jpg",
    delay: "150ms",
  },
  {
    id: 3,
    image: "/assets/images/resource/news-3.jpg",
    delay: "200ms",
  },
  {
    id: 4,
    image: "/assets/images/resource/news-2.jpg",
    delay: "250ms",
  },
  {
    id: 5,
    image: "/assets/images/resource/news-3.jpg",
    delay: "300ms",
  },
  {
    id: 6,
    image: "/assets/images/resource/news-1.jpg",
    delay: "350ms",
  },
];

const NewsSection = () => {
  return (
    <section className="news-section pt-120 pt-md-80">
      <div className="auto-container">
        <div className="row clearfix">
          {newsData.map((news) => (
            <div className="col-lg-4 col-md-6" key={news.id}>
              <div className="news-block_one">
                <div
                  className="inner-box wow fadeInUp"
                  data-wow-delay={news.delay}>
                  <div className="image-box">
                    <Link href="/news-details">
                      <img src={news.image} alt="News" />
                      <img src={news.image} alt="News Hover" />
                    </Link>
                  </div>
                  <div className="content-box">
                    <div className="info-box">
                      <div className="date">
                        20 <span>may</span>
                      </div>
                      <ul className="meta">
                        <li>
                          <i className="fa fa-user"></i> admin
                        </li>
                        <li>
                          <i className="fa fa-comments"></i> 30 Comments
                        </li>
                        <li>
                          <i className="fa fa-share-alt"></i>
                        </li>
                      </ul>
                    </div>
                    <h4 className="title">
                      <Link href="/news-details">
                        Fixed vs floating exchange rates main differences
                      </Link>
                    </h4>
                    <div className="text">
                      Demoralized by charms pleasure of the they cannot and
                      trouble.
                    </div>
                    <Link
                      href="/news-details"
                      className="theme-btn btn-style-five">
                      <i className="icon-left fa fa-arrow-right"></i>
                      <span className="btn-title">Read More</span>
                      <i className="icon-right fa fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
