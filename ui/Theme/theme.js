"use client"
import { createTheme } from '@mui/material/styles';


// Create a theme instance.
const theme = createTheme({
  direction: 'rtl',
  breakpoints: {
    values: {
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
      "3xl": 1981,
    },
  },
  typography: {
    // In Chinese and Japanese the characters are usually larger,
    // so a smaller fontsize may be appropriate.
    h1: {
      fontFamily: "IRANYekanX-Regular  !important",
    },
    h4: {
      fontFamily: "IRANYekanX-Regular  !important",
    },
    h6: {
      fontFamily: "IRANYekanX-Regular  !important",
    },
    p: {
      fontFamily: "IRANYekanX-Regular  !important",
    },
    subtitle1: {
      fontFamily: "IRANYekanX-Regular  !important",
    },
    input: {
      fontFamily: "IRANYekanX-Regular  !important",
    },

    button: {
      borderRadius: "5px !impotant",
      fontFamily: "IRANYekanX-Regular  !important",
    },
    // fontFamily: "IRANYekanX-Regular  !important",
    // color: "#4F4F4F",
  },
  palette: {
    accent_primary: {
      main: "#9B5BFF",
    },
    accent_secondary: {
      main: "#3D3069",
    },
    status_1: {
      main: "#44A4D2",
    },
    status_2: {
      main: "#59ADB9",
    },
    status_3: {
      main: "#F6CB23",
    },
    attention: {
      light: "#FFEE98",
      main: "#FFFAE1",
    },
    error: {
      light: "#FFC0C0",
      main: "#FF3030",
    },
    successful: {
      light: "#B2FFA6",
      main: "#3AC922",
      second: "#45B56E",
    },
    primary: {
      main: "#333",
    },
    t_secondary: {
      main: "#858585",
    },
    t_tertiary: {
      main: "#dfdfdf",
    },
    t_quaternary: {
      main: "#b3b3b3",
    },
    background: {
      light: "#FFFFFF",
      main: "#FAFAFA",
      dark: "#0D3329",
    },
    Divider:{
      Base:"#cfdfc9"
    },
    Base: {
      dark: "#0C5240",
      main: "#000000",
      grey: "#5F746F",
    },
    core: {
      dark: "#55A630",
      light: "#E1F3DB",
    },
    success: {
      main: "#2D8000",
    },
    alert: {
      main: "#BA1A1A",
    },
    warning: {
      main: "#FFA700",
    },
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        input: {
          textAlign: "left !important",
          "&:-webkit-autofill": {
            " -webkit-box-shadow": "0 0 0 30px #161C24 inset !important",
            // backgroundColor: "red !important",
            transitionDelay: " 9999s",
          },
          // textAlign: "center !important",
          boxShadow: "none !important",
          "&::placeholder": {
            opacity: 1,
          },
        },
      },
    },
  },
  direction: "rtl",
});

export default theme;
