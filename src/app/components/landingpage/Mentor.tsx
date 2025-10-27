"use client";

import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function Mentor() {
  const [page, setPage] = useState(0);
  const mentorsPerPage = 4;

  const mentors = [
    {
      id: 1,
      name: "Darrell Steward",
      profession: "UX/UI designer",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.8,
      reviews: "44k reviews",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 2,
      name: "Kathryn Murphy",
      profession: "Data Scientist",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.9,
      reviews: "52k reviews",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 3,
      name: "Brooklyn Simmons",
      profession: "Data Analysis",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.7,
      reviews: "38k reviews",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    },
    {
      id: 4,
      name: "Esther Howard",
      profession: "UX/UI designer",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.8,
      reviews: "41k reviews",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80",
    },
    {
      id: 5,
      name: "Cameron Williamson",
      profession: "Front-End Developer",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.9,
      reviews: "55k reviews",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    },
    {
      id: 6,
      name: "Jane Cooper",
      profession: "Project Manager",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      rating: 4.8,
      reviews: "48k reviews",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(mentors.length / mentorsPerPage);
  const paginatedMentors = mentors.slice(
    page * mentorsPerPage,
    (page + 1) * mentorsPerPage
  );

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#E8F6F3", position: "relative" }}>
      {/* Decorative quarter-circle in top-right */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "150px",
          height: "150px",
          backgroundColor: "#136E61",
          borderBottomLeftRadius: "100%",
          zIndex: 0,
        }}
      />
      
      <Container sx={{ position: "relative", zIndex: 1 }}>
        {/* Title */}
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
              Meet our professional{" "}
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
              mentors
              <Box
                component="span"
                sx={{
                  position: "absolute",
                  border: "2px solid #136E61",
                  borderRadius: "50%",
                  width: "90px",
                  height: "45px",
                  top: "-5px",
                  left: "5px",
                  borderStyle: "dashed",
                }}
              />
              .
            </Typography>
          </Box>
        </Box>

        {/* Mentor Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
          {paginatedMentors.map((mentor) => (
            <Card
              key={mentor.id}
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                backgroundColor: "#fff",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 0 }}>
                {/* Avatar */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    pt: 3,
                    pb: 2,
                  }}
                >
                  <Avatar
                    src={mentor.image}
                    alt={mentor.name}
                    sx={{
                      width: 120,
                      height: 120,
                      border: "4px solid #E8F6F3",
                    }}
                  />
                </Box>

                {/* Content */}
                <Box sx={{ px: 2, pb: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      color: "#136E61",
                      fontWeight: "bold",
                      mb: 0.5,
                      textAlign: "center",
                    }}
                  >
                    {mentor.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#666",
                      mb: 2,
                      textAlign: "center",
                    }}
                  >
                    {mentor.profession}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#999",
                      mb: 2,
                      textAlign: "center",
                      display: "block",
                      fontSize: "0.75rem",
                    }}
                  >
                    {mentor.description}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#136E61",
                      fontWeight: 500,
                      textAlign: "center",
                      fontSize: "0.9rem",
                    }}
                  >
                    ⭐ {mentor.rating} &nbsp; ({mentor.reviews})
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Pagination buttons */}
        <Box display="flex" gap={1} mt={4}>
          <IconButton
            onClick={handlePrev}
            disabled={page === 0}
            size="small"
            sx={{
              backgroundColor: "#fff",
              color: "#136E61",
              border: "1px solid #136E61",
              borderRadius: 2,
              width: "36px",
              height: "36px",
              "&:hover": {
                backgroundColor: "#136E61",
                color: "#fff",
              },
              "&.Mui-disabled": {
                backgroundColor: "#E8F6F3",
                color: "#136E61",
                opacity: 0.5,
              },
            }}
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            size="small"
            sx={{
              backgroundColor: "#fff",
              color: "#136E61",
              border: "1px solid #136E61",
              borderRadius: 2,
              width: "36px",
              height: "36px",
              "&:hover": {
                backgroundColor: "#136E61",
                color: "#fff",
              },
              "&.Mui-disabled": {
                backgroundColor: "#E8F6F3",
                color: "#136E61",
                opacity: 0.5,
              },
            }}
          >
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
