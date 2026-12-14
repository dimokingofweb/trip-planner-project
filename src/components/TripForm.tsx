import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";

interface TripFormProps {
  onSubmit: (data: { title: string; destination: string }) => void;
}

const TripForm: React.FC<TripFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !destination) return;
    onSubmit({ title, destination });
    setTitle("");
    setDestination("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <TextField label="Titre" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <TextField label="Destination" value={destination} onChange={(e) => setDestination(e.target.value)} required />
      <Button type="submit" variant="contained">
        Ajouter
      </Button>
    </Box>
  );
};

export default TripForm;
