"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/ui/Theme/theme";
import { Slide, Zoom, Bounce } from "react-awesome-reveal";


function Info() {
  return (
    <Box className="flex justify-center gap-6 sm:gap-24 flex-wrap mb-16 mx-4 md:mx-[12rem] mt-4  ">
      <Bounce  cascade>
        <Box className="flex flex-col justify-center items-center w-[17rem] ">
          <Image
            className=" mt-16 w-16 h-16mb-2"
            src="/images/icons/icon1.png"
            width="135"
            height="131"
            alt="service"
          />
          <Typography
            sx={{
              color: theme.palette.core.dark,
            }}
            className="!LabelLarge-S !my-4 "
          >
            درمان افسردگی
          </Typography>
          <Typography
            sx={{
              color: theme.palette.Base.grey,
            }}
            className="!LabelStandard-R text-center"
          >
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله می
            باشد.
          </Typography>
        </Box>
        <Box className="flex flex-col justify-center items-center w-[17rem] ">
          <Image
            className=" mt-16 w-16 h-16mb-2"
            src="/images/icons/icon2.png"
            width="135"
            height="131"
            alt="service"
          />
          <Typography
            sx={{
              color: theme.palette.core.dark,
            }}
            className="!LabelLarge-S !my-4 "
          >
            درمان استرس
          </Typography>
          <Typography
            sx={{
              color: theme.palette.Base.grey,
            }}
            className="!LabelStandard-R text-center"
          >
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله می
            باشد.
          </Typography>
        </Box>
        <Box className="flex flex-col justify-center items-center w-[17rem] ">
          <Image
            className=" mt-16 w-16 h-16 mb-2"
            src="/images/icons/icon3.png"
            width="135"
            height="131"
            alt="service"
          />
          <Typography
            sx={{
              color: theme.palette.core.dark,
            }}
            className="!LabelLarge-S !my-4 "
          >
            خدمات اورژانسی
          </Typography>
          <Typography
            sx={{
              color: theme.palette.Base.grey,
            }}
            className="!LabelStandard-R text-center"
          >
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله می
            باشد.
          </Typography>
        </Box>
      </Bounce>
    </Box>
  );
}

export default Info;
