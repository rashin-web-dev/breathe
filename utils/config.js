const dev = {
  BASE_URL: "https://stage-api.biithome.com/api/v2",
  BASE_URL_V3: "https://stage-api.biithome.com/api/v3",
  BASE_MAIN: "http://localhost:3000",

  // PARAMS:
  COOKIE_EXPIRES: 1,
 
};



let config = dev;


if (process.env.REACT_APP_STAGE === "dev") {
  config = dev;
}

Object.assign(module.exports, config);
