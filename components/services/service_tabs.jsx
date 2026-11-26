"use client";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/ui/Theme/theme";
import { Slide, Zoom, Fade } from "react-awesome-reveal";
import { motion } from "framer-motion";

const treatments = [
  {
    title: "Anxiety Management",
    subtitle: "How therapy can help — 1",
    description: "Our anxiety management program combines cognitive behavioral therapy (CBT), mindfulness techniques, and relaxation training to help you regain control over your thoughts and emotions. Through personalized sessions, we work together to identify triggers, develop coping strategies, and build resilience for long-term wellness.",
    image: "/images/psychologist.jpg",
    stats: [
      { value: "85%", label: "Client Success Rate" },
      { value: "12+", label: "Week Program" },
      { value: "1-on-1", label: "Personal Sessions" },
    ],
  },
  {
    title: "Stress Treatment",
    subtitle: "How therapy can help — 2",
    description: "Comprehensive stress treatment using evidence-based approaches including CBT, acceptance and commitment therapy (ACT), and stress inoculation training. Our consultants help you develop healthy coping mechanisms, improve work-life balance, and build emotional resilience.",
    image: "/images/psychologist.jpg",
    stats: [
      { value: "90%", label: "Sample: Stress Reduction (demo)" },
      { value: "8+", label: "Sample: Week Program (demo)" },
      { value: "Sample", label: "Support Access (demo)" },
    ],
  },
  {
    title: "Other Treatments",
    subtitle: "How therapy can help — 3",
    description: "Explore our full range of therapeutic services including couples therapy, family counseling, trauma recovery, and personal development coaching. Each treatment plan is customized to meet your specific needs and goals for optimal results.",
    image: "/images/psychologist.jpg",
    stats: [
      { value: "15+", label: "Treatment Types" },
      { value: "Flexible", label: "Scheduling" },
      { value: "Insured", label: "Options Available" },
    ],
  },
];

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tab-panel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box
          sx={{
            p: { xs: 3, md: 5 },
            background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)",
            borderRadius: "1.5rem",
            minHeight: "400px",
          }}
          dir="ltr"
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 3, md: 5 },
              alignItems: { xs: "center", md: "flex-start" },
            }}
          >
            <Box
              sx={{
                flexShrink: 0,
                position: "relative",
                width: { xs: "100%", md: "280px" },
                height: { xs: "240px", md: "340px" },
                borderRadius: "1.25rem",
                overflow: "hidden",
                boxShadow: "0 12px 32px -8px rgba(0,0,0,0.12)",
              }}
            >
              <Image
                src={treatments[index]?.image || "/images/psychologist.jpg"}
                alt={treatments[index]?.title || "treatment"}
                fill
                sizes="(max-width: 768px) 100vw, 280px"
                style={{ objectFit: "cover" }}
              />
              {/* Gradient overlay */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(12,82,64,0.4), transparent 60%)",
                }}
              />
            </Box>

             <Box sx={{ flex: 1, textAlign: { xs: "center", md: "right" } }}>
               <Typography
                 sx={{
                   fontFamily: "var(--font-roboto-SemiBold), system-ui",
                   fontSize: "1.2rem",
                   fontWeight: 600,
                   color: theme.palette.secondary.main,
                   mb: 1.5,
                 }}
               >
                {treatments[index]?.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: theme.palette.text.secondary,
                  lineHeight: 1.8,
                  textAlign: "justify",
                  mb: 3,
                }}
              >
                {treatments[index]?.description}
              </Typography>

              {/* Stats */}
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexWrap: "wrap",
                  justifyContent: { xs: "center", md: "flex-start" },
                }}
              >
                {treatments[index]?.stats?.map((stat, sidx) => (
                  <Box
                    key={sidx}
                    sx={{
                      px: 2,
                      py: 1.5,
                      borderRadius: "1rem",
                      background: "white",
                      border: "1px solid rgba(0,0,0,0.06)",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                      textAlign: "center",
                      minWidth: "90px",
                    }}
                  >
                     <Typography
                       sx={{
                         fontSize: "1.1rem",
                         fontWeight: 700,
                         color: theme.palette.primary.main,
                         fontFamily: "var(--font-roboto-Bold), system-ui",
                       }}
                     >
                      {stat.value}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        color: theme.palette.text.secondary,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Typography sx={{ mt: 1, fontSize: "0.75rem", fontStyle: "italic", color: theme.palette.text.secondary }}>
                Illustrative demo metrics — fictional values, not based on clinical research or actual treatment outcomes.
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </div>
  );
}

export function ServiceTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ maxWidth: "1100px", mx: "auto", px: { xs: 2, md: 4 } }}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="service tabs"
        variant="standard"
        sx={{
          display: "flex",
          justifyContent: "center",
          mb: 2,
          "& .MuiTabs-flexContainer": {
            gap: 1,
            flexWrap: "wrap",
            justifyContent: "center",
          },
        }}
      >
        {treatments.map((treatment, idx) => (
          <Tab
            key={idx}
            label={treatment.title}
            {...a11yProps(idx)}
            sx={{
              borderRadius: "9999px",
              minHeight: "2.75rem",
              px: 3,
              py: 1,
              fontSize: "0.9rem",
              fontWeight: 500,
              textTransform: "none",
              transition: "all 0.3s ease",
              color: theme.palette.text.secondary,
              "&:hover": {
                bgcolor: "rgba(85,166,48,0.08)",
                color: theme.palette.primary.main,
              },
              "&.Mui-selected": {
                bgcolor: theme.palette.primary.main,
                color: "white",
                boxShadow: "0 4px 12px rgba(12,82,64,0.3)",
              },
            }}
          />
        ))}
      </Tabs>

      <TabPanel value={value} index={0} />
      <TabPanel value={value} index={1} />
      <TabPanel value={value} index={2} />
    </Box>
  );
}

import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

function a11yProps(index) {
  return {
    id: `service-tab-${index}`,
    "aria-controls": `service-tab-panel-${index}`,
  };
}
