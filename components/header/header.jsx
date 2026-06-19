"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import theme from "@/ui/Theme/theme";
import { Token } from "@/utils/helperFunctions";
import { Close, Info, Phone, Mail, MapPin, Clock } from "@mui/icons-material";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Button,
  Drawer,
  Container,
  Fade,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Home", route: "/" },
  { name: "Services", route: "/service" },
  { name: "About Us", route: "/about-us" },
  { name: "Contact", route: "/contact-us" },
];

const contactInfo = [
  {
    icon: <span style={{ fontSize: "0.9rem" }}> &#9742;</span>,
    label: "+49 30 12345678",
    href: "tel:+493012345678",
  },
  {
    icon: <span style={{ fontSize: "0.9rem" }}>✉</span>,
    label: "info@breathe.de",
    href: "mailto:info@breathe.de",
  },
  {
    icon: <span style={{ fontSize: "1rem" }}>📍</span>,
    label: "Berlin, Mitte, Friedrichstraße 123",
    href: "#",
  },
  {
    icon: <span style={{ fontSize: "0.9rem" }}>🕐</span>,
    label: "Mon-Thu 8AM-6PM",
    href: "#",
  },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userLogin, setUserLogin] = React.useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && Token()) setUserLogin(true);
  }, []);

  const isActive = (route) => {
    if (route === "/") return pathname === "/";
    return pathname.startsWith(route);
  };

  const buttonText = userLogin ? "Dashboard" : "Get Started";
  const buttonRoute = userLogin ? "/auth/user-panel" : "/auth";

  return (
    <>
      {/* Top-bar */}
      <Fade in timeout={{ enter: 800, exit: 200 }}>
        <Box
          sx={{
            bgcolor: theme.palette.dark.main,
            color: "white",
            position: "relative",
            zIndex: 1100,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            width: "100%",
          }}
        >
          <Container maxWidth="xl">
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 0.5,
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  flexWrap: "wrap",
                  direction: "rtl",
                }}
              >
                {contactInfo.map((item, idx) => (
                  <Box
                    key={idx}
                    component="a"
                    href={item.href}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "rgba(255,255,255,0.8)",
                      textDecoration: "none",
                      fontSize: "0.75rem",
                      transition: "color 0.2s",
                      "&:hover": { color: "#55A630" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: "0.85rem",
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "0.72rem",
                        fontWeight: 400,
                        color: "inherit",
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Chip
                  size="small"
                  label="24/7 Support Available"
                  sx={{
                    bgcolor: "rgba(85,166,48,0.2)",
                    color: "#86efac",
                    fontSize: "0.7rem",
                    height: 22,
                    "& .MuiChip-label": { px: 1 },
                    display: { xs: "none", sm: "flex" },
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => setInfoOpen(true)}
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    "&:hover": {
                      color: "#55A630",
                      bgcolor: "rgba(85,166,48,0.15)",
                    },
                  }}
                >
                  <InfoIcon fontSize="inherit" sx={{ fontSize: "0.95rem" }} />
                </IconButton>
              </Box>
            </Box>
          </Container>
        </Box>
      </Fade>

      {/* Main Navbar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: "26px",
          zIndex: 1050,
          bgcolor: scrolled
            ? "rgba(255,255,255,0.92)"
            : "rgba(255,255,255,0.7)",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(12px)",
          WebkitBackdropFilter: scrolled
            ? "blur(20px) saturate(180%)"
            : "blur(12px)",
          borderBottom: scrolled
            ? "1px solid rgba(0,0,0,0.06)"
            : "1px solid rgba(0,0,0,0.04)",
          transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: scrolled
            ? "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)"
            : "none",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              justifyContent: "space-between",
              px: { xs: 0, md: 1 },
              py: 0.5,
              minHeight: { xs: 64, md: 72 },
            }}
          >
            {/* Logo */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Link
                href="/"
                style={{
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginTop: "0.5rem",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      // borderRadius: "12px",
                      // background: "linear-gradient(135deg, #0C5240, #55A630)",
                      display: "flex",
                      alignItems: "center",
                      // justifyContent: "center",
                      // color: "white",
                      // fontWeight: 700,
                      // fontSize: "1.2rem",
                      // boxShadow: "0 4px 12px rgba(85,166,48,0.3)",
                    }}
                  >
                    <Image
                      src="/images/logo.png"
                      alt="logo"
                      width={48}
                      height={48}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                  <Box sx={{ display: { xs: "none", sm: "block" } }}>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: "var(--font-roboto-Bold), system-ui",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: theme.palette.dark.main,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.1,
                      }}
                    >
                      Pause
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: "var(--font-roboto-SemiBold), system-ui",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        color: theme.palette.text.secondary,
                        display: "block",
                        lineHeight: 1,
                        marginTop: "-1px",
                      }}
                    >
                      & Breathe
                    </Typography>
                  </Box>
                </motion.div>
              </Link>
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", lg: "flex" },
                alignItems: "center",
                gap: 0.5,
                bgcolor: "rgba(246,247,248,0.6)",
                px: 1.5,
                py: 0.5,
                borderRadius: "9999px",
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.route}
                  href={link.route}
                  style={{ textDecoration: "none", borderRadius: "9999px" }}
                >
                  <Button
                    sx={{
                      borderRadius: "9999px",
                      px: 2.5,
                      py: 0.75,
                      fontSize: "0.9rem",
                      fontWeight: isActive(link.route) ? 600 : 400,
                      color: isActive(link.route)
                        ? theme.palette.primary.main
                        : theme.palette.text.secondary,
                      bgcolor: isActive(link.route)
                        ? "rgba(85,166,48,0.1)"
                        : "transparent",
                      transition: "all 0.25s ease",
                      minWidth: "auto",
                      whiteSpace: "nowrap",
                      "&:hover": {
                        bgcolor: isActive(link.route)
                          ? "rgba(85,166,48,0.15)"
                          : "rgba(0,0,0,0.04)",
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    {link.name}
                  </Button>
                </Link>
              ))}
            </Box>

            {/* Right actions */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Button
                variant="contained"
                onClick={() => router.push(buttonRoute)}
                sx={{
                  borderRadius: "9999px",
                  px: 3,
                  py: 1,
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  background:
                    "linear-gradient(135deg, #55A630 0%, #3D7A1C 100%)",
                  boxShadow: "0 4px 14px rgba(85,166,48,0.35)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 24px rgba(85,166,48,0.45)",
                    transform: "translateY(-1px)",
                    background:
                      "linear-gradient(135deg, #73C149 0%, #55A630 100%)",
                  },
                  display: { xs: "none", md: "inline-flex" },
                }}
              >
                {buttonText}
              </Button>

              <IconButton
                onClick={() => setMobileOpen(true)}
                sx={{
                  display: { xs: "flex", lg: "none" },
                  color: theme.palette.text.primary,
                  bgcolor: "rgba(246,247,248,0.8)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  p: 1,
                  "&:hover": {
                    bgcolor: "rgba(85,166,48,0.08)",
                    border: "1px solid rgba(85,166,48,0.3)",
                  },
                }}
              >
                <MenuIcon fontSize="inherit" />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Drawer
            anchor="left"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            PaperProps={{
              sx: {
                width: { xs: "85vw", sm: 380 },
                bgcolor: "rgba(255,255,255,0.98)",
                backdropFilter: "blur(20px)",
                borderLeft: "1px solid rgba(0,0,0,0.06)",
              },
            }}
            transitionDuration={{ enter: 350, exit: 250 }}
          >
            <Box sx={{ p: 3, pb: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      // borderRadius: "12px",
                      // background: "linear-gradient(135deg, #0C5240, #55A630)",
                      display: "flex",
                      alignItems: "center",
                      // justifyContent: "center",
                      // color: "white",
                      // fontWeight: 700,
                      // fontSize: "1.2rem",
                      // boxShadow: "0 4px 12px rgba(85,166,48,0.3)",
                    }}
                  >
                    <Image
                      src="/images/logo.png"
                      alt="logo"
                      width={48}
                      height={48}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-roboto-Bold), system-ui",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: theme.palette.dark.main,
                    }}
                  >
                    Pause & Breathe
                  </Typography>
                </Box>
                <IconButton
                  onClick={() => setMobileOpen(false)}
                  sx={{ color: theme.palette.text.secondary }}
                >
                  <Close />
                </IconButton>
              </Box>
              <Divider sx={{ mb: 1 }} />
            </Box>

            <List sx={{ px: 2, pt: 1 }}>
              {navLinks.map((link) => (
                <ListItem key={link.route} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => {
                      router.push(link.route);
                      setMobileOpen(false);
                    }}
                    sx={{
                      borderRadius: "12px",
                      py: 1.25,
                      px: 2,
                      bgcolor: isActive(link.route)
                        ? "rgba(85,166,48,0.08)"
                        : "transparent",
                      color: isActive(link.route)
                        ? theme.palette.primary.main
                        : theme.palette.text.primary,
                      fontWeight: isActive(link.route) ? 600 : 400,
                      transition: "all 0.2s ease",
                      "&:hover": { bgcolor: "rgba(85,166,48,0.06)" },
                    }}
                  >
                    <ListItemText
                      primary={link.name}
                      primaryTypographyProps={{
                        sx: {
                          fontSize: "1rem",
                          fontWeight: isActive(link.route) ? 600 : 400,
                        },
                      }}
                    />
                    {isActive(link.route) && (
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          bgcolor: theme.palette.secondary.main,
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              ))}
            </List>

            <Divider sx={{ mx: 3, my: 2 }} />
            <Box sx={{ px: 3, pb: 3 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => {
                  router.push(buttonRoute);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: "9999px",
                  py: 1.25,
                  fontSize: "1rem",
                  fontWeight: 500,
                  background: "linear-gradient(135deg, #55A630, #3D7A1C)",
                }}
              >
                {buttonText}
              </Button>
              <Box
                sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 1 }}
              >
                {contactInfo.slice(0, 2).map((item, idx) => (
                  <Box
                    key={idx}
                    component="a"
                    href={item.href}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: theme.palette.text.secondary,
                      textDecoration: "none",
                      fontSize: "0.85rem",
                      py: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        color: theme.palette.secondary.main,
                        display: "flex",
                      }}
                    >
                      {item.icon}
                    </Box>
                    {item.label}
                  </Box>
                ))}
              </Box>
            </Box>
          </Drawer>
        )}
      </AnimatePresence>

      {/* Info Panel */}
      <AnimatePresence>
        {infoOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setInfoOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(12, 52, 41, 0.6)",
                backdropFilter: "blur(4px)",
                zIndex: 1200,
              }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                height: "100vh",
                width: "min(420px, 90vw)",
                background:
                  "linear-gradient(180deg, #0C5240 0%, #0F766E 50%, #0C4A35 100%)",
                zIndex: 1300,
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                overflowY: "auto",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 4,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "var(--font-roboto-Bold), system-ui",
                    color: "white",
                    fontWeight: 700,
                  }}
                >
                  Contact Info
                </Typography>
                <IconButton
                  onClick={() => setInfoOpen(false)}
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    "&:hover": { color: "white" },
                  }}
                >
                  <Close />
                </IconButton>
              </Box>

              <Box
                sx={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: "1.5rem",
                  p: 3,
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: "1.1rem",
                    fontWeight: 500,
                    lineHeight: 1.7,
                    textAlign: "center",
                    mb: 3,
                  }}
                >
                  Contact one of our specialists today
                </Typography>

                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
                >
                  {contactInfo.map((item, idx) => (
                    <Box
                      key={idx}
                      component="a"
                      href={item.href}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        color: "rgba(255,255,255,0.85)",
                        textDecoration: "none",
                        p: 1.5,
                        borderRadius: "1rem",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          bgcolor: "rgba(255,255,255,0.06)",
                          color: "white",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: "12px",
                          bgcolor: "rgba(85,166,48,0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          color: "#86efac",
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontSize: "0.8rem",
                            fontWeight: 500,
                            color: "rgba(255,255,255,0.55)",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            mb: 0.25,
                          }}
                        >
                          Contact
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.95rem",
                            fontWeight: 400,
                            color: "rgba(255,255,255,0.95)",
                          }}
                        >
                          {item.label}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: "rgba(255,255,255,0.4)",
                    textAlign: "center",
                  }}
                >
                  Built by Rashin Web Dev — Full-Stack Product & MVP Development
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.3)",
                    textAlign: "center",
                    mt: 0.5,
                  }}
                >
                  https://www.rashin-portfolio.latifyrashin.workers.dev
                </Typography>
              </Box>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
