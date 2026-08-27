import React from 'react'
import './navbar.css'

const Navbar = (props) => {
  return (
    <div>
      <header className="navbar">
        <div className="nav-container">
          <a href="./image/win.jpg" className="logo">
            OGheNero~
          </a>
          <nav>
            <ul className="navlink">
              <li>
                <a href="./Hero.js">Home</a>
              </li>
              <li>
                <a href="./About.js">about</a>
              </li>
              <li>
                <a href="./Service.js">My works</a>
              </li>
              <li>
                <a href="./Contact.js">Contact us</a>
              </li>
            </ul>
          </nav>
          <div className="nav-button">
            <a href=".//Hero.js" className="btn btn-ghost">
              Login
            </a>
            <a href="./Contact.js" className="btn btn-primary">
              Contact us
            </a>
          </div>
        </div>
      </header>
      <div>
        <h2>This is my {props.title}</h2>
        <h3>This is my {props.Age} </h3>
      </div>
    </div>
  );
}

export default Navbar
