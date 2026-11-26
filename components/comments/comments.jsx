"use client";
import { Box, Typography, Avatar, Rating } from "@mui/material";
import { Slide, Zoom } from "react-awesome-reveal";
import theme from "@/ui/Theme/theme";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sara Moghadam",
    role: "Clinical Psychologist",
    avatar: "/images/service.jpg",
    rating: 5,
    review: "The professionalism and care I received was outstanding. The consultants truly understand individual needs and provide personalized treatment plans that make a real difference.",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Dr. Gohar Yosnani Anzani",
    role: "Senior Counselor",
    avatar: "/images/psychologist.jpg",
    rating: 5,
    review: "An exceptional experience from start to finish. The team's dedication to mental wellness is evident in every interaction. Highly recommend for anyone seeking professional support.",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Amir Rezaei",
    role: "Client",
    avatar: "/images/service.jpg",
    rating: 5,
    review: "Life-changing sessions that helped me overcome anxiety and build healthier coping mechanisms. The environment is welcoming and the approach is truly client-centered.",
    date: "3 months ago",
  },
];

function TestimonialCard({ testimonial, index }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <Box
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        position: "relative",
        background: "white",
        borderRadius: "1.5rem",
        p: { xs: 3, md: 4 },
        border: "1px solid rgba(0,0,0,0.06)",
        boxShadow: hovered
          ? "0 24px 48px -12px rgba(0,0,0,0.12)"
          : "0 1px 3px rgba(0,0,0,0.04)",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: hovered ? "translateX(-50%) scaleX(1)" : "translateX(-50%) scaleX(0)",
          width: "50%",
          height: "3px",
          background: "linear-gradient(90deg, transparent, #55A630, transparent)",
          transition: "transform 0.4s ease",
          borderRadius: "0 0 1.5rem 1.5rem",
        },
      }}
    >
      {/* Quote mark */}
      <Box
        sx={{
          fontSize: "3rem",
          lineHeight: 1,
          color: theme.palette.secondary.light,
          fontFamily: "Georgia, serif",
          mb: 1,
          opacity: 0.8,
        }}
      >
        "
      </Box>

      {/* Review text */}
      <Typography
        sx={{
          fontSize: { xs: "0.95rem", md: "1rem" },
          lineHeight: 1.8,
          color: theme.palette.text.secondary,
          flexGrow: 1,
          mb: 3,
          fontStyle: "italic",
        }}
      >
        {testimonial.review}
      </Typography>

      {/* Rating */}
      <Box sx={{ mb: 2.5 }}>
        <Rating
          value={testimonial.rating}
          readOnly
          precision={1}
          size="small"
          sx={{
            "& .MuiRating-iconFilled": {
              color: "#f59e0b",
            },
            "& .MuiRating-iconEmpty": {
              color: "#e5e5e5",
            },
          }}
        />
      </Box>

      {/* Author info */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: "auto" }}>
        <Avatar
          src={testimonial.avatar}
          alt={testimonial.name}
          sx={{
            width: 48,
            height: 48,
            border: "2px solid rgba(85,166,48,0.2)",
          }}
          imgprops={{
            style: {
              objectFit: "cover",
            },
          }}
        />
        <Box>
          <Typography
            sx={{
              fontSize: "0.95rem",
              fontWeight: 600,
              color: theme.palette.text.primary,
              lineHeight: 1.3,
            }}
          >
            {testimonial.name}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.8rem",
              color: theme.palette.text.secondary,
              lineHeight: 1.4,
            }}
          >
            {testimonial.role}
          </Typography>
        </Box>
        <Typography
          sx={{
            ml: "auto",
            fontSize: "0.75rem",
            color: theme.palette.text.disabled,
          }}
        >
          {testimonial.date}
        </Typography>
      </Box>
    </Box>
  );
}

import React from "react";

export default function Comments() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: "linear-gradient(180deg, #fafafa 0%, #ffffff 50%, #fafafa 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(85,166,48,0.2) 20%, rgba(85,166,48,0.4) 50%, rgba(85,166,48,0.2) 80%, transparent)",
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
                TESTIMONIALS
              </Typography>
            </Box>
          </Slide>

          <Slide direction="up" delay={0.1}>
            <Typography
              sx={{
                fontFamily: "Dana_Bold, IRANYekanX-Bold, system-ui",
                fontSize: { xs: "2rem", md: "2.75rem", lg: "3rem" },
                fontWeight: 700,
                color: theme.palette.text.primary,
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              What Our Clients Say
            </Typography>
          </Slide>

          <Slide direction="up" delay={0.25}>
            <Typography
              sx={{
                maxWidth: "600px",
                mx: "auto",
                fontSize: "0.85rem",
                color: theme.palette.text.secondary,
                fontStyle: "italic",
                mb: 1,
              }}
            >
              Sample testimonials — fictional content for demonstration only.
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
              Real experiences from people who have transformed their lives
              through our mental health services.
            </Typography>
          </Slide>
        </Box>

        {/* Testimonials grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 4 },
            maxWidth: "1200px",
            mx: "auto",
          }}
        >
          {testimonials.map((testimonial, idx) => (
            <Slide direction="up" delay={idx * 0.15} key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} index={idx} />
            </Slide>
          ))}
        </Box>

        {/* Trust indicators */}
        <Box sx={{ textAlign: "center", mb: 2 }}>
          <Typography sx={{ fontSize: "0.85rem", fontStyle: "italic", color: theme.palette.text.secondary }}>
            Sample rating: 4.9/5 — demo data, not based on real client reviews.
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: { xs: 3, md: 5 },
            mt: { xs: 8, md: 12 },
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "5000+", label: "Sample: Happy Clients (demo)" },
            { value: "4.9", label: "Sample: Average Rating (demo)" },
            { value: "25+", label: "Sample: Certified Experts (demo)" },
          ].map((stat, idx) => (
            <Box key={idx} sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                  fontWeight: 700,
                  color: theme.palette.primary.main,
                  fontFamily: "Dana_Bold, IRANYekanX-Bold, system-ui",
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  color: theme.palette.text.secondary,
                  fontWeight: 400,
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
