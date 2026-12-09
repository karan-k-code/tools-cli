import { Terminal, Layers, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ToolIcon } from "./icons";
import "./css/Sidebar.css";

export default function Sidebar({
  toolsData,
  activeToolId,
  showQuiz,
  showSearch,
}) {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div
        className="logo-section"
        style={{ cursor: "pointer", marginBottom: "1.5rem" }}
        onClick={() => {
          navigate("/");
        }}
      >
        <Terminal className="logo-icon" />
        <span className="logo-text">TOOLS CLI</span>
      </div>

      <div className="nav-section-title">CLI Engines</div>
      <nav className="nav-links">
        <div
          className={`nav-item ${activeToolId === null && !showQuiz && !showSearch ? "active" : ""}`}
          onClick={() => {
            navigate("/");
          }}
        >
          <span className="nav-item-left">
            <Layers size={16} />
            <span>Dashboard Overview</span>
          </span>
        </div>

        {toolsData.map((tool) => (
          <div
            key={tool.id}
            className={`nav-item ${activeToolId === tool.id && !showQuiz && !showSearch ? "active" : ""}`}
            onClick={() => {
              navigate(`/${tool.id}`);
            }}
          >
            <span
              className="nav-item-left"
              style={{
                color:
                  activeToolId === tool.id ? "var(--accent-color)" : "inherit",
              }}
            >
              <ToolIcon id={tool.id} size={16} />
              <span>{tool.name}</span>
            </span>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className="quiz-btn"
          onClick={() => {
            navigate("/quiz");
          }}
        >
          <Award size={16} />
          <span>Test CLI Knowledge</span>
        </button>
      </div>
    </aside>
  );
}
