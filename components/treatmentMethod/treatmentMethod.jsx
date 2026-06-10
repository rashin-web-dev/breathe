
import { Typography, Box } from "@mui/material";
import theme from "@/ui/Theme/theme";
import Image from "next/image";
import { Bounce ,Slide } from "react-awesome-reveal";

function TreatmentMethod() {
  return (
    <Box className="mb-32 mx-4 lg:mx-[12rem] bg-white py-12 md:pt-24 md:pb-12  ">
      <Box className=" flex justify-center align-middle  gap-3 mb-8">
        <Slide direction="down">
          <Typography
            sx={{
              color: theme.palette.background.dark,
            }}
            className=" !LabelXLarge-R md:!ParagraphLarge-S2 "
          >
            فلسفه و روش <span className="!text-[#55A630]">درمانی ما</span>
          </Typography>
        </Slide>
      </Box>
      <Typography
        className=" !text-center !LabelLarge-R max-w-[41rem] !px-4 !mx-auto "
        sx={{
          color: theme.palette.primary.main,
        }}
      >
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان قالب المنتور پزشکی که لازم است و برای شرایط فعلی تکنولوژی مورد
        نیاز و کاربردهای متنوع کاربردی می باشد.
      </Typography>
      <Box className="flex justify-center gap-6 sm:gap-24 flex-wrap mb-16  mt-4  ">
        <Bounce cascade>
          <Box className="flex flex-col justify-start  w-[17rem] ">
            <Box className="flex items-center  gap-4">
              <Image
                className=" mt-16 w-16 h-16 mb-2"
                src="/images/icons/icon1.png"
                width="135"
                height="131"
                alt="service"
              />
              <Box className=" mt-12">
                <Typography
                  sx={{
                    color: theme.palette.core.dark,
                  }}
                  className="!LabelLarge-S  "
                >
                  درمان شناختی
                </Typography>
                <Typography className="!ParagraphSmall-R  text-center">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
            </Box>

            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R "
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و طراحان
              گرافیک است.
            </Typography>
          </Box>
          <Box className="flex flex-col justify-center items-center w-[17rem] mt-12 ">
            <Image
              className="  w-14 h-14 mb-2"
              src="/images/icons/discussion.png"
              width="135"
              height="131"
              alt="service"
            />
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className="!LabelLarge-S !mt-4 "
            >
              درمان یکپارچه
            </Typography>
            <Typography className="!ParagraphSmall-R  text-center">
              لورم ایپسوم متن ساختگی
            </Typography>
          </Box>

          <Box className="flex flex-col justify-start  w-[17rem] ">
            <Box className="flex items-center  gap-4">
              <Image
                className=" mt-16 w-16 h-16 mb-2"
                src="/images/icons/arms.png"
                width="135"
                height="131"
                alt="service"
              />
              <Box className=" mt-12">
                <Typography
                  sx={{
                    color: theme.palette.core.dark,
                  }}
                  className="!LabelLarge-S  "
                >
                  رفتار درمانی
                </Typography>
                <Typography className="!ParagraphSmall-R  text-center">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
            </Box>

            <Typography
              sx={{
                color: theme.palette.Base.grey,
              }}
              className="!LabelStandard-R "
            >
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و طراحان
              گرافیک است.
            </Typography>
          </Box>
        </Bounce>
      </Box>
    </Box>
  );
}

export default TreatmentMethod;
