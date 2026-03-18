import { useState } from "react";
import Navbar from "./assets/component/Navbar";
import Header from "./assets/component/Header";
import Education from "./assets/component/Education";
import Skill from "./assets/component/Skill";
import Project from "./assets/component/Project";
import Contact from "./assets/component/Contact";
import "./welcome.css";
function Welcome() {
  const [section, setSection] = useState("home");

  return (
    <>
    <div className="navbar">
      <Navbar setSection={setSection} />

      {section === "home" && <Header />}
      {section === "education" && <Education />}
      {section === "skill" && <Skill />}
      {section === "project" && <Project />}
      {section === "contact" && <Contact/>}
      </div>
    </>
  );
}

export default Welcome;