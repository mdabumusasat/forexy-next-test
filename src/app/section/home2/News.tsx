"use client";
import React from "react";
import Link from "next/link";

type NewsItem = {
  id: number;
  date: string;
  month: string;
  title: string;
  text: string;
  image: string;
  delay: number;
  comments?: number;
  author?: string;
};

const newsItems: NewsItem[] = [
  {
    id: 1,
    date: "20",
    month: "may",
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    image: "/assets/images/resource/news-1.jpg",
    delay: 150,
    comments: 30,
    author: "admin",
  },
  {
    id: 2,
    date: "20",
    month: "may",
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    image: "/assets/images/resource/news-2.jpg",
    delay: 300,
    comments: 30,
    author: "admin",
  },
  {
    id: 3,
    date: "20",
    month: "may",
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    image: "/assets/images/resource/news-3.jpg",
    delay: 450,
    comments: 30,
    author: "admin",
  },
  {
    id: 4,
    date: "20",
    month: "may",
    title: "Fixed vs floating exchange rates main differences",
    text: "Demoralized by charms pleasure of the they cannot and trouble.",
    image: "/assets/images/resource/news-4.jpg",
    delay: 600,
    comments: 30,
    author: "admin",
  },
];

const NewsSection = () => {
  return (
    <section className="news-section style-two">
      <div className="auto-container">
        <div className="sec-title centered">
          <div className="sub-title mb-2">news & Blog</div>
          <h2 className="tx-split-text split-in-left">From news room</h2>
        </div>
        <div className="row clearfix">
          {newsItems.map((news) => (
            <div className="col-xl-3 col-md-6" key={news.id}>
              <div className="news-block_one">
                <div className="inner-box wow fadeInUp" data-wow-delay={`${news.delay}ms`}>
                  <div className="image-box">
                    <Link href="/news-details">
                      <img src={news.image} alt={news.title} />
                      <img src={news.image} alt={news.title} />
                    </Link>
                  </div>
                  <div className="content-box">
                    <div className="info-box">
                      <div className="date">
                        {news.date} <span>{news.month}</span>
                      </div>
                      <ul className="meta">
                        {news.author && (
                          <li>
                            <i className="fa fa-user"></i>
                            {news.author}
                          </li>
                        )}
                        {news.comments !== undefined && (
                          <li>
                            <i className="fa fa-comments"></i>
                            {news.comments} Comment
                          </li>
                        )}
                        <li>
                          <i className="fa fa-share-alt"></i>
                        </li>
                      </ul>
                    </div>
                    <h4 className="title">
                      <Link href="/news-details">{news.title}</Link>
                    </h4>
                    <div className="text">{news.text}</div>
                    <Link href="/news-details" className="theme-btn btn-style-five">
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
