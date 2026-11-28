import React from "react";

import {
  BrowserRouter as Router,
  Route,
  Navigate,
  Routes,
} from "react-router-dom";
import MainNavigation from "./components/Navigation/MainNavigation";
import Home from "./pages/Home";
import Posts from "./pages/Posts";
import Projects from "./pages/Projects";

const App = () => {
  return (
    <Router>
      <MainNavigation />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/Blogs" element={<Posts />}/>
        <Route path="/Blogs/:slug" element={<Posts />}/>
        <Route path="/Projects" element={<Projects/>}/>
      </Routes>
    </Router>
  );
};

export default App;
