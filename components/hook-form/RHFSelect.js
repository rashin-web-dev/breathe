/* eslint-disable react/react-in-jsx-scope */
import PropTypes from "prop-types";
// form
import { useFormContext, Controller } from "react-hook-form";
// @mui
import { FormControl, TextField } from "@mui/material";

// ----------------------------------------------------------------------

RHFSelect.propTypes = {
  children: PropTypes.node,
  name: PropTypes.string,
  label: PropTypes.any,
};

export default function RHFSelect({ name, children, label, ...other }) {
  const { control } = useFormContext();
  // const { labeltext } = other;
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl className="w-full py-1 ">
          {/* {labeltext && (
            <label className="text-auth-label-text text-t-primary mb-2">
              {labeltext}
            </label>
          )} */}
          <TextField
            {...field}
            select
            id="outlined-select-currency-native"
            fullWidth
            SelectProps={{ native: true }}
            error={!!error}
            helperText={<span>{error?.message}</span>}
            {...other}
            label={<a className="LabelSmall-S mr-2 ">{label}</a>}
          >
            {children}
          </TextField>
        </FormControl>
      )}
    />
  );
}
