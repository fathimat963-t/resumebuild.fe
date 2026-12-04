import React from "react";
import { Box, Typography } from "@mui/material";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: "red",
        color: "white",
        padding: "40px 5%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 5,
        }}
      >

        <Box sx={{ width: "40%" }}>
          <Typography
            variant="h5"
            sx={{ fontFamily: "serif", fontWeight: "bold", mb: 2 }}
          >
            ResumeBuilder
          </Typography>

          <Typography sx={{ fontFamily: "serif", lineHeight: 1.5 }}>
            An AI Powered Resume Builder is a web application that helps
            users create professional resumes quickly and efficiently using
            artificial intelligence. Traditional resume creation can be
            time-consuming and difficult, especially for freshers who may
            not know the correct format or keywords required for modern
            recruitment systems.
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="h6"
            sx={{ fontFamily: "serif", mb: 2 }}
          >
            Contact Us
          </Typography>

          <Typography sx={{ mb: 1 }}>
            <FaEnvelope /> resumebuilderrrr@gmail.com
          </Typography>

          <Typography sx={{ mb: 2 }}>
            <FaPhone /> 99978656432
          </Typography>

          <Typography variant="h6" sx={{ mb: 1 }}>
            Connect With Us
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <FaInstagram />
            <FaFacebook />
            <FaWhatsapp />
          </Box>
        </Box>

      </Box>

      <Typography
        align="center"
        sx={{ mt: 4, fontFamily: "serif" }}
      >
        Designed & built with using React
      </Typography>

    </Box>
  );
};

export default Footer;