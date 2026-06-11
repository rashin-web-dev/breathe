import Landing from "@/pages/landing/landing";
import Info from "@/components/info/info";
import Footer from "@/components/footer/footer";
import CTASection from "@/components/sections/CTA";

import './globals.css';

const page = () => {
  return (
    <>
      <Landing />
      <Info />
      <CTASection />
      <Footer />
    </>
  );
};

export default page;
