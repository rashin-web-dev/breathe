"use client"
import React,{useState} from "react";
// import { TEInput, TERipple } from "tw-elements-react";
// import { useUpdateUserMutation, } from '../../redux/services/auth/registerAPI';
// import { useNavigate } from "react-router-dom";
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2';
// import Header from "../../components/header/header";
// import * as yup from "yup";
// import { useLocation } from 'react-router-dom';

// import { UserContext } from "../../UserContext";
// import { useGetCartQuery } from "../../redux/services/userPnael/userPnaelAPI";
// import Image from "next/image";
// import Link from "next/link";
import { TextField, Button, Typography, Box } from "@mui/material";
import { useFormik } from "formik";
import theme from "@/ui/Theme/theme";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InputAdornment from "@mui/material/InputAdornment";



export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const [passwordNew, setpasswordNew] = useState("");
  const [passwordReapeat, setPasswordReapeat] = useState("");

  const [showPassword, setShowPassword] = useState(false); 
    const handleClickShowPassword = () => setShowPassword(!showPassword); 
    const router = useRouter();
    const form = useFormik({
      initialValues: {
        password: "",
       
      },

      onSubmit: async (values, { setSubmitting, resetForm }) => {
        if (isError) {
          console.log(error.data.json());
        } else {
          if (response.data) {
            Swal.fire({
              icon: "success",
              text: response.data.message,
            });
            resetForm();
            // Cartrefetch()
            router.push("/dashboard");
            setTimeout(() => {
              setSubmitting(false);
            }, 2000);
          } else {
            Swal.fire({
              icon: "warning",
              // title: 'Yes...',
              text: response.error.data,
            });
          }
          resetForm();
        }
      },
      validate: (values) => {
        const errors = {};
        if (!values.password) {
          errors.password = "write your name please";
        } else if (values.password.length < 2) {
          errors.password = "complete your name";
        }
        return errors;
      },
    });


    return (
      <div className=" text-lg p-6 mb-4 md:w-[78%] sm:w-full ">
        {/* <h2 className=" text-xl mb-3  font-bold"> اطلاعات شخصی</h2> */}
        <div className="h-full ">
          {/* <!-- Left column container with background--> */}
          <div className=" h-full  items-center justify-center ">
            <form
              id="my-form"
              onSubmit={form.handleSubmit}
              className=" child:min-w-[20rem] flex flex-col flex-wrap justify-between md:child:max-w-32"
            >
              <div dir="ltr" className=" flex flex-col">
                <TextField
                  InputProps={{
                    sx: { borderRadius: "2rem" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          className=" !ml-2"
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleClickShowPassword}
                          edge="end"
                        >
                          {showPassword ? (
                            <Visibility fontSize="small" />
                          ) : (
                            <VisibilityOff fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  autoComplete="new-password"
                  label={
                    <a className={`LabelSmall-S mr-2 my-auto   `}>
                      Current Password
                    </a>
                  }
                  variant="outlined"
                  fullWidth
                  name="password"
                  margin="normal"
                  value={password}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                />
                {form.errors.password && form.touched.password && (
                  <span className="  text-[#e34543] !LabelSmall-S mr-4">
                    {form.errors.password}
                  </span>
                )}
              </div>
              <div dir="ltr" className=" flex flex-col">
                <TextField
                  InputProps={{
                    sx: { borderRadius: "2rem" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          className=" !ml-2"
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleClickShowPassword}
                          edge="end"
                        >
                          {showPassword ? (
                            <Visibility fontSize="small" />
                          ) : (
                            <VisibilityOff fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  autoComplete="new-password"
                  label={
                    <a className={`LabelSmall-S mr-2 my-auto   `}>
                      New Password
                    </a>
                  }
                  variant="outlined"
                  fullWidth
                  name="password"
                  margin="normal"
                  value={passwordNew}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                />
                {form.errors.password && form.touched.password && (
                  <span className="  text-[#e34543] !LabelSmall-S mr-4">
                    {form.errors.password}
                  </span>
                )}
              </div>
              <div dir="ltr" className=" flex flex-col">
                <TextField
                  InputProps={{
                    sx: { borderRadius: "2rem" },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          className=" !ml-2"
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleClickShowPassword}
                          edge="end"
                        >
                          {showPassword ? (
                            <Visibility fontSize="small" />
                          ) : (
                            <VisibilityOff fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  type="password"
                  autoComplete="new-password"
                  label={
                    <a className={`LabelSmall-S mr-2 my-auto   `}>
                      Confirm New Password
                    </a>
                  }
                  variant="outlined"
                  fullWidth
                  name="password"
                  margin="normal"
                  value={passwordReapeat}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                />
                {form.errors.password && form.touched.password && (
                  <span className="  text-[#e34543] !LabelSmall-S mr-4">
                    {form.errors.password}
                  </span>
                )}
              </div>

              <Button
                className={`!ParagraphStandard-R w-full !min-w-[20rem]   !py-4 !rounded-[2rem]`}
                variant="contained"
                type="submit"
                sx={{ mt: 2, backgroundColor: theme.palette.core.dark }}
              >
                {form.isSubmitting ? (
                  <span>Loading...</span>
                ) : (
                  <span>Save</span>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
}


