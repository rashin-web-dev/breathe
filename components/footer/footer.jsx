"use client";

import React from "react";
import { motion } from "framer-motion";
import { Box, Typography, IconButton, Container } from "@mui/material";
import theme from "@/ui/Theme/theme";
import MailNews from "./mailNews";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import TabletMacIcon from "@mui/icons-material/TabletMac";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import RoomIcon from "@mui/icons-material/Room";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Slide, Zoom } from "react-awesome-reveal";
import Link from "next/link";

const footerLinks = {
  services: [
    { label: "Depression Treatment", href: "#" },
    { label: "Stress Management", href: "#" },
    { label: "Anxiety Therapy", href: "#" },
    { label: "Family Counseling", href: "#" },
    { label: "Emergency Support", href: "#" },
  ],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Our Team", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "/contact-us" },
  ],
  support: [
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Insurance", href: "#" },
  ],
};

const contactItems = [
  { icon: <TabletMacIcon sx={{ fontSize: "1.3rem" }} />, label: "۰۲۱-۱۲۳۴۵۶۷۸", href: "tel:02112345678" },
  { icon: <PhoneInTalkIcon sx={{ fontSize: "1.1rem" }} />, label: "۰۹۱۲۳۴۵۶۷۸۹", href: "tel:09123456789" },
  { icon: <MailOutlineIcon sx={{ fontSize: "1.3rem" }} />, label: "info@tanafose.ir", href: "mailto:info@tanafose.ir" },
  { icon: <RoomIcon sx={{ fontSize: "1.8rem" }} />, label: "Tehran, Saadat Abad, Kash Square", href: "#" },
  { icon: <AccessTimeIcon sx={{ fontSize: "1.3rem" }} />, label: "Sat-Thu 7AM-6PM", href: "#" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #171717 50%, #0a0a0a 100%)",
        color: "rgba(255,255,255,0.7)",
        pt: { xs: 8, md: 10 },
        pb: 4,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative top border */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, transparent, rgba(85,166,48,0.5) 20%, rgba(85,166,48,0.8) 50%, rgba(85,166,48,0.5) 80%, transparent)",
        }}
      />

      <Container maxWidth="xl">
        {/* Top sections grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "2fr 1fr 1fr 1fr 1.5fr",
            },
            gap: { xs: 4, md: 5 },
            pb: { xs: 6, md: 8 },
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Brand column */}
          <Box sx={{ gridColumn: { xs: "1", lg: "span 1" } }}>
            <Slide direction="up">
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #55A630, #0C5240)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "1.2rem",
                    }}
                  >
                    T
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: "Dana_Bold, IRANYekanX-Bold, system-ui",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        color: "white",
                        lineHeight: 1.1,
                      }}
                    >
                      Tanafose
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: "rgba(255,255,255,0.5)",
                        fontWeight: 400,
                      }}
                    >
                      2 Bare
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.7,
                    mb: 3,
                    maxWidth: "250px",
                  }}
                >
                  Professional mental health and psychological services in Tehran.
                  Your wellness journey starts here.
                </Typography>
              </Box>
            </Slide>

            {/* Social icons */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              {[
                { icon: <InstagramIcon />, href: "#", color: "#E4405F" },
                { icon: <TelegramIcon />, href: "#", color: "#0088cc" },
                { icon: <WhatsAppIcon />, href: "#", color: "#25D366" },
              ].map((social, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconButton
                    component="a"
                    href={social.href}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "rgba(255,255,255,0.6)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        background: `${social.color}22`,
                        border: `1px solid ${social.color}55`,
                        color: social.color,
                        boxShadow: `0 0 20px ${social.color}22`,
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                </motion.div>
              ))}
            </Box>
          </Box>

          {/* Services links */}
          <Box>
            <Slide direction="up" delay={0.1}>
              <Typography
                sx={{
                  fontFamily: "Dana_SemiBold, IRANYekanX-SemiBold, system-ui",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "white",
                  mb: 3,
                }}
              >
                Services
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {footerLinks.services.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        "&:hover": {
                          color: "#55A630",
                          transform: "translateX(4px)",
                          display: "inline-block",
                        },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </Slide>
          </Box>

          {/* Company links */}
          <Box>
            <Slide direction="up" delay={0.2}>
              <Typography
                sx={{
                  fontFamily: "Dana_SemiBold, IRANYekanX-SemiBold, system-ui",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "white",
                  mb: 3,
                }}
              >
                Company
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {footerLinks.company.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        "&:hover": {
                          color: "#55A630",
                          transform: "translateX(4px)",
                          display: "inline-block",
                        },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </Slide>
          </Box>

          {/* Support links */}
          <Box>
            <Slide direction="up" delay={0.3}>
              <Typography
                sx={{
                  fontFamily: "Dana_SemiBold, IRANYekanX-SemiBold, system-ui",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "white",
                  mb: 3,
                }}
              >
                Support
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {footerLinks.support.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: "rgba(255,255,255,0.5)",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                        "&:hover": {
                          color: "#55A630",
                          transform: "translateX(4px)",
                          display: "inline-block",
                        },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </Box>
            </Slide>
          </Box>

          {/* Newsletter column */}
          <Slide direction="up" delay={0.4}>
            <Box>
              <Typography
                sx={{
                  fontFamily: "Dana_SemiBold, IRANYekanX-SemiBold, system-ui",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "white",
                  mb: 2,
                }}
              >
                Stay Connected
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.5)",
                  mb: 3,
                  lineHeight: 1.6,
                }}
              >
                Subscribe to our newsletter for mental health tips and updates.
              </Typography>
              <MailNews />
            </Box>
          </Slide>
        </Box>

        {/* Contact info row */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 2, md: 4 },
            py: { xs: 4, md: 5 },
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            justifyContent: { xs: "center", md: "flex-start" },
          }}
        >
          {contactItems.map((item, idx) => (
            <Box
              key={idx}
              component="a"
              href={item.href}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                color: "rgba(255,255,255,0.55)",
                textDecoration: "none",
                fontSize: "0.85rem",
                transition: "all 0.2s ease",
                py: 0.5,
                "&:hover": {
                  color: "#55A630",
                },
              }}
            >
              <Box sx={{ color: "rgba(85,166,48,0.7)", display: "flex" }}>
                {item.icon}
              </Box>
              <Typography sx={{ fontSize: "0.85rem" }}>
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Bottom bar */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            pt: 4,
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.35)",
            }}
          >
            © 2026 Tanafose 2 Bare. All rights reserved.
          </Typography>
          <Box sx={{ display: "flex", gap: 3 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item, idx) => (
              <Link
                key={idx}
                href="#"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.35)",
                    transition: "color 0.2s ease",
                    "&:hover": {
                      color: "rgba(255,255,255,0.6)",
                    },
                  }}
                >
                  {item}
                </Typography>
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
