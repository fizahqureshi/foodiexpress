
import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import EmojiFoodBeverageIcon from "@mui/icons-material/EmojiFoodBeverage";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

// Fake testimonial data
const testimonials = [
  {
    name: "Ahmed Khan",
    role: "Food Lover",
    feedback:
      "FoodieXpress always delivers fresh, hot, and delicious meals. Their desi dishes remind me of home!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Ayesha Fatima",
    role: "Satisfied Customer",
    feedback:
      "I love their breakfast options! The pancakes and omelette are my favorite. Fast delivery too!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Ali Raza",
    role: "Regular Customer",
    feedback:
      "I’ve tried many food apps, but FoodieXpress is by far the most reliable. Great service and taste!",
    image: "https://randomuser.me/api/portraits/men/68.jpg",
  },
  {
    name: "Fatima Noor",
    role: "Happy Diner",
    feedback:
      "Excellent variety and presentation. Their grilled items are absolutely mouth-watering!",
    image: "https://randomuser.me/api/portraits/women/26.jpg",
  },
];

const About = () => {
  return (
    <Container sx={{ py: 8 }}>
      {/* ===== Header Section ===== */}
      <Box textAlign="center" mb={6}>
        <Typography
          variant="h3"
          fontWeight={900}
          color="#ff3b3b"
          component={motion.div}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <EmojiFoodBeverageIcon
            sx={{ fontSize: 40, mr: 1, verticalAlign: "middle" }}
          />
          About Us
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          mt={2}
          maxWidth="700px"
          mx="auto"
        >
          Welcome to <strong>FoodieXpress</strong> — where every meal is made
          with love and delivered with care. We’re passionate about bringing
          you the best food experience, from desi classics to global favorites.
          Our mission is simple: great taste, fast service, and happy customers.
        </Typography>
      </Box>

      {/* ===== Testimonials Section ===== */}
      <Typography
        variant="h4"
        fontWeight={700}
        align="center"
        color="#f19a36"
        mb={4}
      >
        What Our Customers Say
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {testimonials.map((person, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  textAlign: "center",
                  overflow: "hidden",
                  p: 2,
                }}
              >
                <Avatar
                  src={person.image}
                  alt={person.name}
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mt: 2,
                    border: "3px solid #ff3b3b",
                  }}
                />
                <CardContent>
                  <FormatQuoteIcon
                    sx={{ color: "#f19a36", fontSize: 32, mb: 1 }}
                  />
                  <Typography variant="body1" color="text.secondary" mb={2}>
                    “{person.feedback}”
                  </Typography>
                  <Typography variant="h6" fontWeight={700}>
                    {person.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {person.role}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default About;
