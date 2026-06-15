"use client";
import { Typography, Box, Divider } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import Image from "next/image";
import Footer from "@/components/footer/footer";
import TreatmentMethod from "@/components/treatmentMethod/treatmentMethod";
import Comments from "@/components/comments/comments";
import { Fade, Slide } from "react-awesome-reveal";
import PageHeader from "@/components/sections/PageHeader";

function AboutUs() {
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
      <PageHeader page="about" />
      <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] !w-full">
        <Box className="mb-12 md:mb-32 mx-4 lg:mx-[12rem] lg:flex justify-between items-start">
          <Box className="relative lg:pl-24 w-max">
            <Fade>
              <Image
                className="mt-16 max-w-[18rem] md:max-w-[26rem] max-h-[39rem]"
                src="/images/photo.jpg"
                width="701"
                height="1051"
                alt="doctor"
              />
            </Fade>
            <Slide direction="down" className="relative">
              <Box className="flex shadow-md mt-4 justify-center gap-4 items-center relative pl-4 pr-2 md:py-1 bg-white w-fit -top-12 left-[3rem] md:-top-20 md:-left-[5rem]">
                <Box>
                  <Typography
                    sx={{ color: theme.palette.core.dark }}
                    className="!DisplayStandard md:!LabelXLarge-Tb"
                  >
                    20+
                  </Typography>
                </Box>
                <Divider
                  className="!h-16 !my-3"
                  sx={{ color: theme.palette.Divider.Base }}
                  orientation="vertical"
                  flexItem
                />
                <Box>
                  <Typography
                    sx={{ color: theme.palette.primary.main }}
                    className="!DisplayStandard !LabelLarge-R"
                  >
                    Years
                  </Typography>
                  <Typography
                    sx={{ color: theme.palette.primary.main }}
                    className="!LabelLarge-R"
                  >
                    of Experience
                  </Typography>
                </Box>
              </Box>
            </Slide>
          </Box>

          <Box className="lg:w-1/2">
            <Slide direction="right">
              <Box className="flex mb-2 md:mb-0 mt-8 md:mt-32 justify-start items-center gap-2">
                <hr
                  className={`h-1 !bg-[${theme.palette.core.dark}] w-12 mt-2`}
                />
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
              <Box
                sx={{ color: theme.palette.background.dark }}
                className="!LabelXLarge-R lg:!LabelStandard-S2"
              >
                The best path to recovery{" "}
                <span className="!text-[#55A630]">
                  <Fade cascade>always leads forward</Fade>
                </span>
              </Box>
            </Box>
            <Typography className="!LabelLarge-R py-4">
              We provide evidence-based mental health services delivered by experienced professionals.
            </Typography>
            <Typography
              sx={{ color: theme.palette.primary.main }}
              className="!LabelLarge-R"
            >
              Our team combines clinical expertise with compassionate care to help individuals and families achieve lasting wellbeing.
            </Typography>
          </Box>
        </Box>

        <TreatmentMethod />
        <Comments />
        <Footer />
      </Box>
    </Box>
  );
}

export default AboutUs;

