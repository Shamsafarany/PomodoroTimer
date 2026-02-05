import React from "react";
import { FaTree, FaCog, FaSignInAlt, FaUserPlus, FaBars } from "react-icons/fa";

function NavBar() {
  return (
    <div className="navBar">
      <div className="title">
        <FaTree className="nav-icon" />
        PomoProductive
      </div>
      <div className="buttons">
        <div className="nav-item">
          <FaCog className="nav-icon" />
          Setting
        </div>
        <div className="nav-item">
          <FaSignInAlt className="nav-icon" />
          Sign In
        </div>
        <div className="nav-item">
          <FaUserPlus className="nav-icon" />
          Register
        </div>
      </div>
      <div className="hamburger-menu">
        <FaBars className="hamburger" />

        <div className="dropdown">
          <div className="dropdown-item">
            <FaCog className="nav-icon" />
            Setting
          </div>
          <div className="dropdown-item">
            <FaSignInAlt className="nav-icon" />
            Sign In
          </div>
          <div className="dropdown-item">
            <FaUserPlus className="nav-icon" />
            Register
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
