import * as React from "react";
import { motion } from "framer-motion";
import { Typography } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { useRouter } from "next/navigation";
import { Visibility } from "@mui/icons-material";
import theme from "@/ui/Theme/theme";


const variants = {
  open: {
    y: 0,
    opacity: 1,
    display:"block",
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    Visibility:"hidden",
    display: "none",
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

const colors = ["#FF008C", "#D309E1", "#9C1AFF", "#7700FF", "#4400FF"];

export const AnimateMenuItem = ({ page }) => {
  const router = useRouter();

  const style = { border: `2px solid ` };
  return (
    <motion.li
      variants={variants}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        color: "#0D3329",
        backgroundColor: "white",
        width: "7rem",
        height: "2rem",
        paddingTop: "0.2rem",
      }}
    >
      <Typography
        onClick={() => {
          router.push(page.route);
        }}
        // onClick={router.push(page.route)}
        className="!LabelStandard-R pt-1 !hover:underline cursor-pointer"
        sx={{ textAlign: "center", color: theme.palette.Base.dark }}
      >
        {page.name}
      </Typography>
      {/* </MenuItem> */}
    </motion.li>
  );
};
