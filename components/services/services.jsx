"use client";
import { Box, Typography } from "@mui/material";
import theme from "@/ui/Theme/theme";
import Image from "next/image";
import { Slide, Bounce, Zoom } from "react-awesome-reveal";


function Services() {
  return (
    <Box className="mb-16 mx-4 md:mx-[12rem] mt-4  ">
      <Box className=" lg:w-1/2">
        <Slide direction="right">
          <Box className="flex mt-10 justify-start align-middle gap-2 mb-2 ">
            <hr className={`border-2 w-12 mt-2`} />
            <Typography className="!ParagraphLarge-S">تماس با ما:</Typography>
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
          <Slide direction="down">
            <Typography
              sx={{
                color: theme.palette.background.dark,
              }}
              className=" !LabelXLarge-R  md:!LabelStandard-S2  "
            >
              درباره <span className="!text-[#55A630]">خدمات ما</span>
            </Typography>
          </Slide>
        </Box>
        <Typography className="!LabelStandard-R !text-[#7e8287] mt-2">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه لازم است.
        </Typography>
      </Box>
      <Box className="flex justify-start gap-6 sm:gap-24 flex-wrap ">
        <Slide direction="right" cascade>
          <Box className="flex flex-col justify-center items-center ">
            <Image
              className=" mt-16 w-[6rem] h-[6rem] rounded-full mb-2"
              src="/images/service.jpg"
              width="250"
              height="250"
              alt="service"
            />
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className="!LabelStandard-R"
            >
              سارا مقدم
            </Typography>
            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R"
            >
              روانشناس بالینی
            </Typography>
          </Box>
          <Box className="flex flex-col justify-center items-center ">
            <Image
              className=" mt-16 w-[6rem] h-[6rem] rounded-full mb-2"
              src="/images/service.jpg"
              width="250"
              height="250"
              alt="service"
            />
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className="!LabelStandard-R"
            >
              سارا مقدم
            </Typography>
            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R"
            >
              روانشناس بالینی
            </Typography>
          </Box>
          <Box className="flex flex-col justify-center items-center ">
            <Image
              className=" mt-16 w-[6rem] h-[6rem] rounded-full mb-2"
              src="/images/service.jpg"
              width="250"
              height="250"
              alt="service"
            />
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className="!LabelStandard-R"
            >
              سارا مقدم
            </Typography>
            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R"
            >
              روانشناس بالینی
            </Typography>
          </Box>
          <Box className="flex flex-col justify-center items-center ">
            <Image
              className=" mt-16 w-[6rem] h-[6rem] rounded-full mb-2"
              src="/images/service.jpg"
              width="250"
              height="250"
              alt="service"
            />
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className="!LabelStandard-R"
            >
              سارا مقدم
            </Typography>
            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R"
            >
              روانشناس بالینی
            </Typography>
          </Box>
        </Slide>
      </Box>
    </Box>
  );
}

export default Services;
