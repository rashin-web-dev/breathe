"use client";
import React, {useState, useEffect} from "react";
import { Typography, Box } from "@mui/material";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";
import LoginForm from "@/components/Auth/LoginForm";
import RegisterForm from "@/components/Auth/RegisterForm";
import Comments from "@/components/comments/comments";
import Footer from "@/components/footer/footer";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Slide, Fade } from "react-awesome-reveal";
import CheckMobileForm from "@/components/Auth/CheckMobileForm";
import { useRouter } from "next/navigation";

export default function Auth() {
  const router = useRouter()
    const [loginStep, setLoginStep] = useState(0); 
useEffect(() => {
  const storedData = localStorage.getItem("auth-storage");
  if (storedData) {
    try {
      const data = JSON.parse(storedData);
      setLoginStep(data.state.loginStep);
      // if(data.state.loginStep === 0){
      //   router.push("/auth")
      // }else if (data.state.loginStep === 1){
      //   router.push("/auth/register")
      // }else if(data.state.loginStep === 2){
      //   router.push("/auth/login")
      // }
    } catch (error) {
      console.error("Error parsing localStorage data:", error);
      // Handle the error appropriately, e.g., set a default value for loginStep
      setLoginStep(1); // Or some other default value
    }
  }
}, []); 
  return (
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
        className={` h-[21rem] w-full mx-4 md:mx-[12rem]`}
      >
        <Header />
        <span className=" !text-[#333] LabelXLarge-T3 md:LabelStandard-S mx-4 lg:mx-[12rem] block mt-[14rem]   ">
          ورود / ثبت نام
        </span>
      </Box>

      <Box className="mb-16  mx-4 md:mx-[12rem] flex flex-col md:flex-row justify-between align-middle !bg-gradient-to-r from-[#eff9fd] to-[#fcfff3] ">
        <Box className=" md:w-1/2 order-2 md:order-1">
          <Slide direction="right">
            <Box className="flex mt-16 justify-start align-middle gap-2 ">
              <hr
                className={`h-1 !bg-[${theme.palette.core.dark}] w-12 mt-2`}
              />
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
          <Box className=" flex justify-start align-middle mt-6 gap-3">
            <Typography className=" !LabelXLarge-R  !md:LabelXLarge-S  ">
              بهترین راه رهایی
            </Typography>
            <Typography
              sx={{
                color: theme.palette.core.dark,
              }}
              className={`!LabelXLarge-R  !md:LabelXLarge-S`}
            >
              همیشه گذر است
            </Typography>
          </Box>
          <Typography className="!LabelLarge-R !mt-8">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
          </Typography>
          <Typography className="!LabelLarge-R !mt-6 ">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز می
            باشد.
          </Typography>
          <Box className="child:flex child:flex-wrap child:items-center child:gap-4 md:child:gap-16">
            <Box className="mt-8 mb-4 md:mb-0">
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
            </Box>
            <Box className="mb-4 md:mb-0">
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
            </Box>
            <Box className="mb-4 md:mb-0">
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
              <Box className=" flex items-center gap-2">
                <CheckBoxOutlinedIcon
                  sx={{
                    fontSize: "1rem",

                    color: theme.palette.core.dark,
                  }}
                  className=" mx-auto"
                />
                <Typography className="!LabelLarge-R">
                  لورم ایپسوم متن ساختگی
                </Typography>
              </Box>
            </Box>
          </Box>
          <hr className=" w-full bg-[#E1F3DB] mt-4" />
          <Box className="flex flex-wrap items-baseline gap-4">
            <Typography className="!LabelLarge-R !mt-6 ">
              با ما در ارتباط باشید:
            </Typography>
            <Box
              className="flex  gap-5 mt-4 mr-2   child:rounded-full
               child:flex child:items-center child:align-top  "
            >
              <Box className="w-6 h-6 !bg-[#E1F3DB] hover:!bg-[#55A630]    hover:transition-all  ">
                <InstagramIcon
                  sx={{
                    fontSize: "0.8rem",
                    color: theme.palette.core.dark,
                    "&:hover": {
                      color: "white",
                    },
                  }}
                  className=" mx-auto"
                  fontSize="1rem"
                />
              </Box>
              <Box className="w-6 h-6 !bg-[#E1F3DB] hover:!bg-[#55A630]    hover:transition-all   ">
                <TelegramIcon
                  sx={{
                    fontSize: "0.8rem",
                    color: theme.palette.core.dark,
                    "&:hover": {
                      color: "white",
                    },
                  }}
                  className=" mx-auto"
                  fontSize="1rem"
                />
              </Box>
              <Box className="w-6 h-6 !bg-[#E1F3DB] hover:!bg-[#55A630]    hover:transition-all  ">
                <WhatsAppIcon
                  sx={{
                    fontSize: "0.8rem",
                    color: theme.palette.core.dark,
                    "&:hover": {
                      color: "white",
                    },
                  }}
                  className=" mx-auto"
                  fontSize="1rem"
                />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className="relative top-4 md:-top-16 md:order-2">
          <Fade>
            {loginStep === 0 ? (
              <>
                <CheckMobileForm />
              </>
            ) : loginStep === 1 ? (
              <RegisterForm />
            ) : (
              <LoginForm />
            )}
          </Fade>
          {/* <Fade>
            {router.push("/auth") ? (
              <>
                <CheckMobileForm />
              </>
            ) : router.push("/auth/register") ? (
              <RegisterForm />
            ) : (
              <LoginForm />
            )}
          </Fade> */}
          {/* <Fade>{loginStep === 0 && <CheckMobileForm />}</Fade>
          <Fade>{loginStep === 1 && <RegisterForm />}</Fade> */}
          {/* <Fade>{loginStep === 2 && <LoginForm />}</Fade> */}
        </Box>
      </Box>
      <Comments />
      <Footer />
    </Box>
  );
}
