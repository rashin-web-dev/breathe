"use client";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Header from "@/components/header/header";
import theme from "@/ui/Theme/theme";

const PAGES = {
  about: {
    label: "About Us",
    description:
      "Dedicated to providing compassionate mental health care with over two decades of clinical experience.",
  },
  services: {
    label: "Our Services",
    description:
      "Comprehensive therapeutic services tailored to support every stage of your wellness journey.",
  },
  contact: {
    label: "Contact Us",
    description:
      "Reach out today — our team is ready to help you take the first step toward better mental health.",
  },
  auth: {
    label: "Welcome",
    description:
      "Your journey to wellness begins here. Sign in or create an account to get started.",
  },
};

export default function PageHeader({ page = "about" }) {
  const meta = PAGES[page] || PAGES.about;

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background:
          "linear-gradient(160deg, #f8fafc 0%, #f1f5f9 40%, #e2e8f0 100%)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Decorative sidebar strip */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: { xs: "6px", md: "8px" },
          height: "100%",
          background: "linear-gradient(180deg, #0C5240 0%, #55A630 100%)",
          zIndex: 2,
        }}
      />

      {/* Soft radial glow */}
      <Box
        sx={{
          position: "absolute",
          top: "-60px",
          right: "-120px",
          width: { xs: "260px", md: "420px" },
          height: { xs: "260px", md: "420px" },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(85,166,48,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 10000,
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 2, md: 4, lg: 6 },
          pt: { xs: "3.5rem", md: "4.5rem", lg: "5.5rem" },
          pb: { xs: 4, md: 6, lg: 8 },
        }}
      >
        {/* Breadcrumb-style label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2.5,
              py: 0.6,
              borderRadius: "9999px",
              background: "rgba(12,82,64,0.06)",
              border: "1px solid rgba(12,82,64,0.1)",
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: theme.palette.secondary.main,
                boxShadow: "0 0 8px rgba(85,166,48,0.5)",
              }}
            />
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 600,
                color: theme.palette.primary.main,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {meta.label}
            </Typography>
          </Box>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
           <Typography
             sx={{
               fontFamily: "var(--font-roboto-Bold), system-ui",
               fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" },
               fontWeight: 700,
               color: theme.palette.text.primary,
               lineHeight: 1.15,
               letterSpacing: "-0.02em",
               maxWidth: "800px",
               mb: 2,
             }}
           >
            {meta.label}
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <Typography
            sx={{
              fontSize: { xs: "0.95rem", md: "1.05rem" },
              color: theme.palette.text.secondary,
              lineHeight: 1.7,
              maxWidth: "640px",
            }}
          >
            {meta.description}
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
}
