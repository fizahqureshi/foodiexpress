import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Rating,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Star } from "@mui/icons-material";
import { useCart } from "../context/CartContext";

// ✅ Using always-visible public image URLs (unsplash)
const menuData = {
  Special: [
    {
      id: "special-1",
      name: "Chef’s Special Burger",
      description: "Juicy beef patty with chipotle mac & cheese and secret sauce.",
      price: 550,
      rating: 4.6,
      image: "https://www.unileverfoodsolutions.com.au/dam/global-ufs/mcos/anz/calcmenu/recipe/killer-recipes-update/chipotle-mac-and-cheese-beef-burger_main-header.jpg",
    },
    {
      id: "special-2",
      name: "Grilled Chicken Platter",
      description: "Grilled chicken served with veggies and rice.",
      price: 650,
      rating: 4.8,
      image: "https://mealpractice.b-cdn.net/35268983783559168/persian-saffron-chicken-with-basmati-rice-and-grilled-vegetables-bprpvZvM8W.webp",
    },
    {
      id: "special-3",
      name: "BBQ Combo",
      description: "Tender BBQ mix served with coleslaw.",
      price: 800,
      rating: 4.7,
      image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Barbeque-Kebab-750x750.jpg",
    },
    {
      id: "special-4",
      name: "Chef’s Special Pasta",
      description: "Creamy alfredo pasta with grilled chicken.",
      price: 600,
      rating: 4.5,
      image: "https://www.justspices.co.uk/media/opti_image/webp/recipe/resized/510x510/recipe/chicken-alfredo.webp",
    },
  ],

  Nashta: [
    {
      id: "nashta-1",
      name: "Halwa Puri",
      description: "Traditional breakfast served with chana and achar.",
      price: 250,
      rating: 4.7,
      image: "https://foodaazz.com/wp-content/uploads/2023/11/Halwa-Puri-1.png",
    },
    {
      id: "nashta-2",
      name: "Omelette Deluxe",
      description: "Fluffy omelette with cheese and toast.",
      price: 300,
      rating: 4.5,
      image: "https://www.wellplated.com/wp-content/uploads/2024/05/Denver-Omelette-Recipe.jpg",
    },
    {
      id: "nashta-3",
      name: "Pancake Stack",
      description: "Sweet pancakes served with honey and berries.",
      price: 350,
      rating: 4.6,
      image: "https://eggs.ca/wp-content/uploads/2024/06/fluffy-pancakes-1664x832-1-1440x720.jpg",
    },
    {
      id: "nashta-4",
      name: "Paratha Roll",
      description: "Stuffed paratha with egg and chicken filling.",
      price: 280,
      rating: 4.3,
      image: "https://www.chefkunalkapur.com/wp-content/uploads/2023/08/egg-roll-RECIPE-1300x731.jpg?v=1692551048",
    },
  ],

  Desi: [
    {
      id: "desi-1",
      name: "Chicken Biryani",
      description: "Fragrant rice with spiced chicken.",
      price: 600,
      rating: 4.9,
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/01/Chicken-Biryani.jpg",
    },
    {
      id: "desi-2",
      name: "Beef Karahi",
      description: "Traditional spicy beef karahi.",
      price: 850,
      rating: 4.8,
      image: "https://rookiewithacookie.com/wp-content/uploads/2020/03/IMG_2108-1-1024x576.jpg",
    },
    {
      id: "desi-3",
      name: "Daal Tarka",
      description: "Yellow lentils with ghee and garlic tempering.",
      price: 350,
      rating: 4.6,
      image: "https://sandhyahariharan.co.uk/wp-content/uploads/2021/06/red-lentils-tarka-dal-1.jpg",
    },
    {
      id: "desi-4",
      name: "Mutton Handi",
      description: "Rich and creamy mutton curry.",
      price: 950,
      rating: 4.8,
      image: "https://www.unileverfoodsolutions.pk/dam/global-ufs/mcos/meps/pakistan/calcmenu/recipes/PK-recipes/chicken-&-other-poultry-dishes/darbari-malai-handi/main-header.jpg/jcr:content/renditions/cq5dam.thumbnail.desktop.jpeg",
    },
  ],

  Burgers: [
    {
      id: "burger-1",
      name: "Zinger Burger",
      description: "Crispy chicken fillet with mayo and lettuce.",
      price: 400,
      rating: 4.5,
      image: "https://fillicafepk.com/wp-content/uploads/2023/12/zinger-burgerpsd-800x631.jpg",
    },
    {
      id: "burger-2",
      name: "Cheese Burger",
      description: "Classic burger with melted cheddar cheese.",
      price: 420,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1590080875831-3a5a729d0f45",
    },
    {
      id: "burger-3",
      name: "Smokey BBQ Burger",
      description: "Loaded with BBQ sauce and caramelized onions.",
      price: 480,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1565958011705-44e211b707e7",
    },
    {
      id: "burger-4",
      name: "Double Patty Burger",
      description: "Two patties, double cheese, maximum flavor.",
      price: 550,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d0",
    },
  ],

  Pizza: [
    {
      id: "pizza-1",
      name: "Pepperoni Pizza",
      description: "Loaded with cheese and pepperoni slices.",
      price: 750,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1601924928383-9a9419c77b29",
    },
    {
      id: "pizza-2",
      name: "Veggie Supreme",
      description: "Topped with bell peppers, olives, and mushrooms.",
      price: 700,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65",
    },
    {
      id: "pizza-3",
      name: "Chicken Fajita Pizza",
      description: "Zesty chicken with onions and peppers.",
      price: 800,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1604382354936-07c5b3b1a7ff",
    },
    {
      id: "pizza-4",
      name: "Cheese Lovers",
      description: "Extra cheese on a crispy crust.",
      price: 720,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1548365328-5c8f83f972b0",
    },
  ],

  Grilled: [
    {
      id: "grilled-1",
      name: "Grilled Fish",
      description: "Lemon butter grilled fish fillet.",
      price: 550,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1617196037303-3e6e1f2a7c1d",
    },
    {
      id: "grilled-2",
      name: "Chicken Steak",
      description: "Grilled chicken with creamy sauce.",
      price: 700,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    },
    {
      id: "grilled-3",
      name: "Beef Steak",
      description: "Tender beef steak with pepper sauce.",
      price: 900,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1606813902941-42d4b70aa3c2",
    },
  ],

  "Noodles & Pasta": [
    {
      id: "noodle-1",
      name: "Chicken Chowmein",
      description: "Stir-fried noodles with chicken and veggies.",
      price: 500,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1603133872878-684f6fcf857b",
    },
    {
      id: "noodle-2",
      name: "White Sauce Pasta",
      description: "Creamy Alfredo pasta.",
      price: 550,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1612874742237-6521b23b3277",
    },
    {
      id: "noodle-3",
      name: "Spicy Thai Noodles",
      description: "Hot and flavorful noodles with peanuts.",
      price: 600,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1617196037303-3e6e1f2a7c1d",
    },
  ],

  "Wraps & Sandwiches": [
    {
      id: "wrap-1",
      name: "Chicken Wrap",
      description: "Grilled chicken in tortilla wrap.",
      price: 400,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a",
    },
    {
      id: "wrap-2",
      name: "Club Sandwich",
      description: "Triple-decker sandwich with fries.",
      price: 450,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1579634480262-f8166b7da889",
    },
    {
      id: "wrap-3",
      name: "Shawarma Roll",
      description: "Juicy chicken shawarma in pita bread.",
      price: 380,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f",
    },
  ],

  Fried: [
    {
      id: "fried-1",
      name: "Crispy Fries",
      description: "Golden and crispy potato fries.",
      price: 250,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
    },
    {
      id: "fried-2",
      name: "Fried Chicken",
      description: "Crispy golden fried chicken pieces.",
      price: 500,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1604503468506-9c2be8f9aeb2",
    },
    {
      id: "fried-3",
      name: "Onion Rings",
      description: "Deep-fried onion rings with dip.",
      price: 300,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1617196037303-3e6e1f2a7c1d",
    },
  ],

  "Starters & Appetizers": [
    {
      id: "starter-1",
      name: "Golgappy",
      description: "Tangy water-filled puris with chickpeas.",
      price: 200,
      rating: 4.8,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFKDqDc0Wd25UJznrcfWfFKgGwGU4YzDAYOQ&s",
    },
    {
      id: "starter-2",
      name: "Samosa Plate",
      description: "Crispy fried samosas served with chutney.",
      price: 150,
      rating: 4.6,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWS4Y_TfBCD7g_BNyqoo4HPoQOIIWwNRzojQ&s",
    },
    {
      id: "starter-3",
      name: "Pakora Mix",
      description: "Assorted veggie fritters with sauce.",
      price: 180,
      rating: 4.5,
      image: "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2019/1/07/0/FNK_Mixed-Vegetable-Pakoras_s4x3.jpg.rend.hgtvcom.1280.960.suffix/1546894450671.webp",
    },
  ],

  "Drinks & Desserts": [
    {
      id: "drink-1",
      name: "Cold Coffee",
      description: "Refreshing iced coffee with milk foam.",
      price: 250,
      rating: 4.6,
      image: "https://mytastycurry.com/wp-content/uploads/2020/04/Cafe-style-cold-coffee-with-icecream.jpg",
    },
    {
      id: "drink-2",
      name: "Chocolate Shake",
      description: "Thick chocolate shake topped with cream.",
      price: 300,
      rating: 4.7,
      image: "https://cookilicious.com/wp-content/uploads/2025/01/Brownie-Milkshake-Recipe-20-scaled.jpg",
    },
    {
      id: "drink-3",
      name: "Strawberry Sundae",
      description: "Ice cream sundae with strawberry syrup.",
      price: 350,
      rating: 4.8,
      image: "https://realfood.tesco.com/media/images/RFO-1400x919-Strawberry-sharing-sundae-12692ed4-8c60-4366-847f-a73c945801fc-0-1400x919.jpg",
    },
  ],
};

const Menu = () => {
  const [selectedTab, setSelectedTab] = useState("Special");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
    addToCart(item);
    alert(`✅ ${item.name} added to cart! Go to cart to checkout.`);
  };

  const categories = Object.keys(menuData).map((key) => ({ label: key }));

  return (
    <Box sx={{ pt: { xs: 8, md: 10 }, px: { xs: 2, md: 6 } }}>
      {/* ===== Banner ===== */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #f19a36ff, #f7b531ff)",
          color: "#fff",
          py: { xs: 6, md: 8 },
          textAlign: "center",
        }}
      >
        <Typography variant={isMobile ? "h4" : "h3"} sx={{ fontWeight: 900, mb: 1 }}>
          Our Delicious Menu
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          Explore categories of freshly made dishes curated just for you!
        </Typography>
      </Box>

      {/* ===== Category Tabs ===== */}
      <Tabs
        value={selectedTab}
        onChange={(e, val) => setSelectedTab(val)}
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        sx={{
          backgroundColor: theme.palette.background.default,
          position: "sticky",
          top: 64,
          zIndex: 2,
          borderBottom: "1px solid rgba(0,0,0,0.1)",
          "& .MuiTab-root": { textTransform: "none", fontWeight: 600, minHeight: 60 },
          "& .Mui-selected": { color: "#ff3b3b" },
          "& .MuiTabs-indicator": { backgroundColor: "#ff3b3b" },
        }}
      >
        {categories.map((cat) => (
          <Tab key={cat.label} label={cat.label} value={cat.label} />
        ))}
      </Tabs>

      {/* ===== Category Section ===== */}
      <Box sx={{ py: 5 }}>
        <Typography
          variant={isMobile ? "h5" : "h4"}
          align="center"
          sx={{ fontWeight: 800, mb: 4, color: "#f19d3dff" }}
        >
          {selectedTab} Category
        </Typography>

        <Grid container spacing={3}>
          {menuData[selectedTab]?.map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardMedia component="img" height="200" image={item.image} alt={item.name} />
                <CardContent>
                  <Typography variant="h6" fontWeight={700}>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {item.description}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={600}>
                    PKR {item.price}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                    <Rating
                      value={item.rating}
                      precision={0.1}
                      readOnly
                      icon={<Star fontSize="inherit" />}
                      emptyIcon={<Star fontSize="inherit" />}
                      sx={{ color: "#ebff3bff" }}
                    />
                    <Typography variant="body2" sx={{ ml: 0.5 }}>
                      ({item.rating})
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => handleAddToCart(item)}
                    sx={{
                      backgroundColor: "#f19d3dff",
                      color: "#fff",
                      fontWeight: 600,
                      "&:hover": { backgroundColor: "#d48425" },
                    }}
                  >
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Menu;
