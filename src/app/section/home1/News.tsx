'use client';
import React from "react";
import Link from "next/link";

const newsData = [
  {
    id: 1,
    img: "/assets/images/resource/news-1.jpg",
    date: "20",
    month: "may",
    author: "admin",
    comments: 30,
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    link: "/news-details"
  },
  {
    id: 2,
    img: "/assets/images/resource/news-2.jpg",
    date: "20",
    month: "may",
    author: "admin",
    comments: 30,
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    link: "/news-details"
  },
  {
    id: 3,
    img: "/assets/images/resource/news-3.jpg",
    date: "20",
    month: "may",
    author: "admin",
    comments: 30,
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    link: "/news-details"
  },
];

const NewsSection = () => {
  return (
    <section className="news-section">
      <div className="auto-container">
        <div className="sec-title centered">
          <div className="sub-title mb-2">news & Blog</div>
          <h2 className="tx-split-text split-in-left">From news room</h2>
        </div>
        <div className="row clearfix">
          {newsData.map((news, index) => (
            <div key={news.id} className="col-lg-4 col-md-6 col-sm-12">
              <div className="news-block_one">
                <div className="inner-box wow fadeInUp" data-wow-delay={`${150 + index * 150}ms`}>
                  <div className="image-box">
                    <Link href={news.link}>
                      <img src={news.img} alt={news.title} />
                      <img src={news.img} alt={news.title} />
                    </Link>
                  </div>
                  <div className="content-box">
                    <div className="info-box">
                      <div className="date">
                        {news.date} <span>{news.month}</span>
                      </div>
                      <ul className="meta">
                        <li><i className="fa fa-user"></i>{news.author}</li>
                        <li><i className="fa fa-comments"></i>{news.comments} Comments</li>
                        <li><i className="fa fa-share-alt"></i></li>
                      </ul>
                    </div>
                    <h4 className="title">
                      <Link href={news.link}>{news.title}</Link>
                    </h4>
                    <div className="text">{news.text}</div>
                    <Link href={news.link} className="theme-btn btn-style-five">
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
