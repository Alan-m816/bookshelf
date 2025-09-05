import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="about-container">
      <h2 className="about-title">About Our Bookshelf</h2>
      <p className="about-text">
        Welcome to <strong>My Bookshelf</strong>! 📚  
        This project is built to help readers explore, like, and save books they
        want to read. You can browse through a curated list of books, add your
        favorites, and even contribute by adding new books.  
      </p>
      <p className="about-text">
        Our mission is to build a community of readers who love sharing and
        discovering amazing books across genres. Whether you enjoy self-help,
        fiction, biographies, or classics – there’s something here for you.
      </p>
    </div>
  );
};

export default About;
