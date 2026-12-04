import React, { useState } from 'react'
import { Grid } from '@mui/material'
import  Form  from "../components/Form"
import  Preview from "../components/Preview"


const MainPage = () => {

  const [resumeData, setResumeData] = useState({
    fullName: "",
    location: "",
    jobRole: "",
    email: "",
    contactNumber: "",
    linkedinLink: "",
    githubLink: "",
    degree: "",
    university: "",
    year: "",
    skills: [],
    summary: "",
  });
  return (
   <Grid sx={{p:6}} container spacing={2}>
    <Grid size={6}>
<Form setResumeData={setResumeData} resumeData={resumeData}/>
    </Grid>
   <Grid size={6}>
   <Preview resumeData={resumeData}/>
   </Grid>
   </Grid>

  
  )
}

export default MainPage
