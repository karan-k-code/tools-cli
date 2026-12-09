import { useNavigate } from "react-router-dom";
import { Search, ChevronRight, ArrowLeft } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { ToolIcon } from "./icons";
import "./css/SearchPage.css";

/**
 * Clean dedicated search results page displaying matching CLI tools.
 */
export default function SearchPage({
  toolsData,
  filteredTools,
  searchQuery,
  activeCategory,
  onClearAndHome,
}) {
  const navigate = useNavigate();

  useSEO({
    title: searchQuery
      ? `Search "${searchQuery}" | Tools Cli`
      : "Search CLI Tools | Tools Cli",
    description:
      "Search and discover interactive command line tools, builders, and cheat sheets.",
    path: "search",
  });

  return (
    <div className="search-page">
      <div className="search-page-header">
        <div className="search-page-top-row">
          <button
            type="button"
            className="search-back-btn"
            onClick={onClearAndHome}
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </button>
          <span className="search-count-pill">
            {filteredTools.length} of {toolsData.length} tools
          </span>
        </div>

        <h1 className="search-page-title">
          {searchQuery.trim()
            ? `Search Results for "${searchQuery.trim()}"`
            : "Search Results"}
        </h1>
      </div>

      {filteredTools.length > 0 ? (
        <div className="search-results-grid">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              className="search-tool-card"
              style={{ "--accent-color": tool.color }}
              onClick={() => navigate(`/${tool.id}`)}
            >
              <div className="search-tool-card-header">
                <div
                  className="search-tool-icon"
                  style={{
                    backgroundColor: `rgba(${parseInt(tool.color.substring(1, 3), 16)}, ${parseInt(tool.color.substring(3, 5), 16)}, ${parseInt(tool.color.substring(5, 7), 16)}, 0.12)`,
                  }}
                >
                  <ToolIcon id={tool.id} size={20} />
                </div>
                <div className="search-tool-title-wrap">
                  <h2 className="search-tool-title">{tool.name}</h2>
                  <span className="search-tool-category">{tool.category}</span>
                </div>
              </div>
              <p className="search-tool-tagline">{tool.tagline}</p>
              <div className="search-tool-footer">
                <span>Open Tool</span>
                <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="search-empty-state">
          <Search size={28} style={{ color: "var(--text-muted)" }} />
          <h3>No matching CLI tools found</h3>
          <p>
            No tools matched{" "}
            {searchQuery ? `"${searchQuery}"` : "your current filter"}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}.
          </p>
          <button
            type="button"
            className="search-empty-reset"
            onClick={onClearAndHome}
          >
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}
