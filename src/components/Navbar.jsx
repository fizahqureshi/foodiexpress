
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Switch,
  Select,
  MenuItem,
  FormControl,
  Badge,
} from "@mui/material";
import { Link } from "react-router-dom";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useCart } from "../context/CartContext"; // ✅ import hook

const Navbar = ({ mode, toggleMode }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [openDrawer, setOpenDrawer] = useState(false);
  const [location, setLocation] = useState("Karachi (Clifton)");

  // ✅ Hook called unconditionally at top
  const { getCartCount } = useCart();

  const pages = [
    { label: "Home", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Offers", path: "/offers" },
    { label: "Track Order", path: "/track-order" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const handleLocationChange = (event) => setLocation(event.target.value);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: "blur(10px)",
          backgroundColor:
            theme.palette.mode === "dark"
              ? "rgba(30,30,30,0.6)"
              : "rgba(255,255,255,0.3)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
          color: theme.palette.mode === "dark" ? "#fff" : "#000",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Left Section - Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton
              component={Link}
              to="/"
              color="inherit"
              sx={{
                "&:hover": { transform: "scale(1.1)" },
                transition: "0.3s",
              }}
            >
              <RestaurantIcon fontSize="large" />
            </IconButton>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
                color: "rgba(221, 3, 3, 1)",
                fontWeight: "bold",
                "&:hover": { opacity: 0.8 },
              }}
            >
              FoodieXpress
            </Typography>
          </Box>

          {/* Center Nav Links */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2 }}>
              {pages.map((page) => (
                <Button
                  key={page.label}
                  component={Link}
                  to={page.path}
                  sx={{
                    color: "inherit",
                    fontWeight: 500,
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.2)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.2s",
                  }}
                >
                  {page.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Right Section */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/* Location Dropdown */}
              <FormControl
                variant="standard"
                sx={{ minWidth: 180, display: "flex", alignItems: "center" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <LocationOnIcon color="inherit" />
                  <Select
                    value={location}
                    onChange={handleLocationChange}
                    disableUnderline
                    variant="standard"
                    sx={{
                      color: "inherit",
                      "& .MuiSelect-icon": { color: "inherit" },
                      "&:hover": { opacity: 0.8 },
                    }}
                  >
                    <MenuItem value="Karachi (Clifton)">Karachi (Clifton)</MenuItem>
                    <MenuItem value="Karachi (DHA)">Karachi (DHA)</MenuItem>
                    <MenuItem value="Karachi (Bahria Town)">Karachi (Bahria Town)</MenuItem>
                    <MenuItem value="Karachi (Nazimabad)">Karachi (Nazimabad)</MenuItem>
                    <MenuItem value="Karachi (Tariq Road)">Karachi (Tariq Road)</MenuItem>
                  </Select>
                </Box>
              </FormControl>

              {/* Cart Icon with Badge */}
              <IconButton component={Link} to="/cart" color="inherit">
                <Badge badgeContent={getCartCount()} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              {/* Dark/Light Toggle */}
              <IconButton color="inherit" onClick={toggleMode}>
                {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Box>
          )}

          {/* Mobile Menu Icon */}
          {isMobile && (
            <IconButton color="inherit" onClick={() => setOpenDrawer(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            FoodieXpress
          </Typography>

          <List>
            {pages.map((page) => (
              <ListItem
                button
                key={page.label}
                component={Link}
                to={page.path}
                onClick={() => setOpenDrawer(false)}
              >
                <ListItemText primary={page.label} />
              </ListItem>
            ))}

            {/* Location Selector */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" gutterBottom>
                Select Location
              </Typography>
              <FormControl fullWidth>
                <Select value={location} onChange={handleLocationChange} size="small">
                  <MenuItem value="Karachi (Clifton)">Karachi (Clifton)</MenuItem>
                  <MenuItem value="Karachi (DHA)">Karachi (DHA)</MenuItem>
                  <MenuItem value="Karachi (Bahria Town)">Karachi (Bahria Town)</MenuItem>
                  <MenuItem value="Karachi (Nazimabad)">Karachi (Nazimabad)</MenuItem>
                  <MenuItem value="Karachi (Tariq Road)">Karachi (Tariq Road)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Theme toggle */}
            <Box sx={{ display: "flex", alignItems: "center", mt: 3, gap: 1 }}>
              <Switch checked={mode === "dark"} onChange={toggleMode} />
              <Typography>{mode === "dark" ? "Dark" : "Light"} Mode</Typography>
            </Box>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
