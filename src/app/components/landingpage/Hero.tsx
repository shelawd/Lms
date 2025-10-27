"use client";

import Image from "next/image";
import { Container, Box, Typography, Button } from "@mui/material";

export default function Hero() {
  return (
    <Box
      sx={{
        backgroundColor: "#E8F6F3",
        py: 8,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
          p: 8,
          backgroundColor: "#093B3B",
          borderRadius: "14px",
        }}
      >
        {/* Kiri: Teks */}
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="h6"
            sx={{ color: "white", fontWeight: 600, mb: 1 }}
          >
            Learning Management System
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "white",
              mb: 2,
              lineHeight: 1.2,
            }}
          >
            Knowledge Meets Innovation
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "white", mb: 4, maxWidth: "500px" }}
          >
            This platform's simplicity belies its powerful capabilities,
            offering a seamless and enjoyable educational experience.
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#136E61",
              color: "white",
              textTransform: "none",
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#0f5b50",
              },
            }}
          >
            Get Started
          </Button>
        </Box>

        {/* Kanan: Gambar */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
            <Image
            src="/image-hero.png"
            alt="Learning illustration"
            width={450}
            height={350}
            style={{
              width: "100%",
              height: "auto",
              maxWidth: "450px",
            }}
            priority 
          />
        </Box>
      </Container>
    </Box>
  );
}
