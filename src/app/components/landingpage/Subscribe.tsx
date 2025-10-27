"use client";

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";

export default function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <Box
      sx={{
        py: 10,
        backgroundColor: "#E8F6F3",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative semicircle top-right */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "150px",
          height: "150px",
          backgroundColor: "#A8D5CE",
          borderBottomLeftRadius: "100%",
          zIndex: 0,
        }}
      />

      {/* Decorative semicircle bottom-left */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "150px",
          height: "150px",
          backgroundColor: "#A8D5CE",
          borderTopRightRadius: "100%",
          zIndex: 0,
        }}
      />

      <Container sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            maxWidth: "700px",
            mx: "auto",
            textAlign: "center",
          }}
        >
          {/* Title */}
          <Box sx={{ mb: 3, position: "relative", display: "inline-block" }}>
            <Typography
              variant="h3"
              sx={{
                color: "#136E61",
                fontWeight: "bold",
                display: "inline-block",
                mr: 1,
                position: "relative",
              }}
            >
              Subscribe{" "}
              <Box
                component="span"
                sx={{
                  position: "absolute",
                  bottom: "8px",
                  left: 0,
                  right: 0,
                  height: "8px",
                  backgroundColor: "#FFC107",
                  borderRadius: "8px",
                  opacity: 0.8,
                  zIndex: -1,
                }}
              />
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: "#136E61",
                fontWeight: "bold",
                display: "inline-block",
                mr: 1,
                position: "relative",
              }}
            >
              Our{" "}
              <Box
                component="span"
                sx={{
                  position: "absolute",
                  bottom: "8px",
                  left: 0,
                  right: 0,
                  height: "8px",
                  backgroundColor: "#FFC107",
                  borderRadius: "8px",
                  opacity: 0.8,
                  zIndex: -1,
                }}
              />
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: "#136E61",
                fontWeight: "bold",
                display: "inline-block",
              }}
            >
              Newsletter
            </Typography>
          </Box>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              color: "#136E61",
              fontSize: "1.1rem",
              mb: 5,
            }}
          >
            Join now to receive personalized recommendations from the full
            Coursera catalog.
          </Typography>

          {/* Subscribe form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              gap: 2,
              maxWidth: "500px",
              mx: "auto",
            }}
          >
            <TextField
              placeholder="Enter your mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                flex: 1,
                backgroundColor: "#fff",
                borderRadius: 2,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "& fieldset": {
                    borderColor: "#136E61",
                  },
                  "&:hover fieldset": {
                    borderColor: "#136E61",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#136E61",
                  },
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#136E61",
                color: "#fff",
                borderRadius: 2,
                px: 4,
                py: 1.5,
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#0f5a4d",
                },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
