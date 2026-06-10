import axios from "axios";
import { BASE_URL_V3 } from "./config";
import {
  GetRefreshToken,
  removeToken,
  setToken,
  Token,
} from "./helperFunctions";
// import Toast from "../ui/components/toast/toast";
// import { dispatch } from "../redux/store";
// import {
//   logOut,
//   SET_PREVIOUS_PAGE,
//   SET_SHOW_AUTH_MODAL,
// } from "../redux/slice/AuthenticationSlice";

const axiosInstance = axios.create({
  baseURL: BASE_URL_V3,
});
axiosInstance.interceptors.request.use(
  function (config) {
    const AccessToken = Token();
    config.headers.Authorization = `Bearer ${AccessToken}`;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
// axiosInstance.interceptors.response.use(
//   function (response) {
//     return response;
//   },
//   function (error) {
//     if (error.response) {
//       // const originalRequest = error.config;
//       const originalRequest = error.config;
//       if (error.response.status === 401 && !originalRequest._retry) {
//         originalRequest._retry = true;
//         const RefreshToken = GetRefreshToken();

//         return axios
//           .post(`${BASE_URL}/users/login/refresh-token/`, {
//             token: RefreshToken,
//           })
//           .then((res) => {
//             if (res.status === 200) {
//               // 1) put token to LocalStorage
//               // localStorageService.setToken(res.data);
//               setToken(res.data.result);
//               // debugger; //eslint-disable-line
//               const AccessToken = Token();
//               originalRequest.headers.Authorization = `Bearer ${AccessToken}`;
//               location.reload();

//               // 2) Change Authorization header
//               // axios.defaults.headers.common['Authorization'] = 'Bearer ' + localStorageService.getAccessToken();

//               // 3) return originalRequest object with Axios.
//               return axios(originalRequest)
//                 .then(function () { })
//                 .catch(function () { });
//             }
//           })
//           .catch((err) => {
//             removeToken();
//             error.response.status !== 401
//               ? Toast(err.response.data.message, "", "token", "error")
//               : "";
//             dispatch(logOut());
//             if (typeof window !== "undefined") {
//               dispatch(SET_PREVIOUS_PAGE(window.location.pathname));
//             }
//             // window.location.replace(`${BASE_MAIN}/auth/login/`);
//             dispatch(SET_SHOW_AUTH_MODAL(true));
//           });
//       }
//       if (error.response.status === 500 || error.response.status === 0) {
//         Toast("خطا در برقراری ارتباط با سرور", "", "server", "error");
//       } else {
//         if (!error.response.config.url.includes("projects")) {
//           Toast(error.response.data.message, "", "else", "error");
//         }
//       }
//     }
//     return Promise.reject(error);
//   }
// );
export default axiosInstance;
