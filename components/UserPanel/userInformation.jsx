"use client";
import React, { useState } from "react";
import { Box, Button, Grid, InputAdornment, Typography } from "@mui/material";
import theme from "@/ui/Theme/theme";
// import SvgIcon from "../../../utils/SvgIcon";
import { Controller, useForm, FormProvider as Form } from "react-hook-form";
import FormControl from "@mui/material/FormControl";
import RHFTextField from "../../components/hook-form/RHFTextField";
// import { createUseStyles } from "react-jss";
// import {
//   editProfile,
//   referralAndOrganization,
// } from "../../../redux/slice/AuthenticationSlice";
// import Toast from "../../components/toast/toast";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
import { useRouter } from "next/navigation";
// import JalaliAdapter from "@date-io/date-fns-jalali";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { MobileDatePicker } from "@mui/x-date-pickers";
// import MobileDatePicker from '@mui/lab/MobileDatePicker';
// import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";
// import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
// import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TextField } from "@mui/material";
import moment from "jalali-moment";


const UserInformation = () => {
 
  const [birthDate, setBirthDate] = React.useState(
     Date.now()
    // profile ? new Date(profile?.birth_date) : Date.now()
  );

  // console.log(profile);

   const formats = {
     monthShort: "MMMM",
   };
   const pr = {
     sx: {
       ".MuiDialogActions-root": {
         display: "none",
         fontFamily: "var(--font-roboto-Regular) !important",
       },
       ".muiltr-bkrceb-MuiButtonBase-root-MuiPickersDay-root": {
         fontFamily: "var(--font-roboto-Regular) !important",
       },
       ".muiltr-1w13o7u-MuiTypography-root": {
         fontFamily: "var(--font-roboto-Regular) !important",
       },
       ".muiltr-1v994a0": {
         fontFamily: "var(--font-roboto-Regular) !important",
       },
       // ".PrivatePickersFadeTransitionGroup-root  span.MuiTypography-caption": {
      //   display: "none",
      // },
    },
  };

  function createMyAdapter(options) {
    const dateFns = new JalaliAdapter(options);

    const adapter = {
      ...dateFns,
      getWeekdays() {
        return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      },
      // ...
    };

    return adapter;
  }

  const checkcode = async (data) => {
    // try {
    //   dispatch(referralAndOrganization(data.organization))
    //     .unwrap()
    //     .then((res) => {
    //       debugger; // eslint-disable-line
    //       // console.log(res.result.name);
    //       setValue("organization", res.result.name);
    //       // setHiddenInput(true);
    //     })
    //     .catch(function () {});
    // } catch (error) {
    //   console.error(error);
    //   reset();
    // }
  };

  const defaultValues = {
    firstName: "",
    lastName: "",
    birthdate: Date.now(),
    email: "",
    city: "",
    address: "",
    organization: "",
    // firstName: "",
    // lastName: "",
    // email: profile?.email || "",
    // birthdate: profile?.birth_date || "",
    // postalCode: profile?.postalCode || "",
    // email: profile?.state || "",
    // city: profile?.city || "",
    // address: profile?.address || "",
    // gender: "1" || "",
    // organization: organizationCode || "",
  };
  const methods = useForm({
    // resolver: yupResolver(EditProfilSchema),
    defaultValues,
  });
  const { handleSubmit, setValue, reset } = methods;

  // const values = watch();
  // let iso = values.birthdate?.toISOString().split("T")[0];

  const onSubmit = async (values) => {
    const brDate = moment(birthDate, "YYYY-MM-DD").format("YYYY-MM-DD");
    // try {
    //   await dispatch(
    //     editProfile({
    //       first_name: values.firstName,
    //       last_name: values.lastName,
    //       birth_date: brDate,
    //       state: values.province,
    //       city: values.city,
    //       address: values.address,
    //     })
    //   ).then((res) => {
    //     // debugger; // eslint-disable-line
    //     Toast(res.payload?.message, "", "", "success");
    //     // router?.push("/userpanel");
    //   });
    // } catch (error) {
    //   console.error(error);
    //   reset();
    // }
  };

  return (
    <>
      <Box className="flex mt-20 md:mt-28 ">
        {/* <SvgIcon name="userEdit" color={theme.palette.Base.main} size="24" /> */}
        <Box className="flex justify-center items-center mr-2 mb-6">
          <Typography className="LabelLarge-S">Personal Information </Typography>
        </Box>
      </Box>
      <Form {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={4}>
            <Grid item lg={6} md={6} sm={6} xs={12}>
              <RHFTextField
                // onInput={(e) => {
                //   onlyLettersInput(e);
                // }}
                InputProps={{
                  className: "text-t-primary LabelStandard-S ",
                }}
                name="firstName"
                placeholder=""
                // className={`rounded-md mb-6 ${classes.inputColor}`}
                className={`rounded-md mb-6 `}
                margin="none"
                // disabled={
                //   approveState === "pending" || approveState === "approved"
                //     ? true
                //     : false
                // }
                label="Name"
              />
              <RHFTextField
                InputProps={{
                  className: "text-t-primary LabelStandard-S ",
                }}
                name="lastName"
                placeholder=""
                // className={`rounded-md mb-6 ${classes.inputColor}`}
                className={`rounded-md mb-6 `}
                variant="outlined"
                margin="none"
                // disabled={
                //   approveState === "pending" || approveState === "approved"
                //     ? true
                //     : false
                // }
                label="Last Name"
              />
              <Typography className="LabelSmall-S mb-3 mt-[1px]">
                Birth Date
              </Typography>


              <Controller
                name="birthDate"
                render={({ field: { ref, ...field } }) => {
                  return (
                    <FormControl className="w-full LabelStandard-S ">
                      <div dir="ltr">
                        {/* <LocalizationProvider
                          dateAdapter={AdapterDateFnsJalali}
                        >
                          {typeof window !== "undefined" &&
                          window.innerWidth <= 767 ? (
                            <MobileDatePicker
                              suppressHydrationWarning
                              DialogProps={pr}
                              value={birthDate}
                              // inputFormat="yyyy/MM/dd"

                              name="birthDate"
                              className={`rounded-md border-0 `}
                              sx={{
                                mt: 1,
                                "& input": {
                                  "&::placeholder": {
                                    color: "#393736",
                                    fontSize: 12,
                                  },
                                },
                              }}
                              // placeholder={birthDate}
                              views={["year", "day"]}
                              // views={["year", "month", "day"]}
                              openTo="year"
                              disableFuture
                              disabled={
                                approveState === "pending" ||
                                approveState === "approved"
                                  ? true
                                  : false
                              }
                              closeOnSelect
                              maxDate={Date.now()}
                              // closeOnSelect
                              onChange={(newValue) => {
                                setBirthDate(newValue);
                              }}
                              // {...}
                              // format="ddd, MMM D YYYY"
                              textField={(params) => {
                                return (
                                  <TextField
                                    className="LabelStandard-S"
                                    disabled={
                                      approveState === "pending" ||
                                      approveState === "approved"
                                        ? true
                                        : false
                                    }
                                    inputRef={ref}
                                    sx={{ mt: 2, mb: 2 }}
                                    {...params}
                                    fullWidth
                                    // disabled={true}
                                    // #666666
                                    InputProps={{
                                      className: `{ LabelStandard-S p-0 w-full ${
                                        approveState === "pending" ||
                                        (approveState === "approved" &&
                                          "!text-[#666666]")
                                      }  }`,
                                      // className: ` LabelStandard-S p-0 ${classes.inputColor}`,
                                      // startAdornment: (
                                      //   <InputAdornment position="start">
                                      //     <SvgIcon
                                      //       name="calendarDots"
                                      //       color={theme.palette.Base.dark}
                                      //     />
                                      //   </InputAdornment>
                                      // ),
                                    }}
                                  />
                                );
                              }}
                            />
                          ) : (
                            <DatePicker
                              suppressHydrationWarning
                              DialogProps={pr}
                              value={birthDate}
                              // inputFormat="yyyy/MM/dd"

                              name="birthDate"
                              className={`rounded-md border-0 `}
                              sx={{
                                mt: 1,
                                "& input": {
                                  "&::placeholder": {
                                    color: "#393736",
                                    fontSize: 12,
                                  },
                                },
                              }}
                              // placeholder={birthDate}
                              views={["year", "day"]}
                              // views={["year", "month", "day"]}
                              openTo="year"
                              disableFuture
                              disabled={
                                approveState === "pending" ||
                                approveState === "approved"
                                  ? true
                                  : false
                              }
                              closeOnSelect
                              maxDate={Date.now()}
                              // closeOnSelect
                              onChange={(newValue) => {
                                setBirthDate(newValue);
                              }}
                              // {...}
                              // format="ddd, MMM D YYYY"
                              textField={(params) => {
                                return (
                                  <TextField
                                    className="LabelStandard-S"
                                    disabled={
                                      approveState === "pending" ||
                                      approveState === "approved"
                                        ? true
                                        : false
                                    }
                                    inputRef={ref}
                                    sx={{ mt: 2, mb: 2 }}
                                    {...params}
                                    fullWidth
                                    // disabled={true}
                                    // #666666
                                    InputProps={{
                                      className: `{ LabelStandard-S p-0 w-full ${
                                        approveState === "pending" ||
                                        (approveState === "approved" &&
                                          "!text-[#666666]")
                                      }  }`,
                                      // className: ` LabelStandard-S p-0 ${classes.inputColor}`,
                                      // startAdornment: (
                                      //   <InputAdornment position="start">
                                      //     <SvgIcon
                                      //       name="calendarDots"
                                      //       color={theme.palette.Base.dark}
                                      //     />
                                      //   </InputAdornment>
                                      // ),
                                    }}
                                  />
                                );
                              }}
                            />
                          )}
                        </LocalizationProvider> */}
                      </div>
                    </FormControl>
                  );
                }}
              />
            </Grid>
            <Grid className="pt-[25px]" item lg={6} md={6} sm={6} xs={12}>
              <RHFTextField
                // onInput={(e) => {
                //   onlyLettersInput(e);
                // }}
                InputProps={{
                  className: "text-t-primary  LabelStandard-S ",
                }}
                name="email"
                placeholder=""
                // className={`rounded-md mb-6 mt-2 ${classes.inputColor}`}
                className={`rounded-md mb-6 mt-2 `}
                fullWidth
                id={"filled-disabled"}
                margin="none"
                // disabled={true}
                label="Email"
              />
              

            </Grid>
          </Grid>
          <Grid container>
            <Grid className="py-0" item lg={12} md={12} sm={12} xs={12}>
             
              <Button
                fullWidth
                disableRipple
                disableFocusRipple
                variant="contained"
                className="shadow-none bg-Core-1 h-10  justify-center mb-28  mt-[40px]"
                type="submit"
              >
                <Typography variant="button">Save</Typography>
              </Button>
            </Grid>
          </Grid>
        </form>
      </Form>
    </>
  );
};

export default UserInformation;
