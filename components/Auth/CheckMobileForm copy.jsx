"use client";
import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import useAuthStore from "@/lib/stores/auth-store";
import theme from "@/ui/Theme/theme";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InputAdornment from "@mui/material/InputAdornment";
import { useFormik } from "formik";
// import UseValidator from "@/utils/UseValidator";
import UseValidator from "@/utils/useValidator";

import Swal from "sweetalert2";
import { NextResponse } from "next/server";

export default function CheckMobileForm() {
  const checkMobile = useAuthStore((state) => state.checkMobile);
  const login = useAuthStore((state) => state.login);

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const form = useFormik({
    initialValues: {
      mobile: "",
    },

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      await checkMobile(values.mobile);

      resetForm();
      //  }
    },
    validate: (values) => UseValidator(values),
  });
  return (
    <Box className="md:w-[30rem] md:h-auto md:shadow-md bg-white p-12 mb-16">
      <Typography className="!ParagraphLarge-S" gutterBottom>
        Hello
      </Typography>
      <Typography className="!ParagraphStandard-R " gutterBottom>
        Please enter your mobile number to login or sign up.
      </Typography>
      <form dir="ltr" onSubmit={form.handleSubmit}>
        <div dir="ltr">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>Mobile Number</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            name="mobile"
            value={form.values.mobile}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
          />
          {form.errors.mobile && form.touched.mobile && (
            <span className="  mr-4 LabelSmall-S text-[#e34543]">
              {form.errors.mobile}
            </span>
          )}
        </div>

        <Button
          // disableElevation={true}
          // disabled={form.isSubmitting}
          className={`!ParagraphStandard-R w-full  !py-4 !rounded-[2rem]`}
          variant="contained"
          type="submit"
          sx={{ mt: 2, backgroundColor: theme.palette.core.dark }}
        >
          <span>Login</span>
        </Button>
      </form>
      <Box className=" flex flex-col gap-8 mt-16">
        <Box>
          <Box className="flex justify-center items-start max-w-[10rem] gap-4">
            <AccessTimeIcon
              sx={{
                fontSize: "2.5rem",

                color: theme.palette.core.dark,
              }}
              className=" mx-auto"
            />
            <Box>
              <Typography className=" !LabelLarge-S !mb-2">
                Working Hours
              </Typography>
              <Typography className=" !LabelStandard-R">
                Saturday to Thursday 7 AM to 6 PM
              </Typography>
            </Box>
          </Box>
          <hr className=" w-full border-2 bg-[#E1F3DB] mt-4" />
        </Box>

        <Box className="flex justify-center items-start  max-w-[11rem] gap-4">
          <RoomIcon
            sx={{
              fontSize: "2.5rem",

              color: theme.palette.core.dark,
            }}
            className=" mx-auto"
          />
          <Box>
<Typography className=" !LabelLarge-S !mb-2">Office Address</Typography>
              <Typography className=" !LabelStandard-R">
                Tehran - Saadat Abad, Kash Square
              </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
