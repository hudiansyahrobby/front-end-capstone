import React from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";
import Logo from "../assets/logo.jpg";

const Header = () => {
  return (
    <header role="banner">
      <nav role="navigation" aria-label="Main navigation">
        <div className="logo">
          <Link to="/">
            <img src={Logo} alt="Little Lemon Logo" />
          </Link>
        </div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/reservations">Reservations</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
