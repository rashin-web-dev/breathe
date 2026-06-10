import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import theme from "@/ui/Theme/theme";
import CloseIcon from "@mui/icons-material/Close";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HeadphonesIcon from "@mui/icons-material/Headphones";
import { useRouter } from "next/navigation";
import { AnimateMenu } from "./animate_menu";
import { motion } from "framer-motion";
import { Token } from "@/utils/helperFunctions";

// const pages = ["وبلاگ", "تماس با ما", "درباره ما"];
const pages = [
  { name: "خدمات", route: "/service" },
  { name: "درباره ما", route: "/about-us" },
  { name: "تماس با ما", route: "/contact-us" },
  { name: "وبلاگ", route: "/blog" },
];
const routes = ["blog", "contact-us", "about-us"];
// const pages = ["تست روانشناسی", "نتایج", "وبلاگ", "تماس با ما", "درباره ما"];
const settings = ["Profile", "Account", "Dashboard", "Logout"];

const variants = {
  hidden: {  opacity: 0, x: -200 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
  exit: {
    opacity: 0,
    x: -200,
    transition: { type: "linear", stiffness: 100, damping: 20 },
  }, // Added exit animation
};

function Header() {
  const router = useRouter();
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [info, setInfo] = React.useState(false);
  const [userLogin, setUserLogin] = React.useState(false);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleOpenInfo = () => {
    setInfo(true);
  };

  React.useEffect(() => {
    console.log(Token());
    console.log(userLogin);
    if (Token()) {
      setUserLogin(true);
    }
  }, [Token, userLogin]);

  const buttonText = userLogin ? "پنل کاربری" : "ورود / عضویت";
  const buttonRoute = userLogin ? "/auth/user-panel" : "/auth"; 
  return (
    <>
      {info && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit" // Animate to the exit state when info becomes false
          variants={variants}
          className="z-[1000]  left-0  top-0 h-screen fixed bg-[#0D3329CC] !backdrop-blur-[0px] w-[55%] "
        >
          <CloseIcon
            onClick={() => setInfo(false)}
            sx={{
              margin: "1rem",
              color: theme.palette.core.dark,
              fontSize: "2.5rem",
              cursor: "pointer",
            }}
          />
          <Typography
            className="!LabelStandard-S !text-white !mx-8 !my-[20%] text-center !mb-0"
            sx={{
              margin: "0 auto",
            }}
          >
            همین امروز با یکی از کارشناسان ما در ارتباط باشید
          </Typography>
          <Box className=" mt-16 flex justify-between mx-8 child:items-baseline child:justify-center child:gap-4">
            <Box className="flex  max-w-[10.5rem]">
              <RoomIcon
                sx={{
                  fontSize: "2.5rem",

                  color: theme.palette.core.dark,
                }}
                className=" mx-auto"
              />
              <Box>
                <Typography className="!text-white !ParagraphXLarge-R !mb-2">
                  آدرس دفتر
                </Typography>
                <Typography className="!text-white !LabelLarge-R">
                  تهران - سعادت آباد میدان کاج
                </Typography>
              </Box>
            </Box>
            <Box className="flex justify-center items-center max-w-[11rem]">
              <AccessTimeIcon
                sx={{
                  fontSize: "2.5rem",

                  color: theme.palette.core.dark,
                }}
                className=" mx-auto"
              />
              <Box>
                <Typography className="!text-white !ParagraphXLarge-R">
                  ساعات کاری
                </Typography>
                <Typography className="!text-white !LabelLarge-R">
                  شنبه تا پنجشنبه ۷ صبح الی ۶ عصر
                </Typography>
              </Box>
            </Box>
            <Box className="flex justify-center items-center max-w-[14rem]">
              <HeadphonesIcon
                sx={{
                  fontSize: "2.5rem",

                  color: theme.palette.core.dark,
                }}
                className=" mx-auto"
              />
              <Box>
                <Typography className="!text-white !ParagraphXLarge-R">
                  شماره‌های تماس
                </Typography>
                <Typography className="!text-white !LabelLarge-R">
                  تلفن: ۱۲۳۴۵۶۷۸-۰۲۱ موبایل: ۰۹۱۲۳۴۵۶۷۸
                </Typography>
              </Box>
            </Box>
          </Box>
        </motion.div>
      )}
      <Box
        className={`text-md w-full 
          
        }`}
      >
        <AppBar
          className={` z-[999] !bg-[#ffffffb3] !backdrop-blur-[9px] !text-[${theme.palette.Base.dark}] !shadow-none !h-auto !absolute top-8 `}
          position="static"
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
              <Typography
                variant="h6"
                noWrap
                component="a"
                href="/"
                sx={{
                  mr: 2,
                  display: { xs: "none", md: "flex" },
                  fontFamily: "monospace",
                  fontWeight: 700,
                  letterSpacing: ".3rem",
                  color: theme.palette.Base.dark,
                  textDecoration: "none",
                }}
              >
                LOGO
              </Typography>

              <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
                <AnimateMenu pages={pages} />
              </Box>
              <AdbIcon sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
              <Typography
                variant="h5"
                noWrap
                component="a"
                href="/"
                sx={{
                  mr: 2,
                  display: { xs: "flex", md: "none" },
                  flexGrow: 1,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  letterSpacing: ".3rem",
                  color: theme.palette.Base.dark,
                  textDecoration: "none",
                }}
              >
                LOGO
              </Typography>
              <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
                {pages.map((page) => (
                  <Button
                    key={page.name}
                    className="!TitleSmall !hover:underline"
                    onClick={() => {
                      handleCloseNavMenu, router.push(page.route);
                    }}
                    sx={{
                      my: 4,
                      color: theme.palette.Base.dark,
                      display: "block",
                      marginLeft: 2,
                    }}
                  >
                    {page.name}
                  </Button>
                ))}
              </Box>
              <Box sx={{ flexGrow: 0 }} className=" md:flex items-center">
                <Menu
                  sx={{ mt: "45px" }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  {settings.map((setting) => (
                    <MenuItem key={setting} onClick={handleCloseUserMenu}>
                      <Typography sx={{ textAlign: "center" }}>
                        {setting}
                      </Typography>
                    </MenuItem>
                  ))}
                </Menu>

                <Button
                  onClick={() => router.push(buttonRoute)}
                  className={` w-32 !ParagraphStandard-R  hidden md:block  !py-4 !my-2 md:!mt-0  !rounded-[2rem] !shadow-lg !shadow-[#55A630]`}
                  variant="contained"
                  type="submit"
                  sx={{
                    "&:hover": {
                      boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)",
                    },
                    // mt: 2,
                    backgroundColor: theme.palette.core.dark,
                  }}
                >
                  {buttonText}
                </Button>

                <Box className="m-auto mr-12 hidden md:block">
                  <MenuIcon
                    onClick={handleOpenInfo}
                    color={theme.palette.Base.dark}
                    fontSize="large"
                    sx={{
                      padding: "0",
                      color: theme.palette.Base.dark,
                    }}
                  />
                </Box>

                {/* </IconButton> */}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
    </>
  );
}

export default Header;
