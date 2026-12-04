import { Paper, Typography, Box, Divider, Grid, Button } from "@mui/material";
import React from "react";

const Preview = ({resumeData}) => {
  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          p: 3,
         
          fontFamily: "bold",
        }}
      >
        <Typography variant="h6" sx={{ fontFamily: "inherit", m: 1 }}>
          {resumeData?.fullName}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
          Phone: {resumeData?.contactNumber}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
          Email: {resumeData.email}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
          LinkedIn: {resumeData.linkedinLink}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
          Github: {resumeData.githubLink}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
          Location: {resumeData.location}
        </Typography>
        <Divider />
        <Typography
          variant="h5"
          sx={{ fontFamily: "inherit", fontWeight: 500 }}
        >
          Professionl Summary
        </Typography>

        <Typography variant="subtitle1" >
          {resumeData.summary}
        </Typography>
        <Divider />
        <Typography
          variant="h5"
          sx={{ fontFamily: "inherit", fontWeight: 500 }}
        >
          Technical Skils
        </Typography>
        <Box sx={{ fontFamily: "inherit", width:'100%', display:'flex', flexWrap:'wrap', gap:1 }}>
          {resumeData?.skills?.map((each)=>(
            <Button variant="text">{each}</Button>
          ))}
        </Box>
        <Divider />
        <Typography
          variant="h5"
          sx={{ fontFamily: "inherit", fontWeight: 500 }}
        >
          Education
        </Typography>
        <Typography variant="h6" sx={{ fontFamily: "inherit" }}>
          Bachelors&apos;s Degree in {resumeData.degree}
        </Typography>
        <Typography variant="h6" sx={{ fontFamily: "inherit" }}>
          University/College Name: {resumeData.university}
        </Typography>
        <Typography variant="h6" sx={{ fontFamily: "inherit" }}>
          Year of Graduation: {resumeData.year}
        </Typography>
      </Paper>
    </Box>
  );
};

export default Preview;