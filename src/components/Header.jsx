import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { IoDocumentTextOutline } from "react-icons/io5";
import Tooltip from "@mui/material/Tooltip";


import React from "react";
import { Link } from "react-router-dom";
import { Stack } from "@mui/material";

const Header = () => {
  return (
    <Box>
      <AppBar position="static" sx={{ backgroundColor: "red" }}>
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" sx={{ mr: 2 }}>
            <IoDocumentTextOutline />
          </IconButton>

          <Typography
            variant="h5"
            component="h1"
            sx={{
              flexGrow: 1,
              fontFamily: "serif",
              fontWeight: "bold",
            }}
          >
            ResumeBuilder
          </Typography>

<Stack direction={'row'} spacing={5} sx={{alignItems:'center'}}> 
  <Link style={{textDecoration:"none",color:"white",fontWeight:"bold"}} to={"/downloads"}>AllDownloads</Link>
   <Link style={{textDecoration:"none",color:"white",fontWeight:"bold"}} to={"/resumes"}>AllResumes</Link>

          <Tooltip sx={{color:"white"}}
            title="An AI rBuilder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the AI Powered Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can select templates, edit content, preview their resume, and download it in formats such as PDF."
            placement="bottom-start"
          >
            <Button>About Us</Button>
          </Tooltip>
         </Stack>
        </Toolbar>
      </AppBar>
      
    </Box>
  );
};

export default Header;