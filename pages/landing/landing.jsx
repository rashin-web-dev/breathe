"use client";

import React from "react";
import { motion } from "framer-motion";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { Slide, Zoom, Fade } from "react-awesome-reveal";
import theme from "@/ui/Theme/theme";
import Link from "next/link";
import Header from "@/components/header/header";

export default function Landing() {
  return (
    <>
      <Header />
      <Box
        dir="ltr"
        className="relative w-full min-h-screen pb-8"
        sx={{
          overflow: "hidden",
          // mt: { xs: "3rem", md: "4.5rem", lg: "6rem" },
          background:
            "linear-gradient(135deg, #0C5240 0%, #0F766E 50%, #0C4A35 100%)",
          backgroundSize: "200% auto",
          "@keyframes gradientShift": {
            "0%": { backgroundPosition: "0% 50%" },
            "50%": { backgroundPosition: "100% 50%" },
            "100%": { backgroundPosition: "0% 50%" },
          },
          paddingBottom: "2rem",
          animation: "gradientShift 15s ease infinite",
        }}
      >
        {/* Decorative elements */}
        <Box
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          sx={{
            opacity: 0.05,
            backgroundImage: `
              radial-gradient(circle at 20% 80%, #55A630 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 40%),
              radial-gradient(circle at 50% 50%, #55A630 0%, transparent 60%)
            `,
          }}
        />

        {/* Content Container */}
        <Box
          className="relative z-10 w-full mx-auto"
          sx={{
            maxWidth: { xs: "100%", md: "1400px" },
            px: { xs: 2, md: 4, lg: 6 },
            pt: { xs: 2, md: 3 },
            pb: { xs: 6, md: 4 },
          }}
        >
          {/* Desktop Layout */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", lg: "row" },
              minHeight: { xs: "auto", lg: "88vh" },
              gap: { xs: 3, lg: 0 },
              paddingTop: "3rem",
            }}
          >
            {/* Left Sidebar - Desktop */}
            <Box
              sx={{
                display: { xs: "none", lg: "flex" },
                flexDirection: "column",
                width: { lg: "220px" },
                justifyContent: "space-between",
                pt: 6,
                pb: 8,
              }}
            >
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2.5, mb: 12 }}
              >
                <Box
                  sx={{
                    width: "3px",
                    height: "48px",
                    background:
                      "linear-gradient(to bottom, #55A630, transparent)",
                    borderRadius: "2px",
                  }}
                />
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.85)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  MENTAL HEALTH
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  alignItems: "flex-start",
                }}
              >
                {[
                  { icon: "📷", label: "Instagram", href: "#" },
                  { icon: "✈️", label: "Telegram", href: "#" },
                  { icon: "💬", label: "WhatsApp", href: "#" },
                ].map((social, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1, x: 4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Box
                      component="a"
                      href={social.href}
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textDecoration: "none",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          background: "rgba(85,166,48,0.3)",
                          border: "1px solid rgba(85,166,48,0.5)",
                          boxShadow: "0 0 20px rgba(85,166,48,0.3)",
                        },
                      }}
                    >
                      <span style={{ fontSize: "1.2rem" }}>{social.icon}</span>
                    </Box>
                  </motion.div>
                ))}
              </Box>

              <Slide direction="left" delay={0.5}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.8rem",
                    fontWeight: 400,
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    letterSpacing: "0.05em",
                  }}
                >
                  © 2026 Pause & Breathe
                </Typography>
              </Slide>
            </Box>

            {/* Main Content Area */}
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                position: "relative",
                px: { xs: 0, lg: 6 },
              }}
            >
              {/* Hero badge */}
              <Slide direction="right" delay={0.1}>
                <Box sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      px: 2.5,
                      py: 1,
                      borderRadius: "9999px",
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      backdropFilter: "blur(8px)",
                      marginTop: "1rem",
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "#86efac",
                        boxShadow: "0 0 8px rgba(134,239,172,0.6)",
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: "0.85rem",
                        fontWeight: 500,
                        letterSpacing: "0.02em",
                      }}
                    >
                      Professional Mental Health Services Tehran
                    </Typography>
                  </Box>
                </Box>
              </Slide>

              {/* Main headlines */}
              <Box sx={{ maxWidth: { xs: "100%", lg: "680px" } }}>
                <Slide direction="down" delay={0.2}>
                  <Box sx={{ mb: 0.5 }}>
                    <Typography
                      sx={{
                        color: "white",
                        fontSize: {
                          xs: "2.25rem",
                          sm: "2.75rem",
                          md: "3.25rem",
                          lg: "4rem",
                        },
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                        fontFamily: "Dana_Bold, IRANYekanX-Bold, system-ui",
                        textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                      }}
                    >
                      Not Just a Destination
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 0.5 }}>
                    <Typography
                      sx={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: {
                          xs: "2.25rem",
                          sm: "2.75rem",
                          md: "3.25rem",
                          lg: "4rem",
                         },
                         fontWeight: 700,
                         lineHeight: 1.1,
                         letterSpacing: "-0.02em",
                         fontFamily: "var(--font-roboto-Bold), system-ui",
                         textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                       }}
                    >
                      But the Journey Itself
                    </Typography>
                  </Box>
                </Slide>
              </Box>

              {/* English sub-line */}
              <Box sx={{ mt: 3, mb: 4 }}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: {
                      xs: "1.15rem",
                      sm: "1.35rem",
                      md: "1.6rem",
                      lg: "1.9rem",
                    },
                     fontWeight: 300,
                     fontFamily: "var(--font-roboto-SemiBold), system-ui",
                     lineHeight: 1.4,
                     maxWidth: "600px",
                   }}
                >
                  Your path to healing starts today
                </Typography>
              </Box>

              {/* Description */}
              <Box sx={{ maxWidth: "560px", mb: 6 }}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    lineHeight: 1.8,
                    mb: 2,
                  }}
                >
                  Professional mental health services with experienced
                  consultants. Book a session with our specialists today and
                  begin your journey toward wellness.
                </Typography>
              </Box>

              {/* CTA buttons */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  mb: 5,
                  flexWrap: "wrap",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link href="/service" style={{ textDecoration: "none" }}>
                    <Box
                      component="span"
                      sx={{
                        display: "inline-block",
                        px: 5,
                        py: 2,
                        borderRadius: "9999px",
                        background:
                          "linear-gradient(135deg, #55A630 0%, #3D7A1C 100%)",
                        boxShadow: "0 8px 24px rgba(85,166,48,0.4)",
                        color: "white",
                        fontSize: "1rem",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: "0 12px 32px rgba(85,166,48,0.55)",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Book an Appointment
                    </Box>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link href="/contact-us" style={{ textDecoration: "none" }}>
                    <Box
                      component="span"
                      sx={{
                        display: "inline-block",
                        px: 5,
                        py: 2,
                        borderRadius: "9999px",
                        border: "2px solid rgba(255,255,255,0.35)",
                        color: "white",
                        fontSize: "1rem",
                        fontWeight: 500,
                        backdropFilter: "blur(8px)",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          border: "2px solid rgba(255,255,255,0.7)",
                          background: "rgba(255,255,255,0.1)",
                          transform: "translateY(-2px)",
                          boxShadow: "0 8px 24px rgba(255,255,255,0.1)",
                        },
                      }}
                    >
                      Contact Us
                    </Box>
                  </Link>
                </motion.div>
              </Box>

              {/* Stats row */}
              <Box
                sx={{
                  display: "flex",
                  gap: { xs: 3, sm: 5, md: 8 },
                  flexWrap: "wrap",
                  mb: 4,
                }}
              >
                {[
                  { value: "5000+", label: "Clients Served" },
                  { value: "25+", label: "Expert Consultants" },
                  { value: "15+", label: "Years Experience" },
                  { value: "98%", label: "Satisfaction Rate" },
                ].map((stat, idx) => (
                  <Box key={idx} sx={{ textAlign: "center" }}>
                     <Typography
                       sx={{
                         fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" },
                         fontWeight: 700,
                         color: "white",
                         fontFamily: "var(--font-roboto-Bold), system-ui",
                         textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                       }}
                     >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.8rem",
                        color: "rgba(255,255,255,0.6)",
                        fontWeight: 400,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right Image Area - Desktop fixed to full-bleed, no overflow */}
            <Box
              sx={{
                display: { xs: "none", lg: "block" },
                position: "relative",
                width: { lg: "55%" },
                height: { lg: "88vh" },
                minHeight: { lg: "560px" },
                backgroundImage: "url('/images/screen.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(12,82,64,0.35) 0%, rgba(12,82,64,0.12) 40%, transparent 70%)",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "40%",
                  height: "100%",
                  background:
                    "linear-gradient(to left, rgba(12,82,64,0.35), transparent)",
                }}
              />
            </Box>

            {/* Mobile Image */}
            <Box
              sx={{
                display: { xs: "block", lg: "none" },
                position: "relative",
                width: "100%",
                height: { xs: "260px", sm: "320px" },
                borderRadius: "1.5rem",
                overflow: "hidden",
                mt: 2,
              }}
            >
              <Image
                src="/images/screen.jpg"
                alt="Mental health consultation"
                fill
                sizes="100vw"
                priority
                style={{
                  objectFit: "cover",
                  objectPosition: "center center",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(12,82,64,0.85) 0%, rgba(12,82,64,0.2) 50%, transparent 100%)",
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
