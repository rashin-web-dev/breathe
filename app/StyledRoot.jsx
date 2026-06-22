"use client";
import { ThemeProvider } from "@mui/material/styles"; 
import theme from "../ui/Theme/theme";

export function StyledRoot({ children }) {
  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
}

export default StyledRoot;
