import {
  Terminal,
  GitBranch,
  Cpu,
  Video,
  Download,
  Code,
  Layers,
  Triangle,
  Sparkles,
  Smartphone,
  Image,
  Cloud,
  Server,
  Lock,
} from "lucide-react";

/**
 * Renders the Lucide icon component matching a CLI tool ID.
 */
export const ToolIcon = ({ id, size = 20 }) => {
  switch (id) {
    case "git":
      return <GitBranch size={size} />;
    case "ollama":
      return <Cpu size={size} />;
    case "ffmpeg":
      return <Video size={size} />;
    case "yt-dlp":
      return <Download size={size} />;
    case "python-pip":
      return <Terminal size={size} />;
    case "utils":
      return <Layers size={size} />;
    case "node-npm":
      return <Code size={size} />;
    case "vercel":
      return <Triangle size={size} fill="currentColor" />;
    case "gemini":
      return <Sparkles size={size} />;
    case "adb":
      return <Smartphone size={size} />;
    case "magick":
      return <Image size={size} />;
    case "cloudflared":
      return <Cloud size={size} />;
    case "linux":
      return <Server size={size} />;
    case "locker":
      return <Lock size={size} />;
    default:
      return <Terminal size={size} />;
  }
};

// Inline GitHub SVG Icon (Since Lucide v1.x doesn't export brand icons)
export const GithubIcon = ({ size = 18, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
