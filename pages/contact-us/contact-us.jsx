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

const geoData = ["35.70675", "51.34729"];
const MapWithNoSSR = dynamic(() => import("../../utils/Map"), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

const ContactUs = () => {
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
          <span className=" !text-[#333] LabelXLarge-T3 md:LabelStandard-S mx-4 lg:mx-[12rem] pt-56  ">
            تماس با ما
          </span>

          <Box className="!bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] mt-12">
            <Box className="mb-16 mx-4  md:ml-[20rem] md:mr-[12rem]   ">
              <Box className=" mt-16 pt-16 flex flex-wrap justify-start sm:justify-between  child:items-baseline child:justify-center child:gap-4">
                <Slide
                  direction="right"
                  cascade
                  className=" child:mb-6 child:md:mb-0"
                >
                  <Box className="flex gap-4  md:max-w-[14rem]">
                    <RoomIcon
                      sx={{
                        fontSize: "2.5rem",

                        color: theme.palette.core.dark,
                      }}
                      className=" mx-auto"
                    />
                    <Box>
                      <Typography className=" !ParagraphXLarge-R !mb-2">
                        آدرس دفتر
                      </Typography>
                      <Typography className=" !LabelLarge-R">
                        تهران - سعادت آباد میدان کاج
                      </Typography>
                    </Box>
                  </Box>
                  <Box className="flex justify-center items-start gap-4 max-w-[11rem]">
                    <AccessTimeIcon
                      sx={{
                        fontSize: "2.5rem",

                        color: theme.palette.core.dark,
                      }}
                      className=" mx-auto"
                    />
                    <Box>
                      <Typography className=" !ParagraphXLarge-R">
                        ساعات کاری
                      </Typography>
                      <Typography className=" !LabelLarge-R">
                        شنبه تا پنجشنبه ۷ صبح الی ۶ عصر
                      </Typography>
                    </Box>
                  </Box>
                  <Box className="flex justify-center items-start gap-4 max-w-[14rem]">
                    <HeadphonesIcon
                      sx={{
                        fontSize: "2.5rem",

                        color: theme.palette.core.dark,
                      }}
                      className=" mx-auto"
                    />
                    <Box>
                      <Typography className=" !ParagraphXLarge-R">
                        شماره‌های تماس
                      </Typography>
                      <Typography className=" !LabelLarge-R">
                        تلفن: ۱۲۳۴۵۶۷۸-۰۲۱ موبایل: ۰۹۱۲۳۴۵۶۷۸
                      </Typography>
                    </Box>
                  </Box>
                </Slide>
              </Box>
            </Box>

            <Box className=" mx-4 md:mx-[12rem] md:flex justify-between align-middle ">
              <Box className=" md:w-1/2">
                <Slide direction="up">
                  <Box className="flex mt-10 justify-start align-middle gap-2 ">
                    <hr className={`border-2 w-12 mt-2`} />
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
                  <Typography
                    sx={{
                      color: theme.palette.background.dark,
                    }}
                    className=" !LabelXLarge-R  md:!LabelStandard-S2  "
                  >
                    همین امروز با یکی از
                    <span className="!text-[#55A630]">
                      کارشناسان ما در ارتباط باشید
                    </span>
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box className="mx-4 md:mx-[12rem] mt-6 mb-32 relative ">
              <MapWithNoSSR geoData={geoData} zoom={17} />
              {/* <Slide direction="right" className=" z-[100]"> */}
              <Box className=" relative top-16 md:absolute left-0 md:-top-[10rem]">
                <ContactUsForm />
              </Box>
              {/* </Slide> */}
            </Box>
            <Comments />
            <Footer />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ContactUs;
