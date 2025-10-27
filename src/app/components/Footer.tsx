"use client";

import {
  Box,
  Container,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear(); // ambil tahun sekarang

  return (
    <Box
      sx={{
        backgroundColor: "#136E61",
        py: 6,
      }}
    >
      <Container>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr 1fr",
            },
            gap: 4,
          }}
        >
          {/* Brand Section */}
          <Box>
            <Typography
              variant="h5"
              sx={{
                color: "#fff",
                fontWeight: "bold",
                mb: 2,
              }}
            >
              KnowledgePulse
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#fff",
                mb: 3,
              }}
            >
              Join now to receive personalized recommendations from the full
              Coursera catalog.
            </Typography>
            {/* Social Media Icons */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <IconButton
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor: "transparent",
                  border: "1px solid #fff",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <YouTubeIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Company Links */}
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: "#fff",
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Company
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                About us
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Blog
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Contact us
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Pricing
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Testimonials
              </Link>
            </Box>
          </Box>

          {/* Support Links */}
          <Box>
            <Typography
              variant="h6"
              sx={{
                color: "#fff",
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Support
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Help center
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Terms of service
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Legal
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Privacy policy
              </Link>
              <Link href="#" style={{ color: "#fff", textDecoration: "none" }}>
                Status
              </Link>
            </Box>
          </Box>
        </Box>

        {/* Copyright Section */}
        <Divider sx={{ my: 4, borderColor: "rgba(255, 255, 255, 0.2)" }} />
        <Box sx={{ textAlign: "center" }}>
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
            }}
          >
            @Lms {currentYear}, All rights reserved
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
