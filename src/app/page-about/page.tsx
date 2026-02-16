import React from "react";
import { SITE_NAME } from "../Head";
import LayoutWrapper from "../LayoutWrapper";
import PageTitle from "../components/PageTitle";
import Profits from "../section/home2/Profits";
import Market from "../section/home1/Market";
import Trading from "../section/home1/Trading";
import Steps from "../section/home1/Steps";
import Testimonial from "../section/home1/Testimonial";

export const metadata = {
  title: `About Pages || ${SITE_NAME}`,
};

const AboutPage: React.FC = (): JSX.Element => {
    return (
        <>
        <LayoutWrapper FooterStyle="two">
            <PageTitle pageName="About Us" />
            <Profits />
            <Market />
            <Trading />
            <Steps />
            <Testimonial />
        </LayoutWrapper>
        </>
    );
};

export default AboutPage;