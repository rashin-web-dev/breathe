"use client";
import { Typography, Box } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import ContactUsForm from "@/components/forms/ContactUsForm";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import Comments from "@/components/comments/comments";
import Footer from "@/components/footer/footer";
import { Slide } from "react-awesome-reveal";
import dynamic from "next/dynamic";
import PageHeader from "@/components/sections/PageHeader";

const geoData = ["35.70675", "51.34729"];
const MapWithNoSSR = dynamic(() => import("../../utils/Map"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

const ContactUs = () => {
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
      <PageHeader page="contact" />

      <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] !w-full ">
        <Box className=" ">
          <Box className="mt-16 pt-8 flex flex-wrap justify-start sm:justify-between items-start gap-4  max-w-2xl m-auto">
            <Slide direction="right" cascade className="mb-6 md:mb-0">
              <Box className="flex gap-4 md:max-w-[14rem]">
                <RoomIcon
                  sx={{ fontSize: "2.5rem", color: theme.palette.core.dark }}
                  className="mx-auto"
                />
                <Box>
                  <Typography className="!ParagraphXLarge-R !mb-2">
                    Office Address
                  </Typography>
                  <Typography className="!LabelLarge-R">
                    Tehran - Saadat Abad, Kash Square
                  </Typography>
                </Box>
              </Box>
              <Box className="flex justify-center items-start gap-4 max-w-[11rem]">
                <AccessTimeIcon
                  sx={{ fontSize: "2.5rem", color: theme.palette.core.dark }}
                  className="mx-auto"
                />
                <Box>
                  <Typography className="!ParagraphXLarge-R">
                    Working Hours
                  </Typography>
                  <Typography className="!LabelLarge-R">
                    Sat–Thu 7:00 AM – 6:00 PM
                  </Typography>
                </Box>
              </Box>
              <Box className="flex justify-center items-start gap-4 max-w-[14rem]">
                <HeadphonesIcon
                  sx={{ fontSize: "2.5rem", color: theme.palette.core.dark }}
                  className="mx-auto"
                />
                <Box>
                  <Typography className="!ParagraphXLarge-R">
                    Phone Numbers
                  </Typography>
                  <Typography className="!LabelLarge-R">
                    Tel: 021-12345678 | Mobile: 09123456789
                  </Typography>
                </Box>
              </Box>
            </Slide>
          </Box>

          <Box className="mx-4 md:mx-[12rem] md:flex justify-between items-center">
            <Box className="md:w-1/2">
              <Slide direction="up">
                <Box className="flex mt-10 justify-start items-center gap-2">
                  <hr className="border-2 w-12 mt-2" />
                  <Typography className="!ParagraphLarge-S">
                    Contact us:
                  </Typography>
                  <Typography
                    sx={{ color: theme.palette.core.dark }}
                    className="!ParagraphLarge-S -mt-[0.3rem]"
                  >
                    021-12345678
                  </Typography>
                </Box>
              </Slide>
              <Box className="flex justify-start items-center gap-3">
                <Typography
                  sx={{ color: theme.palette.background.dark }}
                  className="!LabelXLarge-R md:!LabelStandard-S2"
                >
                  Get in touch with one of{" "}
                  <span className="!text-[#55A630]">our specialists today</span>
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box className="mx-4 md:mx-[12rem] mt-6 mb-32 relative">
            <MapWithNoSSR geoData={geoData} zoom={17} />
            <Box className="relative top-16 md:absolute left-0 md:-top-[10rem]">
              <ContactUsForm />
            </Box>
          </Box>

          <Comments />
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUs;
