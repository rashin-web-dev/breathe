"use client";
import { Typography, Box, Divider } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import Footer from "@/components/footer/footer";
import Comments from "@/components/comments/comments";
import Info from "@/components/info/info";
import { ServiceTabs } from "@/components/services/service_tabs";
import PageHeader from "@/components/sections/PageHeader";

function Service() {
  return (
    <Box
      dir="ltr"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Header />
      <PageHeader page="services" />
      <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] !w-full">
        <Info />
        <ServiceTabs />
        <Comments />
        <Footer />
      </Box>
    </Box>
  );
}

export default Service;
