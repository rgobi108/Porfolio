import React from "react";
import "../header.css";
import gobi10 from "../gobi10.jpg";

export default function Header() {
  return (
    <div className="header">
      <img src={gobi10} alt="profile" />

      <div className="text">
        <h2>GOBI R</h2>
        <p>FullStack Developer</p>
        <h1>Hi, I'm Gobi R</h1>
<p>Java Full Stack Developer | Spring Boot | React</p>
        <p>
          Enthusiastic Java Developer with strong knowledge of Java, SQL, and web technologies.
          Skilled in building practical applications and eager to learn and grow in a professional environment.
        </p>
      </div>
    </div>
  );
}
