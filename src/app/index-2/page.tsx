import React from "react";
import { SITE_NAME } from "../Head";
import LayoutWrapper from "../LayoutWrapper";
import Banner from "../section/home2/Banner";
import Trading from "../section/home2/Trading";
import Pricing from "../section/home2/Pricing";
import Forex from "../section/home2/Forex";
import Market from "../section/home2/Market";
import Process from "../section/home2/Process";
import Funfact from "../section/home2/Funfact";
import Faq from "../section/home2/Faq";
import Profits from "../section/home2/Profits";
import Awards from "../section/home2/Awards";
import Contact from "../section/home2/Contact";
import News from "../section/home2/News";

export const metadata = {
  title: `Home Layout2 || ${SITE_NAME}`,
};
 
const Home2: React.FC = (): JSX.Element => {
  return (
    <LayoutWrapper HeaderStyle="two" FooterStyle="two">
      <Banner />
      <Trading />
      <Pricing />
      <Forex />
      <Market />
      <Process />
      <Funfact />
      <Faq />
      <Profits />
      <Awards />
      <Contact />
      <News />
    </LayoutWrapper>
  );
};
 
export default Home2;