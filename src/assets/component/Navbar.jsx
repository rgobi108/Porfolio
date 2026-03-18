export default function Navbar({ setSection }) {
    return (
      <div className="controls">
        <button onClick={() => setSection("home")}>HOME</button>
        <button onClick={() => setSection("education")}>EDUCATION</button>
        <button onClick={() => setSection("skill")}>SKILL</button>
        <button onClick={() => setSection("project")}>PROJECT</button>
        <button onClick={() => setSection("contact")}>CONTACT</button>
      </div>
    );
  }