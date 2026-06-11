"use client";
import { useState, useEffect } from "react";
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
import UseValidator from "@/utils/useValidator";

import Swal from "sweetalert2";
import { NextResponse } from "next/server";

export default function RegisterForm() {
  const checkMobile = useAuthStore((state) => state.checkMobile);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword(!showPassword);

  const [loginStep, setLoginStep] = useState(0);
  useEffect(() => {
    const storedData = localStorage.getItem("auth-storage");
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        setLoginStep(data.state.loginStep);
      } catch (error) {
        console.error("Error parsing localStorage data:", error);
        // Handle the error appropriately, e.g., set a default value for loginStep
        setLoginStep(1); // Or some other default value
      }
    }
  }, []);

  const form = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      password: "",
      repassword: "",
    },

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      console.log("second");
      if(loginStep ===0){
          await checkMobile(mobile);
        try {
          await checkMobile(mobile);
          //  console.log(res)
          // router.push("/auth/login");
          // setMobileError(null); // Call the login function from the store
          console.log("successs........s");
          // Handle successful login, e.g., redirect to the home page.
        } catch (error) {
          // router.push("/auth/register");

          // setLoginError(error.message); // Set the error message
          console.error("Login failed:", error);
        }
      }
      else if( loginStep === 1){
         await register(
           values.first_name,
           values.last_name,
           values.mobile,
           values.email,
           values.password
         );
      }
      else{
         await login(
           values.mobile,
           values.password
         );
      }
     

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
        Please sign up to start the test
      </Typography>
      <form dir="ltr" onSubmit={form.handleSubmit}>
        {loginStep === 1 && (
          <>
            <div dir="ltr">
              <TextField
                InputProps={{ sx: { borderRadius: "2rem" } }}
                autoComplete="new-password"
                label={<a className={`LabelSmall-S mr-2   `}>Name</a>}
                variant="outlined"
                fullWidth
                margin="normal"
                name="first_name"
                // value={first_name}
                // onChange={(e) => setFirstName(e.target.value)}
                value={form.values.first_name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
              {form.errors.first_name && form.touched.first_name && (
                <span className="  mr-4 LabelSmall-S text-[#e34543]">
                  {form.errors.first_name}
                </span>
              )}
              {/* <!-- Mobile input --> */}
            </div>
            <div dir="ltr">
              <TextField
                InputProps={{ sx: { borderRadius: "2rem" } }}
                autoComplete="new-password"
                label={<a className={`LabelSmall-S mr-2   `}>Last Name</a>}
                variant="outlined"
                fullWidth
                margin="normal"
                name="last_name"
                value={form.values.last_name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
              {form.errors.last_name && form.touched.last_name && (
                <span className="  mr-4 LabelSmall-S text-[#e34543]">
                  {form.errors.last_name}
                </span>
              )}
            </div>
          </>
        )}
        {((loginStep === 0) ||
         ( loginStep === 1) ||
         ( loginStep === 2)) && (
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
          )}
        {loginStep === 1 && (
          <div dir="ltr">
            <TextField
              InputProps={{ sx: { borderRadius: "2rem" } }}
              autoComplete="new-password"
              label={<a className={`LabelSmall-S mr-2   `}>Email</a>}
              variant="outlined"
              fullWidth
              margin="normal"
              name="email"
              value={form.values.email}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.email && form.touched.email && (
              <span className="  mr-4 LabelSmall-S text-[#e34543]">
                {form.errors.email}
              </span>
            )}
          </div>
        )}
        {(
         ( loginStep === 1) ||
         ( loginStep === 2)) && (
            <div dir="ltr">
              <TextField
                InputProps={{
                  sx: { borderRadius: "2rem" },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        className=" !ml-2"
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleClickShowPassword}
                        edge="end"
                      >
                        {showPassword ? (
                          <Visibility fontSize="small" />
                        ) : (
                          <VisibilityOff fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                type={showPassword ? "text" : "password"}
                className="!ParagraphSmall-R  !rounded-[2rem]"
                autoComplete="new-password"
                label={<a className={`LabelSmall-S mr-2   `}>Login Code</a>}
                // type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                name="password"
                value={form.values.password}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
              {form.errors.password && form.touched.password && (
                <span className="  mr-4 LabelSmall-S text-[#e34543]">
                  {form.errors.password}
                </span>
              )}
            </div>
          )}
        {loginStep === 1 && (
          <div dir="ltr">
            <TextField
              InputProps={{
                sx: { borderRadius: "2rem" },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      className=" !ml-2"
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleClickShowPassword}
                      edge="end"
                    >
                      {showPassword ? (
                        <Visibility fontSize="small" />
                      ) : (
                        <VisibilityOff fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              type={showPassword ? "text" : "password"}
              className="!ParagraphSmall-R  !rounded-[2rem]"
              autoComplete="new-password"
              label={<a className={`LabelSmall-S mr-2   `}>Repeat Login Code</a>}
              // type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              name="repassword"
              value={form.values.repassword}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
            {form.errors.repassword && form.touched.repassword && (
              <span className="  mr-4 LabelSmall-S text-[#e34543]">
                {form.errors.repassword}
              </span>
            )}
          </div>
        )}

        <Button
          // disableElevation={true}
          // disabled={form.isSubmitting}
          className={`!ParagraphStandard-R w-full  !py-4 !rounded-[2rem]`}
          variant="contained"
          type="submit"
          sx={{ mt: 2, backgroundColor: theme.palette.core.dark }}
        >
          <span>Sign Up</span>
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
