import localFont from 'next/font/local';




export const enLight = localFont({ 
  src: [ 
    { path: '../ui/assets/fonts/Roboto/Roboto-Light.ttf', weight: '300', style: 'Light' }, 
  ], 
  variable: '--font-roboto-Light', 
  display: 'swap', 
});


export const enRegular = localFont({ 
  src: [ 
    { path: '../ui/assets/fonts/Roboto/Roboto-Regular.ttf', weight: '400', style: 'Regular' }, 
  ], 
  variable: '--font-roboto-Regular', 
  display: 'swap', 
});




export const enSemiBold = localFont({ 
  src: [ 
    { path: '../ui/assets/fonts/Roboto/Roboto-Medium.ttf', weight: '600', style: 'Medium' }, 
  ], 
  variable: '--font-roboto-SemiBold', 
  display: 'swap', 
});



export const enBold = localFont({ 
  src: [ 
    { path: '../ui/assets/fonts/Roboto/Roboto-Bold.ttf', weight: '700', style: 'Bold' }, 
  ], 
  variable: '--font-roboto-Bold', 
  display: 'swap', 
});




export const enBlack = localFont({
  src: [
    { path: '../ui/assets/fonts/Roboto/Roboto-Bold.ttf', weight: '900', style: 'Black' },
  ],
  variable: '--font-roboto-Black',
  display: 'swap',
});

