"use client";
import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import useAuthStore from "@/lib/stores/auth-store";
import theme from "@/ui/Theme/theme";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export default function LoginForm() {
  const checkMobile = useAuthStore((state) => state.checkMobile);
  const login = useAuthStore((state) => state.login);
  // const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  // const user = useAuthStore((state) => state.user);
  // const logout = useAuthStore((state) => state.logout);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(null); // State for error messages
  const handleSubmit = async (event) => {
    event.preventDefault();
    // const mobile = event.target.mobile.value; // Get user value from form
    // const password = event.target.password.value; // Get password value from form
    // const exists = await checkMobile(mobile);
    // if (exists) {
      try {
        await login(mobile, password); // Call the login function from the store
        console.log("successs........s");
        // Handle successful login, e.g., redirect to the home page.
      } catch (error) {
        setLoginError(error.message); // Set the error message
        console.error("Login failed:", error);
      }
    // }
  };
  return (
    <Box className="md:w-[30rem] md:h-auto md:shadow-md bg-white p-12 mb-16">
      <Typography className="!ParagraphLarge-S" gutterBottom>
        Hello
      </Typography>
      <Typography className="!ParagraphStandard-R " gutterBottom>
        Please login to start the test
      </Typography>
      {loginError && (
        <Typography color="error" variant="body2" gutterBottom>
          {loginError}
        </Typography>
      )}
      <form dir="ltr" onSubmit={handleSubmit}>
        <div dir="ltr">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>Mobile Number</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        <div dir="ltr">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            className="!ParagraphSmall-R  !rounded-[2rem]"
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>Login Code</a>}
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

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
