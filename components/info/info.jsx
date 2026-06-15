"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/ui/Theme/theme";
import { Slide, Zoom, Bounce } from "react-awesome-reveal";
import { motion } from "framer-motion";

const features = [
  {
    title: "Depression Treatment",
    description: "Professional depression treatment with evidence-based therapeutic approaches tailored to each individual's unique needs and circumstances.",
    icon: "/images/icons/icon1.png",
    color: "#3b82f6",
  },
  {
    title: "Stress Management",
    description: "Comprehensive stress management programs using cognitive behavioral techniques and mindfulness-based stress reduction methods.",
    icon: "/images/icons/icon2.png",
    color: "#8b5cf6",
  },
  {
    title: "Emergency Services",
    description: "24/7 emergency mental health support when you need it most. Our crisis team is available around the clock for immediate assistance.",
    icon: "/images/icons/icon3.png",
    color: "#ef4444",
  },
];

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Box
        sx={{
          position: "relative",
          background: "white",
          borderRadius: "1.5rem",
          p: { xs: 3, md: 4 },
          textAlign: "center",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          overflow: "hidden",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: "0 24px 48px -12px rgba(0,0,0,0.12)",
            border: "1px solid rgba(85,166,48,0.15)",
            "&::before": {
              opacity: 1,
            },
          },
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "60%",
            height: "3px",
            background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
            opacity: 0,
            transition: "opacity 0.4s ease",
            borderRadius: "0 0 2px 2px",
          },
        }}
      >
        {/* Icon container */}
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "20px",
            background: `linear-gradient(135deg, ${feature.color}15, ${feature.color}08)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 3,
            border: `1px solid ${feature.color}20`,
            position: "relative",
          }}
        >
          <Image
            src={feature.icon}
            alt={feature.title}
            width={48}
            height={48}
            style={{ objectFit: "contain" }}
          />
          {/* Glow effect */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "20px",
              background: `radial-gradient(circle at center, ${feature.color}15, transparent 70%)`,
              opacity: 0,
              transition: "opacity 0.3s ease",
            }}
            className="group-hover:opacity-100"
          />
        </Box>

        {/* Content */}
        <Typography
           sx={{
             fontFamily: "var(--font-roboto-SemiBold), system-ui",
             fontSize: "1.1rem",
             fontWeight: 600,
             color: theme.palette.text.primary,
             mb: 1.5,
             lineHeight: 1.4,
           }}
         >
          {feature.title}
        </Typography>

        <Typography
          sx={{
            fontSize: "0.9rem",
            lineHeight: 1.7,
            color: theme.palette.text.secondary,
            flexGrow: 1,
          }}
        >
          {feature.description}
        </Typography>

        {/* Learn more link */}
        <Box
          sx={{
            mt: 3,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            color: feature.color,
            fontSize: "0.875rem",
            fontWeight: 600,
            cursor: "pointer",
            opacity: 0,
            transform: "translateY(8px)",
            transition: "all 0.3s ease 0.1s",
          }}
          className="group"
        >
          <span
            style={{
              transition: "all 0.3s ease",
            }}
          >
            Learn more
          </span>
          <span style={{ fontSize: "1.1rem", transition: "transform 0.3s ease" }}>←</span>
        </Box>
      </Box>
    </motion.div>
  );
}

export default function Info() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(180deg, #fafafa 0%, #ffffff 50%, #fafafa 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background subtle pattern */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #55A630 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, #0C5240 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 3, md: 6, lg: 8 },
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Section header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}>
          <Slide direction="up">
            <Box sx={{ mb: 2.5 }}>
              <Typography
                variant="overline"
                sx={{
                  display: "inline-block",
                  px: 3,
                  py: 0.75,
                  borderRadius: "9999px",
                  background: "rgba(85,166,48,0.1)",
                  color: theme.palette.secondary.main,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  mb: 2,
                }}
              >
                OUR SERVICES
              </Typography>
            </Box>
          </Slide>

          <Slide direction="up" delay={0.1}>
             <Typography
               sx={{
                 fontFamily: "var(--font-roboto-Bold), system-ui",
                 fontSize: { xs: "2rem", md: "2.75rem", lg: "3rem" },
                 fontWeight: 700,
                 color: theme.palette.text.primary,
                 lineHeight: 1.2,
                 mb: 2,
               }}
             >
              Expert Mental Health Care
            </Typography>
          </Slide>

          <Slide direction="up" delay={0.2}>
            <Typography
              sx={{
                maxWidth: "600px",
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                color: theme.palette.text.secondary,
                lineHeight: 1.7,
              }}
            >
              Comprehensive mental health services designed to support your
              emotional well-being with proven therapeutic methodologies.
            </Typography>
          </Slide>
        </Box>

        {/* Features grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            maxWidth: "1100px",
            mx: "auto",
          }}
        >
          {features.map((feature, idx) => (
            <Slide direction="up" delay={idx * 0.15} key={idx}>
              <FeatureCard feature={feature} index={idx} />
            </Slide>
          ))}
        </Box>

        {/* Bottom CTA */}
        <Box sx={{ textAlign: "center", mt: { xs: 8, md: 12 } }}>
          <Zoom>
            <Box
              sx={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.1rem",
                  color: theme.palette.text.secondary,
                  fontWeight: 400,
                }}
              >
                Ready to take the first step?
              </Typography>
              <Box
                component="a"
                href="/service"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 4,
                  py: 1.5,
                  borderRadius: "9999px",
                  background: "linear-gradient(135deg, #0C5240 0%, #0F766E 100%)",
                  color: "white",
                  textDecoration: "none",
                  fontSize: "1rem",
                  fontWeight: 500,
                  boxShadow: "0 8px 24px rgba(12,82,64,0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 32px rgba(12,82,64,0.4)",
                  },
                }}
              >
                View All Services
                <span style={{ fontSize: "1.2rem" }}>→</span>
              </Box>
            </Box>
          </Zoom>
        </Box>
      </Box>
    </Box>
  );
}
