"use client";

import {
  Box,
  Container,
  Typography,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "Since implementing KnowledgePluse, our organization has witnessed a remarkable transformation in how we approach learning. The platform's simplicity belies its powerful capabilities, offering a seamless and enjoyable educational experience. The efficiency with which we can now manage courses, track progress, and foster collaboration among learners is truly impressive.",
      author: "Theresa Webb",
      role: "CEO",
    },
    {
      id: 2,
      text: "KnowledgePluse has revolutionized our training programs. The intuitive interface and comprehensive features have made it easy to create and deliver engaging courses that keep our employees motivated and learning.",
      author: "Robert Fox",
      role: "Learning Director",
    },
    {
      id: 3,
      text: "As an educator, I've tried many learning management systems. KnowledgePluse stands out for its user-friendly design and powerful analytics. It's transformed how I track my students' progress.",
      author: "Emma Wilson",
      role: "Senior Instructor",
    },
    {
      id: 4,
      text: "The collaboration features in KnowledgePluse are outstanding. Our team can now work together on courses seamlessly, share insights, and continuously improve our training materials.",
      author: "Michael Chen",
      role: "Training Manager",
    },
  ];

  const handleNext = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentTestimonial];

    return (
    <Box sx={{ py: 8, backgroundColor: "#fff", position: "relative" }}>
      <Container>
        <Box sx={{ maxWidth: "900px", mx: "auto", position: "relative" }}>
          {/* Large decorative quotation marks */}
          <Typography
            variant="h1"
            sx={{
              color: "#E8F6F3",
              fontSize: "120px",
              fontWeight: "bold",
              position: "absolute",
              top: -30,
              left: 0,
              lineHeight: 1,
              zIndex: 0,
            }}
          >
            "
          </Typography>

          {/* Testimonial label */}
          <Typography
            variant="h5"
            sx={{
              color: "#136E61",
              fontWeight: "bold",
              mb: 3,
              position: "relative",
              zIndex: 1,
            }}
          >
            Testimonial
          </Typography>

          {/* Testimonial text */}
          <Typography
            variant="body1"
            sx={{
              color: "#333",
              fontSize: "1.1rem",
              lineHeight: 1.8,
              mb: 4,
              position: "relative",
              zIndex: 1,
            }}
          >
            "{current.text}"
          </Typography>

          {/* Author attribution */}
          <Typography
            variant="h6"
            sx={{
              color: "#136E61",
              fontWeight: "bold",
              mb: 4,
              position: "relative",
              zIndex: 1,
            }}
          >
            {current.author}, {current.author}
          </Typography>

          {/* Next/Prev buttons */}
          <Box display="flex" gap={2} justifyContent="flex-start">
            <IconButton
              onClick={handlePrev}
              size="small"
              sx={{
                backgroundColor: "#E8F6F3",
                color: "#136E61",
                border: "1px solid #136E61",
                borderRadius: 2,
                width: "40px",
                height: "40px",
                "&:hover": {
                  backgroundColor: "#136E61",
                  color: "#fff",
                },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={handleNext}
              size="small"
              sx={{
                backgroundColor: "#E8F6F3",
                color: "#136E61",
                border: "1px solid #136E61",
                borderRadius: 2,
                width: "40px",
                height: "40px",
                "&:hover": {
                  backgroundColor: "#136E61",
                  color: "#fff",
                },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
