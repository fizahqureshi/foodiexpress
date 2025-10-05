 import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("⚠️ Please fill all fields before submitting.");
      return;
    }

    alert("✅ Thanks for your feedback! We appreciate your time.");

    setFormData({ name: "", email: "", message: "" });
  };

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
          <ContactMailIcon sx={{ fontSize: 40, mr: 1, verticalAlign: "middle" }} />
          Contact Us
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
          Have any questions or feedback? We’d love to hear from you! Our team
          is here to assist and make your FoodieXpress experience even better.
        </Typography>
      </Box>

      {/* ===== Contact Info Section ===== */}
      <Grid container spacing={4} justifyContent="center" mb={6}>
        <Grid item xs={12} sm={4}>
          <Box textAlign="center">
            <LocationOnIcon sx={{ color: "#f19a36", fontSize: 40 }} />
            <Typography variant="h6" fontWeight={700}>
              Our Address
            </Typography>
            <Typography color="text.secondary">
              Block 8 Clifton Karachi Pakistan
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box textAlign="center">
            <EmailIcon sx={{ color: "#f19a36", fontSize: 40 }} />
            <Typography variant="h6" fontWeight={700}>
              Email Us
            </Typography>
            <Typography color="text.secondary">
              foodiexpress@.com
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box textAlign="center">
            <PhoneIcon sx={{ color: "#f19a36", fontSize: 40 }} />
            <Typography variant="h6" fontWeight={700}>
              Call Us
            </Typography>
            <Typography color="text.secondary">+92 300 1234567</Typography>
          </Box>
        </Grid>
      </Grid>

      {/* ===== Feedback Form ===== */}
      <Box
        component={motion.form}
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        sx={{
          maxWidth: "600px",
          mx: "auto",
          p: 4,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          borderRadius: 3,
          backgroundColor: "background.paper",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          mb={3}
          textAlign="center"
          color="#f19a36"
        >
          Send Us Your Feedback
        </Typography>

        <TextField
          fullWidth
          label="Your Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Your Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Your Message"
          name="message"
          multiline
          rows={4}
          value={formData.message}
          onChange={handleChange}
          sx={{ mb: 4 }}
        />

        <Button
          variant="contained"
          type="submit"
          fullWidth
          sx={{
            backgroundColor: "#ff3b3b",
            borderRadius: "50px",
            py: 1.2,
            fontSize: "1rem",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#f19a36" },
          }}
        >
          Submit Feedback
        </Button>
      </Box>
    </Container>
  );
};

export default Contact;
