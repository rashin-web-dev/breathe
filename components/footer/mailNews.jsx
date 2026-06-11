"use client";
import { useState } from "react";
import { Box, Typography, TextField, Button, InputAdornment } from "@mui/material";
import theme from "@/ui/Theme/theme";
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";
import { motion } from "framer-motion";

function MailNews() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) return;
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <Box
      component="form"
      dir="rtl"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography
        sx={{
          fontSize: "0.95rem",
          fontWeight: 600,
          color: "rgba(255,255,255,0.9)",
          mb: 0.5,
          // textAlign: "right",
        }}
      >
        Stay in the loop
      </Typography>
      <Typography
        sx={{
          fontSize: "0.8rem",
          color: "rgba(255,255,255,0.5)",
          textAlign: "right",
          lineHeight: 1.6,
          mb: 1,
        }}
      >
        Mental health tips and updates delivered to your inbox.
      </Typography>

      <TextField
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        variant="outlined"
        fullWidth
        dir="rtl"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "9999px",
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white",
            fontSize: "0.9rem",
            textAlign: "center",
            transition: "all 0.3s ease",
            "& fieldset": {
              border: "none",
            },
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.25)",
            },
            "&.Mui-focused": {
              backgroundColor: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(85,166,48,0.5)",
              boxShadow: "0 0 0 3px rgba(85,166,48,0.12)",
            },
            "&::placeholder": {
              color: "rgba(255,255,255,0.4)",
              opacity: 1,
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start" sx={{ ml: 0, mr: 1 }}>
              <EmailIcon sx={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem" }} />
            </InputAdornment>
          ),
        }}
      />

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          type="submit"
          variant="contained"
          fullWidth
          endIcon={<SendIcon sx={{ fontSize: "1rem" }} />}
          sx={{
            borderRadius: "9999px",
            py: 1.25,
            fontSize: "0.9rem",
            fontWeight: 500,
            background: "linear-gradient(135deg, #55A630 0%, #3D7A1C 100%)",
            boxShadow: "0 4px 14px rgba(85,166,48,0.35)",
            textTransform: "none",
            letterSpacing: "0.01em",
            transition: "all 0.3s ease",
            "&:hover": {
              boxShadow: "0 8px 24px rgba(85,166,48,0.45)",
              transform: "translateY(-1px)",
              background: "linear-gradient(135deg, #73C149 0%, #55A630 100%)",
            },
          }}
        >
          {submitted ? "Subscribed!" : "Subscribe"}
        </Button>
      </motion.div>
    </Box>
  );
}

export default MailNews;
