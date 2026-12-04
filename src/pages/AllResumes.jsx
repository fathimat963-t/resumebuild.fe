import {
  Container,
  Typography,
  Box,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Button,
  InputAdornment,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { BiTrash } from "react-icons/bi";
import { toast } from "react-toastify";
import { FaSearch } from "react-icons/fa";


const AllResumes = () => {
  const [resumData, setResumData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  useEffect(() => {
    getResumeData();
  }, []);

  const getResumeData = async () => {
    try {
      let apiResponse = await axios.get("https://resumebuild-be.onrender.com/resumeDatas");
      if (apiResponse.status === 200) {
        setResumData(apiResponse.data);
      } else {
        toast.error("Api Fetching Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Fetching Failed");
    }
  };
  const onDeleteClick = async (id) => {
    console.log(id);
    try {
      let apiResponse = await axios.delete(
        `https://resumebuild-be.onrender.com/resumeDatas/${id}`,
      );
      if (apiResponse.status === 200) {
        toast("Deleted Successfully");
        getResumeData();
      } else {
        toast("couldn't Delete");
      }
    } catch (error) {
      console.log(error);
      toast("couldn't Delete");
    }
  };

  return (
    <Container sx={{ my: 5, textAlign: "center", fontFamily: "Solway,sans" }}>
      <Typography variant="h4" sx={{ mb: 5, fontFamily: "inherit" }}>
        All Saved Resumes
      </Typography>
      <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
        All resumes submitted to the platform in one place, allowing
        administrators or recruiters to efficiently view, search, filter, and
        manage candidate profiles. It provides a quick overview of available
        candidates and their key details, making the recruitment and
        candidate-selection process more organized and efficient.
      </Typography>

      <Box sx={{ px: { xs: 4, md: 20, lg: 30 }, my: 5 }}>
        <TextField
          sx={{ width: "100%", fontFamily: "inherit" }}
          type="search"
          size="small"
          id="search"
          label="Search Candidates By Their Job Roles"
          onChange={(e) => setSearchValue(e.target.value)}
          slotProps={{
            input: {
              endAdornment: <InputAdornment position="end"><FaSearch style={{color:'red'}}/></InputAdornment>,
            },
          }}
        />

      </Box>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead sx={{ bgcolor: "#000", color: "white" }}>
            <TableRow>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                #
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                Resume
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                Job Role
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                Delete
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {resumData.length > 0 ? (
              resumData
                .filter((each) =>
                  each.jobRole
                    .toLowerCase()
                    .includes(searchValue.toLowerCase().trim()),
                )
                .map((each, index) => (
                  <TableRow key={index} sx={{ textDecoration: "none" }}>
                    <TableCell sx={{ fontFamily: "inherit" }}>
                      {index + 1}
                    </TableCell>
                    <TableCell sx={{ fontFamily: "inherit" }}>
                      {each.fullName}
                    </TableCell>
                    <TableCell sx={{ fontFamily: "inherit" }}>
                      {each.jobRole}
                    </TableCell>
                    <TableCell align="center" sx={{ fontFamily: "inherit" }}>
                      <Button
                        variant="contained"
                        sx={{ bgcolor: "black", fontSize: 16, color:'red', minWidth:0, p:1 }}
                        onClick={(e) => onDeleteClick(each.id)}
                      >
                        <BiTrash />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                  sx={{ fontFamily: "inherit" }}
                >
                  No Resumes Added Yet!!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AllResumes;