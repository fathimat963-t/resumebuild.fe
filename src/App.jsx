import "./App.css";
import Home from "./pages/Home";
import ResumeGenerator from "./pages/ResumeGenerator";
import AllDownloads from "./pages/AllDownloads";
import AllResumes from "./pages/AllResumes";
import SingleResume from "./pages/SingleResume";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MainPage from "./pages/MainPage";
import { ToastContainer } from "react-toastify";
import { Zoom } from "react-toastify";
import { useState } from "react";
import Loader from "./components/Loader"

function App() {

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<ResumeGenerator />} />
        <Route path="/form" element={<MainPage />} />
        <Route path="/downloads" element={<AllDownloads />} />
        <Route path="/resumes" element={<AllResumes />} />
        <Route path="/:id/resume" element={<SingleResume />} />
      </Routes>
      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Zoom}
      />
    </>
  );
}

export default App;
