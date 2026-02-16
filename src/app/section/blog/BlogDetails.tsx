"use client";
import React from "react";
import Link from "next/link";

const BlogDetails = () => {
  return (
    <section className="blog-details">
      <div className="container">
        <div className="row">
            <div className="col-xl-8 col-lg-7">
                <div className="blog-details__left">
                <div className="blog-details__img">
                    <img src="/assets/images/resource/news-details.jpg" alt="Blog" />
                    <div className="blog-details__date">
                    <span className="day">28</span>
                    <span className="month">Aug</span>
                    </div>
                </div>
                <div className="blog-details__content">
                    <ul className="list-unstyled blog-details__meta">
                    <li>
                        <Link href="/news-details">
                            <i className="fas fa-user-circle"></i> Admin
                        </Link>
                    </li>
                    <li>
                        <Link href="/news-details">
                            <i className="fas fa-comments"></i> 02 Comments
                        </Link>
                    </li>
                    </ul>
                    <h3 className="blog-details__title">
                        Delivering the best web design agency
                    </h3>
                    <p className="blog-details__text-2">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet pellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.</p>
                    <p className="blog-details__text-2">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet pellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.</p>
                    <p className="blog-details__text-2">Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est aliquet pellentesque vitae et nunc. Sed vitae leo vitae nisl pellentesque semper.</p>
                </div>
                <div className="blog-details__bottom">
                    <p className="blog-details__tags">
                        <span>Tags</span>
                        <Link href="/news-details">Business</Link>
                        <Link href="/news-details">Agency</Link>
                    </p>
                    <div className="blog-details__social-list">
                        <Link href="#"><i className="fa-brands fa-x-twitter"></i></Link>
                        <Link href="#"><i className="fab fa-facebook"></i></Link>
                        <Link href="#"><i className="fab fa-pinterest-p"></i></Link>
                        <Link href="#"><i className="fab fa-instagram"></i></Link>
                    </div>
                </div>
                <div className="nav-links">
                    <div className="prev">
                        <Link href="/news-details">
                            Bring to the table win-win survival strategies
                        </Link>
                    </div>
                    <div className="next">
                        <Link href="/news-details">
                            How to lead a healthy & well-balanced life
                        </Link>
                    </div>
                </div>
                <div className="comment-one">
                    <h3 className="comment-one__title">2 Comments</h3>
                    <div className="comment-one__single">
                    <div className="comment-one__image">
                        <img src="/assets/images/resource/author-2.jpg" alt="" />
                    </div>
                    <div className="comment-one__content">
                        <h3>Kevin Martin</h3>
                        <p>
                        Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.
                        </p>
                        <Link
                        href="/news-details"
                        className="theme-btn btn-style-one comment-one__btn px-2">
                        <i className="icon-left fa fa-arrow-right"></i>
                        <span className="btn-title">Reply</span>
                        <i className="icon-right fa fa-arrow-right"></i>
                        </Link>
                    </div>
                    </div>
                    <div className="comment-one__single">
                    <div className="comment-one__image">
                        <img src="/assets/images/resource/author-3.jpg" alt="" />
                    </div>
                    <div className="comment-one__content">
                        <h3>Sarah Albert</h3>
                        <p>
                        Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.
                        </p>
                        <Link
                        href="/news-details"
                        className="theme-btn btn-style-one comment-one__btn px-2">
                        <i className="icon-left fa fa-arrow-right"></i>
                        <span className="btn-title">Reply</span>
                        <i className="icon-right fa fa-arrow-right"></i>
                        </Link>
                    </div>
                    </div>
                    <div className="comment-form">
                    <h3 className="comment-form__title">Leave a Comment</h3>
                    <form>
                        <div className="row">
                        <div className="col-sm-6 mb-3">
                            <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Name"
                            />
                        </div>
                        <div className="col-sm-6 mb-3">
                            <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            />
                        </div>
                        </div>
                        <textarea
                        className="form-control mb-3"
                        rows={5}
                        placeholder="Enter Message"
                        ></textarea>
                        <button className="theme-btn btn-style-one">
                        <i className="icon-left fa fa-arrow-right"></i>
                        <span className="btn-title">Submit Comment</span>
                        <i className="icon-right fa fa-arrow-right"></i>
                        </button>
                    </form>
                    </div>
                </div>
                </div>
            </div>
            <div className="col-xl-4 col-lg-5">
                <div className="sidebar">
                    <div className="sidebar__single sidebar__search">
                        <form className="sidebar__search-form">
                        <input type="search" placeholder="Search here" />
                        <button type="submit">
                            <i className="lnr-icon-search"></i>
                        </button>
                        </form>
                    </div>
                    <div className="sidebar__single sidebar__post">
                        <h3 className="sidebar__title">Latest Posts</h3>
                        <ul className="sidebar__post-list list-unstyled">
                        {["news-1", "news-2", "news-3"].map((img, i) => (
                            <li key={i}>
                                <div className="sidebar__post-image">
                                    <img
                                    src={`/assets/images/resource/${img}.jpg`}
                                    alt=""
                                    />
                                </div>
                                <div className="sidebar__post-content">
                                    <h3>
                                        <span className="sidebar__post-content-meta">
                                            <i className="fas fa-user-circle"></i> Admin
                                        </span>
                                        <Link href="/news-details">
                                            You should know about business plan
                                        </Link>
                                    </h3>
                                </div>
                            </li>
                        ))}
                        </ul>
                    </div>
                    <div className="sidebar__single sidebar__category">
                        <h3 className="sidebar__title">Categories</h3>
                        <ul className="sidebar__category-list list-unstyled">
                            {[
                                "Business",
                                "Digital Agency",
                                "Introductions",
                                "New Technologies",
                                "Parallax Effects",
                                "Web Development",
                            ].map((cat, i) => (
                                <li key={i}>
                                <Link href="/news-details">
                                    {cat}
                                    <span className="lnr-icon-arrow-right"></span>
                                </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="sidebar__single sidebar__tags">
                        <h3 className="sidebar__title">Tags</h3>
                        <div className="sidebar__tags-list">
                            {[
                                "Consulting",
                                "Agency",
                                "Business",
                                "Digital",
                                "Experience",
                                "Technology",
                            ].map((tag, i) => (
                                <Link key={i} href="#">
                                    {tag}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetails;
