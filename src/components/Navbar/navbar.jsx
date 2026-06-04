import React, { useState, useEffect } from "react";
import "./navbar.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImScissors } from "react-icons/im";
import { BookTable } from "..";

import images from "../../constants/images";

const navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
    const [isFormVisible, setFormVisible] = useState(false);

    const handleOpenForm = (e) => {
      e.preventDefault();
    setFormVisible(true);
  };

  const handleCloseForm = () => {
    setFormVisible(false);
  };

    useEffect(() => {
    if (isFormVisible) {
      document.body.style.overflow = "hidden"; // Disable scroll
    } else {
      document.body.style.overflow = "auto"; // Enable scroll
    }
    return () => {
      document.body.style.overflow = "auto"; // Reset on unmount
    };
  }, [isFormVisible]);``

  return (
    <nav className="app__navbar">
      <div className="app__navbar-logo">
        <img src={images.grove} alt="app-logo" />
      </div>
      <ul className="app__navbar-links">
        <li className="p__opensans">
          <a href="#home">Home</a>
        </li>
        <li className="p__opensans">
          <a href="#about">About</a>
        </li>
        <li className="p__opensans">
          <a href="#menu">Menu</a>
        </li>
        <li className="p__opensans">
          <a href="#awards">Awards</a>
        </li>
        <li className="p__opensans">
          <a href="#contact">Contact</a>
        </li>
      </ul>
      <div className="app__navbar-login">
        <a href="#login" className="p__opensans">
          Subscribe Us
        </a>
        <div />
        <a href="/" className="p__opensans" onClick={handleOpenForm}>
          Book Table
        </a>
      </div>
         {isFormVisible && (
        <div className="booking-form-overlay" onClick={handleCloseForm}>
          <div
            className="booking-form-popup"
            onClick={(e) => e.stopPropagation()}  // Prevents form close when clicking inside
          >
            <BookTable/>
            <button className="close-form" onClick={handleCloseForm}>
              Close
            </button>
          </div>
        </div>
      )}
      <div className="app__navbar-smallscreen">
        <GiHamburgerMenu
          color="#fff"
          fontSize={27}
          onClick={() => setToggleMenu(true)}
        />

        {toggleMenu && (
          <div className="app__navbar-smallscreen_overlay flex__center slide-bottom">
            <ImScissors
              fontSize={27}
              className="overlay__close"
              onClick={() => setToggleMenu(false)}
            />
            <ul className="app__navbar-smallscreen-links">
              <li className="p__opensans">
                <a href="#home"></a>Home
              </li>
              <li className="p__opensans">
                <a href="#about"></a>About
              </li>
              <li className="p__opensans">
                <a href="#menu"></a>Menu
              </li>
              <li className="p__opensans">
                <a href="#awards"></a>Awards
              </li>
              <li className="p__opensans">
                <a href="#contact"></a>Contact
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default navbar;
