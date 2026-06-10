
import Landing from "@/pages/landing/landing";
import Services from "@/components/services/services";
import Info from "@/components/info/info";
import Comments from "@/components/comments/comments";
import Footer from "@/components/footer/footer";

import './globals.css' 


const page = () => {
  return (
    <>
        <Landing />
        <Services/>
        <Info/>
        <Comments/>
        <Footer/>
    </>
  )
}

export default page;
