"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/ui/Theme/theme";
import { Slide, Zoom } from "react-awesome-reveal";

function Comments() {
  return (
    <Box className="mb-16 mx-4 md:mx-[12rem] mt-4 flex flex-col justify-center items-center">
      <Box className=" flex justify-start align-middle  gap-3 mb-8">
        <Slide direction="down">
          <Typography
            sx={{
              color: theme.palette.background.dark,
            }}
            className=" !LabelXLarge-R "
          >
            نظرات افراد درباره{" "}
            <span className="!text-[#55A630]">مشاوران ما</span>
          </Typography>
        </Slide>
      </Box>
      <Zoom>
        <Typography className="!LabelStandard-R2  mt-2 max-w-[36rem] text-center">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه لازم است.
        </Typography>
      </Zoom>

      <Box className="flex gap-3 -mt-8  justify-center items-center ">
        <Image
          className=" mt-16 w-[4rem] h-[4rem] rounded-full mb-2"
          src="/images/service.jpg"
          width="250"
          height="250"
          alt="service"
        />
        <Box className="mt-12">
          <Typography className="!ParagraphLarge-R">سارا مقدم</Typography>
          <Typography className="!LabelStandard-R">روانشناس بالینی</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Comments;
