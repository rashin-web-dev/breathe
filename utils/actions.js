"use server"
import { cookies } from "next/headers";

export async function setToken(token) { 
    const expires = new Date();
    expires.setDate(expires.getDate() + COOKIE_EXPIRES);
    // cookie.save("token", token.access_token, { path: "/", expires });
    // cookie.save("refresh", token.refresh_token, { path: "/", expires });
    cookies().set("token", token.access_token, { path: "/", expires });
    cookies().set("refresh", token.refresh_token, { path: "/", expires });
  }
  
  export async function Token() {
    
    
    // let token = cookie.load("token");
    let token = cookies().get("token");
    if (token === "undefined") {
      return undefined;
    }
  
    return token;
  }
  
  export async function GetRefreshToken() {
    
    
    // let refreshToken = cookie.load("refresh");
    let refreshToken = cookies().get("refresh");
    if (refreshToken === "undefined") {
      return undefined;
    }
  
    return refreshToken;
  }

  export async function removeToken() {
  
    
    // cookie.remove("refresh", { path: "/" });
    // cookie.remove("token", { path: "/" });
    cookies().delete("refresh", { path: "/" });
    cookies().delete("token", { path: "/" });
  }