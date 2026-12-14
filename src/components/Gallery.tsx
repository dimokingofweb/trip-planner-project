// src/components/Gallery.tsx
import React from "react";
import PlaceImg from "../assets/Place.jpg";
import niokoloImg from "../assets/niokolo.jpg";
import kermelImg from "../assets/kermel.jpg";
import { Box, Typography } from "@mui/material";

export default function Gallery() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Galerie Photo</Typography>
      <Box sx={{ display: "flex", gap: 2 }}>
        <img src={PlaceImg} alt="Place" style={{ width: 150 }} />
        <img src={niokoloImg} alt="Parc Niokolo-Koba" style={{ width: 200 }} />
        <img src={kermelImg} alt="Marché Kermel" style={{ width: 200 }} />
      </Box>
    </Box>
  );
}
