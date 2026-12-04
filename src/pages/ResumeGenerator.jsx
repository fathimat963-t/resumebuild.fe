import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { IoIosDocument } from "react-icons/io";
import { FaDownload } from "react-icons/fa";
import { Link } from "react-router-dom";


const Resumegenerator = () => {
  return (
    <Box sx={{ width: "100%", p: 3 }}>
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          m: 5,
          fontWeight: "bold",
          fontFamily: "Roboto Slab, serif",
        }}
      >
        Create an ATS Friendly Resume in Minutes with AI
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          mt: 5,
        }}
      >
        <Box
          sx={{
            width: "35%",
            height: 250,
            p: 4,
            textAlign: "center",
            boxShadow: 3,
            borderRadius: 2,
          }}
        >
          <IoIosDocument style={{color:"blue",marginBottom:5,fontSize:40}} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              mt: 2,
              fontFamily: "Roboto Slab, serif",
            }}
          >
            Add Your Details
          </Typography>

          <Typography sx={{ mt: 1, fontSize: 18 }}>
            Our AI will generate Skills & Summary
          </Typography>

          <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
            Step 1
          </Typography>
        </Box>

        <Box
          sx={{
            width: "35%",
            height: 250,
            p: 4,
            textAlign: "center",
            boxShadow: 3,
            borderRadius: 2,
          }}
        >
          <FaDownload style={{color:"red",marginBottom:5,fontSize:40}} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              mt: 2,
              fontFamily: "Roboto Slab, serif",
            }}
          >
            Download your Resume
          </Typography>

          <Typography sx={{ mt: 1, fontSize: 18 }}>
            Download PDF and start applying
          </Typography>

          <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold" }}>
            Step 2
          </Typography>
        </Box>
      </Box>

      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Link to={'/form'}
          variant="contained"
         
        >
          LET'S START
        </Link>
      </Box>
    </Box>
  );
};

export default Resumegenerator;