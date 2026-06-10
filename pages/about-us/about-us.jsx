"use client";
import { Typography, Box, Divider } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import Image from "next/image";
import Footer from "@/components/footer/footer";
// import * as motion from "motion/client";
// import { motion } from "motion/react";
import { motion } from "framer-motion"; 
import TreatmentMethod from "@/components/treatmentMethod/treatmentMethod";
import Comments from "@/components/comments/comments";
import { Fade, Slide } from "react-awesome-reveal";


function AboutUs() {
  return (
    <>
      <Box
        dir="rtl"
        className=""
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
            درباره ما
          </span>
        </Box>
        <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3]  ">
          <Box className=" mb-12 md:mb-32 mx-4 lg:mx-[12rem] lg:flex  justify-between align-middle ">
            <Box className=" relative lg:pl-24 w-max ">
              <Fade>
                <Image
                  className=" mt-16 max-w-[18rem] md:max-w-[26rem] max-h-[39rem]"
                  src="/images/photo.jpg"
                  width="701"
                  height="1051"
                  alt="doctor"
                />
              </Fade>
              <Slide direction="down" className=" relative">
                <Box className="flex shadow-md mt-4 justify-center gap-4 items-center relative pl-4 pr-2 md:py-1 bg-white w-fit -top-12 -left-28 md:-top-20 md:-left-[14rem]">
                  <Box>
                    <Typography
                      sx={{ color: theme.palette.core.dark }}
                      className=" !DisplayStandard md:!LabelXLarge-Tb"
                    >
                      ۲۰+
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
                      className=" !DisplayStandard !LabelLarge-R"
                    >
                      سال
                    </Typography>
                    <Typography
                      sx={{ color: theme.palette.primary.main }}
                      className="!LabelLarge-R"
                    >
                      تجربه کاری
                    </Typography>
                  </Box>
                </Box>
              </Slide>
            </Box>

            <Box className=" lg:w-1/2">
              <Slide direction="right">
                <Box className="flex mb-2 md:mb-0 mt-8 md:mt-32 justify-start align-middle gap-2 ">
                  <hr
                    className={`h-1 !bg-[${theme.palette.core.dark}] w-12 mt-2`}
                  />
                  <Typography className="!ParagraphLarge-S">
                    تماس با ما:
                  </Typography>
                  <Typography
                    sx={{
                      color: theme.palette.core.dark,
                    }}
                    className={`!ParagraphLarge-S  !-mt-[0.3rem]`}
                  >
                    ۱۲۳۴۵۶۷۸ (۰۲۱)
                  </Typography>
                </Box>
              </Slide>
              <Box className=" flex justify-start align-middle  gap-3">
                <Box
                  sx={{
                    color: theme.palette.background.dark,
                  }}
                  className="  !LabelXLarge-R  lg:!LabelStandard-S2  "
                >
                  بهترین راه رهایی{" "}
                  <span className="!text-[#55A630]">
                    <Fade cascade>همیشه گذر است</Fade>
                  </span>
                </Box>
              </Box>
              <Typography className="!LabelLarge-R py-4">
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
              </Typography>
              <Typography
                sx={{
                  color: theme.palette.primary.main,
                }}
                className="!LabelLarge-R "
              >
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
                در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد
                نیاز المنتور کیتس و کاربردهای متنوع با هدف بهبود ابزارهای
                کاربردی می باشد. کتابهای زیادی در شصت و سه درصد گذشته، حال و
                آینده شناخت فراوان جامعه و متخصصان را می طلبد.
              </Typography>
            </Box>
          </Box>
          <TreatmentMethod />
          <Comments />

          <Footer />
        </Box>
      </Box>
    </>
  );
}

export default AboutUs;
