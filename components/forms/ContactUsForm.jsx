"use client";
import { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import theme from "@/ui/Theme/theme";

export default function ContactUsForm() {
  const [email, setEmail] = useState("");
  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [subject, setSubject] = useState("");
  const [message_text, setMessageText] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(null); // State for error messages
  const handleSubmit = async (event) => {
    event.preventDefault();
  };
  return (
    <Box className="md:w-[24rem] md:h-[43rem] z-30 md:!shadow-lg bg-white p-12 rounded-bl-[4rem] rounded-tl-[4rem]">
      <Typography className="!ParagraphXLarge-R text-center !mb-6" gutterBottom>
        تماس با ما
      </Typography>
      <Typography className="!ParagraphStandard-R text-center " gutterBottom>
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است.
      </Typography>
      {loginError && (
        <Typography color="error" variant="body2" gutterBottom>
          {loginError}
        </Typography>
      )}
      <form dir="rtl" onSubmit={handleSubmit}>
        <div dir="rtl">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            style={{
              borderRadius: "2rem",
            }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>نام </a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={first_name}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div dir="rtl">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            style={{
              borderRadius: "2rem",
            }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>نام ونام خانوادگی</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={last_name}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div dir="rtl">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>ایمیل</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div dir="rtl">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>موضوع</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>
        <div dir="rtl">
          <TextField
            InputProps={{ sx: { borderRadius: "2rem" } }}
            multiline
            autoComplete="new-password"
            label={<a className={`LabelSmall-S mr-2   `}>متن پیام</a>}
            variant="outlined"
            fullWidth
            margin="normal"
            value={message_text}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </div>

        <Button
          className={`!ParagraphStandard-R w-full  !py-4 !rounded-[2rem]`}
          variant="contained"
          type="submit"
          sx={{ mt: 2, backgroundColor: theme.palette.core.dark }}
        >
          ارسال
        </Button>
      </form>
    </Box>
  );
}
