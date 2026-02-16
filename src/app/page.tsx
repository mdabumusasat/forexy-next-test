
import React from 'react';
import { SITE_NAME } from "../app/Head";
import LayoutWrapper from './LayoutWrapper';
import Banner from "./section/home1/Banner";
import About from "./section/home1/About";
import Funfact from "./section/home1/Funfact";
import Market from "./section/home1/Market";
import Trading from "./section/home1/Trading";
import Platform from "./section/home1/Platform";
import Steps from "./section/home1/Steps";
import Testimonial from "./section/home1/Testimonial";
import Faq from "./section/home1/Faq";
import Trading2 from "./section/home1/Trading2";
import Client from "./section/home1/Client";
import News from "./section/home1/News";
import Cta from "./section/home1/Cta";


export const metadata = {
  title: `Home Layout1 || ${SITE_NAME}`,
};

const Home: React.FC = (): JSX.Element => {
    return (
        <>
        <LayoutWrapper>
            <Banner />
            <About />
            <Funfact />
            <Market />
            <Trading />
            <Platform />
            <Steps />
            <Testimonial />
            <Faq />
            <Trading2 />
            <Client />
            <News />
            <Cta />
        </LayoutWrapper>
        </>
    );
};

export default Home;