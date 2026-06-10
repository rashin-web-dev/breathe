import { create } from 'zustand'; 
import axios3 from "../../utils/axios3"
import axios from "../../utils/axios"

import { persist } from 'zustand/middleware'; // For persistence 
const useAuthStore = create( 
  persist( 
    (set) => ({ 
      user: null, 
      accessToken: null, 
      refreshToken: null, 
      isLoggedIn: false, 
      loading: false, 
      error: null, 
 checkMobile: async (mobile) => { 
     try { 
          const res = await axios3.get(`/users/check_mobile/?mobile=${mobile}`); 
          if (res.status === 200) { 
            return true; // Mobile number exists 
          } else { 
            console.error("Error checking mobile:", res.data); // Log the error response data 
            return false; // Mobile number does not exist or error occurred 
          } 
        } catch (error) { 
          console.error("Error checking mobile:", error); 
          return false; 
        } 
  }, 
  login: async (input, password) => { 
    try { 
      const response = await fetch('https://stage-api.biithome.com/api/v3/login/', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ input, password }), 
      }); 
    if (!response.ok) { 
       set({ loading: true, error: null }); 
    try { 
      const res = await axios3.post('/login/', param); 
      const { access_token, refresh_token } = res.data.result; // Assuming this structure 
      set({ 
        user: res.data.user, // Assuming the API returns user data 
        accessToken: access_token, 
        refreshToken: refresh_token, 
        isLoggedIn: true, 
        loading: false, 
        error: null, 
      }); 
      //Store tokens using your preferred method (localStorage, etc.) 
      localStorage.setItem('accessToken', access_token); 
      localStorage.setItem('refreshToken', refresh_token); 
 
    } catch (error) { 
      const errorMessage = error.response?.data?.message || 'Login failed'; 
      set({ loading: false, error: errorMessage }); 
      console.error('Login failed:', error); 
    } 
    } 
  
    const data = await response.json(); 
    if (data && data.result.credential.first_name) { 
      set({ input: data.result.credential.first_name, isLoggedIn: true }); 
      return true; 
    } else { 
      throw new Error("Login successful, but mobile data not found in response."); 
    } 
    } catch (error) { 
      console.error('Login failed:', error); 
      set({ isLoggedIn: false, input: null }); 
      return false; 
    }},
 
  getOtpLogin: async (param) => { 
    set({ loading: true, error: null }); 
    // ... (similar to login, using axios3.post('/login/otp/', param)) 
  }, 
 
  verifyOtpLogin: async (param) => { 
    set({ loading: true, error: null }); 
    // ... (similar to login, using axios3.post('/login/otp/verify/', param)) 
  }, 
 
  verifyOtpRegister: async (param) => { 
    set({ loading: true, error: null }); 
    // ... (similar to login, using axios3.post('/users/verify/', param)) 
  }, 
 
  logout: () => { 
    set({ 
      user: null, 
      accessToken: null, 
      refreshToken: null, 
      isLoggedIn: false, 
      loading: false, 
      error: null, 
    }); 
    localStorage.removeItem('accessToken'); 
    localStorage.removeItem('refreshToken'); 
  }, 
}), 
{ 
  name: 'auth-storage', // unique name 
  getStorage: () => localStorage, // (optional) by default, 'localStorage' 
} 
 
) 
); 
export default useAuthStore; 