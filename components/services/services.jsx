"use client";
import { Box, Typography } from "@mui/material";
import { Slide, Zoom } from "react-awesome-reveal";
import theme from "@/ui/Theme/theme";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Individual Session",
    price: "120",
    unit: "€",
    period: "per session",
    description: "One-on-one therapy session with a certified psychologist (sample credential — fictional demonstration content, not verified)",
    features: ["50-minute session", "Personalized treatment plan", "Follow-up notes", "Flexible scheduling"],
    cta: "Book Now",
    popular: false,
  },
  {
    name: "Package Plan",
    price: "480",
    unit: "€",
    period: "for 5 sessions",
    description: "Comprehensive therapy package for ongoing support",
    features: ["5 x 50-minute sessions", "Progress tracking", "Priority scheduling", "Free assessment"],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Family Therapy",
    price: "150",
    unit: "€",
    period: "per session",
    description: "Family counseling sessions to strengthen relationships",
    features: ["90-minute session", "Up to 4 family members", "Communication tools", "Conflict resolution"],
    cta: "Learn More",
    popular: false,
  },
];

export default function Services() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 50%, #ffffff 100%)",
        position: "relative",
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 3, md: 6, lg: 8 },
        }}
      >
        {/* Section header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}>
          <Slide direction="up">
            <Box sx={{ mb: 2.5 }}>
              <Typography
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
              About Our Services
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
              Professional mental health services delivered by experienced consultants using evidence-based therapeutic approaches.
            </Typography>
          </Slide>

          {/* Contact info */}
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              mt: 3,
              px: 3,
              py: 1.5,
              borderRadius: "9999px",
              background: "rgba(85,166,48,0.06)",
              border: "1px solid rgba(85,166,48,0.15)",
            }}
          >
            <Box sx={{ color: theme.palette.secondary.main, fontSize: "1.1rem" }}>📞</Box>
             <Typography sx={{ fontSize: "0.95rem", color: theme.palette.text.secondary }}>
               Contact us:{" "}
               <Box component="a" href="tel:+493012345678" sx={{ color: theme.palette.primary.main, fontWeight: 600, textDecoration: "none" }}>
                 +49 30 12345678
               </Box>
             </Typography>
          </Box>
        </Box>

        {/* Pricing cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            maxWidth: "1100px",
            mx: "auto",
            alignItems: "start",
          }}
        >
          {plans.map((plan, idx) => (
            <Slide direction="up" delay={idx * 0.15} key={idx}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    position: "relative",
                    background: "white",
                    borderRadius: "1.5rem",
                    p: { xs: 3, md: 4 },
                    border: plan.popular
                      ? "2px solid rgba(85,166,48,0.3)"
                      : "1px solid rgba(0,0,0,0.06)",
                    boxShadow: plan.popular
                      ? "0 20px 48px -12px rgba(85,166,48,0.2)"
                      : "0 1px 3px rgba(0,0,0,0.04)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    overflow: "hidden",
                  }}
                >
                  {plan.popular && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "3px",
                        background: "linear-gradient(90deg, #0C5240, #55A630, #0C5240)",
                      }}
                    />
                  )}

                  {plan.popular && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        px: 1.5,
                        py: 0.5,
                        borderRadius: "9999px",
                        background: "linear-gradient(135deg, #55A630, #3D7A1C)",
                        color: "white",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                      }}
                    >
                      MOST POPULAR
                    </Box>
                  )}

                  <Box sx={{ mb: 3, mt: plan.popular ? 2 : 0 }}>
                     <Typography
                       sx={{
                         fontFamily: "var(--font-roboto-SemiBold), system-ui",
                         fontSize: "1.15rem",
                         fontWeight: 600,
                         color: theme.palette.text.primary,
                         mb: 1,
                       }}
                     >
                      {plan.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.85rem",
                        color: theme.palette.text.secondary,
                        lineHeight: 1.6,
                      }}
                    >
                      {plan.description}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.5, mb: 0.5 }}>
                       <Typography
                         sx={{
                           fontFamily: "var(--font-roboto-Bold), system-ui",
                           fontSize: { xs: "2rem", md: "2.5rem" },
                           fontWeight: 700,
                           color: plan.popular ? theme.palette.secondary.main : theme.palette.text.primary,
                         }}
                       >
                        {plan.price}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.9rem",
                          color: theme.palette.text.secondary,
                          fontWeight: 400,
                        }}
                      >
                        {plan.unit}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontSize: "0.8rem",
                        color: theme.palette.text.disabled,
                      }}
                    >
                      {plan.period}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 4, flexGrow: 1 }}>
                    {plan.features.map((feature, fidx) => (
                      <Box
                        key={fidx}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            background: plan.popular
                              ? "rgba(85,166,48,0.15)"
                              : "rgba(0,0,0,0.04)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              bgcolor: theme.palette.secondary.main,
                            }}
                          />
                        </Box>
                        <Typography
                          sx={{
                            fontSize: "0.9rem",
                            color: theme.palette.text.secondary,
                          }}
                        >
                          {feature}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Box
                    component="a"
                    href="/contact-us"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      py: 1.5,
                      px: 3,
                      borderRadius: "9999px",
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      background: plan.popular
                        ? "linear-gradient(135deg, #55A630 0%, #3D7A1C 100%)"
                        : "transparent",
                      color: plan.popular ? "white" : theme.palette.primary.main,
                      border: plan.popular ? "none" : "1.5px solid rgba(85,166,48,0.4)",
                      boxShadow: plan.popular
                        ? "0 4px 14px rgba(85,166,48,0.35)"
                        : "none",
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: plan.popular
                          ? "0 8px 24px rgba(85,166,48,0.45)"
                          : "0 4px 12px rgba(85,166,48,0.2)",
                      },
                    }}
                  >
                    {plan.cta}
                  </Box>
                </Box>
              </motion.div>
            </Slide>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
