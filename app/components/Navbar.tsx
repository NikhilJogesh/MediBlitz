"use client";
import React from "react";
import { AppBar, Toolbar, Button, Box, Typography, Stack } from "@mui/material";
import Link from "next/link";

export const Navbar = () => (
  <AppBar position="fixed" elevation={0} sx={{ background: "transparent", boxShadow: "none", zIndex: 10 }}>
    <Toolbar sx={{ justifyContent: "space-between", px: { xs: 1, md: 4 } }}>
      {/* Logo */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "-1px",
            fontFamily: "inherit",
            mr: 2,
            textTransform: "none",
          }}
        >
          stripe
        </Typography>
      </Box>
      {/* Menu */}
      <Stack direction="row" spacing={3} sx={{ flexGrow: 1, justifyContent: "center" }}>
        {[
          { label: "Products", href: "#products" },
          { label: "Solutions", href: "#solutions" },
          { label: "Developers", href: "#developers" },
          { label: "Resources", href: "#resources" },
          { label: "Pricing", href: "#pricing" },
        ].map((item) => (
          <Button key={item.label} href={item.href} component={Link} sx={{ color: "#fff", fontWeight: 500, fontSize: "1rem", textTransform: "none" }}>
            {item.label}
          </Button>
        ))}
      </Stack>
      {/* Actions */}
      <Stack direction="row" spacing={2}>
        <Button sx={{ color: "#fff", fontWeight: 500, textTransform: "none" }}>
          Contact sales
        </Button>
        <Button variant="contained" sx={{ background: "#fff", color: "#000", fontWeight: 700, borderRadius: 2, px: 3, textTransform: "none", boxShadow: "none", '&:hover': { background: "#f5f5f5" } }}>
          Sign in
        </Button>
      </Stack>
    </Toolbar>
  </AppBar>
);
