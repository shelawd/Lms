"use client";

import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SearchIcon from "@mui/icons-material/Search";
import PeopleIcon from "@mui/icons-material/People";

export default function HowKnowledge() {
  const steps = [
    {
      title: "Create your profile",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      icon: <AccountCircleIcon />,
      illustration: (
        <Box sx={{ width: "100%", p: 2 }}>
          <Box
            sx={{
              backgroundColor: "#E8F6F3",
              borderRadius: 2,
              p: 2,
              mb: 2,
              height: "80px",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: "#fff",
                padding: "4px 8px",
                borderRadius: 1,
                fontSize: "0.7rem",
              }}
            >
              <AccountCircleIcon sx={{ fontSize: "1rem", color: "#136E61" }} />
              <Typography sx={{ fontSize: "0.7rem" }}>User profile</Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <Box
                sx={{
                  backgroundColor: "#1877F2",
                  color: "#fff",
                  p: "4px 8px",
                  borderRadius: 1,
                  fontSize: "0.65rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    fontFamily: "Arial",
                  }}
                >
                  f
                </Typography>
                <Typography sx={{ fontSize: "0.65rem" }}>Facebook</Typography>
              </Box>
              <Box
                sx={{
                  backgroundColor: "#fff",
                  border: "1px solid #ccc",
                  p: "4px 8px",
                  borderRadius: 1,
                  fontSize: "0.65rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    color: "#4285F4",
                  }}
                >
                  G
                </Typography>
                <Typography sx={{ fontSize: "0.65rem" }}>Google</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      ),
    },
    {
      title: "Search Courses",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      icon: <SearchIcon />,
      illustration: (
        <Box sx={{ width: "100%", p: 2 }}>
          <Box
            sx={{
              backgroundColor: "#E8F6F3",
              borderRadius: 2,
              p: 2,
              height: "80px",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                padding: "6px 12px",
                borderRadius: 1,
              }}
            >
              <SearchIcon sx={{ fontSize: "1rem", color: "#136E61" }} />
              <Typography sx={{ fontSize: "0.75rem", color: "#999" }}>
                Search Courses
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                padding: "4px 8px",
                borderRadius: 1,
                width: "80%",
              }}
            >
              <SearchIcon sx={{ fontSize: "0.8rem", color: "#136E61" }} />
              <Typography sx={{ fontSize: "0.65rem", color: "#999" }}>
                ux/ui design
              </Typography>
            </Box>
          </Box>
        </Box>
      ),
    },
    {
      title: "Make a Connection",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris",
      icon: <PeopleIcon />,
      illustration: (
        <Box sx={{ width: "100%", p: 2 }}>
          <Box
            sx={{
              backgroundColor: "#E8F6F3",
              borderRadius: 2,
              p: 2,
              height: "80px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              {[1, 2, 3].map((i) => (
                <Box key={i} sx={{ position: "relative" }}>
                  <Box
                    sx={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      border: "2px solid #136E61",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <PeopleIcon sx={{ fontSize: "1rem", color: "#136E61" }} />
                  </Box>
                  {i < 3 && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "100%",
                        width: "20px",
                        height: "1px",
                        backgroundColor: "#136E61",
                      }}
                    />
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: "#fff" }}>
      <Container>
        {/* Title with decorative oval */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Box sx={{ display: "inline-block" }}>
            <Typography
              variant="h4"
              sx={{
                color: "#136E61",
                fontWeight: "bold",
                display: "inline-block",
                mr: 1,
              }}
            >
              How Knowledge
            </Typography>
            <Typography
              variant="h4"
              sx={{
                color: "#136E61",
                fontWeight: "bold",
                display: "inline-block",
                position: "relative",
              }}
            >
              Pulse{" "}
              <Box
                component="span"
                sx={{
                  position: "absolute",
                  border: "2px solid #136E61",
                  borderRadius: "50%",
                  width: "80px",
                  height: "40px",
                  top: "-5px",
                  left: "10px",
                  borderStyle: "dashed",
                }}
              />{" "}
              works
            </Typography>
          </Box>
        </Box>

        {/* Three cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {steps.map((step, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: 3,
                border: "1px solid #136E61",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {/* Illustration */}
                {step.illustration}

                {/* Title */}
                <Typography
                  variant="h6"
                  sx={{
                    color: "#136E61",
                    fontWeight: "bold",
                    mb: 2,
                    mt: 2,
                  }}
                >
                  {step.title}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body2"
                  sx={{ color: "#666", mb: 3, minHeight: "60px" }}
                >
                  {step.description}
                </Typography>

                {/* Get Started Button */}
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#136E61",
                    color: "#fff",
                    borderRadius: 2,
                    textTransform: "none",
                    py: 1,
                    px: 3,
                    "&:hover": {
                      backgroundColor: "#0f5a4d",
                    },
                  }}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
