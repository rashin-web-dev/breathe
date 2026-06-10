// import { Metadata } from 'next' 
// import { Inter } from 'next/font/google' 
import './globals.css' 
import {CounterStoreProvider} from "../lib/providers/counter-store-provider";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import "@/styles/fonts.css";
import { StyledRoot } from './StyledRoot';


// const inter = Inter({ subsets: ['latin'] }) 
export const metadata = { 
  title: 'tanafose2bare', 
  description: 'tanafose2bare', 
} 
export default function RootLayout({ children }) { 
  return ( 
    <html lang="fa" dir="rtl" suppressHydrationWarning> 
      <body > 
        <CounterStoreProvider>
           <AppRouterCacheProvider options={{ key: 'css' }}>
            <StyledRoot>
              {children}
            </StyledRoot>
        </AppRouterCacheProvider>
     </CounterStoreProvider> 
      </body> 
    </html> 
  ) 
} 