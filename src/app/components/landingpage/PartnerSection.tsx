import { Box, Container, Stack, Typography } from "@mui/material";

export default function Company() {
  return (
    <Box
      sx={{
        backgroundColor: "#E8F6F3",
        py: 6,
        borderTop: "1px solid #d6eae9",
        borderBottom: "1px solid #d6eae9",
      }}
    >
      <Container maxWidth="lg" sx={{ backgroundColor: "#ffffff", p: 5 }}>
        <Typography
          variant="subtitle1"
          align="center"
          sx={{ color: "#0f5b50", mb: 4, fontWeight: 500 }}
        >
          Join the 2000+ companies we’re already learn with
        </Typography>

        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={6}
          flexWrap="wrap"
          sx={{ gap: { xs: 3, sm: 6 } }}
        >
          <Box
            component="img"
            src="/Airbnb_Logo.png"
            alt="airbnb"
            sx={{ height: 35, opacity: 0.8 }}
          />
          <Box
            component="img"
            src="/Amazon_Logo.png"
            alt="amazon"
            sx={{ height: 35, opacity: 0.8 }}
          />
          <Box
            component="img"
            src="/Fiverr_Logo.png"
            alt="fiverr"
            sx={{ height: 35, opacity: 0.8 }}
          />
        </Stack>
      </Container>
    </Box>
  );
}
