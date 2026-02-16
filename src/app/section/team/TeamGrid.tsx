"use client";
import React from "react";
import Link from "next/link";

type TeamSectionProps = {
  className?: string; 
};

const TeamSection: React.FC<TeamSectionProps> = ({ className = "" }) => {
  const teamMembers = [
    {
      name: "Virgil L. Henderson",
      designation: "CEO & Founder",
      image: "/assets/images/resource/team-1.jpg",
      delay: "150ms",
    },
    {
      name: "Joshua S. Webster",
      designation: "Marketing Consultant",
      image: "/assets/images/resource/team-2.jpg",
      delay: "300ms",
    },
    {
      name: "Michael M. Morefield",
      designation: "Business Consultant",
      image: "/assets/images/resource/team-3.jpg",
      delay: "450ms",
    },
    {
      name: "Joshua S. Webster",
      designation: "Marketing Consultant",
      image: "/assets/images/resource/team-2.jpg",
      delay: "300ms",
    },
    {
      name: "Michael M. Morefield",
      designation: "Business Consultant",
      image: "/assets/images/resource/team-3.jpg",
      delay: "450ms",
    },
    {
      name: "Virgil L. Henderson",
      designation: "CEO & Founder",
      image: "/assets/images/resource/team-1.jpg",
      delay: "150ms",
    },
  ];

  return (
    <section className={`team-section ${className}`}>
      <div className="auto-container">
        <div className="row clearfix">
          {teamMembers.map((member, index) => (
            <div key={index} className="col-xl-4 col-md-6">
              <div className="team-block_one">
                <div className="inner wow fadeInUp" data-wow-delay={member.delay}>
                  <div className="image_outer">
                    <div className="image">
                      <img src={member.image} alt={member.name} />
                    </div>
                    <div className="shares">
                      <div className="share-icon fa-classic fa-solid fa-plus fa-fw"></div>
                      <div className="team-socials trans-500">
                        <Link href="https://facebook.com/">
                          <i className="fa-brands fa-facebook-f"></i>
                        </Link>
                        <Link href="https://instagram.com/">
                          <i className="fa-brands fa-instagram"></i>
                        </Link>
                        <Link href="https://twitter.com/">
                          <i className="fa-brands fa-x-twitter"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="content">
                    <h4 className="title">
                      <Link href="/page-team-details">{member.name}</Link>
                    </h4>
                    <div className="designation">{member.designation}</div>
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

export default TeamSection;
