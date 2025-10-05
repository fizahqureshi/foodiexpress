 
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import DiscountIcon from "@mui/icons-material/Discount";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import FastfoodIcon from "@mui/icons-material/Fastfood";
import StarIcon from "@mui/icons-material/Star";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import { motion } from "framer-motion";

const offers = [
  {
    icon: <LocalShippingIcon sx={{ fontSize: 50, color: "#ff7043" }} />,
    title: "Free Delivery",
    description: "Enjoy free delivery on all orders above PKR 1000!",
    bg: "linear-gradient(135deg, #ffe0b2, #ffcc80)",
  },
  {
    icon: <DiscountIcon sx={{ fontSize: 50, color: "#42a5f5" }} />,
    title: "20% Off Specials",
    description: "Get 20% off on our Chef’s Special Menu this weekend!",
    bg: "linear-gradient(135deg, #bbdefb, #90caf9)",
  },
  {
    icon: <LocalOfferIcon sx={{ fontSize: 50, color: "#66bb6a" }} />,
    title: "Buy 1 Get 1 Free",
    description: "Available on all pizzas and burgers every Friday!",
    bg: "linear-gradient(135deg, #c8e6c9, #a5d6a7)",
  },
  {
    icon: <FastfoodIcon sx={{ fontSize: 50, color: "#ef5350" }} />,
    title: "Combo Deals",
    description: "Order a meal combo and get free drinks!",
    bg: "linear-gradient(135deg, #ffcdd2, #ef9a9a)",
  },
  {
    icon: <StarIcon sx={{ fontSize: 50, color: "#fdd835" }} />,
    title: "Loyalty Rewards",
    description: "Earn points with every order and redeem them later!",
    bg: "linear-gradient(135deg, #fff59d, #fff176)",
  },
  {
    icon: <EmojiEmotionsIcon sx={{ fontSize: 50, color: "#ab47bc" }} />,
    title: "Happy Hours",
    description: "From 4 PM to 7 PM — get snacks at half price!",
    bg: "linear-gradient(135deg, #e1bee7, #ce93d8)",
  },
];

const Offers = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ pt: { xs: 8, md: 10 }, pb: 6, px: { xs: 2, md: 6 } }}>
      {/* ===== Header ===== */}
      <Box
        sx={{
          textAlign: "center",
          mb: 6,
        }}
      >
        <Typography
          variant={isMobile ? "h4" : "h3"}
          fontWeight={900}
          sx={{
            color: "#f19a36",
            mb: 1,
            textShadow: "0px 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          🔥 Exclusive Offers & Deals
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Grab these limited-time offers and make your meal extra special!
        </Typography>
      </Box>

      {/* ===== Offers Grid ===== */}
      <Grid container spacing={4} justifyContent="center">
        {offers.map((offer, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                sx={{
                  borderRadius: "20px",
                  height: "100%",
                  background: offer.bg,
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  p: 4,
                  transition: "all 0.3s ease",
                }}
              >
                {offer.icon}
                <CardContent>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {offer.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {offer.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Offers;
