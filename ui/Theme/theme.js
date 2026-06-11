"use client"
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'ltr',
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
    fontFamily: 'IRANYekanX-Regualar, IRANYekanX-Regular, Dana_Regular, system-ui, sans-serif',
    h1: {
      fontFamily: 'Dana_Bold, IRANYekanX-Bold, system-ui',
      fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: 'Dana_Bold, IRANYekanX-Bold, system-ui',
      fontSize: 'clamp(2rem, 4vw, 3.5rem)',
      fontWeight: 700,
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: 'Dana_SemiBold, IRANYekanX-SemiBold, system-ui',
      fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: 'Dana_SemiBold, IRANYekanX-SemiBold, system-ui',
      fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontFamily: 'Dana_SemiBold, IRANYekanX-SemiBold, system-ui',
      fontSize: 'clamp(1rem, 1.5vw, 1.375rem)',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontFamily: 'IRANYekanX-SemiBold, system-ui',
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontFamily: 'IRANYekanX-Regular, system-ui',
      fontSize: '1rem',
      lineHeight: 1.6,
      fontWeight: 400,
    },
    body2: {
      fontFamily: 'IRANYekanX-Regular, system-ui',
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 400,
    },
    subtitle1: {
      fontFamily: 'Dana_SemiBold, IRANYekanX-SemiBold, system-ui',
      fontSize: '1.125rem',
      lineHeight: 1.5,
      fontWeight: 500,
    },
    subtitle2: {
      fontFamily: 'Dana_Medium, IRANYekanX-Medium, system-ui',
      fontSize: '0.875rem',
      lineHeight: 1.5,
      fontWeight: 500,
    },
    button: {
      fontFamily: 'IRANYekanX-Regular, system-ui',
      fontWeight: 500,
    },
    caption: {
      fontFamily: 'IRANYekanX-Regular, system-ui',
      fontSize: '0.75rem',
      lineHeight: 1.4,
      fontWeight: 400,
    },
    overline: {
      fontFamily: 'IRANYekanX-SemiBold, system-ui',
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: '#0C5240',
      light: '#0F766E',
      dark: '#0C4A35',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#55A630',
      light: '#73C149',
      dark: '#3D7A1C',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: '#171717',
      secondary: '#525252',
      disabled: '#a3a3a3',
    },
    divider: '#e5e5e5',
    success: {
      main: '#16a34a',
      light: '#bbf7d0',
      dark: '#15803d',
    },
    warning: {
      main: '#f59e0b',
      light: '#fef3c7',
      dark: '#d97706',
    },
    error: {
      main: '#ef4444',
      light: '#fef2f2',
      dark: '#dc2626',
    },
    info: {
      main: '#3b82f6',
      light: '#dbeafe',
      dark: '#2563eb',
    },
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
    },
    accent: {
      main: '#55A630',
      light: '#E1F3DB',
      dark: '#3D6B23',
    },
    dark: {
      main: '#0C5240',
      light: '#0F766E',
      dark: '#0C4A35',
      contrastText: '#ffffff',
    },
    core: {
      main: '#55A630',
      light: '#E1F3DB',
      dark: '#3D6B23',
      contrastText: '#ffffff',
    },
    base: {
      main: '#000000',
      dark: '#0C5240',
      grey: '#737373',
      light: '#E1F3DB',
    },
    Divider: {
      Base: '#cfdfc9',
    },
    Base: {
      dark: '#0C5240',
      main: '#000000',
      grey: '#5F746F',
    },
    background: {
      light: '#FFFFFF',
      main: '#FAFAFA',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 2px 0 rgba(0,0,0,0.05)',
    '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
    '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
    '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
    '0 25px 50px -12px rgba(0,0,0,0.25)',
    '0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.04)',
    ...Array(17).fill('0 25px 50px -12px rgba(0,0,0,0.25)'),
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
          scrollBehavior: 'smooth',
        },
        html: {
          scrollBehavior: 'smooth',
          textRendering: 'optimizeLegibility',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        body: {
          margin: 0,
          padding: 0,
          fontFamily: '"IRANYekanX-Regular", system-ui, sans-serif',
          direction: 'ltr',
          textAlign: 'right',
          backgroundColor: '#ffffff',
          color: '#171717',
          lineHeight: 1.6,
          overflowX: 'hidden',
          '-webkit-font-smoothing': 'antialiased',
          '-moz-osx-font-smoothing': 'grayscale',
        },
        '::selection': {
          backgroundColor: 'rgba(85,166,48,0.3)',
          color: '#0C5240',
        },
        '::moz-selection': {
          backgroundColor: 'rgba(85,166,48,0.3)',
          color: '#0C5240',
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          textAlign: "left !important",
          "&:-webkit-autofill": {
            " -webkit-box-shadow": "0 0 0 30px #161C24 inset !important",
            transitionDelay: " 9999s",
          },
          boxShadow: "none !important",
          "&::placeholder": {
            opacity: 1,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '1rem',
          padding: '0.75rem 2rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          letterSpacing: '0.01em',
          '&:active': {
            transform: 'scale(0.97)',
          },
        },
        contained: {
          boxShadow: '0 4px 14px rgba(85, 166, 48, 0.35)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(85, 166, 48, 0.5)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
            transform: 'translateY(-1px)',
          },
        },
        sizeLarge: {
          padding: '0.875rem 2.5rem',
          fontSize: '1.0625rem',
          borderRadius: '9999px',
        },
        sizeSmall: {
          padding: '0.5rem 1.25rem',
          fontSize: '0.875rem',
          borderRadius: '9999px',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '9999px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            transition: 'all 0.3s ease',
            '& fieldset': {
              borderColor: '#e5e5e5',
              borderWidth: '1.5px',
            },
            '&:hover fieldset': {
              borderColor: '#a3a3a3',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#55A630',
              borderWidth: '2px',
              boxShadow: '0 0 0 3px rgba(85,166,48,0.12)',
            },
          },
          '& .MuiInputLabel-root': {
            fontWeight: 500,
            '&.Mui-focused': {
              color: '#55A630',
              fontWeight: 600,
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          boxShadow: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '1.25rem',
          border: '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 20px 40px -12px rgba(0,0,0,0.12)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTabs-indicator': {
            display: 'none',
          },
        },
        indicator: {
          display: 'none',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          minHeight: '2.75rem',
          padding: '0.5rem 1.5rem',
          margin: '0 0.25rem',
          transition: 'all 0.3s ease',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.875rem',
          '&:hover': {
            backgroundColor: 'rgba(85,166,48,0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#55A630',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(85,166,48,0.3)',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '&.Mui-checked': {
            color: '#55A630',
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          '&.Mui-checked': {
            color: '#55A630',
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          '& .MuiSwitch-switchBase.Mui-checked': {
            color: '#55A630',
          },
          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
            backgroundColor: '#55A630',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textDecoration: 'none',
          color: 'inherit',
          transition: 'color 0.2s ease',
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#55A630',
        },
      },
    },
  },
});

export default theme;
