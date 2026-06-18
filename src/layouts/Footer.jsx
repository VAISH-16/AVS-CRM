import { Box, Typography, Link, Grid, Divider } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Footer() {
  const footerLinks = {
    Product: [
      { label: "Features", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Security", href: "#" },
      { label: "Updates", href: "#" },
    ],
    Company: [
      { label: "About Us", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
    Legal: [
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Disclaimer", href: "#" },
    ],
    Support: [
      { label: "Documentation", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Report Issue", href: "#" },
      { label: "FAQs", href: "#" },
    ],
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        pt: 6,
        pb: 4,
        bgcolor: "#0F766E",
        color: "#FFFFF0",
      }}
    >
      <Box sx={{ px: { xs: 2, sm: 4, lg: 6 }, maxWidth: 1400, mx: "auto" }}>
        {/* Main Footer Content */}
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  fontSize: "1.125rem",
                  mb: 0.5,
                }}
              >
                AVS Prosperity
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#C9A227",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                }}
              >
                Financial Planning CRM
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.6,
                mb: 2,
              }}
            >
              Comprehensive financial planning solutions for families and wealth management professionals.
            </Typography>

            {/* Contact Info */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, fontSize: "0.875rem" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PhoneIcon sx={{ fontSize: 16, color: "#C9A227" }} />
                <Link
                  href="tel:+919876543210"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    "&:hover": { color: "#C9A227" },
                  }}
                >
                  +91 9876 543 210
                </Link>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <EmailIcon sx={{ fontSize: 16, color: "#C9A227" }} />
                <Link
                  href="mailto:support@avsprosperity.com"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    "&:hover": { color: "#C9A227" },
                  }}
                >
                  support@avsprosperity.com
                </Link>
              </Box>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                <LocationOnIcon sx={{ fontSize: 16, color: "#C9A227", mt: 0.25 }} />
                <Typography variant="body2">
                  Mumbai, Maharashtra<br />
                  India
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Link Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <Grid item xs={12} sm={6} md={2.25} key={title}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  mb: 2,
                  color: "#C9A227",
                }}
              >
                {title}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    sx={{
                      fontSize: "0.875rem",
                      color: "rgba(255,255,255,0.8)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                      "&:hover": {
                        color: "#C9A227",
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Divider */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.15)", my: 3 }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            gap: 2,
          }}
        >
          {/* Copyright */}
          <Box>
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              © 2024–2026 AVS Prosperity Consultancy. All rights reserved.
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.6)",
                display: "block",
                mt: 0.5,
              }}
            >
              v1.0.0 • Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
            </Typography>
          </Box>

          {/* Social Links */}
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Link
              href="#"
              sx={{
                color: "rgba(255,255,255,0.8)",
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                transition: "color 0.2s ease",
                "&:hover": { color: "#C9A227" },
              }}
            >
              <LinkedInIcon sx={{ fontSize: 20 }} />
            </Link>
            <Link
              href="#"
              sx={{
                color: "rgba(255,255,255,0.8)",
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                transition: "color 0.2s ease",
                "&:hover": { color: "#C9A227" },
              }}
            >
              <EmailIcon sx={{ fontSize: 20 }} />
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}