import React from "react";

import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import MainNavigation from "./components/Navigation/MainNavigation";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Projects from "./pages/Projects";
import "./App.css";

const LegacyReviewRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/Books/${slug}`} replace />;
};

const App = () => {
  return (
    <Router>
      <div className="site-layout">
        <MainNavigation />
        <div className="site-content">
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/Books" element={<Books />}/>
            <Route path="/Books/:slug" element={<Books />}/>
            <Route path="/Blogs" element={<Navigate to="/Books" replace />}/>
            <Route path="/Blogs/:slug" element={<LegacyReviewRedirect />}/>
            <Route path="/Projects" element={<Projects/>}/>
          </Routes>
        </div>
        <footer className="site-footer">
          <p>Fighting my bad habits and trying to be a better version of myself.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
