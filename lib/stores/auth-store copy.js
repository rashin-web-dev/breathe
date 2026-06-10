import { create } from 'zustand'; 
import { persist } from 'zustand/middleware'; 
const useAuthStore = create( 
    persist( 
        (set) => ({ 
            isLoggedIn: false, 
              login: async (input, password) => { 
                try { 
                  const response = await fetch('https://stage-api.biithome.com/api/v3/login/', { 
                    method: 'POST', 
                    headers: { 'Content-Type': 'application/json' }, 
                    body: JSON.stringify({ input, password }), 
                  }); 
    if             (!response.ok) { 
                    console.log(response); 
                    const errorData = await response.json(); 
                    const errorMessage = errorData?.message || `HTTP error! status: ${response.status}`; 
                    throw new Error(errorMessage); 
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
              logout: () => { 
                  set({ isLoggedIn: false }); 
                  localStorage.clear(); 
              }, 
}), 
{ 
    name: 'userLoginStatus', 
} 
    ) 
); 
export default useAuthStore; 