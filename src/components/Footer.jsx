 import React from "react";
import { Box, Typography, Link, IconButton, Divider, useTheme } from "@mui/material";
import { Facebook, Instagram, Twitter, YouTube } from "@mui/icons-material";

const Footer = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        mt: 6,
        background: "rgba(0,0,0,0.85)",
        color: "#fff",
        backdropFilter: "blur(10px)",
        py: 6,
        px: { xs: 3, sm: 6, md: 10 },
        textAlign: { xs: "center", md: "left" },
      }}
    >
      {/* Website name */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          letterSpacing: "1px",
          mb: 1,
          color: "#ff3b3b",
        }}
      >
        FoodieXpress
      </Typography>

      {/* Tagline */}
      <Typography sx={{ mb: 3, color: "rgba(255,255,255,0.8)" }}>
        Fresh, Fast & Delicious meals delivered at your doorstep.
      </Typography>

      {/* Contact Info */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "center", sm: "flex-start" },
          gap: 3,
          flexWrap: "wrap",
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Contact Information
          </Typography>
          <Typography>📍 Clifton, Karachi</Typography>
          <Typography>📞 0312-345678</Typography>
          <Typography>✉️ foodiexpress@gmail.com</Typography>
          <Typography>🕐 10 AM – 1 AM (Mon–Sun)</Typography>
        </Box>

        {/* Social Media */}
        <Box sx={{ textAlign: { xs: "center", sm: "right" } }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Follow Us
          </Typography>
          <Box>
            <IconButton
              component="a"
              href="https://facebook.com"
              target="_blank"
              sx={{
                color: "#fff",
                transition: "0.3s",
                "&:hover": { color: "#3b5998", transform: "scale(1.2)" },
              }}
            >
              <Facebook />
            </IconButton>

            <IconButton
              component="a"
              href="https://instagram.com"
              target="_blank"
              sx={{
                color: "#fff",
                transition: "0.3s",
                "&:hover": { color: "#E1306C", transform: "scale(1.2)" },
              }}
            >
              <Instagram />
            </IconButton>

            <IconButton
              component="a"
              href="https://twitter.com"
              target="_blank"
              sx={{
                color: "#fff",
                transition: "0.3s",
                "&:hover": { color: "#1DA1F2", transform: "scale(1.2)" },
              }}
            >
              <Twitter />
            </IconButton>

            <IconButton
              component="a"
              href="https://youtube.com"
              target="_blank"
              sx={{
                color: "#fff",
                transition: "0.3s",
                "&:hover": { color: "#FF0000", transform: "scale(1.2)" },
              }}
            >
              <YouTube />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ backgroundColor: "rgba(255,255,255,0.3)", mb: 3 }} />

      {/* Quote */}
      <Typography
        variant="h6"
        sx={{
          fontStyle: "italic",
          color: "rgba(255,255,255,0.9)",
          mb: 1,
          textAlign: "center",
        }}
      >
        “Good Food is Good Mood.”
      </Typography>

      {/* Copyright */}
      <Typography
        variant="body2"
        sx={{
          color: "rgba(255,255,255,0.6)",
          textAlign: "center",
          mt: 1,
        }}
      >
        © {new Date().getFullYear()} FoodieXpress. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
