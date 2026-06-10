"use client";

import React from "react";
import Header from "@/components/header/header";
import { TextField, Button, Typography, Box } from "@mui/material";
import theme from "@/ui/Theme/theme";
// import screen from "../../public/images/screen.jpg";
import Image from "next/image";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Slide, Bounce, Zoom } from "react-awesome-reveal";


export default function Landing() {
  return (
    <Box
      dir="rtl"
      className=" h-auto md:h-screen"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box
        className={`  h-auto md:h-[98%] w-full mx-4 md:mx-[12rem]`}
        // className={`bg-[url(/images/screen.jpg)] h-[98%] w-full mx-4 md:mx-[12rem]`}
      >
        <Box className="w-full h-full lg:flex ">
          <Box className=" hidden lg:block h-full w-[25%] bg-[#F2F5F6] ">
            <Slide direction="right">
              <Box className="flex mt-52 justify-end align-middle gap-2  ml-4 ">
                <hr className={`border-2  w-12 mt-3`} />
                <Typography
                  sx={{
                    color: theme.palette.background.dark,
                  }}
                  className="!TitleSmall"
                >
                  سلامت ذهن
                </Typography>
              </Box>
            </Slide>
            <Box className=" flex justify-between align-baseline items-baseline">
              <Box
                className="flex flex-col gap-5 mt-10 mr-2  child:!backdrop-blur-[9px] child:rounded-full
               child:flex child:items-center child:align-top  "
              >
                <Box className="w-8 h-8 !bg-[#ffffffb3]">
                  <InstagramIcon
                    sx={{
                      "&:hover": {
                        fontSize: "1.4rem",
                        transition: "font-size 0.3s ease",
                        color: theme.palette.core.dark,
                      },
                    }}
                    className=" mx-auto"
                    fontSize="1.2rem"
                  />
                </Box>
                <Box className="w-8 h-8 !bg-[#ffffffb3]">
                  <TelegramIcon
                    sx={{
                      "&:hover": {
                        fontSize: "1.4rem",
                        transition: "font-size 0.3s ease",
                        color: theme.palette.core.dark,
                      },
                    }}
                    className=" mx-auto"
                    fontSize="1.2rem"
                  />
                </Box>
                <Box className="w-8 h-8 !bg-[#ffffffb3]">
                  <WhatsAppIcon
                    sx={{
                      "&:hover": {
                        fontSize: "1.4rem",
                        transition: "font-size 0.3s ease",
                        color: theme.palette.core.dark,
                      },
                    }}
                    className=" mx-auto"
                    fontSize="1.2rem"
                  />
                </Box>
                <Box>
                  <Typography className="!-rotate-90 !-mr-6 !mt-8 !ParagraphStandard-R">
                    خوش آمدید
                  </Typography>
                </Box>
              </Box>
              <Box className=" flex flex-col items-baseline ml-3 mt-8">
                {/* <Slide cascade direction="right"> */}
                <Typography
                  sx={{
                    color: theme.palette.primary.main,
                    marginBottom: "4rem",
                  }}
                  className="!LabelXLarge-T mb-8"
                >
                  یک
                </Typography>
                <Typography
                  sx={{
                    color: theme.palette.primary.main,
                  }}
                  className="!LabelXLarge-T"
                >
                  بلکه یک
                </Typography>
                {/* </Slide> */}
              </Box>
            </Box>
            <Box className=" flex items-end justify-end ml-3">
              <Zoom>
                <Button
                  dir="ltr"
                  className={`!ParagraphStandard-R w-auto hidden md:block  !py-4 px-10  !my-2 md:!mt-0  !rounded-[2rem] shadow-lg shadow-green-400`}
                  variant="contained"
                  type="submit"
                  sx={{
                    "&:hover": {
                      backgroundColor: "black",
                    },
                    mt: 2,
                    backgroundColor: theme.palette.Base.dark,
                  }}
                >
                  + درباره دکتر گوهر یسنا انزانی
                </Button>
              </Zoom>
            </Box>
          </Box>
          <Box className=" lg:w-[75%]">
            <Box className=" flex flex-col items-center lg:items-start relative top-[16rem] h-0 z-50 ">
              <Slide direction="right">
                <Box className=" relative left-20 flex lg:hidden justify-end align-middle gap-2 self-baseline mr-4 mb-4 ">
                  <hr className={`border-2 w-12 mt-3`} />
                  <Typography
                    sx={{
                      color: theme.palette.Base.dark,
                    }}
                    className="!TitleSmall"
                  >
                    سلامت ذهن
                  </Typography>
                </Box>
              </Slide>

              <Slide direction="down" cascade>
                <Typography
                  sx={{
                    color: "white",
                    backgroundColor: theme.palette.Base.dark,
                    marginBottom: "0.5rem",
                  }}
                  className=" !LabelXLarge-S lg:!LabelXLarge-T2 py-4  lg:py-6 px-2 lg:pr-2 "
                >
                  مقصد نیست,
                </Typography>
                <Typography
                  sx={{
                    color: "white",
                    backgroundColor: theme.palette.Base.dark,
                  }}
                  className="!LabelXLarge-S lg:!LabelXLarge-T2 py-4  lg:py-6  px-2 lg:pr-2"
                >
                  مسیر است
                </Typography>
              </Slide>
            </Box>
            <Box className=" relative w-full h-full z-20">
              <Image
                className=" w-full h-[28rem] lg:h-full"
                src="/images/screen.jpg"
                width="1880"
                height="978"
                alt="landing"
              />
              <Box className=" w-full h-full bg-[#E1F3DB] opacity-[0.36] absolute top-0"></Box>
            </Box>
          </Box>
        </Box>
        <Header className=" " />
      </Box>
    </Box>
  );
}
