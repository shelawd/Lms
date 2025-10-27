"use client";

import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function CourseLandingPage() {
  const [value, setValue] = useState(0);
  const [page, setPage] = useState(0);
  const coursesPerPage = 4;

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    setPage(0); // Reset to first page when changing category
  };

  // Daftar kategori
  const categories = [
    "Project Manager",
    "UX/UI Design",
    "Digital Market",
    "Data Scientist",
    "Data Analyst",
    "Front-End Developer",
  ];

  // Data kursus dengan kategori
  const courses = [
    {
      id: 1,
      title: "Agile Project Management",
      teacher: "Theresa Webb",
      role: "Project Manager",
      rating: 4.8,
      reviews: "21k reviews",
      image:
        "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80",
      category: "Project Manager",
    },
    {
      id: 2,
      title: "Leadership in Project Teams",
      teacher: "Wade Warren",
      role: "Project Manager",
      rating: 4.7,
      reviews: "15k reviews",
      image:
        "https://images.unsplash.com/photo-1581091012184-7e0cdfbb6790?w=800&q=80",
      category: "Project Manager",
    },
    {
      id: 3,
      title: "Google UX/UI Analytics",
      teacher: "Theresa Webb",
      role: "UX/UI designer",
      rating: 4.8,
      reviews: "44k reviews",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
      category: "UX/UI Design",
    },
    {
      id: 4,
      title: "Figma for Beginners",
      teacher: "Courtney Henry",
      role: "UX/UI designer",
      rating: 4.9,
      reviews: "50k reviews",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      category: "UX/UI Design",
    },
    {
      id: 5,
      title: "Social Media Marketing",
      teacher: "Esther Howard",
      role: "Digital Marketer",
      rating: 4.8,
      reviews: "33k reviews",
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
      category: "Digital Market",
    },
    {
      id: 6,
      title: "SEO Fundamentals",
      teacher: "Albert Flores",
      role: "Digital Marketer",
      rating: 4.6,
      reviews: "22k reviews",
      image:
        "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=800&q=80",
      category: "Digital Market",
    },
    {
      id: 7,
      title: "Data Science with Python",
      teacher: "Arlene McCoy",
      role: "Data Scientist",
      rating: 4.9,
      reviews: "60k reviews",
      image:
        "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=800&q=80",
      category: "Data Scientist",
    },
    {
      id: 8,
      title: "Machine Learning Basics",
      teacher: "Bessie Cooper",
      role: "Data Scientist",
      rating: 4.8,
      reviews: "58k reviews",
      image:
        "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=800&q=80",
      category: "Data Scientist",
    },
    {
      id: 9,
      title: "Business Data Analysis",
      teacher: "Jenny Wilson",
      role: "Data Analyst",
      rating: 4.7,
      reviews: "38k reviews",
      image:
        "https://images.unsplash.com/photo-1591696331115-6c9ad0509d5d?w=800&q=80",
      category: "Data Analyst",
    },
    {
      id: 10,
      title: "Power BI for Beginners",
      teacher: "Guy Hawkins",
      role: "Data Analyst",
      rating: 4.9,
      reviews: "41k reviews",
      image:
        "https://images.unsplash.com/photo-1560264418-c4445382edbc?w=800&q=80",
      category: "Data Analyst",
    },
    {
      id: 11,
      title: "React for Beginners",
      teacher: "Jacob Jones",
      role: "Front-End Developer",
      rating: 4.8,
      reviews: "49k reviews",
      image:
        "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=800&q=80",
      category: "Front-End Developer",
    },
    {
      id: 12,
      title: "Building Websites with Next.js",
      teacher: "Devon Lane",
      role: "Front-End Developer",
      rating: 4.9,
      reviews: "52k reviews",
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80",
      category: "Front-End Developer",
    },
  ];

  // Filter kursus berdasarkan kategori yang dipilih
  const filteredCourses = courses.filter(
    (course) => course.category === categories[value]
  );

  // Calculate pagination
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const paginatedCourses = filteredCourses.slice(
    page * coursesPerPage,
    (page + 1) * coursesPerPage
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
    <Box sx={{ backgroundColor: "#E8F6F3", py: 4 }}>
      <Container>
        {/* Judul */}
        <Typography
          variant="h4"
          sx={{
            color: "#136E61",
            fontWeight: "bold",
            textAlign: "left",
            mb: 2,
            fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
          }}
        >
          Launch a new career in as little as 6 months
        </Typography>

        {/* Tabs kategori */}
        <Tabs
          value={value}
          onChange={handleChange}
          textColor="inherit"
          indicatorColor="secondary"
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: "1px solid rgba(0,0,0,0.1)",
            "& .MuiTab-root": { 
              color: "#136E61", 
              fontWeight: 500,
              fontSize: '0.85rem',
              minHeight: '48px',
              padding: '8px 16px'
            },
            mb: 2,
          }}
        >
          {categories.map((cat, index) => (
            <Tab key={index} label={cat} />
          ))}
        </Tabs>

        {/* Grid kartu kursus */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)'
            },
            gap: 1.5
          }}
        >
          {paginatedCourses.map((course) => (
            <Card key={course.id} sx={{ borderRadius: 2, boxShadow: 1, maxWidth: '100%' }}>
              <CardMedia
                component="img"
                image={course.image}
                alt={course.title}
                sx={{ 
                  width: '100%',
                  height: '120px',
                  objectFit: 'cover' 
                }}
              />
              <CardContent sx={{ p: 1 }}>
                <Box display="flex" alignItems="center" gap={0.75} mb={0.75}>
                  <Avatar sx={{ width: 20, height: 20 }} />
                  <Box>
                    <Typography variant="caption" fontWeight="bold" sx={{ fontSize: '0.65rem', lineHeight: 1.2 }}>
                      {course.teacher}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.55rem', display: 'block', lineHeight: 1 }}>
                      {course.role}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body2" fontWeight="bold" mb={0.25} sx={{ fontSize: '0.7rem', lineHeight: 1.3 }}>
                  {course.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" mb={0.5} sx={{ fontSize: '0.6rem', lineHeight: 1.2 }}>
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </Typography>

                <Typography variant="caption" fontWeight={500} sx={{ fontSize: '0.65rem' }}>
                  ⭐ {course.rating} &nbsp; ({course.reviews})
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Pagination buttons */}
        <Box display="flex" gap={1} mt={2}>
          <IconButton
            onClick={handlePrev}
            disabled={page === 0}
            size="small"
            sx={{
              backgroundColor: "#E8F6F3",
              color: "#136E61",
              border: "1px solid #136E61",
              borderRadius: 2,
              width: '36px',
              height: '36px',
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
              backgroundColor: "#E8F6F3",
              color: "#136E61",
              border: "1px solid #136E61",
              borderRadius: 2,
              width: '36px',
              height: '36px',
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
