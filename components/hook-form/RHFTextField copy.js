import React from "react";
import PropTypes from "prop-types";
import { useFormContext, Controller } from "react-hook-form";
import { FormControl, TextField } from "@mui/material";
export default function RHFTextField({ name, disabled, label, ...other }) {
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
                label={<a className="LabelSmall-S mr-2">{label}</a>}
                variant="outlined"
                {...field}
                fullWidth
                error={!!error}
                helperText={<span>{error?.message}</span>}
                disabled={disabled}
                autoComplete="off"
                {...other}
              />
            </FormControl>
          </>
        );
      }}
    />
  );
}

RHFTextField.propTypes = {
  name: PropTypes.string,
  disabled: PropTypes.bool,
  label: PropTypes.any,
};
