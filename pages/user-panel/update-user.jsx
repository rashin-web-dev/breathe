
"use client";
import React, { useContext } from "react";
// import { TEInput, TERipple } from "tw-elements-react";
// import { useUpdateUserMutation, } from '../../redux/services/auth/registerAPI';
// import { useNavigate } from "react-router-dom";
import { useRouter } from "next/navigation";
import Swal from 'sweetalert2';
import Header from "../../components/header/header";
import * as yup from "yup";
// import { useLocation } from 'react-router-dom';

// import { UserContext } from "../../UserContext";
// import { useGetCartQuery } from "../../redux/services/userPnael/userPnaelAPI";
import Image from "next/image";
import Link from "next/link";
import { TextField, Button, Typography, Box } from "@mui/material";
import { useFormik } from "formik";

import theme from "@/ui/Theme/theme";







export default function UpdateUser() {
    const router = useRouter();
    const form = useFormik({
        initialValues: {
        firstName: "Rashin",
        lastName: "",
        address: "",
        email: "",
        mobile:""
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
        if (!values.firstName) {
          errors.firstName = "write your name please";
        } else if (values.firstName.length < 2) {
          errors.firstName = "complete your name";
        }
        if (!values.lastName) {
          errors.lastName = "write your lastName please";
        } else if (values.lastName.length < 2) {
          errors.lastName = "complete your lastName";
        }
        if (!values.email) {
          errors.email = "we need your email number";
        }
        if (!values.address) {
          errors.address = "we need your address";
        }
        return errors;
      },
    });


    return (
      <>
        <div className=" text-lg p-6 mb-4 md:w-[78%] sm:w-full ">
          {/* <h2 className=" text-xl mb-3  font-bold"> اطلاعات شخصی</h2> */}
          <div className="h-full ">
            {/* <!-- Left column container with background--> */}
            <div className=" h-full  items-center justify-center ">
              <form
                id="my-form"
                onSubmit={form.handleSubmit}
                className=" child:min-w-full md:child:min-w-[20rem] flex flex-wrap justify-between"
              >
                <div dir="ltr" className=" flex flex-col">
                  <TextField
                    InputProps={{ sx: { borderRadius: "2rem" } }}
                    autoComplete="new-password"
                    label={
                      <a className={`LabelSmall-S mr-2 my-auto   `}>First Name</a>
                    }
                    variant="outlined"
                    fullWidth
                    name="firstName"
                    margin="normal"
                    value={form.values.firstName}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />
                  {form.errors.firstName && form.touched.firstName && (
                    <span className="  text-[#e34543] !LabelSmall-S mr-4">
                      {form.errors.firstName}
                    </span>
                  )}
                </div>
                <div dir="ltr" className=" flex flex-col">
                  <TextField
                    InputProps={{ sx: { borderRadius: "2rem" } }}
                    className="!LabelSmall-S"
                    autoComplete="new-password"
                    label={
                      <a className={`LabelSmall-S mr-2   `}>Last Name</a>
                    }
                    variant="outlined"
                    fullWidth
                    name="lastName"
                    margin="normal"
                    value={form.values.lastName}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />
                  {form.errors.lastName && form.touched.lastName && (
                    <span className="  text-[#e34543] !LabelSmall-S mr-4">
                      {form.errors.lastName}
                    </span>
                  )}
                </div>

                <div dir="ltr" className=" flex flex-col">
                  <TextField
                    InputProps={{ sx: { borderRadius: "2rem" } }}
                    autoComplete="new-password"
                    label={<a className={`LabelSmall-S mr-2   `}>Mobile</a>}
                    variant="outlined"
                    fullWidth
                    name="mobile"
                    margin="normal"
                    value={form.values.mobile}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />
                  {form.errors.mobile && form.touched.mobile && (
                    <span className="  text-[#e34543] !LabelSmall-S mr-4">
                      {form.errors.mobile}
                    </span>
                  )}
                </div>
                <div dir="ltr" className=" flex flex-col">
                  <TextField
                    InputProps={{ sx: { borderRadius: "2rem" } }}
                    autoComplete="new-password"
                    label={<a className={`LabelSmall-S mr-2   `}>Email</a>}
                    variant="outlined"
                    fullWidth
                    name="email"
                    margin="normal"
                    value={form.values.email}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />
                  {form.errors.email && form.touched.email && (
                    <span className="  text-[#e34543] !LabelSmall-S mr-4">
                      {form.errors.email}
                    </span>
                  )}
                </div>
                <div dir="ltr" className=" flex flex-col min-w-[22rem]">
                  <TextField
                    InputProps={{ sx: { borderRadius: "2rem" } }}
                    autoComplete="new-password"
                    label={<a className={`LabelSmall-S mr-2   `}>Address</a>}
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={2}
                    name="address"
                    margin="normal"
                    value={form.values.address}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />
                  {form.errors.address && form.touched.address && (
                    <span className="  text-[#e34543] !LabelSmall-S mr-4">
                      {form.errors.address}
                    </span>
                  )}
                </div>

                <Button
                  className={`!ParagraphStandard-R !min-w-[20rem] w-full  !py-4 !rounded-[2rem]`}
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
      </>
    );
}


