"use client";

import React from "react";
import theme from "@/ui/Theme/theme";
import MailNews from "./mailNews";
import { TextField, Button, Typography, Box } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TabletMacIcon from "@mui/icons-material/TabletMac";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import RoomIcon from "@mui/icons-material/Room";
import { Slide } from "react-awesome-reveal";

function Footer() {
  return (
    <>
      <Box className=" flex flex-wrap md:flex-nowrap  h-[23rem]  w-full items-center justify-center child:h-full child:w-full">
        <Box
          className=" hidden md:block max-w-48"
          sx={{
            color: "white",
            backgroundColor: theme.palette.Base.dark,
          }}
        ></Box>
        <Box
          className=" flex flex-col items-center md:items-start justify-start "
          sx={{
            color: "white",
            backgroundColor: theme.palette.Base.dark,
          }}
        >
          <Typography
            className=" pt-16 pb-8"
            variant="h6"
            noWrap
            component="a"
            sx={{
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              textDecoration: "none",
            }}
          >
            LOGO
          </Typography>
          <Typography className="!LabelStandard-R pb-2 ">
            دریافت جدیدترین خبرها
          </Typography>
          <Box className=" flex flex-col items-center ">
            <MailNews />
            <Box
              className="flex  gap-5 mt-4 mr-2   child:rounded-full
               child:flex child:items-center child:align-top  "
            >
              <Box className="w-7 h-7 !bg-[#0D3329] hover:!bg-[#55A630]  hover:text-[1.2rem] hover:transition-all  ">
                <InstagramIcon className=" mx-auto" fontSize="1rem" />
              </Box>
              <Box className="w-7 h-7 !bg-[#0D3329] hover:!bg-[#55A630]  hover:text-[1.2rem] hover:transition-all  ">
                <TelegramIcon className=" mx-auto" fontSize="1rem" />
              </Box>
              <Box className="w-7 h-7 !bg-[#0D3329] hover:!bg-[#55A630]  hover:text-[1.2rem] hover:transition-all  ">
                <WhatsAppIcon className=" mx-auto" fontSize="1rem" />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
          className=" flex flex-col pt-16 !h-auto md:!h-[-webkit-fill-available] pb-8 sm:pb-0 items-center md:items-start"
          sx={{
            color: "white",
            backgroundColor: theme.palette.Base.dark,
          }}
        >
          <Slide direction="up">
            <Typography className=" pb-8 !LabelStandard-R">
              دسترسی سریع:
            </Typography>
          </Slide>
          <Box className="flex flex-col md:flex-row flex-wrap md:flex-nowrap items-center md:items-start gap-6">
            <Box className=" flex flex-col child:!LabelStandard-R2 items-center md:items-start child:pb-4 child:cursor-pointer ">
              <Typography className="hover:text-[#55A630]">
                درباره ما
              </Typography>
              <Typography className="hover:text-[#55A630]">
                مشاوران ما
              </Typography>
              <Typography className="hover:text-[#55A630]">خدمات ما</Typography>
              <Typography className="hover:text-[#55A630]">
                سوالات متداول
              </Typography>
              <Typography className="hover:text-[#55A630]">وبلاگ</Typography>
              <Typography className="hover:text-[#55A630]">
                تماس با ما
              </Typography>
            </Box>
            <Box className=" flex flex-col child:!LabelStandard-R2 items-center md:items-start child:pb-4 child:cursor-pointer ">
              <Typography className="hover:text-[#55A630]">
                رزرو نوبت
              </Typography>
              <Typography className="hover:text-[#55A630]">
                قیمت خدمات
              </Typography>
              <Typography className="hover:text-[#55A630]">تیم ما</Typography>
              <Typography className="hover:text-[#55A630]">اخبار</Typography>
            </Box>
          </Box>
        </Box>
        <Box className=" flex flex-col pt-16 child:pr-12  text-center sm:text-right">
          <Slide direction="up">
            <Typography
              className="!LabelLarge-S"
              sx={{
                color: theme.palette.Base.dark,
              }}
            >
              راه های ارتباطی:
            </Typography>
          </Slide>
          <Box className=" mt-12">
            <Box className="flex  gap-4 justify-center sm:justify-start">
              <TabletMacIcon
                sx={{
                  color: theme.palette.core.dark,
                }}
                className=" s"
                fontSize="1.5rem"
              />
              <Typography className="!LabelStandard-R2 !text-[#7e8287]">
                ۰۲۱-۱۲۳۴۵۶۷۸
              </Typography>
            </Box>
            <hr className=" w-full block bg-[#7e8287] my-4" />
            <Box className="flex  gap-4 justify-center sm:justify-start">
              <PhoneInTalkIcon
                sx={{
                  color: theme.palette.core.dark,
                }}
                className=" s"
                fontSize="1rem"
              />
              <Typography className="!LabelStandard-R2 !text-[#7e8287]">
                ۰۹۱۲۳۴۵۶۷۸۹
              </Typography>
            </Box>
            <hr className=" w-full block bg-[#7e8287] my-4" />
            <Box className="flex  gap-4 justify-center sm:justify-start">
              <MailOutlineIcon
                sx={{
                  color: theme.palette.core.dark,
                }}
                className=" s"
                fontSize="1.5rem"
              />
              <Typography className="!LabelStandard-R2 !text-[#7e8287]">
                info@elementorkits.ir
              </Typography>
            </Box>
            <hr className=" w-full block bg-[#7e8287] my-4" />
            <Box className="flex  gap-4 justify-center sm:justify-start">
              <RoomIcon
                sx={{
                  color: theme.palette.core.dark,
                }}
                className=" s"
                fontSize="2.5rem"
              />
              <Typography className="!LabelStandard-R2 !text-[#7e8287]">
                تهران، سعادت آباد، میدان کاج
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Footer;
