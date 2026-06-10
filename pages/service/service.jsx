"use client";
import { Typography, Box, Divider } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import Footer from "@/components/footer/footer";
import Comments from "@/components/comments/comments";
import Info from "@/components/info/info";
import { ServiceTabs } from "@/components/services/service_tabs";

function Service() {
  return (
    <>
      <Box
        dir="rtl"
        className=" !z-[1000]"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            backgroundColor: theme.palette.core.light,
          }}
          className={` h-[21rem] w-full mx-4 lg:mx-[12rem] inline-grid  `}
        >
          <Header />
          <span className=" !text-[#333]  LabelXLarge-T3 md:LabelStandard-S mx-4 lg:mx-[12rem] pt-48  ">
            خدمات ما
          </span>
        </Box>
        <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] !w-full">
          <Info />
          <ServiceTabs />
          <Comments />
          <Footer />
        </Box>
      </Box>
    </>
  );
}

export default Service;
