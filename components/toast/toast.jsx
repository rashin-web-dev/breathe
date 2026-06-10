import { Typography } from "@mui/material";
import React from "react";
import { toast } from "react-toastify";
import SvgIcon from "@/utils/SvgIcon";

function Toast(message, position, id, type) {
  const Content = () => (
    <div className="flex justify-start  ParagraphXSmall-S items-center">
      <SvgIcon
        name={type === "error" ? "closeCircle" : "checkCircle"}
        color={type === "error" ? "red" : "green"}
        size="50"
      />
      <Typography className="ParagraphLarge-S mx-3">{message}</Typography>
    </div>
  );

  toast(Content, {
    position: `${position ? position : "bottom-center"}`,
    autoClose: 3000,
    hideProgressBar: true,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    toastId: id,
  });
}

export default Toast;
