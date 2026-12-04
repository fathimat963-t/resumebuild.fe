import React, { useEffect, useState } from "react";
import { Box, Stack, Typography, Button, Grid } from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import Preview from "../components/Preview";

const AllDownloads = () => {

  const [resumeData, setResumeData] = useState([]);
 

  useEffect(() => {
    getAllData();
  }, []);

  const getAllData = async () => {
    try {
      let apiResponse = await axios.get(
        "https://resumebuild-be.onrender.com/resumeDatas"
      );

      if (apiResponse.status === 200) {
        setResumeData(apiResponse.data);
      } else {
        toast.error("Something went wrong while fetching data");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while fetching data");
    }
  };

  return (
    <Box sx={{ p: 3, backgroundColor: "#f8f6fc", minHeight: "100vh" }}>

    
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 4,
          gap: 2
        }}
      >

        <Box>
          <Typography variant="h5" fontWeight="bold" color="#251D35">
            All Downloaded Resume Details
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
            Total Downloads from our site: {resumeData.length}
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#7e22ce",
            borderRadius: 2,
            px: 3,
            "&:hover": {
              backgroundColor: "#6b21a8"
            }
          }}
        >
          View in Chart
        </Button>

      </Stack>

      
      <Grid container spacing={3}>

        {resumeData?.map((eachData) => (

          <Grid
            key={eachData.id}
            size={{ xs: 12, sm: 6, md: 4 }}
          >

            <Box
              component={Link}
              to={`/${eachData.id}/resume`}
              sx={{
                display: "block",
                textDecoration: "none",
                backgroundColor: "#ffffff",
                borderRadius: 3,
                p: 2,
                border: "1px solid #eee",
                boxShadow: "0px 3px 12px rgba(0,0,0,0.10)",
                transition: "0.3s",

                "&:hover": {
                  boxShadow: "0px 6px 20px rgba(0,0,0,0.18)",
                  transform: "translateY(-5px)"
                }
              }}
            >

              <Preview resumeData={eachData} />

            </Box>

          </Grid>

        ))}

      </Grid>

      {resumeData.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            mt: 8,
            p: 4,
            backgroundColor: "#fff",
            borderRadius: 3,
            boxShadow: 2
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No downloaded resumes found
          </Typography>
        </Box>
      )}

    </Box>
  );
};

export default AllDownloads;