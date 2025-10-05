import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Divider,
  TextField,
  Button,
} from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();


  const [checkoutData, setCheckoutData] = useState({ name: "", address: "", contact: "" });

  const handleInputChange = (field, value) => {
    setCheckoutData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckout = () => {
    // Validation
    if (!checkoutData.name || !checkoutData.address || !checkoutData.contact) {
      alert("Please fill in all the fields before proceeding.");
      return;
    }

    
    alert(
      `Woohoo! Your order is placed successfully.\nChef is cooking your order.\n\nYou'll receive your delicious meal in 30 to 35 minutes.`
    );

    
    clearCart();
    setCheckoutData({ name: "", address: "", contact: "" });
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, mt: 2 }}>
      <Typography variant="h4" textAlign="center" sx={{ mb: 4, color: "#ff3b3b" }}>
        Your Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Typography align="center" color="text.secondary" sx={{ mt: 4 }}>
          Your cart is empty 🛒
        </Typography>
      ) : (
        <>
          {/* Cart Items */}
          {cartItems.map((item) => (
            <Card
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
                p: 1,
                borderRadius: 3,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              {/* Image */}
              <CardMedia
                component="img"
                image={item.image} // show menu image
                alt={item.name}
                sx={{ width: 120, borderRadius: 2, objectFit: "cover", mr: 2 }}
              />

              <CardContent sx={{ flex: 1 }}>
                <Typography fontWeight={700}>{item.name}</Typography>
                <Typography>PKR {item.price}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                  <IconButton
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    size="small"
                  >
                    <Remove />
                  </IconButton>
                  <Typography>{item.quantity}</Typography>
                  <IconButton
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    size="small"
                  >
                    <Add />
                  </IconButton>
                </Box>
              </CardContent>

              <Typography fontWeight={700} sx={{ minWidth: 80, textAlign: "right" }}>
                PKR {item.price * item.quantity}
              </Typography>

              <IconButton color="error" onClick={() => removeFromCart(item.id)}>
                <Delete />
              </IconButton>
            </Card>
          ))}

          <Divider sx={{ my: 3 }} />

          {/* Single Checkout Form */}
          <Card sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Checkout Information
            </Typography>
            <TextField
              label="Name"
              fullWidth
              size="small"
              sx={{ mb: 2 }}
              value={checkoutData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
            <TextField
              label="Address"
              fullWidth
              size="small"
              sx={{ mb: 2 }}
              value={checkoutData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
            />
            <TextField
              label="Contact"
              fullWidth
              size="small"
              sx={{ mb: 2 }}
              value={checkoutData.contact}
              onChange={(e) => handleInputChange("contact", e.target.value)}
            />
          </Card>

          {/* Total & Checkout */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
              mb: 2,
            }}
          >
            <Typography variant="h5" fontWeight={700}>
              Total: PKR {getTotalPrice()}
            </Typography>
            <Button
              variant="contained"
              sx={{
                borderRadius: "50px",
                backgroundColor: "#ff3b3b",
                "&:hover": { backgroundColor: "#e62828" },
              }}
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
          </Box>

          {/* Clear Cart Button */}
          <Button
            variant="outlined"
            color="error"
            onClick={clearCart}
            sx={{
              borderRadius: "50px",
              "&:hover": { backgroundColor: "rgba(255,0,0,0.1)" },
            }}
          >
            Clear Cart
          </Button>
        </>
      )}
    </Box>
  );
};

export default Cart;
