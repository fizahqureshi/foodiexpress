 
import React from "react";
import {
  Box,
  Container,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Paper,
  Button,
  StepIconProps,
} from "@mui/material";
import DeliveryDiningIcon from "@mui/icons-material/DeliveryDining";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { motion } from "framer-motion";

// Custom Step Icon
const StepIcon = (props: StepIconProps) => {
  const { active, completed, icon } = props;
  const icons = {
    1: <ShoppingCartIcon />,
    2: <RestaurantIcon />,
    3: <LocalShippingIcon />,
    4: <CheckCircleIcon />,
  };

  return (
    <Box
      sx={{
        backgroundColor: completed ? "#4caf50" : active ? "#ff3b3b" : "#e0e0e0",
        color: "white",
        borderRadius: "50%",
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "0.3s",
      }}
    >
      {icons[String(icon)]}
    </Box>
  );
};

const steps = [
  {
    label: "Order Placed",
    description:
      "We’ve received your order successfully and it’s being processed.",
  },
  {
    label: "Being Prepared",
    description: "Our chefs are busy cooking your delicious meal fresh for you.",
  },
  {
    label: "Out for Delivery",
    description: "Your food is on its way! Our delivery partner will reach soon.",
  },
  {
    label: "Delivered",
    description:
      "Enjoy your meal! Thank you for choosing FoodieXpress.",
  },
];

const TrackOrder = () => {
  const [activeStep, setActiveStep] = React.useState(2); // fake current progress (0-3)

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <Container sx={{ py: 6 }}>
      {/* Heading */}
      <Box textAlign="center" mb={5}>
        <Typography
          variant="h3"
          fontWeight={900}
          color="#ff3b3b"
          component={motion.div}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <DeliveryDiningIcon
            sx={{ mr: 1, fontSize: 40, verticalAlign: "middle" }}
          />
          Track Your Order
        </Typography>
        <Typography variant="h6" color="text.secondary" mt={1}>
          Stay updated with your order status in real time.
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel StepIconComponent={StepIcon}>
              <Typography fontWeight={700}>{step.label}</Typography>
            </StepLabel>
            <StepContent>
              <Typography color="text.secondary">{step.description}</Typography>
              <Box sx={{ mb: 2, mt: 1 }}>
                <div>
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{
                      mt: 1,
                      mr: 1,
                      borderRadius: "50px",
                      backgroundColor: "#ff3b3b",
                      "&:hover": { backgroundColor: "#e22a2a" },
                    }}
                    disabled={index === steps.length - 1}
                  >
                    {index === steps.length - 1 ? "Done" : "Next Step"}
                  </Button>
                  <Button
                    onClick={handleReset}
                    sx={{
                      mt: 1,
                      color: "#ff3b3b",
                      "&:hover": { backgroundColor: "rgba(255,59,59,0.1)" },
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>

      {/* Done State */}
      {activeStep === steps.length && (
        <Paper
          square
          elevation={3}
          sx={{
            p: 4,
            mt: 3,
            borderRadius: 3,
            textAlign: "center",
            background: "linear-gradient(135deg, #ff3b3b, #f19a36)",
            color: "#fff",
          }}
        >
          <CheckCircleIcon sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h5" fontWeight={700}>
            Your food has been delivered successfully!
          </Typography>
          <Typography variant="body1" mt={1}>
            We hope you enjoy your meal 🍽️
          </Typography>
        </Paper>
      )}
    </Container>
  );
};

export default TrackOrder;
