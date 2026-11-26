"use client";
import React from "react";
import { motion } from "framer-motion";
import { Box, Typography } from "@mui/material";
import { Zoom } from "react-awesome-reveal";
import Link from "next/link";

export default function CTASection() {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 10, md: 16 },
        overflow: "hidden",
        background: "linear-gradient(135deg, #0C5240 0%, #0F766E 40%, #0C4A35 100%)",
        animation: "bgShift 12s ease infinite",
        "@keyframes bgShift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        backgroundSize: "200% auto",
      }}
    >
      {/* decorative glow elements */}
      {[
        { pos: "absolute", top: -120, right: -120, w: 420, h: 420, c: "rgba(85,166,48,0.1)" },
        { pos: "absolute", bottom: -150, left: -150, w: 500, h: 500, c: "rgba(255,255,255,0.04)" },
        { pos: "absolute", top: "50%", left: "50%", w: 600, h: 600, c: "rgba(85,166,48,0.05)", xl: true },
      ].map((g, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            borderRadius: "50%",
            background: g.c,
            width: g.w,
            height: g.h,
            top: g.top,
            right: g.right,
            bottom: g.bottom,
            left: g.left,
            left: g.xl ? "50%" : g.left,
            transform: g.xl ? "translate(-50%,-50%)" : "none",
            pointerEvents: "none",
          }}
        />
      ))}

      <Box
        sx={{
          maxWidth: "900px",
          mx: "auto",
          px: { xs: 3, md: 6 },
          position: "relative",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        <Zoom>
          <Box sx={{ mb: 3 }}>
            <Typography
              sx={{
                display: "inline-block",
                px: 3,
                py: 0.75,
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
                color: "rgba(255,255,255,0.9)",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
              }}
            >
              START YOUR JOURNEY TODAY
            </Typography>
          </Box>
        </Zoom>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
           <Typography
             sx={{
               fontFamily: "var(--font-roboto-Bold), system-ui",
               fontSize: { xs: "2.25rem", sm: "3rem", md: "3.75rem", lg: "4rem" },
               fontWeight: 700,
               color: "white",
               lineHeight: 1.15,
               mb: 3,
               textShadow: "0 4px 24px rgba(0,0,0,0.3)",
             }}
           >
            Ready to Begin Your Healing Journey?
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.15rem" },
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.8,
              maxWidth: "600px",
              mx: "auto",
              mb: 5,
              fontWeight: 400,
            }}
          >
            Take the first step towards a healthier, happier you. Our team of certified
            professionals is ready to guide you through every stage of your wellness journey.
            {" "}
            <span style={{ fontStyle: "italic", opacity: 0.8 }}>
              (Sample professional profile — fictional demonstration content. Credentials have not been verified.)
            </span>
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact-us" style={{ textDecoration: "none" }}>
                <Box
                  sx={{
                    display: "inline-block",
                    px: { xs: 4, md: 6 },
                    py: { xs: 1.75, md: 2 },
                    borderRadius: "9999px",
                    background: "linear-gradient(135deg, #55A630 0%, #3D7A1C 100%)",
                    color: "white",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    boxShadow: "0 8px 28px rgba(85,166,48,0.4)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 14px 36px rgba(85,166,48,0.55)",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Book a Free Consultation
                </Box>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/service" style={{ textDecoration: "none" }}>
                <Box
                  sx={{
                    display: "inline-block",
                    px: { xs: 4, md: 6 },
                    py: { xs: 1.75, md: 2 },
                    borderRadius: "9999px",
                    border: "2px solid rgba(255,255,255,0.4)",
                    color: "white",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    backdropFilter: "blur(8px)",
                    transition: "all 0.3s ease",
                    background: "transparent",
                    "&:hover": {
                      border: "2px solid rgba(255,255,255,0.8)",
                      background: "rgba(255,255,255,0.1)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 28px rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  View Services
                </Box>
              </Link>
            </motion.div>
          </Box>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: { xs: 2.5, md: 4 },
              mt: { xs: 7, md: 9 },
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: "✓", label: "Sample: Licensed Professionals (demo)" },
              { icon: "🔒", label: "Sample: Confidentiality (demo)" },
              { icon: "⭐", label: "Sample rating (demo)" },
              { icon: "💯", label: "Example promotional message — demo content only." },
            ].map((badge, idx) => (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.8rem",
                  }}
                >
                  {badge.icon}
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.8)",
                    fontWeight: 400,
                  }}
                >
                  {badge.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
