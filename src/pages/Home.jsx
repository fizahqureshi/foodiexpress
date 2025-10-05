//  import React from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   Container,
//   useTheme,
//   useMediaQuery,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import heroImage from "../assets/Herobanner.png";

// const Home = () => {
//   const theme = useTheme();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down("md"));

//   return (
//     // <Box
//     //   sx={{
//     //     position: "relative",
//     //     width: "100%",
//     //     height: isMobile ? "70vh" : "90vh",
//     //     backgroundImage: `url(${heroImage})`,
//     //     backgroundSize: "cover",
//     //     backgroundPosition: "center",
//     //     display: "flex",
//     //     alignItems: "center",
//     //     justifyContent: "flex-start",
//     //     color: "#fff",
//     //   }}
//     // >
//     <Box
//   sx={{
//     position: "relative",
//     width: "100%",
//     minHeight: isMobile ? "80vh" : "100vh",
//     backgroundImage: `url(${heroImage})`,
//     backgroundSize: "contain", // show full image
//     backgroundRepeat: "no-repeat",
//     backgroundPosition: "center top", // align to top to fit nicely
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "flex-start",
//     color: "#fff",
//     backgroundColor: "#ff7f00", // fallback to match image color
//   }}
// >

//       {/* Dark overlay to improve contrast on orange background */}
//       <Box
//         sx={{
//           position: "absolute",
//           inset: 0,
//           background:
//             "linear-gradient(90deg, rgba(0,0,0,0.6) 25%, rgba(0,0,0,0.2) 100%)",
//         }}
//       />

//       {/* Hero content */}
//       <Container
//         sx={{
//           position: "relative",
//           zIndex: 2,
//           textAlign: "left",
//           maxWidth: "600px",
//           ml: { xs: 2, sm: 4, md: 8 },
//         }}
//       >
//         {/* Animated Heading */}
//         <Typography
//           variant={isMobile ? "h4" : "h2"}
//           sx={{
//             fontWeight: 800,
//             mb: 2,
//             color: "#fff",
//             animation: "slideIn 1s ease-out",
//             "@keyframes slideIn": {
//               from: { opacity: 0, transform: "translateY(-30px)" },
//               to: { opacity: 1, transform: "translateY(0)" },
//             },
//             textShadow: "2px 2px 10px rgba(0,0,0,0.4)",
//           }}
//         >
//           Your Craving, Our Express..
//         </Typography>

//         {/* Subtext */}
//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: 400,
//             mb: 4,
//             color: "rgba(255,255,255,0.9)",
//             animation: "fadeIn 1.5s ease-in",
//             "@keyframes fadeIn": {
//               from: { opacity: 0 },
//               to: { opacity: 1 },
//             },
//             textShadow: "1px 1px 5px rgba(0,0,0,0.3)",
//           }}
//         >
//           From craving to comfort in minutes..
//         </Typography>

//         {/* Buttons */}
//         <Box
//           sx={{
//             display: "flex",
//             flexDirection: { xs: "column", sm: "row" },
//             gap: 2,
//           }}
//         >
//           {/* Order Now Button */}
//           <Button
//             variant="contained"
//             size="large"
//             onClick={() => navigate("/menu")}
//             sx={{
//               px: 4,
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "50px",
//               backgroundColor: "#ff3b3b",
//               "&:hover": {
//                 backgroundColor: "#ff1f1f",
//                 boxShadow: "0 0 15px rgba(255,59,59,0.7)",
//                 transform: "scale(1.05)",
//               },
//               transition: "all 0.3s ease",
//             }}
//           >
//             Order Now
//           </Button>

//           {/* Browse Menu Button */}
//           <Button
//             variant="outlined"
//             size="large"
//             onClick={() => navigate("/menu")}
//             sx={{
//               px: 4,
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "50px",
//               borderColor: "#fff",
//               color: "#fff",
//               "&:hover": {
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 borderColor: "#ff3b3b",
//                 color: "#ff3b3b",
//                 transform: "scale(1.05)",
//                 boxShadow: "0 0 10px rgba(255,255,255,0.4)",
//               },
//               transition: "all 0.3s ease",
//             }}
//           >
//             Browse Menu
//           </Button>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default Home;

// // import React from "react";
// // import {
// //   Box,
//   Typography,
//   Button,
//   Container,
//   useTheme,
//   useMediaQuery,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import heroImage from "../assets/Herobanner.png"; // ✅ rename file to remove spaces

// const Home = () => {
//   const theme = useTheme();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down("md"));

//   return (
//     <Box
//       sx={{
//         width: "100%",
//         height: isMobile ? "90vh" : "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         position: "relative",
//         overflow: "hidden",
//         background: `url(${heroImage}) no-repeat center center`,
//         backgroundSize: "contain", // ✅ full image visible
//         backgroundColor: "#ff7f00", // fills edges to match
//       }}
//     >
//       {/* Gradient overlay for text readability */}
//       <Box
//         sx={{
//           position: "absolute",
//           inset: 0,
//           background:
//             "linear-gradient(90deg, rgba(0,0,0,0.3) 15%, rgba(0,0,0,0.05) 85%)",
//           zIndex: 1,
//         }}
//       />

//       {/* Content */}
//       <Container
//         sx={{
//           position: "relative",
//           zIndex: 2,
//           textAlign: isMobile ? "center" : "left",
//           color: "#fff",
//           maxWidth: "600px",
//           px: { xs: 2, sm: 4 },
//         }}
//       >
//         <Typography
//           variant={isMobile ? "h4" : "h2"}
//           sx={{
//             fontWeight: 800,
//             mb: 2,
//             textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
//             animation: "fadeInUp 1s ease",
//             "@keyframes fadeInUp": {
//               from: { opacity: 0, transform: "translateY(20px)" },
//               to: { opacity: 1, transform: "translateY(0)" },
//             },
//           }}
//         >
//           Your Craving, Our Express..
//         </Typography>

//         <Typography
//           variant="h6"
//           sx={{
//             fontWeight: 400,
//             mb: 4,
//             color: "rgba(255,255,255,0.9)",
//             textShadow: "1px 1px 4px rgba(0,0,0,0.3)",
//             animation: "fadeIn 1.5s ease",
//             "@keyframes fadeIn": {
//               from: { opacity: 0 },
//               to: { opacity: 1 },
//             },
//           }}
//         >
//           From craving to comfort in minutes..
//         </Typography>

//         <Box
//           sx={{
//             display: "flex",
//             flexDirection: { xs: "column", sm: "row" },
//             gap: 2,
//             justifyContent: isMobile ? "center" : "flex-start",
//           }}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             onClick={() => navigate("/menu")}
//             sx={{
//               px: 4,
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "50px",
//               backgroundColor: "#ff3b3b",
//               "&:hover": {
//                 backgroundColor: "#ff1f1f",
//                 boxShadow: "0 0 15px rgba(255,59,59,0.7)",
//                 transform: "scale(1.05)",
//               },
//               transition: "all 0.3s ease",
//             }}
//           >
//             Order Now
//           </Button>

//           <Button
//             variant="outlined"
//             size="large"
//             onClick={() => navigate("/menu")}
//             sx={{
//               px: 4,
//               py: 1.5,
//               fontWeight: 600,
//               borderRadius: "50px",
//               borderColor: "#fff",
//               color: "#fff",
//               "&:hover": {
//                 backgroundColor: "rgba(255,255,255,0.15)",
//                 borderColor: "#ff3b3b",
//                 color: "#ff3b3b",
//                 transform: "scale(1.05)",
//                 boxShadow: "0 0 10px rgba(255,255,255,0.4)",
//               },
//               transition: "all 0.3s ease",
//             }}
//           >
//             Browse Menu
//           </Button>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default Home;
import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/Herobanner.png";


const Home = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Overlay for contrast */}
      {/* <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(63, 61, 61, 0.55) 10%, rgba(73, 67, 67, 0.35) 60%, rgba(0,0,0,0.6) 100%)",
          zIndex: 1,
        }}
      /> */}

      {/* Content */}
      <Container
        sx={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          maxWidth: "800px",
          px: 2,
          animation: "fadeUp 1.5s ease",
          "@keyframes fadeUp": {
            from: { opacity: 0, transform: "translateY(40px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Beautiful Heading */}
        <Typography
          variant={isMobile ? "h4" : "h2"}
          sx={{
            fontWeight: 900,
            mb: 2,
            lineHeight: 1.2,
            background: "linear-gradient(90deg, #0c0c0cff, #14110dff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "1px",
            textShadow: "0px 0px 15px rgba(0,0,0,0.4)",
            animation: "glowText 3s ease-in-out infinite alternate",
            "@keyframes glowText": {
              from: { textShadow: "0 0 10px rgba(241, 88, 41, 0.97)" },
              to: { textShadow: "0 0 20px rgba(211, 35, 4, 0.9)" },
            },
          }}
        >
          Your Craving, Our Express..
        </Typography>

        {/* Subtext */}
        <Typography
          variant={isMobile ? "body1" : "h6"}
          sx={{
            mb: 4,
            color: "rgba(255,255,255,0.9)",
            textShadow: "0px 0px 10px rgba(0,0,0,0.3)",
            animation: "fadeIn 2s ease",
            "@keyframes fadeIn": {
              from: { opacity: 0 },
              to: { opacity: 1 },
            },
          }}
        >
          From craving to comfort in minutes..
        </Typography>

        {/* Buttons (Centered) */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/menu")}
            sx={{
              px: 4,
              py: 1.5,
              fontWeight: 600,
              borderRadius: "50px",
              backgroundColor: "#ff3b3b",
              "&:hover": {
                backgroundColor: "#ff1f1f",
                boxShadow: "0 0 20px rgba(255,59,59,0.7)",
                transform: "scale(1.05)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Order Now
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate("/menu")}
            sx={{
              px: 4,
              py: 1.5,
              fontWeight: 600,
              borderRadius: "50px",
              borderColor: "#fff",
              color: "#fff",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.15)",
                borderColor: "#ff3b3b",
                color: "#ff3b3b",
                transform: "scale(1.05)",
                boxShadow: "0 0 15px rgba(255,255,255,0.4)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Browse Menu
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
