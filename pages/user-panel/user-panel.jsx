"use client";

import React, { useState } from "react";
import Header from "@/components/header/header";
import { TextField, Button, Typography, Box } from "@mui/material";
import theme from "@/ui/Theme/theme";
import { FaUserCircle } from "react-icons/fa";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyIcon from "@mui/icons-material/Key";
import QuizIcon from "@mui/icons-material/Quiz";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import LogoutIcon from "@mui/icons-material/Logout";
import { usePathname } from "next/navigation";
import Link from "next/link";
import UpdateUser from "./update-user";
import ChangePassword from "./change-password";
import { Fade, Slide } from "react-awesome-reveal";

export default function UserPanel() {
  const [activeComponent, setActiveComponent] = useState("userInfo");
  const handleComponentClick = (component) => { 
    setActiveComponent(component); 
  }; 
  return (
    <Box
      dir="ltr"
      className=" h-auto md:h-screen  !bg-[#F2F5F6]"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box
        className={` h-[98%] w-full mx-4 md:mx-[12rem]`}
        // className={`bg-[url(/images/screen.jpg)] h-[98%] w-full mx-4 md:mx-[12rem]`}
      >
        <Box className="w-full h-full md:flex ">
          <Box
            sx={{
              backgroundColor: theme.palette.core.light,
            }}
            className="  h-auto md:w-[45%] lg:w-[25%]  "
          >
            <ul className=" text-md  !LabelLarge-R pt-40 pb-4 md:pb-0 md:pt-0 px-4 md:px-0 md:mt-[11rem] md:mr-[9rem]  ">
              <li
                onClick={() => handleComponentClick("userInfo")}
                className={`${
                  activeComponent === "userInfo" &&
                  " bg-[#55A630] rounded-full  md:rounded-r-full md:rounded-l-none  text-white"
                } flex py-3 pr-8 items-center gap-4 justify-start cursor-pointer `}
              >
                <FaUserCircle />
                Personal Information
              </li>

              <li
                onClick={() => handleComponentClick("changePassword")}
                className={`${
                  activeComponent === "changePassword" &&
                  " bg-[#55A630] rounded-full md:rounded-r-full md:rounded-l-none text-white"
                } flex py-3 pr-8 items-center gap-4 justify-start cursor-pointer `}
              >
                <KeyIcon fontSize="small" />
                Change Password
              </li>

              <li
                onClick={() => handleComponentClick("psychologicalTests")}
                className={`${
                  activeComponent === "psychologicalTests" &&
                  " bg-[#55A630] rounded-full md:rounded-r-full md:rounded-l-none text-white"
                } flex py-3 pr-8 items-center gap-4 justify-start cursor-pointer `}
              >
                <QuizIcon fontSize="small" />
                <Link href="/">Psychological Tests</Link>
              </li>

              <li
                className={`${
                  activeComponent === "result" &&
                  " bg-[#55A630] rounded-full md:rounded-r-full md:rounded-l-none text-white"
                } flex py-3 pr-8 items-center gap-4 justify-start cursor-pointer `}
              >
                <AssignmentIndIcon fontSize="small" />
                <Link href="/">Test Result</Link>
              </li>

              <li
                className={`${
                  activeComponent === "exit" &&
                  " bg-[#55A630] rounded-full md:rounded-r-full md:rounded-l-none text-white"
                } flex py-3 pr-8 items-center gap-4 justify-start cursor-pointer `}
              >
                <LogoutIcon fontSize="small" />
                <Link href="/">Logout</Link>
              </li>
            </ul>
          </Box>
          <Box className=" md:w-[75%] md:mt-[8rem] md:mr-8">
            {activeComponent === "userInfo" && (
              <Fade>
                <UpdateUser />
              </Fade>
            )}
            {activeComponent === "changePassword" && (
              <Fade>
                <ChangePassword />
              </Fade>
            )}
            {/* {activeComponent === 'psychologicalTests' && <PsychologicalTests />}  */}
          </Box>
        </Box>
        <Header className=" " />
      </Box>
    </Box>
  );
}
