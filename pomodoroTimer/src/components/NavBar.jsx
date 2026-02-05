import React, {useContext} from "react";
import { FaTree, FaCog, FaSignInAlt, FaUserPlus, FaBars } from "react-icons/fa";
import { SettingsContext } from "/Users/shamsafarany/Desktop/roadmap/PomodoroTimer/pomodoroTimer/src/Context/settingsContext.js";

function NavBar() {
  const { toggleSettings } = useContext(SettingsContext);
  return (
    <div className="navBar">
      <div className="title">
        <FaTree className="nav-icon" />
        PomoProductive
      </div>
      <div className="buttons">
        <div className="nav-item" onClick={toggleSettings}>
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
          <div className="dropdown-item" onClick={toggleSettings}>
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
