import * as React from "react";
import {
  TextField,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Container,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
} from "@mui/material";
import jobRole from "../assets/jobRole (1).json";
import summaries from "../assets/summaries.json";
import jobSkills from "../assets/jobSkills.json";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Form = ({ setResumeData, resumeData }) => {
  const navigate = useNavigate();

  const steps = [
    "Basic Informations",
    "Contact Details",
    "Educational Details",
    "Review & Submit",
  ];

  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const onJobRoleSelect = (role) => {
    setResumeData({
      ...resumeData,
      summary: summaries[role],
      skills: jobSkills[role],
      jobRole: role,
    });
  };

  const handleSubmit = async () => {
    try {
      if (
        resumeData.fullName == "" ||
        resumeData.location == "" ||
        resumeData.jobRole == "" ||
        resumeData.email == "" ||
        resumeData.contactNumber == 0 ||
        resumeData.linkedinLink == "" ||
        resumeData.githubLink == "" ||
        resumeData.degree == "" ||
        resumeData.university == "" ||
        resumeData.year == 0 ||
        resumeData.skills == [] ||
        resumeData.summary == ""
      ) {
        toast.error("Fill all the form");
      } else {
        let apiResponse = await axios.post(
          "https://resumebuild-be.onrender.com/resumeDatas",
          resumeData,
        );

        if (apiResponse.status == 201) {
          toast.success("successfully added");
          navigate(`/${apiResponse.data.id}/resume`);
        } else {
          toast.error("failed to add resume");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error);
    }
  };

  const renderForm = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                fontFamily: '"Solway", serif',
                mb: 2,
              }}
            >
              Basic Informations
            </Typography>
            <Box sx={{ p: 1 }}>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, fullName: e.target.value })
                }
                value={resumeData.fullName}
                sx={{
                  width: "100%",
                  mb: 0.5,
                }}
                id="fullName"
                label="Full Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, location: e.target.value })
                }
                value={resumeData.location}
                sx={{ width: "100%", mb: 0.5 }}
                id="location"
                label="Location"
                variant="standard"
              />
              <FormControl
                variant="standard"
                sx={{
                  width: "100%",
                }}
              >
                <InputLabel>Choose Job Title</InputLabel>
                <Select
                  labelId="jobrole"
                  id="demo-simple-select-standard"
                  label="Job Role"
                  onChange={(e) => onJobRoleSelect(e.target.value)}
                  value={resumeData.jobRole}
                >
                  {jobRole.jobRoles.map((each, index) => (
                    <MenuItem
                      sx={{ color: "black", fontFamily: "bold" }}
                      value={each}
                      key={index}
                    >
                      {each}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </>
        );
        break;
      case 1:
        return (
          <>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                fontFamily: '"Solway", serif',
                mb: 2,
              }}
            >
              Contact Details
            </Typography>
            <Box sx={{ p: 1 }}>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, email: e.target.value })
                }
                value={resumeData.email}
                sx={{ width: "100%", mb: 0.5 }}
                id="email"
                label="Email"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    contactNumber: e.target.value,
                  })
                }
                value={resumeData.contactNumber}
                sx={{ width: "100%", mb: 0.5 }}
                id="contactNumber"
                label="Contact Number"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, linkedinLink: e.target.value })
                }
                value={resumeData.linkedinLink}
                sx={{ width: "100%", mb: 0.5 }}
                id="linkedIn"
                label="LinkedIn Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, githubLink: e.target.value })
                }
                value={resumeData.githubLink}
                sx={{ width: "100%", mb: 0.5 }}
                id="github"
                label="Github Link"
                variant="standard"
              />
            </Box>
          </>
        );
        break;
      case 2:
        return (
          <>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                fontFamily: '"Solway", serif',
                mb: 2,
              }}
            >
              Educational Details
            </Typography>
            <Box sx={{ p: 1 }}>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, degree: e.target.value })
                }
                value={resumeData.degree}
                sx={{ width: "100%", mb: 0.5 }}
                id="degree"
                label="Bachelor's Degree"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, university: e.target.value })
                }
                value={resumeData.university}
                sx={{ width: "100%", mb: 0.5 }}
                id="college"
                label="University/College Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, year: e.target.value })
                }
                value={resumeData.year}
                sx={{ width: "100%", mb: 0.5 }}
                id="GraduationYear"
                label="Year of Graduation"
                variant="standard"
              />
            </Box>
          </>
        );
        break;
      case 3:
        return (
          <>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 500,
                fontFamily: '"Solway", serif',
                mb: 2,
              }}
            >
              Review & Submit
            </Typography>
            <Typography
              variant="body2"
              sx={{ mt: 2, p: 1, fontFamily: '"Solway", serif' }}
            >
              Our site will generate Skills & Summary according to your job role
              Click the Generate Skill & Summary button to Proceed.
            </Typography>
          </>
        );
        break;

      default:
        break;
    }
  };

  return (
    <Container
      
    >
      <Stepper
        activeStep={activeStep}
       
      >
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography
            sx={{ mt: 2, mb: 1, fontFamily: "Solway,sans", fontWeight: 400 }}
          >
            All steps completed
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button
              onClick={handleReset}
              sx={{
                backgroundColor: "rgb(216, 38, 6)",
                fontFamily: "Solway,sans",
                fontWeight: 400,
                color: "white",
              }}
            >
              Reset
            </Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1, fontFamily: "Solway,sans" }}>
            Step {activeStep + 1}
          </Typography>
          {renderForm()}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{
                mr: 1,
                backgroundColor: "rgba(116, 110, 109, 0.43)",
                fontFamily: "Solway,sans",
                fontWeight: 400,
                "&.Mui-disabled": { color: "white", bgcolor: "white" },
              }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button
                sx={{
                  backgroundColor: "rgb(216, 38, 6)",
                  fontFamily: "Solway,sans",
                  fontWeight: 400,
                  color: "white",
                }}
                onClick={handleSubmit}
              >
                Finish
              </Button>
            ) : (
              <Button
                sx={{
                  backgroundColor: "rgb(216, 38, 6)",
                  fontFamily: "Solway,sans",
                  fontWeight: 400,
                  color: "white",
                }}
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default Form;