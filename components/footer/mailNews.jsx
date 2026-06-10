
"use client"
import React, {useState} from 'react';
import { TextField, Button, Typography, Box,Input } from "@mui/material";
import { Form } from 'react-hook-form';
import theme from '@/ui/Theme/theme';
import FormControl, { useFormControl } from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";


function MailNews() {
  const [email, setEmail] = useState("");
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("send")
  };
    
    return (
      <form dir="rtl" onSubmit={handleSubmit} className=" w-72">
        <div dir="rtl">
          {/* <Input
            placeholder="Placeholder"
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>آدرس ایمیل</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /> */}
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            autoComplete="new-password"
            label={
              <a className={`LabelSmall-S mr-2 text-white border-white   `}>
                آدرس ایمیل
              </a>
            }
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {/* <FormControl
            className="!LabelStandard-R text-white w-full"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ width: "25ch" }}
          >
            <OutlinedInput
              className="!LabelSmall-R !text-[#7e8287]"
              placeholder="آدرس ایمیل"
            />
          </FormControl> */}
        </div>

        <Button
          className={`!ParagraphStandard-R w-full  !py-4 !rounded-[2rem] `}
          variant="contained"
          type="submit"
          sx={{ mt: 1, backgroundColor: theme.palette.core.dark }}
        >
          ارسال
        </Button>
      </form>
    );
}

export default MailNews;