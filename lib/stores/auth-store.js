import { create } from 'zustand'; 
import axios3 from "../../utils/axios3"
import axios from "../../utils/axios"
import {
  GetRefreshToken,
  removeToken,
  setToken,
  Token,
} from "../../utils/helperFunctions.js";
import Swal from "sweetalert2";
import { useRouter } from 'next/router';


import { persist } from 'zustand/middleware'; // For persistence 

const useAuthStore = create( 
  // checkMobile
  persist( 
    (set) => ({ 
      // user: null, 
      // accessToken: null, 
      // refreshToken: null, 
      // isLoggedIn: false, 
      // loading: false, 
      // error: null, 
      loginStep:0,
  checkMobile: async (mobile_number) => { 
    // const router = useRouter(); // Get the router instance 
    try { 
      const response = await fetch('https://tanafose2bare.com/accounts/api/check-mobile/', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ mobile_number }), 
      }); 
   
    const data = await response.json(); 

        if(data.message === "Mobile number exists."){
      set({ loginStep: 2 }); 
      
            
        }else if(data.message === "Mobile number not found."){
      set({ loginStep: 1 }); 

        }
      // }

 
        
    } catch (error) { 
      console.log(error)
      console.log("error2")

      const errorMessage = error.response?.data?.message || 'register failed'; 
      console.error('register failed:', error); 
    }
  },
   register: async (first_name, last_name, mobile_number, email, password) => { 
    try { 
      const response = await fetch('https://tanafose2bare.com/accounts/register/', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ first_name, last_name, mobile_number, email, password }), 
      }); 
   
    const data = await response.json(); 
    if (data.message){
            console.log(data)
             Swal.fire({
              icon: "success",
          // title: 'Yes...',
              text: "ثبت نام با موفقیت انجام شد",
          // footer: '<a href="">Why do I have this issue?</a>'
        });
      }else{
        if(data.mobile_number[0] === "user با این mobile number از قبل موجود است." ||
           data.email[0] === "user با این email از قبل موجود است."){
             Swal.fire({
              icon: "success",
          // title: 'Yes...',
              text: "شما از قبل ثبت نام کردید ",
          // footer: '<a href="">Why do I have this issue?</a>'
        });

        }
      }

 
        
    } catch (error) { 
      console.log(error)
      console.log("error2")

      const errorMessage = error.response?.data?.message || 'register failed'; 
      console.error('register failed:', error); 
    }
  },
  login: async (mobile_number, password) => { 
    try { 
      const response = await fetch('https://tanafose2bare.com/accounts/login/', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ mobile_number, password }), 
      }); 
    if (!response.ok) { 
       set({ loginStep:4 }); 
     
   
    } 
     try { 
    const data = await response.json(); 
      setToken(data);
        Swal.fire({
              icon: "success",
          // title: 'Yes...',
              text: "شما وارد شدید",
          // footer: '<a href="">Why do I have this issue?</a>'
        })
 
    } catch (error) { 
      const errorMessage = error.response?.data?.message || 'Login failed'; 
      console.error('Login failed:', error); 
    } 
    } catch (error) { 
      const errorMessage = error.response?.data?.message || 'Login failed'; 
      console.error('Login failed:', error); 
    }
  },
 
  getOtpLogin: async (param) => { 
    // ... (similar to login, using axios3.post('/login/otp/', param)) 
  }, 
 
  verifyOtpLogin: async (param) => { 
    // ... (similar to login, using axios3.post('/login/otp/verify/', param)) 
  }, 
 
  verifyOtpRegister: async (param) => { 
    // ... (similar to login, using axios3.post('/users/verify/', param)) 
  }, 
 
  logout: () => { 
    set({ 
      loginStep:0
    }); 
    // localStorage.removeItem('accessToken'); 
    // localStorage.removeItem('refreshToken'); 
    removeToken();
  }, 
}), 
{ 
  name: 'auth-storage', // unique name 
  getStorage: () => localStorage, // (optional) by default, 'localStorage' 
} 
 
) 
); 
export default useAuthStore; 