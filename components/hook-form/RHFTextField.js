import React from "react";
// import PropTypes from "prop-types";
import { useFormContext, Controller } from "react-hook-form";
import { FormControl, TextField } from "@mui/material";

export default function RHFTextField({ name, disabled, labelTop, label = "", ...other }) {
  const { control } = useFormContext();
  // const { labeltext } = other;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        return (
          <>
          <FormControl className="w-full">
              {/* {labeltext && (
                <label className="text-auth-label-text text-t-primary text-[12px] mb-2 ParagraphSmall-S">
                  {labeltext}
                </label>
              )} */}
              <TextField
                id="outlined-basic"
                label={<a className={`LabelSmall-S mr-2 ${label && labelTop && labelTop!== "" && "pl-1 pr-1"}  `}>{label}</a>}
                variant="outlined"
                {...field}
                fullWidth
                error={!!error}
                helperText={<span>{error?.message}</span>}
                disabled={disabled}
                autoComplete="off"
                className="!placeholder-red-300"
                {...other}
              />
            </FormControl>
            {/* <div className="w-full">
              <label htmlFor={name} className="text-sm mr-2">{label}</label>
              <input
                id={name}
                type="text"
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
                disabled={disabled}
                autoComplete="off"
                {...field}
                {...other}
              />
              {error && <span className="text-red-500 text-xs">{error.message}</span>}
            </div> */}
            {/* <FormControl className="w-full">
              <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                id={name}
                type="text"
                className={`mt-1 block w-full px-3 py-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${error ? 'border-red-500' : 'border-gray-300'
                  }`}
                disabled={disabled}
                autoComplete="off"
                {...field}
                {...other}
              />
              {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}
            </FormControl> */}

          </>
        );
      }}
    />
  );

}

// RHFTextField.propTypes = {
//   name: PropTypes.string,
//   disabled: PropTypes.bool,
//   label: PropTypes.any,
// };
