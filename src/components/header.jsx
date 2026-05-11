import React from "react";
import Button from "./button";
import { Link } from "react-router-dom";

const Header = ({
  logo,
  bg,
  btnBg,
  btnColor,
  btnPadding,
  btnRadius,
  navColor,
  color
}) => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light"
      style={{ backgroundColor: bg }}
    >
      <div className="container d-flex justify-content-between">
        <img src={logo} alt="logo" />

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3 align-items-lg-center">
            <li className="nav-item">
              <Link
                className="nav-link"
                style={{ color: navColor }}
                to="/personal"
              >
                Personal Account
              </Link>
            </li>

            <li className="nav-item dropdown features-dropdown">
            <span
  className="nav-link dropdown-toggle"
  data-bs-toggle="dropdown"
  style={{ color: navColor, cursor: "pointer" }}
>
  Features
</span>

              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/debitcard" > Debit Card</Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/insurance" >Insurance</Link>
               
               
                </li>
                <li>
                  <Link className="dropdown-item" to="/overdraft" > Overdraft</Link>
                
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Budgeting
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" style={{ color: navColor }} href="#">
                Company
              </a>
            </li>
          </ul>

          <Button
            bg={btnBg}
            color={btnColor}
            padding={btnPadding}
            radius={btnRadius}
            className="border-0 ms-lg-3"
          >
           <Link to="/form" style={{textDecoration:"none",color:color}}> Get Started</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
