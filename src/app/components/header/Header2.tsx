"use client";

import React, { useState } from "react";
import Link from "next/link";
import NavLinks from "../NavLinks";
import MobileMenu from "../MobileMenu";

interface HeaderProps {
  handleOpen: () => void;
  handleRemove: () => void;
  handleRemove2: () => void;
  scroll: boolean;
  handleToggle?: () => void;
  searchToggle?: boolean;
}

const Header: React.FC<HeaderProps> = ({ handleOpen, handleRemove, handleRemove2, scroll }): JSX.Element => {
  const [isSearchActive, setIsSearchActive] = useState(false);

  const handleToggle = () => {
    setIsSearchActive(!isSearchActive);
  };

  return (

  <header className={`main-header header-style-two ${scroll ? "fixed-header" : ""}`}>
    {/* <!-- Header Top --> */}
    <div className="header-top">
      <div className="auto-container">
        <div className="inner-container">
          <div className="top-left">
            <ul className="list-style-one">
              <li><i className="fa fa-phone"></i> <Link href="#"><strong>+1 222 56 78 90</strong> or Request for a <span>call back</span></Link></li>
            </ul>
          </div>
          <div className="top-right">
            <div className="inner">
              <ul className="nav-list">
                <li><Link href="#">Trading Guide</Link></li>
                <li><Link href="#">Support</Link></li>
                <li><Link href="#">English</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* <!-- Header Top --> */}
    <div className="header-lower">
      <div className="auto-container">
        <div className="main-box">
          <div className="nav-outer">
            <div className="logo-box">
              <div className="logo"><Link href="#"><img src="/assets/images/logo.png" alt="Logo"/></Link></div>
            </div>
            <nav className="nav main-menu">
              <NavLinks/>
            </nav>
          </div>
          <div className="outer-box">
            <div className="ui-btn-box d-none d-md-flex">
              <button className="ui-btn search-btn" onClick={handleToggle}>
                <span className="icon lnr lnr-icon-search"></span>
              </button>
            </div>
            <Link href="/news-contact" className="theme-btn btn-style-six text-color d-none d-md-flex">
              <i className="icon-left fa fa-arrow-right"></i>
              <span className="btn-title">Client Portal</span>
              <i className="icon-right fa fa-arrow-right"></i>
            </Link>
            <div className="btn-box d-none d-xl-block">
              <Link href="/page-contact" className="theme-btn btn-style-one">
                <i className="icon-left fa fa-arrow-right"></i>
                <span className="btn-title">Open an a/c</span>
                <i className="icon-right fa fa-arrow-right"></i>
              </Link>
            </div>
            <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
          </div>
        </div>
      </div>
    </div>
    <div className="mobile-menu">
      <div className="menu-backdrop" onClick={() => { handleRemove(); handleRemove2(); }} />
      <nav className="menu-box">
        <div className="upper-box">
          <div className="nav-logo"><Link href="#"><img src="/assets/images/logo-2.png" alt="" title=""/></Link></div>
          <div className="close-btn" onClick={() => { handleRemove(); handleRemove2(); }}><i className="icon fa fa-times"></i></div>
        </div>
        <ul className="navigation clearfix">
          <MobileMenu/>
        </ul>
        <ul className="contact-list-one">
          <li>
            <i className="icon lnr-icon-phone-handset"></i>
            <span className="title">Call Now</span>
            <div className="text"><Link href="#">+92 (8800) - 98670</Link></div>
          </li>
          <li>
            <i className="icon lnr-icon-envelope1"></i>
            <span className="title">Send Email</span>
            <div className="text"><Link href="#">help@company.com</Link></div>
          </li>
          <li>
            <i className="icon lnr-icon-map-marker"></i>
            <span className="title">Address</span>
            <div className="text">66 Broklyant, New York India 3269</div>
          </li>
        </ul>
        <ul className="social-links">
          <li><Link href="#"><i className="fa-brands fa-x-twitter"></i></Link></li>
          <li><Link href="#"><i className="fab fa-facebook-f"></i></Link></li>
          <li><Link href="#"><i className="fab fa-pinterest"></i></Link></li>
          <li><Link href="#"><i className="fab fa-instagram"></i></Link></li>
        </ul>
      </nav>
    </div>
    <div className={`search-popup ${isSearchActive ? "active" : ""}`}>
      <span className="search-back-drop" onClick={handleToggle} />
      <button className="close-search" onClick={handleToggle}><span className="fa fa-times"></span></button>
      <div className="search-inner">
        <form method="post" action="#">
          <div className="form-group">
            <input type="search" name="search-field" placeholder="Search..." />
            <button type="submit"><i className="fa fa-search"></i></button>
          </div>
        </form>
      </div>
    </div>
    <div className={`sticky-header ${scroll ? "fixed-header animated slideInDown" : ""}`}>
      <div className="auto-container">
        <div className="inner-container">
          <div className="logo">
            <Link href="#" title=""><img src="/assets/images/logo-2.png" alt="" title=""/></Link>
          </div>
          <div className="nav-outer">
            <nav className="main-menu">
              <div className="navbar-collapse show collapse clearfix">
                <ul className="navigation clearfix">
                  <NavLinks/>
                </ul>
              </div>
            </nav>
            <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
          </div>
        </div>
      </div>
    </div>
  </header>
  );
}

export default Header;
