'use client';
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Courtney Henry",
    designation: "Co Founder",
    text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
    image: "assets/images/resource/author-1.png",
    bg: "assets/images/background/testimonial-graph.png",
  },
  {
    id: 2,
    name: "Courtney Henry",
    designation: "Co Founder",
    text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
    image: "assets/images/resource/author-1.png",
    bg: "assets/images/background/testimonial-graph.png",
  },
  {
    id: 3,
    name: "Courtney Henry",
    designation: "Co Founder",
    text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
    image: "assets/images/resource/author-1.png",
    bg: "assets/images/background/testimonial-graph.png",
  },
  {
    id: 4,
    name: "Courtney Henry",
    designation: "Co Founder",
    text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
    image: "/assets/images/resource/author-1.png",
    bg: "/assets/images/background/testimonial-graph.png",
  },
];

const TestimonialSection = () => {
  return (
    <section className="testimonial-section">
      <div className="testimonial-bg_color bg"></div>
      <div className="testimonial_bg" style={{ backgroundImage: "url(/assets/images/background/testimonial-bg.png)" }}></div>
      <div className="auto-container">
        <div className="sec-title centered">
          <div className="sub-title mb-2">our testimonials</div>
          <h2 className="tx-split-text split-in-left">What they’re talking</h2>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          autoplay={{ delay: 5000 }}
          loop={true}
          spaceBetween={30}
          slidesPerView={3}>
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="testimonial-block">
                <div className="icon-quote"><span className="flaticon-forex-Vector-1"></span></div>
                <div className="inner-box" style={{ backgroundImage: `url(${testimonial.bg})` }}>
                  <div className="rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="fa fa-star"></span>
                    ))}
                  </div>
                  <div className="icon-quote2"><span className="flaticon-forex-Vector-1"></span></div>
                  <div className="text">{testimonial.text}</div>
                  <div className="author-box">
                    <div className="author-image">
                      <img src={testimonial.image} alt={testimonial.name} />
                    </div>
                    <h5 className="name">{testimonial.name}</h5>
                    <div className="designation">{testimonial.designation}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="swiper-navs-box">
          <div className="nav-box">
            <div className="swiper-button-prev"><span className="icon fal fa-long-arrow-left"></span></div>
            <div className="swiper-button-next"><span className="icon fal fa-long-arrow-right"></span></div>
          </div>
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
