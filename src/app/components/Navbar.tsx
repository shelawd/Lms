"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { styled, alpha } from "@mui/material/styles";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Link from "next/link";

const pages = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "Pages", href: "/pages" },
  { name: "About", href: "/about" },
];

// Search bar styling
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha("#136E61", 0.05),
  "&:hover": {
    backgroundColor: alpha("#136E61", 0.1),
  },
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(2),
    marginRight: theme.spacing(2),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#136E61",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "#136E61",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    fontSize: "0.875rem",
    [theme.breakpoints.up("sm")]: {
      width: "18ch",
      "&:focus": {
        width: "24ch",
      },
    },
    [theme.breakpoints.up("md")]: {
      width: "20ch",
      "&:focus": {
        width: "26ch",
      },
    },
  },
}));

export default function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [isSignedIn, setIsSignedIn] = React.useState(false);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleSignIn = () => setIsSignedIn(true);
  const handleSignOut = () => setIsSignedIn(false);

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#E8F6F3",
        color: "#136E61",
        boxShadow: "none",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar 
          disableGutters
          sx={{ 
            gap: { xs: 1, sm: 2 },
            px: { xs: 1, sm: 2 }
          }}
        >
          {/* Logo Desktop*/}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            href="/"
            sx={{
              mr: { xs: 1, sm: 2 },
              display: { xs: "none", md: "flex" },
              fontWeight: 700,
              color: "#136E61",
              textDecoration: "none",
              fontSize: { sm: "1.25rem", md: "1.5rem" },
            }}
          >
            LMS
          </Typography>

          {/* Menu Mobile */}
          <Box sx={{ flexGrow: 0, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="medium"
              aria-label="menu"
              onClick={handleOpenNavMenu}
              sx={{ color: "#136E61" }}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ 
                display: { xs: "block", md: "none" },
                mt: "8px",
              }}
            >
              {pages.map((page) => (
                <MenuItem key={page.name} onClick={handleCloseNavMenu}>
                  <Typography
                    textAlign="center"
                    component={Link}
                    href={page.href}
                    sx={{
                      color: "#136E61",
                      fontWeight: 500,
                      textTransform: "none",
                      fontSize: "0.875rem",
                    }}
                  >
                    {page.name}
                  </Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Logo Mobile */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            href="/"
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
              fontWeight: 700,
              color: "#136E61",
              textDecoration: "none",
              fontSize: "1.25rem",
              mx: 1,
            }}
          >
            LMS
          </Typography>

          {/* Search Bar - Hidden on mobile */}
          <Search sx={{ display: { xs: "none", sm: "flex", md: "flex" }, justifyContent: "center" }}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search courses..."
              inputProps={{ "aria-label": "search" }}
            />
          </Search>

          {/* Menu Desktop */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, justifyContent: "end" }}>
            {pages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                href={page.href}
                sx={{
                  my: 2,
                  color: "#136E61",
                  display: "block",
                  fontWeight: 500,
                  textTransform: "none",
                  fontSize: "0.9rem",
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>

          {/* Sign In / Profile */}
          {isSignedIn ? (
            <Box sx={{ flexGrow: 0 }}>
              <IconButton 
                onClick={handleSignOut} 
                sx={{ color: "#136E61" }}
                size="small"
              >
                <AccountCircleIcon />
              </IconButton>
            </Box>
          ) : (
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#136E61",
                color: "white",
                textTransform: "none",
                fontSize: { xs: "0.75rem", sm: "0.875rem" },
                px: { xs: 1, sm: 2 },
                "&:hover": {
                  backgroundColor: "#0f5b50",
                },
              }}
              onClick={handleSignIn}
            >
              Sign In
            </Button>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
