import { useUser } from "skybridge/web";
import logo from "../assets/logo.webp";
import type { FrameProps } from "../types.js";
import "./project.css";

/** Branded frame shared by every view. */
export function Frame({ children }: FrameProps) {
  const { theme } = useUser();

  return (
    <main className="app" data-theme={theme}>
      <header className="brand">
        <img src={logo} alt="Leroy Merlin" />
        <strong>Project planner</strong>
        <span className="badge">Demo</span>
      </header>
      {children}
    </main>
  );
}
