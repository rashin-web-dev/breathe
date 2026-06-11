"use client";
import { ThemeProvider } from "@mui/material/styles"; 
import theme from "../ui/Theme/theme";
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';

export function StyledRoot({ children }) {
 const cacheltr = createCache({
   key: "mui-style-ltr",
   stylisPlugins: [rtlPlugin],
 });
  return <CacheProvider value={cacheltr}>
     <ThemeProvider theme={theme}>
    
    {children}
    
    </ThemeProvider>

  </CacheProvider>
 
}

export default StyledRoot;
