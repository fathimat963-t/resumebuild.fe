import React from "react";
import { Box, Typography, Button } from "@mui/material";
import {Link} from "react-router-dom"



const Home = () => {
  return (
    <Box>

      
      <Box
        sx={{
          height: "100vh",
          backgroundImage: `url("https://ai-r-builder-dec25.vercel.app/landing.png")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(150, 145, 135, 0.6)",
            padding: 5,
            textAlign: "center",
            maxWidth: "530px",
            mt:10,
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: "bold", mb:1,lineHeight:1.5  }}
          >
            Designed To Get Hired. Your Skills, Your Story, Your Next Job - All
            In One.
          </Typography>

          <Link to="/generate"
            variant="contained"
            sx={{
              backgroundColor: "#7A8252",
              color: "white",
              mt: 1,
              "&:hover": { backgroundColor: "#626B3F" },
            }}
          >
            Make Your RESUME with AI
          </Link>
        </Box>
      </Box>

      {/* About Section */}
      <Box sx={{ backgroundColor: "white", py: 7, px: 5 }}>
        <Typography
          variant="h3"
          sx={{ textAlign: "center", fontWeight: "bold", mb: 5 }}
        >
          What's AI rBuilder
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly",
            gap: 5,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ width: { xs: "100%", md: "40%" } }}>
            <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2 ,fontSize:18 }}>
              An AI rBuilder is a web application that helps users create
              professional resumes quickly and efficiently using artificial
              intelligence. Traditional resume creation can be time-consuming
              and difficult, especially for freshers who may not know the
              correct format or keywords required for modern recruitment
              systems.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2,fontSize:18 }}>
              The system can suggest job-specific keywords, professional
              summaries, and skill recommendations to make the resume more
              effective and ATS (Applicant Tracking System) friendly.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2, fontSize:18 }}>
              The main goal of the AI rBuilder is to simplify the resume
              creation process and help job seekers build professional,
              well-structured resumes in a few minutes. Users can edit content,
              preview their resume, and download it in formats such as PDF.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7,fontSize:18 }}>
              This type of system is especially useful for students and fresh
              graduates, who want to create high-quality resumes that increase
              their chances of getting shortlisted for job interviews.
            </Typography>
          </Box>

          <Box
            component="img"
            src="https://ai-r-builder-dec25.vercel.app/resume.png"
            alt="Resume preparation"
            sx={{
              width: { xs: "100%", md: "38%" },
              height: 450,
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>

      {/* Testimony Section */}
      <Box sx={{ backgroundColor: "white", py: 7, px: 5 }}>
        <Typography
          variant="h3"
          sx={{ textAlign: "center", fontWeight: "bold", mb: 6 }}
        >
          Testimony
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly",
            gap: 5,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ width: { xs: "100%", md: "40%" } }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
              Trusted by professionals worldwide.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2, fontSize:18 }}>
              At AI rBuilder, we don't just help you create resumes – we help
              you land the job. Whether you're a seasoned professional or just
              starting out, our tools are designed to get results.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 2, fontSize:18 }}>
              Our AI-powered tools help users create professional resumes
              quickly and easily with job-specific suggestions.
            </Typography>

            <Typography variant="body1" sx={{ lineHeight: 1.7,fontSize:18 }}>
              Join thousands of job-seekers who want to build their careers
              with a resume that truly stands out.
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: "100%", md: "38%" },
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 2,
            }}
          >
            <Box component="img" src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" sx={{ width: "100%", height: 105, objectFit: "cover" }} />

            <Box component="img" src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://tse3.mm.bing.net/th/id/OIP.2i5UaEHaQM3PYAYXQyM1AAAAAA?pid=Api&P=0&h=180" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://img.freepik.com/premium-photo/girl-happy-portrait-user-profile-by-ai_1119669-10.jpg" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://writestylesonline.com/wp-content/uploads/2018/11/Three-Statistics-That-Will-Make-You-Rethink-Your-Professional-Profile-Picture-1024x1024.jpg" sx={{ width: "100%", height: 105, objectFit: "cover" }} />

            <Box component="img" src="https://i.pinimg.com/originals/07/33/ba/0733ba760b29378474dea0fdbcb97107.png" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://tse3.mm.bing.net/th/id/OIP.wPWx97qT9JbAIeh4t6TDVQHaHa?pid=Api&P=0&h=180" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://img.freepik.com/premium-photo/design-professional-profile-picture-with-sharp-focus-natural-lighting-clean-neutral-background_880763-20280.jpg?w=1060" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
            <Box component="img" src="https://tse2.mm.bing.net/th/id/OIP.4oYqJqInuQd2TAlPPdggLgHaHa?pid=Api&P=0&h=180" sx={{ width: "100%", height: 105, objectFit: "cover" }} />
          </Box>
        </Box>
      </Box>

    </Box>
  );
};

export default Home;