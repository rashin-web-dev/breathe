"use client";
import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import useAuthStore from "@/lib/stores/auth-store";
import theme from "@/ui/Theme/theme";
import RoomIcon from "@mui/icons-material/Room";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InputAdornment from "@mui/material/InputAdornment";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import IconButton from "@mui/material/IconButton";
import { useRouter } from "next/navigation";
import UseValidator from "@/utils/useValidator";



export default function LoginForm() {
  const router = useRouter()
  // const validate = UseValidator();
  const checkMobile = useAuthStore((state) => state.checkMobile);
  const login = useAuthStore((state) => state.login);
  const [mobile, setMobile] = useState("");
  const [mobileError, setMobileError] = useState(null);
  const [passError, setpassError] = useState(null);

  const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const handleClickShowPassword = () => setShowPassword(!showPassword);
  const [loginError, setLoginError] = useState(null); // State for error messages
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = UseValidator({ mobile, password });
     if (validationErrors.mobile ) {
       setMobileError(validationErrors.mobile);
       return; // Stop further processing if validation fails
     } else if ( validationErrors.password) {
       setpassError(validationErrors.password);
       
       return; // Stop further processing if validation fails
     }
    try {
      await login(mobile, password);
      setMobileError(null); // Call the login function from the store
      setpassError(null); // Call the login function from the store
      // Call the login function from the store
      console.log("successs........s");
      router.push("/")
      // Handle successful login, e.g., redirect to the home page.
    } catch (error) {
      setLoginError(error.message); // Set the error message
      console.error("Login failed:", error);
    }
  };
  return (
    <Box className="md:w-[30rem] md:h-auto md:shadow-md bg-white p-12 mb-16">
<Typography className="!ParagraphLarge-S" gutterBottom>
         Hello
       </Typography>
       <Typography className="!ParagraphStandard-R " gutterBottom>
         Please login to start the test
       </Typography>
      <form dir="ltr" onSubmit={handleSubmit}>
        <div dir="ltr">
          <TextField
            slotProps={{ input: { sx: { borderRadius: "2rem" } } }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>Mobile Number</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        {mobileError && (
          <span className="  mr-4 LabelSmall-S text-[#e34543]">
            {mobileError}
          </span>
        )}
        <div dir="ltr">
<TextField
             slotProps={{
               input: {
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
               },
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // onBlur={form.handleBlur}
          />
          {/* {form.errors.password && form.touched.password && (
            <span className="  mr-4 LabelSmall-S text-[#e34543]">
              {form.errors.password}
            </span>
          )} */}
        </div>
        {passError && (
          <span className="  mr-4 LabelSmall-S text-[#e34543]">
            {passError}
          </span>
        )}

        <Button
          className={`!ParagraphStandard-R w-full  !py-4 !rounded-[2rem]`}
          variant="contained"
          type="submit"
          sx={{ mt: 2, backgroundColor: theme.palette.core.dark }}
>
           Login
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
