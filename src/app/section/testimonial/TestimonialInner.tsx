"use client";
import React from "react";

type Testimonial = {
  name: string;
  designation: string;
  image: string;
  text: string;
  rating: number;
};

type TestimonialSectionProps = {
  className?: string;
};

const TestimonialSection: React.FC<TestimonialSectionProps> = ({ className = "" }) => {
  const testimonials: Testimonial[] = [
    {
      name: "Courtney Henry",
      designation: "Co Founder",
      image: "/assets/images/resource/author-1.png",
      text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
      rating: 5,
    },
    {
      name: "Courtney Henry",
      designation: "Co Founder",
      image: "/assets/images/resource/author-1.png",
      text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
      rating: 5,
    },
    {
      name: "Courtney Henry",
      designation: "Co Founder",
      image: "/assets/images/resource/author-1.png",
      text: "Pellentesque egestas orci felis, eu maximus metus vulputate sit amet curabitur pulvinar nisi mauris, eget ultricies enim dignissim blandit.",
      rating: 5,
    },
  ];

  return (
    <section className={`testimonial-section bg-light mt-0 pt-120 pb-90 ${className}`}>
      <div className="auto-container">
        <div className="row">
          {testimonials.map((t, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="testimonial-block mb-30">
                <div className="icon-quote">
                  <span className="flaticon-forex-Vector-1"></span>
                </div>
                <div
                  className="inner-box"
                  style={{ backgroundImage: "url(/assets/images/background/testimonial-graph.png)" }}
                >
                  <div className="rating">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i} className="fa fa-star"></span>
                    ))}
                  </div>
                  <div className="icon-quote2">
                    <span className="flaticon-forex-Vector-1"></span>
                  </div>
                  <div className="text">{t.text}</div>
                  <div className="author-box">
                    <div className="author-image">
                      <img src={t.image} alt={t.name} />
                    </div>
                    <h6 className="name">{t.name}</h6>
                    <div className="designation">{t.designation}</div>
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

export default TestimonialSection;
