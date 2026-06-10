import * as React from "react";
import { motion } from "framer-motion";
import { AnimateMenuItem } from "./MenuItem";
import { Typography } from "@mui/material";

const variants = {
  open: {
    transition: { staggerChildren: 0.07, delayChildren: 0.2 }
  },
  closed: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 }
  }
};

export const Navigation = ({ pages }) => (
  <motion.ul
    style={{
      height: "0",
      position: "relative",
      top: "3rem",
      backgroundColor:"white"
    }}
    variants={variants}
  >
    {pages.map((page) => (
      <AnimateMenuItem page={page} key={page.name} />
    ))}
  </motion.ul>
);

const itemIds = [0, 1, 2, 3, 4];