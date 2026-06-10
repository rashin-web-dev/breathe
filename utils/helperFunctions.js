import cookie from "react-cookies"; 
import qs from "qs";
import { BASE_URL, COOKIE_EXPIRES } from "./config";

export function Arraify(data) {
  if (!data) return [];

  if (Array.isArray(data)) {
    return data;
  } else {
    return [data];
  }
}
export function Header(options = {}) {
  let token = Token(),
    headers = new Headers();
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");
  let heads = options;

  token && headers.set("Authorization", "Bearer " + token);
  options.headers &&
    Object.entries(options.headers).forEach(([k, v]) => headers.set(k, v));
  options.headers = headers;

  if (heads["Accept"]) {
    options.headers.set("Accept", heads["Accept"]);
  }
  return options;
}

export function Url(url = "", data = undefined) {
  if (url.charAt(0) !== "/") {
    url = "/" + url;
  }
  return (
    BASE_URL +
    url +
    (data ? `?${qs.stringify(data, { arrayFormat: "comma" })}` : ``)
  );
}

export function setToken(token) {
  const expires = new Date();
  // expires.setDate(expires.getDate() + COOKIE_EXPIRES);
  expires.setDate(expires.getDate() + 1);
  cookie.save("token", token.access, { path: "/", expires });
  cookie.save("refresh", token.refresh, { path: "/", expires });
}

export function Token() {
  let token = cookie.load("token");
  if (token === "undefined") {
    return undefined;
  }

  return token;
}

export function GetRefreshToken() {
  let refreshToken = cookie.load("refresh");
  if (refreshToken === "undefined") {
    return undefined;
  }

  return refreshToken;
}

export function removeToken() {
  cookie.remove("refresh", { path: "/" });
  cookie.remove("token", { path: "/" });
}

export function getTokenObject() {
  let token = Token();
  if (token !== undefined) {
    return { Authorization: token };
  }
}

export function formatNumber(value) {
  let f = value.match(/\d+/);
  if (f) return f[0];
  return "";
}

export function checkMobilePhoneFormat(phoneNumber) {
  let pattern = /(\+98|0|0098)?9\d{9}/;
  return phoneNumber.match(pattern);
}

export function checkEmailFormat(email) {
  let pattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
  return email.match(pattern);
}

export function hasDuplicates(array) {
  return new Set(array).size !== array.length;
}

export function isInt(n) {
  return n % 1 === 0;
}

export function checkResponse(action) {
  if (action.payload.code != 200) throw new Error(action.payload.message);
}

export const currencyFormat = (val, locale) => {
  // if (val < 0) {
  //   return;
  // }
  val = val?.toString();
  // eslint-disable-next-line
  val = val?.replace(/,/g, "").replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1" + ",");

  if (locale === "en") {
    return val;
  } else {
    return this.getFarsiNum(val);
  }
};

// export const isInputPersianAndTrimed = (inputData) => {
//   if (isKeyboardPersian(inputData)) {
//     return inputData.trim();
//   } else {
//     return false;
//   }
// };

export const convertMillionToPersian = (number) => {
  let convertedNumber = number / 1000000;
  return convertedNumber;
};

export function onlyNumberInput(e, max) {
  const re = /^[\u06F0-\u06F90-9]+$/;
  // /[\u0600-\u06FF]/
  if (e.target.value === "" || re.test(e.target.value)) {
    e.target.value = e.target.value.slice(0, max);
  } else {
    e.target.value = e.target.value.slice(0, -1);
  }
}

// var patt = new RegExp("^[\u06F0-\u06F9]+$");
// if (patt.test(e.key))
//   document.getElementById("lang").innerHTML = "Persian";
// else
//   document.getElementById("lang").innerHTML = "english";
//    })

// export function onlyLettersInput(e, max) {
//   const re = /^[\u0600-\u06FF\s]+$/;
//   if (e.target.value === "" || re.test(e.target.value)) {
//     e.target.value = e.target.value.slice(0, max);
//   } else {
//     e.target.value = e.target.value.slice(0, -1);
//   }
// }
export const numberToMilliard = (number) => {
  return Math.ceil(number / 1000000000);
};

export const convertPersianNumToEnglish = (str) => {
  let persianNumbers = [
    /۰/g,
    /۱/g,
    /۲/g,
    /۳/g,
    /۴/g,
    /۵/g,
    /۶/g,
    /۷/g,
    /۸/g,
    /۹/g,
  ];
  let englishNumbers = [
    /٠/g,
    /١/g,
    /٢/g,
    /٣/g,
    /٤/g,
    /٥/g,
    /٦/g,
    /٧/g,
    /٨/g,
    /٩/g,
  ];

  if (typeof str === "string") {
    for (var i = 0; i < 10; i++) {
      str = str.replace(persianNumbers[i], i).replace(englishNumbers[i], i);
    }
  }
  return str;
};

export const isMobileDevice = () => {
  let wid = typeof window !== "undefined" && window.innerWidth;
  let hig = typeof window !== 'undefined' && window.innerHeight;

  if (wid < hig && wid < 768) {
    return true;
  } else {
    return false;
  }
};

export const convertEnglishNumToPersian = (number) => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  return number.toString().replace(/\d/g, (x) => farsiDigits[x]);
};

// export const separateNumbers = (pan) => {
//   let number = pan.toString();
//   if (number.length <= 4) {
//     return number;
//   } else if (number.length >= 4 && number.length <= 8) {
//     return `${number.slice(0, 4)}-${number.slice(4, number.length)}`;
//   } else if (number.length >= 8 && number.length <= 12) {
//     return `${number.slice(0, 4)}-${number.slice(4, 8)}-${number.slice(
//       8,
//       number.length
//     )}`;
//   } else if (number.length >= 12 && number.length <= 16) {
//     return `${number.slice(0, 4)}-${number.slice(4, 8)}-${number.slice(
//       8,
//       12
//     )}-${number.slice(12, number.length)}`;
//   }
// };
