import {
  Container,
  Button,
  Stack,
  Modal,
  Box,
  Typography,
  TextField,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Divider,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import Preview from "../components/Preview";
import { FaDownload } from "react-icons/fa6";
import { FiEdit } from "react-icons/fi";
import { IoArrowBackOutline } from "react-icons/io5";
import jobRole from "../assets/jobRole (1).json";
import { red } from "@mui/material/colors";

const SingleResume = () => {
  const { id } = useParams();
  const [singleData, setSingleData] = useState({
    fullName:'',
    location:'',
    jobRole:'',
    email:'',
    contactNumber:'',
    linkedinLink:'',
    githubLink:'',
    degree:'',
    university:'',
    year:0,
    skills:[],
    summary:''

  });
const [newSkill,setNewSkill]=useState('')
  useEffect(() => {
    getSingleResume();
  }, []);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getSingleResume = async () => {
    try {
      let apiResponse = await axios(`https://resumebuild-be.onrender.com/resumeDatas/${id}`);
      if (apiResponse.status == 200) {
        setSingleData(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("resume error");
    }
  };
   const onJobRoleSelect = (role) => {
      setResumeData({
        ...singleData,
        summary: summaries[role],
        skills: jobSkills[role],
        jobRole: role,
      });
    };
    const onAddskillClick=()=>{
      setSingleData({...singleData,skills:[...singleData.skills,newSkill]})
      
    }
    const onUpdateClick=async()=>{
      try {
        let apiResponse=await axios(`https://resumebuild-be.onrender.com/resumeDatas/${singleData.id}`,singleData,)
        if(apiResponse.status==200){
          toast.success("successfully updated")
          setOpen(false)
          getSingleResume()

        }else{
          toast.error("updation failed")
        }
      } catch (error) {
        console.log(error)
        toast.error('api call failed')
      }
    }

  return (
    <Container
      sx={{
        width: "100%",
        py: 5,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: { xs: 2, sm: 3, md: 0 },
      }}
    >
      <Stack spacing={3} direction={"row"} sx={{ mb: 4 }}>
        <Button sx={{ color: "#000000", fontSize: 20 }}>
          <FaDownload />
        </Button>
        <Button onClick={handleOpen} sx={{ color: "#000000", fontSize: 20 }}>
          <FiEdit />
        </Button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
          sx={{
            "& .MuiFormLabel-root.Mui-focused": { color: "red" },
            "& .MuiInput-root::after": { borderBottomColor: "red" },
            "& .MuiFormLabel-root": {   },
            "& .MuiInput-input": {   },
            "& .MuiInput-root:hover:not(.Mui-disabled, .Mui-error):before": {
              borderBottomColor: "red",
            },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              border: "1px solid #f50000",
              boxShadow: 24,
              borderRadius: 1.9,
              maxWidth: { xs: 300, sm: 600 },
              maxHeight: "80vh",
              overflow: "auto",
            }}
          >
            <Typography
               variant="h6"
              sx={{
                fontWeight: 500,
                fontFamily: '"Solway", serif',
                mx: 2,
                mt: 2,
                textAlign: "center",
              }}
            >
              Edit Resume Details
            </Typography>

            <Box sx={{ px: 2, pt: 1 }}>
              <Typography
                 variant="subtitle1"
                sx={{
                  fontWeight: 500,
                  fontFamily: '"Solway", serif',
                  fontSize: 16,
                }}
              >
                Basic Informations
              </Typography>
              <Box sx={{ p: 1 }}>
                <TextField
                  sx={{
                    width: "100%", mb:0.5
                  }}
                  id="fullName"
                  label="Full Name"
                  variant="standard"
                  value={singleData.fullName}
                  onChange={(e)=>setSingleData({...singleData,fullName:e.target.value})}
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="location"
                  label="Location"
                  variant="standard"
                  value={singleData.location}
                  onChange={(e)=>setSingleData({...singleData,location:e.target.value})}
                />
                <FormControl
                  variant="standard"
                  sx={{
                    width: "100%",

                    "& .MuiSvgIcon-root": { fill: "red" },
                  }}
                >
                  <InputLabel id="demo-simple-select-standard-label">
                    Choose Job Title
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    label="Job Role"
                  >
                    {jobRole.jobRoles.map((each, index) => (
                      <MenuItem
                        sx={{ color: "red",   }}
                        value={each}
                        key={index}
                      >
                        {each}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <Divider sx={{ bgcolor: "#00000067", mt: 1 }} />

            <Box sx={{ px: 2, pt: 1 }}>
              <Typography
                 variant="subtitle1"
                sx={{
                  fontWeight: 500,
                  fontFamily: '"Solway", serif',
                  fontSize: 16,
                }}
              >
                Contact Details
              </Typography>
              <Box sx={{ p: 1 }}>
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="email"
                  label="Email"
                  variant="standard"
                   value={singleData.email}
                  onChange={(e)=>setSingleData({...singleData,email:e.target.value})}
                  
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="contactNumber"
                  label="Contact Number"
                  variant="standard"
                   value={singleData.contactNumber}
                  onChange={(e)=>setSingleData({...singleData,contactNumber:e.target.value})}
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="linkedIn"
                  label="LinkedIn Link"
                  variant="standard"
                   value={singleData.linkedinLink}
                  onChange={(e)=>setSingleData({...singleData,linkedinLink:e.target.value})}
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="github"
                  label="Github Link"
                  variant="standard"
                   value={singleData.githubLink}
                  onChange={(e)=>setSingleData({...singleData,githubLink:e.target.value})}
                />
              </Box>
            </Box>

            <Divider sx={{ bgcolor: "#00000067", mt: 1 }} />

            <Box sx={{ px: 2, pt: 1 }}>
              <Typography
                 variant="subtitle1"
                sx={{
                  fontWeight: 500,
                  fontFamily: '"Solway", serif',
                  fontSize: 16,
                }}
              >
                Educational Details
              </Typography>
              <Box sx={{ p: 1 }}>
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="degree"
                  label="Bachelor's Degree"
                  variant="standard"
                   value={singleData.degree}
                  onChange={(e)=>setSingleData({...singleData,degree:e.target.value})}
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="college"
                  label="University/College Name"
                  variant="standard"
                   value={singleData.university}
                  onChange={(e)=>setSingleData({...singleData,university:e.target.value})}
                />
                <TextField
                  sx={{ width: "100%", mb:0.5 }}
                  id="GraduationYear"
                  label="Year of Graduation"
                  variant="standard"
                   value={singleData.year}
                  onChange={(e)=>setSingleData({...singleData,year:e.target.value})}
                />
              </Box>
            </Box>
            <Divider sx={{ bgcolor: "#00000067", mt: 1 }} />

            <Box sx={{ px: 2, pt: 1 }}>
              <Stack
                direction={"row"}
                spacing={3}
                sx={{ alignItems: "center", pb:2 }}
              >
                <Typography
                   variant="subtitle1"
                  sx={{
                    fontWeight: 500,
                    fontFamily: '"Solway", serif',
                    fontSize: 16,
                    mb: 0.5,
                    display: "inline",
                  }}
                >
                  Skills:
                </Typography>
                <TextField
                onChange={(e)=>setNewSkill(e.target.value)}
                  variant="outlined"
                  label="Add a Skill"
                  sx={{ width: "100%" }}
                />
                          <Button onClick={onAddskillClick} sx={{ border: "none", textDecoration: "none",backgroundColor:"green" }}>
                Add
              </Button>
              </Stack>
              <Typography variant="subtitle2" sx={{fontFamily:"'Solway',serif"}}>
                Added Skills:
              </Typography>
               <Box sx={{ fontFamily: "inherit", width:'100%', display:'flex', flexWrap:'wrap' }}>
                        {singleData?.skills?.map((each)=>(
                          <Button variant="conatained" sx={{color:'#1d7502', fontWeight:600}}>{each}</Button>
                        ))}
                      </Box>
            </Box>

            <Divider sx={{ bgcolor: "#00000067", mt: 1 }} />

            <Box sx={{ px: 2, pt: 1 }}>
              <Typography
                 variant="subtitle1"
                sx={{
                  fontWeight: 500,
                  fontFamily: '"Solway", serif',
                  fontSize: 16,
                }}
              >
                Professionl Summary
              </Typography>
              <TextField
                sx={{ width: "100%" }}
                id="degree"
                label="Summary"
                variant="standard"
                 value={singleData.summary}
                  onChange={(e)=>setSingleData({...singleData,summary:e.target.value})}
              />
            </Box>
            <Stack direction={"row"} sx={{ justifyContent: "center", my: 2 }}>
              <Button onClick={onUpdateClick}
                sx={{
                  color: "white",
                  bgcolor: "#000",
                  fontWeight: 400,
                  fontFamily: "'Solway',serif",
                }}
              >
                Edit
              </Button>
            </Stack>
          </Box>
        </Modal>
        <Button
          sx={{ color: "#000000", fontSize: 20 }}
          component={Link}
          to="/form"
          onClick={onUpdateClick}
        >
          <IoArrowBackOutline />
        </Button>
      </Stack>
      <Preview resumeData={singleData} />
    </Container>
  );
};

export default SingleResume;