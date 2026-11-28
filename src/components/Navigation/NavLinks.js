import React from "react";
import { NavLink } from "react-router-dom";
import "./NavLink.css";

const NavLinks = () => {
  return (
    <ul className="nav-links">
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/Books">Books</NavLink>
      </li>
    </ul>
  );
};

export default NavLinks;
