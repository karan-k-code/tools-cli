import { Terminal, Layers, Award, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ToolIcon } from "./icons";
import "./css/Sidebar.css";

export default function Sidebar({
  toolsData,
  activeToolId,
  showQuiz,
  showSearch,
  isOpen,
  onClose,
}) {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header-row">
          <div
            className="logo-section"
            style={{ cursor: "pointer" }}
            onClick={() => handleNavigate("/")}
          >
            <Terminal className="logo-icon" />
            <span className="logo-text">TOOLS CLI</span>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="nav-section-title">
          <span>CLI Engines</span>
          <span className="nav-section-count">{toolsData.length}</span>
        </div>

        <nav className="nav-links">
          <div
            className={`nav-item ${activeToolId === null && !showQuiz && !showSearch ? "active" : ""}`}
            onClick={() => handleNavigate("/")}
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
              onClick={() => handleNavigate(`/${tool.id}`)}
            >
              <span
                className="nav-item-left"
                style={{
                  color:
                    activeToolId === tool.id
                      ? "var(--accent-color)"
                      : "inherit",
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
            onClick={() => handleNavigate("/quiz")}
          >
            <Award size={16} />
            <span>Test CLI Knowledge</span>
          </button>
        </div>
      </aside>
    </>
  );
}
